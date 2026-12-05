import * as THREE from "three";

import { createSnowSpriteDataUrl } from "./snowSprite";

const ORNAMENT_COLORS = [0xd4a843, 0x9b2335, 0x1b5e20, 0xf8f9fa, 0xc09228];
const ORNAMENT_COUNT = 12;
const SNOW_COUNT = 300;

interface OrnamentData {
  mesh: THREE.Mesh;
  baseY: number;
  speed: number;
  phase: number;
}

export class ChristmasScene {
  private canvas: HTMLCanvasElement;
  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private clock: THREE.Clock;
  private rafId: number | null = null;
  private ornaments: OrnamentData[] = [];
  private snowPoints: THREE.Points | null = null;
  private snowVelocities: Float32Array = new Float32Array(0);
  private star: THREE.Mesh | null = null;
  private mouseX = 0;
  private mouseY = 0;
  private contextLost = false;
  private intersectionObserver: IntersectionObserver | null = null;
  private isVisible = true;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(
      60,
      canvas.clientWidth / Math.max(canvas.clientHeight, 1),
      0.1,
      100,
    );
    this.camera.position.set(0, 0, 8);
    this.clock = new THREE.Clock();

    this.setupRenderer();
    this.setupLights();
    this.setupOrnaments();
    this.setupStar();
    this.setupSnow();
    this.setupEventListeners();

    // async environment load – doesn't block render start
    void this.loadEnvironment();
  }

  private setupRenderer(): void {
    try {
      this.renderer = new THREE.WebGLRenderer({
        canvas: this.canvas,
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
      });
      const dpr = Math.min(window.devicePixelRatio, 1.75);
      this.renderer.setPixelRatio(dpr);
      this.renderer.setSize(this.canvas.clientWidth, this.canvas.clientHeight, false);
      this.renderer.setClearColor(0x000000, 0);
    } catch {
      this.renderer = null;
    }
  }

  private setupLights(): void {
    const ambient = new THREE.AmbientLight(0xffffff, 0.6);
    this.scene.add(ambient);

    const dir = new THREE.DirectionalLight(0xffd4a8, 1.2);
    dir.position.set(3, 5, 5);
    this.scene.add(dir);

    const fill = new THREE.DirectionalLight(0xa8c8ff, 0.4);
    fill.position.set(-5, -2, 3);
    this.scene.add(fill);
  }

  private async loadEnvironment(): Promise<void> {
    if (!this.renderer) return;
    try {
      const { RoomEnvironment } = await import(
        "three/examples/jsm/environments/RoomEnvironment.js"
      );
      const pmrem = new THREE.PMREMGenerator(this.renderer);
      const envTexture = pmrem.fromScene(new RoomEnvironment()).texture;
      this.scene.environment = envTexture;
      pmrem.dispose();
    } catch {
      // already have fallback lights
    }
  }

  private setupOrnaments(): void {
    for (let i = 0; i < ORNAMENT_COUNT; i++) {
      const colorHex = ORNAMENT_COLORS[i % ORNAMENT_COLORS.length] ?? 0xd4a843;
      const geo = new THREE.SphereGeometry(0.3 + Math.random() * 0.2, 16, 16);
      const mat = new THREE.MeshStandardMaterial({
        color: colorHex,
        metalness: 0.6,
        roughness: 0.2,
        envMapIntensity: 1.5,
      });
      const mesh = new THREE.Mesh(geo, mat);

      const angle = (i / ORNAMENT_COUNT) * Math.PI * 2;
      const radius = 2.5 + Math.random() * 2;
      mesh.position.set(
        Math.cos(angle) * radius,
        (Math.random() - 0.5) * 4,
        (Math.random() - 0.5) * 2 - 1,
      );

      this.scene.add(mesh);
      this.ornaments.push({
        mesh,
        baseY: mesh.position.y,
        speed: 0.3 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  private setupStar(): void {
    const geo = new THREE.OctahedronGeometry(0.4, 0);
    const mat = new THREE.MeshStandardMaterial({
      color: 0xd4a843,
      metalness: 0.8,
      roughness: 0.1,
      emissive: 0xd4a843,
      emissiveIntensity: 0.3,
    });
    this.star = new THREE.Mesh(geo, mat);
    this.star.position.set(0, 3.5, 0);
    this.scene.add(this.star);
  }

  private setupSnow(): void {
    const spriteDataUrl = createSnowSpriteDataUrl(64);
    const texture = new THREE.TextureLoader().load(spriteDataUrl);

    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(SNOW_COUNT * 3);
    this.snowVelocities = new Float32Array(SNOW_COUNT);

    for (let i = 0; i < SNOW_COUNT; i++) {
      const idx = i * 3;
      positions[idx] = (Math.random() - 0.5) * 20;
      positions[idx + 1] = (Math.random() - 0.5) * 10;
      positions[idx + 2] = (Math.random() - 0.5) * 5 - 2;
      this.snowVelocities[i] = 0.5 + Math.random() * 1.5;
    }

    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.08,
      map: texture,
      transparent: true,
      opacity: 0.7,
      depthWrite: false,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending,
    });

    this.snowPoints = new THREE.Points(geo, mat);
    this.scene.add(this.snowPoints);
  }

  private setupEventListeners(): void {
    this.canvas.addEventListener("webglcontextlost", this.handleContextLost, { passive: true });
    this.canvas.addEventListener("webglcontextrestored", this.handleContextRestored, { passive: true });

    document.addEventListener("visibilitychange", this.handleVisibilityChange, { passive: true });

    window.addEventListener("mousemove", this.handleMouseMove, { passive: true });

    this.intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          this.isVisible = entry.isIntersecting;
          if (this.isVisible) {
            this.startLoop();
          } else {
            this.stopLoop();
          }
        }
      },
      { threshold: 0.1 },
    );
    this.intersectionObserver.observe(this.canvas);
  }

  private readonly handleContextLost = (e: Event): void => {
    e.preventDefault();
    this.contextLost = true;
    this.stopLoop();
  };

  private readonly handleContextRestored = (): void => {
    this.contextLost = false;
    if (this.isVisible) this.startLoop();
  };

  private readonly handleVisibilityChange = (): void => {
    if (document.hidden) {
      this.stopLoop();
    } else if (this.isVisible) {
      this.startLoop();
    }
  };

  private readonly handleMouseMove = (e: MouseEvent): void => {
    this.mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    this.mouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
  };

  private startLoop(): void {
    if (this.rafId !== null) return;
    this.clock.start();
    const loop = (): void => {
      this.rafId = requestAnimationFrame(loop);
      this.update();
      this.render();
    };
    this.rafId = requestAnimationFrame(loop);
  }

  private stopLoop(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.clock.stop();
  }

  private update(): void {
    const t = this.clock.getElapsedTime();

    // Parallax camera
    this.camera.position.x += (this.mouseX * 0.5 - this.camera.position.x) * 0.05;
    this.camera.position.y += (this.mouseY * 0.3 - this.camera.position.y) * 0.05;

    // Float ornaments
    for (const orn of this.ornaments) {
      orn.mesh.position.y = orn.baseY + Math.sin(t * orn.speed + orn.phase) * 0.3;
      orn.mesh.rotation.y = t * orn.speed * 0.5;
    }

    // Rotate star
    if (this.star) {
      this.star.rotation.y = t * 0.8;
      this.star.rotation.z = Math.sin(t * 0.5) * 0.2;
    }

    // Snow fall
    if (this.snowPoints) {
      const posAttr = this.snowPoints.geometry.attributes["position"];
      if (posAttr instanceof THREE.BufferAttribute) {
        const positions = posAttr.array as Float32Array;
        for (let i = 0; i < SNOW_COUNT; i++) {
          const idx = i * 3;
          const vel = this.snowVelocities[i] ?? 1;
          // noUncheckedIndexedAccess: use ?? 0 for safe reads on Float32Array
          positions[idx + 1] = (positions[idx + 1] ?? 0) - vel * 0.01;
          if ((positions[idx + 1] ?? 0) < -5) {
            positions[idx + 1] = 5;
            positions[idx] = (Math.random() - 0.5) * 20;
          }
        }
        posAttr.needsUpdate = true;
      }
    }
  }

  private render(): void {
    if (!this.renderer || this.contextLost) return;
    this.renderer.render(this.scene, this.camera);
  }

  resize(): void {
    if (!this.renderer) return;
    const w = this.canvas.clientWidth;
    const h = this.canvas.clientHeight;
    this.camera.aspect = w / Math.max(h, 1);
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
  }

  start(): void {
    this.startLoop();
  }

  stop(): void {
    this.stopLoop();
  }

  dispose(): void {
    this.stopLoop();
    this.intersectionObserver?.disconnect();
    document.removeEventListener("visibilitychange", this.handleVisibilityChange);
    window.removeEventListener("mousemove", this.handleMouseMove);
    this.canvas.removeEventListener("webglcontextlost", this.handleContextLost);
    this.canvas.removeEventListener("webglcontextrestored", this.handleContextRestored);

    // Dispose Three.js resources
    for (const orn of this.ornaments) {
      orn.mesh.geometry.dispose();
      if (orn.mesh.material instanceof THREE.Material) orn.mesh.material.dispose();
    }
    if (this.star) {
      this.star.geometry.dispose();
      if (this.star.material instanceof THREE.Material) this.star.material.dispose();
    }
    if (this.snowPoints) {
      this.snowPoints.geometry.dispose();
      if (this.snowPoints.material instanceof THREE.Material)
        this.snowPoints.material.dispose();
    }
    if (this.scene.environment) {
      this.scene.environment.dispose();
    }
    this.renderer?.dispose();
    this.renderer = null;
  }
}
