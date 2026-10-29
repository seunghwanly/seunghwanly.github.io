import {
  AdditiveBlending,
  AmbientLight,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  DirectionalLight,
  DoubleSide,
  Group,
  LineBasicMaterial,
  LineLoop,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  MeshPhongMaterial,
  OrthographicCamera,
  Points,
  RingGeometry,
  Scene,
  SphereGeometry,
  Sprite,
  SpriteMaterial,
  ShaderMaterial,
  SRGBColorSpace,
  WebGLRenderer,
  type Material,
} from "three";
import type { KeywordGroup } from "@/lib/schema.dto";
import { coronaTexture, glowTexture, planetSpec } from "./planet";

export type SceneBody = { id: string; group: KeywordGroup; radius: number };
export type SceneLink = { a: number; b: number; weight: number };

export type SceneFrame = {
  /** Body centres in pixels from the middle of the canvas, y down. */
  positions: Array<{ x: number; y: number }>;
  seconds: number;
  /** Index of the hovered body, or -1. */
  focus: number;
  /** Indices that stay bright while something is hovered. */
  lit: Set<number>;
  /** Pointer in the same pixels as `positions`. */
  pointer: { x: number; y: number };
  /** How hard the pointer is stirring right now, 0 to 1. */
  stir: number;
};

/** How far rings and orbits lean back from facing the viewer. */
const RECLINE = 1.2;
/** Lines sit far behind every planet, glows just behind them. */
const LINK_DEPTH = -600;
const GLOW_DEPTH = -300;

/** Roughly one star per this many square pixels of graph. */
const STAR_DENSITY = 1100;
const STAR_DEPTH = -900;

/** Real star colours: mostly white, then blue-white, a few warm. */
const starColors = ["#ffffff", "#ffffff", "#eef4ff", "#d8e6ff", "#d8e6ff", "#ffe0c4", "#ffbd8a"];

/*
 * Stars live in a unit square scaled to the canvas in the shader, so a resize
 * never has to move them. Most are faint dust; some glow with a soft bloom,
 * and only the brightest few carry thin diffraction spikes, like a long
 * exposure. Near the pointer they are blown outward by however hard it is
 * stirring, and spring back as the stir fades.
 */
const starVertex = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  attribute float aSpikes;
  attribute vec3 aColor;
  uniform float uTime;
  uniform vec2 uHalf;
  uniform vec2 uPointer;
  uniform float uStir;
  uniform float uRatio;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSpikes;

  void main() {
    vec2 p = position.xy * uHalf * 2.0;
    vec2 away = p - uPointer;
    float distance = length(away);
    if (distance > 0.001) {
      p += away / distance * uStir * smoothstep(140.0, 0.0, distance) * 28.0;
    }

    vAlpha = 0.8 + 0.2 * sin(uTime * (0.4 + fract(aPhase * 7.0) * 1.2) + aPhase);
    vColor = aColor;
    vSpikes = aSpikes;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, position.z, 1.0);
    gl_PointSize = aSize * uRatio;
  }
`;

const starFragment = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSpikes;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float r2 = dot(c, c) * 4.0;
    float core = exp(-r2 * 60.0);
    float bloom = exp(-r2 * 6.0) * 0.55;
    float alpha = (core + bloom) * smoothstep(1.0, 0.6, r2);
    if (vSpikes > 0.5) {
      float spikes = exp(-abs(c.x) * 160.0) * exp(-abs(c.y) * 4.0)
                   + exp(-abs(c.y) * 160.0) * exp(-abs(c.x) * 4.0);
      alpha += spikes * 0.45;
    }
    // The core burns white; the colour shows in the bloom.
    vec3 color = mix(vColor, vec3(1.0), clamp(core * 1.2, 0.0, 1.0));
    gl_FragColor = vec4(color, alpha * vAlpha);
  }
`;

/**
 * Dust per link. Most links come from a single shared experience; they get one
 * faint mote so the strong links stand out as bright bands of the Milky Way.
 */
function dustCount(weight: number) {
  if (weight < 2) return 1;
  return Math.min(40, 2 + weight * 6);
}
/** How far dust strays from the line at the middle of a link, in px. */
function dustSpread(weight: number) {
  return 4 + Math.min(weight, 8) * 1.4;
}

/*
 * Milky Way dust: thousands of stars strewn along the links, thickest midway
 * and thinning toward the planets, drifting slowly from one end to the other.
 * The CPU places them each frame; this shader only lights them, with the same
 * bloom as the background stars.
 */
const dustVertex = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  attribute float aAlpha;
  attribute vec3 aColor;
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uStir;
  uniform float uRatio;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSpikes;

  void main() {
    vec2 p = position.xy;
    vec2 away = p - uPointer;
    float distance = length(away);
    if (distance > 0.001) {
      p += away / distance * uStir * smoothstep(140.0, 0.0, distance) * 22.0;
    }
    vAlpha = aAlpha * (0.8 + 0.2 * sin(uTime * (0.5 + fract(aPhase * 5.0)) + aPhase));
    vColor = aColor;
    vSpikes = 0.0;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, position.z, 1.0);
    gl_PointSize = aSize * uRatio;
  }
`;

function texture(canvas: HTMLCanvasElement) {
  const result = new CanvasTexture(canvas);
  result.colorSpace = SRGBColorSpace;
  return result;
}

/**
 * The graph's planets as real spheres. The camera is orthographic and one
 * unit is one CSS pixel, so the physics in the component can keep working in
 * pixels. Each planet leans on its own axis and turns; rings and moon orbits
 * lean back so their far side passes behind the sphere and the depth buffer
 * hides it. Links are one line set whose ends move every frame.
 */
export function createPlanetScene(
  canvas: HTMLCanvasElement,
  bodies: SceneBody[],
  links: SceneLink[],
  groupColors: Record<KeywordGroup, string>,
) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setClearColor(0x000000, 0);

  const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 4000);
  camera.position.z = 2000;
  const scene = new Scene();

  // Cartoon lighting: bright from the upper left, a generous fill so the
  // night side keeps its colour.
  scene.add(new AmbientLight(0xffffff, 1.1));
  const sun = new DirectionalLight(0xffffff, 2.4);
  sun.position.set(-1, 1, 1.4);
  scene.add(sun);

  const sphere = new SphereGeometry(1, 48, 32);
  const glow = texture(glowTexture());
  const disposables: Array<{ dispose(): void }> = [sphere, glow];
  const keep = <T extends { dispose(): void }>(item: T) => {
    disposables.push(item);
    return item;
  };

  /** Per planet: what moves each frame and what dims on hover. */
  const planets = bodies.map((body) => {
    const spec = planetSpec(body.id, body.group);
    const { radius } = body;
    const root = new Group();
    scene.add(root);

    // Each entry is a material and its full-strength opacity.
    const fading: Array<[Material & { opacity: number }, number]> = [];
    // Each entry is a material and its full-strength colour.
    const tinted: Array<[MeshPhongMaterial | MeshBasicMaterial, Color]> = [];
    const tint = (item: MeshPhongMaterial | MeshBasicMaterial) => {
      tinted.push([item, item.color.clone()]);
      return item;
    };

    const halo = new Sprite(
      keep(
        new SpriteMaterial({
          map: glow,
          color: new Color(`rgb(${groupColors[body.group]})`),
          blending: AdditiveBlending,
          depthWrite: false,
          opacity: 0.18,
          transparent: true,
        }),
      ),
    );
    halo.scale.setScalar(radius * 4.6);
    halo.position.z = GLOW_DEPTH;
    fading.push([halo.material, 0.18]);
    root.add(halo);

    const axis = new Group();
    axis.rotation.z = spec.axis;
    root.add(axis);

    const surface = keep(texture(spec.surface));
    const material = keep(
      spec.extra === "corona"
        ? new MeshBasicMaterial({ map: surface })
        : new MeshPhongMaterial({ map: surface, shininess: 45, specular: 0x444455 }),
    );
    tint(material);
    const globe = new Mesh(sphere, material);
    globe.scale.setScalar(radius);
    axis.add(globe);

    const leaning = new Group();
    leaning.rotation.z = spec.tilt;
    root.add(leaning);
    const plane = new Group();
    plane.rotation.x = RECLINE;
    leaning.add(plane);

    const ring = (inner: number, outer: number, opacity: number, lean = 0) => {
      const ringMaterial = keep(
        new MeshBasicMaterial({
          color: spec.palette.light,
          side: DoubleSide,
          transparent: true,
          opacity,
          depthWrite: false,
        }),
      );
      fading.push([ringMaterial, opacity]);
      const mesh = new Mesh(keep(new RingGeometry(radius * inner, radius * outer, 96)), ringMaterial);
      mesh.rotation.y = lean;
      plane.add(mesh);
    };

    if (spec.extra === "ring") ring(1.3, 1.7, 0.7);
    if (spec.extra === "rings") {
      ring(1.5, 1.56, 0.85);
      ring(1.68, 1.72, 0.7, 0.18);
    }

    if (spec.extra === "halo") {
      const atmosphere = new Sprite(
        keep(
          new SpriteMaterial({
            map: glow,
            color: spec.palette.light,
            depthWrite: false,
            opacity: 0.55,
            transparent: true,
          }),
        ),
      );
      atmosphere.scale.setScalar(radius * 3);
      fading.push([atmosphere.material, 0.55]);
      root.add(atmosphere);
    }

    if (spec.extra === "corona") {
      const flame = keep(texture(coronaTexture(body.id, spec.palette)));
      const corona = new Sprite(
        keep(new SpriteMaterial({ map: flame, depthWrite: false, transparent: true, opacity: 0.95 })),
      );
      // The sun fills the middle third of the corona texture.
      corona.scale.setScalar(radius * 3);
      fading.push([corona.material, 0.95]);
      root.add(corona);
    }

    const moons = spec.moons.map((moonSpec) => {
      const moonMaterial = keep(
        new MeshPhongMaterial({
          color: moonSpec.palette.light,
          emissive: new Color(moonSpec.palette.dark).multiplyScalar(0.25),
          shininess: 30,
        }),
      );
      tint(moonMaterial);
      const moon = new Mesh(sphere, moonMaterial);
      moon.scale.setScalar(Math.max(1.5, radius * moonSpec.size));
      plane.add(moon);
      return { mesh: moon, spec: moonSpec };
    });

    if (moons.length) {
      const points = new Float32Array(64 * 3);
      for (let i = 0; i < 64; i++) {
        const angle = (i / 64) * Math.PI * 2;
        points[i * 3] = Math.cos(angle) * radius * 1.75;
        points[i * 3 + 1] = Math.sin(angle) * radius * 1.75;
      }
      const path = keep(new BufferGeometry());
      path.setAttribute("position", new BufferAttribute(points, 3));
      const pathMaterial = keep(
        new LineBasicMaterial({ color: 0xeef0ff, transparent: true, opacity: 0.35, depthWrite: false }),
      );
      fading.push([pathMaterial, 0.35]);
      plane.add(new LineLoop(path, pathMaterial));
    }

    const update = (x: number, y: number, seconds: number, dim: boolean) => {
      root.position.set(x, -y, 0);
      globe.rotation.y = seconds * spec.spin;
      for (const { mesh, spec: moonSpec } of moons) {
        const angle = moonSpec.phase + moonSpec.speed * seconds;
        mesh.position.set(Math.cos(angle) * radius * 1.75, Math.sin(angle) * radius * 1.75, 0);
      }
      const strength = dim ? 0.25 : 1;
      for (const [item, base] of tinted) item.color.copy(base).multiplyScalar(strength);
      for (const [fade, opacity] of fading) fade.opacity = opacity * strength;
    };

    return { update };
  });

  // Links: one segment per link, each end with its own colour and alpha.
  const linkGeometry = keep(new BufferGeometry());
  const linkPositions = new Float32Array(links.length * 6);
  const linkColors = new Float32Array(links.length * 8);
  linkGeometry.setAttribute("position", new BufferAttribute(linkPositions, 3));
  linkGeometry.setAttribute("color", new BufferAttribute(linkColors, 4));
  const linkMaterial = keep(
    new LineBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false }),
  );
  scene.add(new LineSegments(linkGeometry, linkMaterial));

  // Stars: count fixed at creation from the canvas size at that moment.
  const rect = canvas.getBoundingClientRect();
  const starCount = Math.max(120, Math.round((rect.width * rect.height) / STAR_DENSITY));
  const starGeometry = keep(new BufferGeometry());
  const starPositions = new Float32Array(starCount * 3);
  const starSizes = new Float32Array(starCount);
  const starPhases = new Float32Array(starCount);
  const starSpikes = new Float32Array(starCount);
  const starTints = new Float32Array(starCount * 3);
  const tint = new Color();
  for (let i = 0; i < starCount; i++) {
    starPositions.set([Math.random() - 0.5, Math.random() - 0.5, STAR_DEPTH], i * 3);
    // Dust, glowing stars and a rare bright one, in roughly 75 / 22 / 3.
    const roll = Math.random();
    const bright = roll > 0.97;
    starSizes[i] = bright ? 26 + Math.random() * 22 : roll > 0.75 ? 8 + Math.random() * 12 : 1.5 + Math.random() * 2.5;
    starSpikes[i] = bright && Math.random() < 0.6 ? 1 : 0;
    starPhases[i] = Math.random() * Math.PI * 2;
    tint.set(starColors[Math.floor(Math.random() * starColors.length)]);
    starTints.set([tint.r, tint.g, tint.b], i * 3);
  }
  starGeometry.setAttribute("position", new BufferAttribute(starPositions, 3));
  starGeometry.setAttribute("aSize", new BufferAttribute(starSizes, 1));
  starGeometry.setAttribute("aPhase", new BufferAttribute(starPhases, 1));
  starGeometry.setAttribute("aSpikes", new BufferAttribute(starSpikes, 1));
  starGeometry.setAttribute("aColor", new BufferAttribute(starTints, 3));
  const starMaterial = keep(
    new ShaderMaterial({
      vertexShader: starVertex,
      fragmentShader: starFragment,
      uniforms: {
        uTime: { value: 0 },
        uHalf: { value: [1, 1] },
        uPointer: { value: [0, 0] },
        uStir: { value: 0 },
        uRatio: { value: 1 },
      },
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
    }),
  );
  const stars = new Points(starGeometry, starMaterial);
  // The shader places them; never cull them by their unit-square bounds.
  stars.frustumCulled = false;
  scene.add(stars);

  // Milky Way dust along the links.
  const dust = links.flatMap((link, linkIndex) =>
    Array.from({ length: dustCount(link.weight) }, () => ({
      link: linkIndex,
      t: Math.random(),
      // Roughly normal, so most dust hugs the line.
      offset: (Math.random() + Math.random() + Math.random() - 1.5) * dustSpread(link.weight),
      speed: (0.004 + Math.random() * 0.01) * (Math.random() < 0.5 ? -1 : 1),
    })),
  );
  const dustGeometry = keep(new BufferGeometry());
  const dustPositions = new Float32Array(dust.length * 3);
  const dustAlphas = new Float32Array(dust.length);
  const dustSizes = new Float32Array(dust.length);
  const dustPhases = new Float32Array(dust.length);
  const dustTints = new Float32Array(dust.length * 3);
  dust.forEach((_, i) => {
    const roll = Math.random();
    dustSizes[i] = roll > 0.97 ? 10 + Math.random() * 8 : roll > 0.8 ? 4 + Math.random() * 5 : 1.2 + Math.random() * 1.6;
    dustPhases[i] = Math.random() * Math.PI * 2;
    tint.set(starColors[Math.floor(Math.random() * starColors.length)]);
    dustTints.set([tint.r, tint.g, tint.b], i * 3);
  });
  dustGeometry.setAttribute("position", new BufferAttribute(dustPositions, 3));
  dustGeometry.setAttribute("aAlpha", new BufferAttribute(dustAlphas, 1));
  dustGeometry.setAttribute("aSize", new BufferAttribute(dustSizes, 1));
  dustGeometry.setAttribute("aPhase", new BufferAttribute(dustPhases, 1));
  dustGeometry.setAttribute("aColor", new BufferAttribute(dustTints, 3));
  const dustMaterial = keep(
    new ShaderMaterial({
      vertexShader: dustVertex,
      fragmentShader: starFragment,
      uniforms: {
        uTime: { value: 0 },
        uPointer: { value: [0, 0] },
        uStir: { value: 0 },
        uRatio: { value: 1 },
      },
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
    }),
  );
  const milkyWay = new Points(dustGeometry, dustMaterial);
  milkyWay.frustumCulled = false;
  scene.add(milkyWay);

  const white = new Color(0xeef0ff);
  const groupColor = Object.fromEntries(
    Object.entries(groupColors).map(([group, rgb]) => [group, new Color(`rgb(${rgb})`)]),
  ) as Record<KeywordGroup, Color>;

  return {
    resize(width: number, height: number, ratio: number) {
      renderer.setPixelRatio(ratio);
      renderer.setSize(width, height, false);
      camera.left = -width / 2;
      camera.right = width / 2;
      camera.top = height / 2;
      camera.bottom = -height / 2;
      camera.updateProjectionMatrix();
      starMaterial.uniforms.uHalf.value = [width / 2, height / 2];
      starMaterial.uniforms.uRatio.value = ratio;
      dustMaterial.uniforms.uRatio.value = ratio;
    },

    render({ positions, seconds, focus, lit, pointer, stir }: SceneFrame) {
      starMaterial.uniforms.uTime.value = seconds;
      starMaterial.uniforms.uPointer.value = [pointer.x, -pointer.y];
      starMaterial.uniforms.uStir.value = stir;
      dustMaterial.uniforms.uTime.value = seconds;
      dustMaterial.uniforms.uPointer.value = [pointer.x, -pointer.y];
      dustMaterial.uniforms.uStir.value = stir;

      dust.forEach((mote, i) => {
        const { a, b, weight } = links[mote.link];
        const ax = positions[a].x;
        const ay = -positions[a].y;
        const dx = positions[b].x - ax;
        const dy = -positions[b].y - ay;
        const length = Math.hypot(dx, dy) || 1;
        const t = (((mote.t + seconds * mote.speed) % 1) + 1) % 1;
        // Thickest midway; a slow sway keeps the band alive.
        const spread = Math.sin(Math.PI * t) * (mote.offset + Math.sin(seconds * 0.6 + i) * 1.2);
        dustPositions[i * 3] = ax + dx * t - (dy / length) * spread;
        dustPositions[i * 3 + 1] = ay + dy * t + (dx / length) * spread;
        dustPositions[i * 3 + 2] = LINK_DEPTH + 1;

        const touching = focus >= 0 && (a === focus || b === focus);
        const strength = touching ? 1 : focus >= 0 ? 0.1 : weight < 2 ? 0.3 : 0.5 + Math.min(weight, 6) * 0.08;
        // Fade out before reaching a planet so the dust never sits on one.
        const ends = Math.min(1, t / 0.12, (1 - t) / 0.12);
        dustAlphas[i] = strength * ends;
      });
      dustGeometry.attributes.position.needsUpdate = true;
      dustGeometry.attributes.aAlpha.needsUpdate = true;

      planets.forEach((planet, index) => {
        const { x, y } = positions[index];
        planet.update(x, y, seconds, focus >= 0 && index !== focus && !lit.has(index));
      });

      links.forEach(({ a, b, weight }, index) => {
        const touching = focus >= 0 && (a === focus || b === focus);
        const alpha = touching ? 0.45 : focus >= 0 ? 0.01 : 0.015 + Math.min(weight, 8) * 0.01;
        const color = touching ? groupColor[bodies[focus].group] : white;
        linkPositions.set(
          [positions[a].x, -positions[a].y, LINK_DEPTH, positions[b].x, -positions[b].y, LINK_DEPTH],
          index * 6,
        );
        linkColors.set([color.r, color.g, color.b, alpha, color.r, color.g, color.b, alpha], index * 8);
      });
      linkGeometry.attributes.position.needsUpdate = true;
      linkGeometry.attributes.color.needsUpdate = true;

      renderer.render(scene, camera);
    },

    dispose() {
      for (const item of disposables) item.dispose();
      renderer.dispose();
    },
  };
}

export type PlanetScene = ReturnType<typeof createPlanetScene>;
