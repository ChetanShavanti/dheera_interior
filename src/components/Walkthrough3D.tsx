"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import * as THREE from "three";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Box,
  Compass,
  Footprints,
  Maximize2,
  Moon,
  Palette,
  RotateCcw,
  Sun,
} from "lucide-react";

type ViewMode = "walk" | "dollhouse";
type MoodMode = "day" | "evening";
type FinishPresetId = "alabaster_teak" | "sage_oak" | "clay_walnut";

interface FinishPreset {
  id: FinishPresetId;
  label: string;
  wallHex: number;
  accentWallHex: number;
  woodHex: number;
  kitchenHex: number;
  swatch: string;
}

const FINISH_PRESETS: FinishPreset[] = [
  {
    id: "alabaster_teak",
    label: "Alabaster & Teak",
    wallHex: 0xf6f2ec,
    accentWallHex: 0xede6da,
    woodHex: 0xa67950,
    kitchenHex: 0x4c5d54,
    swatch: "#A67950",
  },
  {
    id: "sage_oak",
    label: "Sage & Oak",
    wallHex: 0xf4f5f0,
    accentWallHex: 0xdce4dd,
    woodHex: 0xb9966f,
    kitchenHex: 0x3b5247,
    swatch: "#4C6B5C",
  },
  {
    id: "clay_walnut",
    label: "Clay & Walnut",
    wallHex: 0xf5efe8,
    accentWallHex: 0xe6d4c6,
    woodHex: 0x6f4b35,
    kitchenHex: 0x7c513c,
    swatch: "#9E6B4F",
  },
];

interface RoomTeleport {
  id: string;
  label: string;
  x: number;
  z: number;
  yaw: number; // Radians: 0 looks toward -Z (north), -PI/2 looks +X (east)
  tag: string;
}

const ROOMS: RoomTeleport[] = [
  { id: "living", label: "Living Room", x: -3.2, z: 3.6, yaw: 0.08, tag: "TV Wall · Sofa" },
  { id: "kitchen", label: "Kitchen & Dining", x: 1.8, z: 3.6, yaw: -0.45, tag: "L-Shape · 4-Seater" },
  { id: "master", label: "Master Bed", x: -1.5, z: -1.0, yaw: 0.65, tag: "King Bed · Wardrobe" },
  { id: "kids", label: "Kids Room", x: 1.7, z: -1.0, yaw: -0.62, tag: "Study Desk · Bed" },
  { id: "balcony", label: "Balcony", x: -3.0, z: 5.3, yaw: Math.PI, tag: "Teak Deck" },
];

interface WallRect {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

// Collision boxes matching every solid wall (doorways left wide & open!)
const WALL_COLLIDERS: WallRect[] = [
  // Outer back wall (Z = -4.5)
  { minX: -6.0, maxX: 6.0, minZ: -4.65, maxZ: -4.35 },
  // Outer left wall (X = -5.8)
  { minX: -5.95, maxX: -5.65, minZ: -4.65, maxZ: 6.15 },
  // Outer right wall (X = 5.8)
  { minX: 5.65, maxX: 5.95, minZ: -4.65, maxZ: 4.65 },
  // Outer balcony back rail (Z = 6.0) & balcony right rail (X = 0.0)
  { minX: -5.95, maxX: 0.15, minZ: 5.85, maxZ: 6.15 },
  { minX: -0.15, maxX: 0.15, minZ: 4.45, maxZ: 6.15 },
  // Front wall segments with wide sliding door gap (-4.2 to -1.8)
  { minX: -5.95, maxX: -4.2, minZ: 4.35, maxZ: 4.65 },
  { minX: -1.8, maxX: 5.95, minZ: 4.35, maxZ: 4.65 },
  // Bedroom divider wall (X = 0.0)
  { minX: -0.12, maxX: 0.12, minZ: -4.5, maxZ: 0.0 },
  // Mid corridor wall Z = 0.0 with wide doorways:
  // Master door gap: -1.6 to -0.35
  // Kids door gap: 0.45 to 1.7
  { minX: -5.8, maxX: -1.6, minZ: -0.12, maxZ: 0.12 },
  { minX: -0.35, maxX: 0.45, minZ: -0.12, maxZ: 0.12 },
  { minX: 1.7, maxX: 5.8, minZ: -0.12, maxZ: 0.12 },
];

const PLAYER_RADIUS = 0.34;
const EYE_HEIGHT = 1.62;

function collidesWithWall(x: number, z: number): boolean {
  for (const w of WALL_COLLIDERS) {
    if (
      x + PLAYER_RADIUS > w.minX &&
      x - PLAYER_RADIUS < w.maxX &&
      z + PLAYER_RADIUS > w.minZ &&
      z - PLAYER_RADIUS < w.maxZ
    ) {
      return true;
    }
  }
  return false;
}

function makeFloorTileTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#ece6dc";
    ctx.fillRect(0, 0, 512, 512);
    // Subtle warm stone mottling
    for (let i = 0; i < 600; i++) {
      ctx.fillStyle = i % 2 === 0 ? "rgba(215,205,190,0.22)" : "rgba(255,252,247,0.28)";
      ctx.fillRect(
        (i * 73) % 512,
        (i * 137) % 512,
        18 + (i % 24),
        10 + (i % 16)
      );
    }
    ctx.strokeStyle = "rgba(175,165,150,0.38)";
    ctx.lineWidth = 3;
    ctx.strokeRect(0, 0, 256, 256);
    ctx.strokeRect(256, 0, 256, 256);
    ctx.strokeRect(0, 256, 256, 256);
    ctx.strokeRect(256, 256, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 5);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeDeckTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#8a6242";
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 32) {
      ctx.fillStyle = y % 64 === 0 ? "#9c704c" : "#8e6644";
      ctx.fillRect(0, y + 2, 256, 28);
      ctx.fillStyle = "rgba(45,30,18,0.45)";
      ctx.fillRect(0, y, 256, 3);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeFlutedWoodTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#b38457";
    ctx.fillRect(0, 0, 256, 256);
    for (let x = 0; x < 256; x += 16) {
      ctx.fillStyle = "rgba(255,235,210,0.18)";
      ctx.fillRect(x, 0, 7, 256);
      ctx.fillStyle = "rgba(70,42,20,0.34)";
      ctx.fillRect(x + 12, 0, 4, 256);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function Walkthrough3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>("walk");
  const [mood, setMood] = useState<MoodMode>("day");
  const [presetId, setPresetId] = useState<FinishPresetId>("alabaster_teak");
  const [activeRoom, setActiveRoom] = useState<string>("living");
  const [minimapPos, setMinimapPos] = useState({ x: -3.2, z: 3.6, yaw: 0.08 });
  const [webglError, setWebglError] = useState(false);

  // Refs synced with Three.js animation loop (zero React lag!)
  const stateRef = useRef({
    x: -3.2,
    z: 3.6,
    yaw: 0.08,
    pitch: -0.05,
    viewMode: "walk" as ViewMode,
    orbitTheta: -0.68,
    orbitPhi: 0.88,
    orbitRadius: 14.5,
    keys: new Set<string>(),
    touchMove: { forward: 0, strafe: 0, turn: 0 },
  });

  const materialsRef = useRef<{
    walls: THREE.MeshStandardMaterial[];
    accentWalls: THREE.MeshStandardMaterial[];
    woods: THREE.MeshStandardMaterial[];
    kitchens: THREE.MeshStandardMaterial[];
    ceiling?: THREE.Mesh;
    hemi?: THREE.HemisphereLight;
    sun?: THREE.DirectionalLight;
    roomLights: THREE.PointLight[];
    scene?: THREE.Scene;
  }>({
    walls: [],
    accentWalls: [],
    woods: [],
    kitchens: [],
    roomLights: [],
  });

  const teleportTo = useCallback((room: RoomTeleport) => {
    stateRef.current.x = room.x;
    stateRef.current.z = room.z;
    stateRef.current.yaw = room.yaw;
    stateRef.current.pitch = -0.05;
    stateRef.current.viewMode = "walk";
    setViewMode("walk");
    setActiveRoom(room.id);
    setMinimapPos({ x: room.x, z: room.z, yaw: room.yaw });
  }, []);

  const switchMode = useCallback((next: ViewMode) => {
    stateRef.current.viewMode = next;
    setViewMode(next);
  }, []);

  const setTouch = useCallback(
    (key: "forward" | "strafe" | "turn", val: number) => {
      stateRef.current.touchMove[key] = val;
    },
    []
  );

  // Live theme preset updates
  useEffect(() => {
    const preset =
      FINISH_PRESETS.find((p) => p.id === presetId) || FINISH_PRESETS[0];
    const mats = materialsRef.current;
    mats.walls.forEach((m) => m.color.setHex(preset.wallHex));
    mats.accentWalls.forEach((m) => m.color.setHex(preset.accentWallHex));
    mats.woods.forEach((m) => m.color.setHex(preset.woodHex));
    mats.kitchens.forEach((m) => m.color.setHex(preset.kitchenHex));
  }, [presetId]);

  // Live lighting mood updates
  useEffect(() => {
    const mats = materialsRef.current;
    if (!mats.scene || !mats.hemi || !mats.sun) return;
    if (mood === "day") {
      mats.scene.background = new THREE.Color(0xf2ede5);
      mats.scene.fog = new THREE.Fog(0xf2ede5, 18, 36);
      mats.hemi.intensity = 1.05;
      mats.hemi.color.setHex(0xfffcf6);
      mats.hemi.groundColor.setHex(0xb8a997);
      mats.sun.intensity = 1.35;
      mats.sun.color.setHex(0xfff2dc);
      mats.roomLights.forEach((l) => {
        l.intensity = 1.4;
      });
    } else {
      mats.scene.background = new THREE.Color(0x1f2326);
      mats.scene.fog = new THREE.Fog(0x1f2326, 16, 34);
      mats.hemi.intensity = 0.34;
      mats.hemi.color.setHex(0x7c8ca3);
      mats.hemi.groundColor.setHex(0x2d241c);
      mats.sun.intensity = 0.25;
      mats.sun.color.setHex(0x88a4cc);
      mats.roomLights.forEach((l) => {
        l.intensity = 3.8;
      });
    }
  }, [mood]);

  // Ceiling visibility toggle between walk & dollhouse mode
  useEffect(() => {
    if (materialsRef.current.ceiling) {
      materialsRef.current.ceiling.visible = viewMode === "walk";
    }
  }, [viewMode]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglError(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf2ede5);
    scene.fog = new THREE.Fog(0xf2ede5, 18, 36);

    const camera = new THREE.PerspectiveCamera(
      62,
      container.clientWidth / container.clientHeight,
      0.1,
      80
    );

    // Lighting
    const hemi = new THREE.HemisphereLight(0xfffcf6, 0xb8a997, 1.05);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfff2dc, 1.35);
    sun.position.set(-7, 13, 11);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 1024;
    sun.shadow.mapSize.height = 1024;
    sun.shadow.camera.near = 1;
    sun.shadow.camera.far = 36;
    const d = 10;
    sun.shadow.camera.left = -d;
    sun.shadow.camera.right = d;
    sun.shadow.camera.top = d;
    sun.shadow.camera.bottom = -d;
    scene.add(sun);

    const roomLights: THREE.PointLight[] = [];
    const lightPositions: Array<[number, number, number]> = [
      [-3.2, 2.55, 2.2], // Living
      [2.6, 2.55, 2.2], // Dining/Kitchen
      [-3.2, 2.55, -2.4], // Master Bedroom
      [3.0, 2.55, -2.4], // Kids Room
    ];
    lightPositions.forEach(([lx, ly, lz]) => {
      const pt = new THREE.PointLight(0xffdfb0, 1.4, 11, 1.4);
      pt.position.set(lx, ly, lz);
      scene.add(pt);
      roomLights.push(pt);
    });

    // Shared Theme Materials
    const wallMat = new THREE.MeshStandardMaterial({ color: 0xf6f2ec, roughness: 0.92 });
    const accentWallMat = new THREE.MeshStandardMaterial({ color: 0xede6da, roughness: 0.9 });
    const woodMat = new THREE.MeshStandardMaterial({ color: 0xa67950, roughness: 0.65 });
    const flutedTex = makeFlutedWoodTexture();
    const flutedMat = new THREE.MeshStandardMaterial({ map: flutedTex, roughness: 0.58 });
    const kitchenMat = new THREE.MeshStandardMaterial({ color: 0x4c5d54, roughness: 0.55 });
    const fabricCream = new THREE.MeshStandardMaterial({ color: 0xeae4d9, roughness: 0.95 });
    const fabricClay = new THREE.MeshStandardMaterial({ color: 0xa46c51, roughness: 0.92 });
    const fabricSage = new THREE.MeshStandardMaterial({ color: 0x6b8274, roughness: 0.92 });
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xfaf8f5, roughness: 0.45 });
    const darkMetal = new THREE.MeshStandardMaterial({ color: 0x222220, roughness: 0.4, metalness: 0.4 });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xc29e62, roughness: 0.35, metalness: 0.75 });
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0xdcebf0,
      transparent: true,
      opacity: 0.28,
      roughness: 0.1,
    });

    materialsRef.current = {
      walls: [wallMat],
      accentWalls: [accentWallMat],
      woods: [woodMat],
      kitchens: [kitchenMat],
      hemi,
      sun,
      roomLights,
      scene,
    };

    const addBox = (
      w: number,
      h: number,
      d: number,
      x: number,
      y: number,
      z: number,
      mat: THREE.Material,
      cast = true,
      receive = true
    ) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      mesh.position.set(x, y, z);
      mesh.castShadow = cast;
      mesh.receiveShadow = receive;
      scene.add(mesh);
      return mesh;
    };

    // Main Floor
    const floorTex = makeFloorTileTexture();
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(11.8, 9.2),
      new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.45 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, 0);
    floor.receiveShadow = true;
    scene.add(floor);

    // Balcony Deck Floor
    const deckTex = makeDeckTexture();
    const deck = new THREE.Mesh(
      new THREE.PlaneGeometry(5.8, 1.55),
      new THREE.MeshStandardMaterial({ map: deckTex, roughness: 0.75 })
    );
    deck.rotation.x = -Math.PI / 2;
    deck.position.set(-2.9, 0.01, 5.25);
    deck.receiveShadow = true;
    scene.add(deck);

    // Outer Ground apron
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(60, 60),
      new THREE.MeshStandardMaterial({ color: 0xe2dcd2, roughness: 1 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.06;
    scene.add(ground);

    // Ceiling (hidden in Dollhouse mode!)
    const ceiling = new THREE.Mesh(
      new THREE.PlaneGeometry(11.8, 9.2),
      new THREE.MeshStandardMaterial({ color: 0xfbf9f5, roughness: 0.95 })
    );
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.set(0, 2.85, 0);
    ceiling.visible = stateRef.current.viewMode === "walk";
    scene.add(ceiling);
    materialsRef.current.ceiling = ceiling;

    const H = 2.85;
    // ---- WALLS ----
    // Back outer wall (Z = -4.5)
    addBox(12.0, H, 0.18, 0, H / 2, -4.5, wallMat);
    // Left outer wall (X = -5.8)
    addBox(0.18, H, 9.2, -5.8, H / 2, 0, wallMat);
    // Right outer wall (X = 5.8)
    addBox(0.18, H, 9.2, 5.8, H / 2, 0, wallMat);
    // Front wall segments leaving wide balcony sliding door opening (-4.2 to -1.8)
    addBox(1.65, H, 0.18, -5.0, H / 2, 4.5, wallMat);
    addBox(7.65, H, 0.18, 2.0, H / 2, 4.5, wallMat);
    // Header above balcony opening
    addBox(2.5, 0.45, 0.18, -3.0, H - 0.225, 4.5, wallMat);
    // Transparent balcony glass door frames
    addBox(0.06, 2.38, 0.06, -4.2, 1.19, 4.5, darkMetal);
    addBox(0.06, 2.38, 0.06, -1.8, 1.19, 4.5, darkMetal);
    // Balcony railings
    addBox(5.8, 1.05, 0.06, -2.9, 0.525, 5.98, glassMat, false);
    addBox(5.85, 0.06, 0.09, -2.9, 1.06, 5.98, darkMetal);
    addBox(0.06, 1.05, 1.5, 0.0, 0.525, 5.25, glassMat, false);
    addBox(0.09, 0.06, 1.55, 0.0, 1.06, 5.25, darkMetal);
    addBox(0.16, 2.85, 1.55, -5.8, H / 2, 5.25, wallMat);

    // Interior divider wall between Master & Kids (X = 0)
    addBox(0.16, H, 4.5, 0, H / 2, -2.25, wallMat);
    // Mid corridor wall Z = 0 with two open doorways:
    // Master door: -1.6 to -0.35 | Kids door: 0.45 to 1.7
    addBox(4.2, H, 0.16, -3.7, H / 2, 0, accentWallMat);
    addBox(0.8, H, 0.16, 0.05, H / 2, 0, wallMat);
    addBox(4.1, H, 0.16, 3.75, H / 2, 0, wallMat);
    // Door lintels
    addBox(1.3, 0.65, 0.16, -0.975, H - 0.325, 0, wallMat);
    addBox(1.3, 0.65, 0.16, 1.075, H - 0.325, 0, wallMat);

    // Subtle sunlit window panels on back walls
    addBox(1.6, 1.25, 0.06, -1.6, 1.55, -4.39, glassMat, false);
    addBox(1.7, 0.06, 0.1, -1.6, 2.18, -4.38, darkMetal);
    addBox(1.7, 0.06, 0.1, -1.6, 0.92, -4.38, darkMetal);
    addBox(1.6, 1.25, 0.06, 2.3, 1.55, -4.39, glassMat, false);
    addBox(1.7, 0.06, 0.1, 2.3, 2.18, -4.38, darkMetal);
    addBox(1.7, 0.06, 0.1, 2.3, 0.92, -4.38, darkMetal);

    // ---- 1. LIVING ROOM (front-left) ----
    // Fluted teak TV feature panel on Z = 0 wall
    addBox(2.8, 2.45, 0.06, -3.6, 1.4, 0.11, flutedMat);
    addBox(2.5, 0.42, 0.42, -3.6, 0.45, 0.32, woodMat); // Floating console
    addBox(1.45, 0.85, 0.05, -3.6, 1.48, 0.16, darkMetal); // TV screen
    // Woven area rug
    addBox(3.1, 0.02, 2.2, -3.5, 0.015, 2.2, new THREE.MeshStandardMaterial({ color: 0xe2d9cb, roughness: 1 }), false);
    // Low curved-feel cream sofa facing TV
    addBox(2.4, 0.36, 0.88, -3.5, 0.25, 2.65, fabricCream);
    addBox(2.4, 0.56, 0.22, -3.5, 0.56, 3.0, fabricCream);
    addBox(0.22, 0.52, 0.88, -4.65, 0.42, 2.65, fabricCream);
    addBox(0.22, 0.52, 0.88, -2.35, 0.42, 2.65, fabricCream);
    // Accent terracotta cushions
    addBox(0.42, 0.34, 0.14, -4.25, 0.62, 2.82, fabricClay);
    addBox(0.42, 0.34, 0.14, -2.75, 0.62, 2.82, fabricSage);
    // Round travertine coffee table
    const coffeeTop = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 0.55, 0.06, 28),
      whiteMat
    );
    coffeeTop.position.set(-3.5, 0.38, 1.55);
    coffeeTop.castShadow = true;
    coffeeTop.receiveShadow = true;
    scene.add(coffeeTop);
    const coffeeBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.26, 0.35, 20),
      woodMat
    );
    coffeeBase.position.set(-3.5, 0.175, 1.55);
    scene.add(coffeeBase);
    // Foyer shoe console on left wall
    addBox(0.38, 0.88, 1.5, -5.52, 0.44, 1.6, woodMat);
    addBox(0.05, 1.15, 0.72, -5.68, 1.65, 1.6, brassMat); // Mirror frame
    // Indoor plant corner
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.18, 0.42, 16), fabricClay);
    pot.position.set(-5.2, 0.21, 3.8);
    scene.add(pot);
    const foliage = new THREE.Mesh(new THREE.SphereGeometry(0.38, 14, 12), new THREE.MeshStandardMaterial({ color: 0x4c6e4b, roughness: 0.9 }));
    foliage.position.set(-5.2, 0.75, 3.8);
    foliage.castShadow = true;
    scene.add(foliage);

    // ---- 2. DINING & L-SHAPED MODULAR KITCHEN (front-right) ----
    // 4-seater oak dining table
    addBox(1.55, 0.06, 0.92, 1.55, 0.76, 2.2, woodMat);
    addBox(0.08, 0.74, 0.08, 0.9, 0.37, 1.85, woodMat);
    addBox(0.08, 0.74, 0.08, 2.2, 0.37, 1.85, woodMat);
    addBox(0.08, 0.74, 0.08, 0.9, 0.37, 2.55, woodMat);
    addBox(0.08, 0.74, 0.08, 2.2, 0.37, 2.55, woodMat);
    // 4 cream chairs
    [
      [1.2, 1.55],
      [1.9, 1.55],
      [1.2, 2.85],
      [1.9, 2.85],
    ].forEach(([cx, cz]) => {
      addBox(0.42, 0.44, 0.42, cx, 0.22, cz, fabricCream);
      addBox(0.42, 0.42, 0.08, cx, 0.62, cz < 2.2 ? cz - 0.17 : cz + 0.17, fabricCream);
    });
    // Pendant lamp above dining
    const pendant = new THREE.Mesh(
      new THREE.CylinderGeometry(0.26, 0.32, 0.18, 20),
      new THREE.MeshStandardMaterial({ color: 0xf7eee0, emissive: 0xffd599, emissiveIntensity: 0.45 })
    );
    pendant.position.set(1.55, 1.95, 2.2);
    scene.add(pendant);
    // L-shaped kitchen base cabinets (sage matte) + quartz countertop
    addBox(2.45, 0.86, 0.65, 4.45, 0.43, 0.44, kitchenMat);
    addBox(2.5, 0.05, 0.7, 4.45, 0.89, 0.45, whiteMat);
    addBox(0.65, 0.86, 3.0, 5.36, 0.43, 2.25, kitchenMat);
    addBox(0.7, 0.05, 3.05, 5.35, 0.89, 2.25, whiteMat);
    // Fluted oak overhead cabinets
    addBox(2.2, 0.72, 0.38, 4.55, 2.02, 0.3, woodMat);
    addBox(0.38, 0.72, 2.3, 5.5, 2.02, 1.95, woodMat);
    // Black glass hob + chimney + fridge
    addBox(0.68, 0.03, 0.5, 5.35, 0.92, 1.9, darkMetal);
    addBox(0.45, 0.78, 0.58, 5.45, 1.95, 1.9, darkMetal);
    addBox(0.74, 1.92, 0.72, 5.3, 0.96, 3.98, new THREE.MeshStandardMaterial({ color: 0xc9cbc8, roughness: 0.35, metalness: 0.55 }));

    // ---- 3. MASTER BEDROOM (back-left) ----
    // Bed + upholstered headboard + layered bedding
    addBox(2.05, 0.36, 2.15, -3.5, 0.18, -3.1, woodMat);
    addBox(2.15, 0.85, 0.16, -3.5, 0.78, -4.25, fabricCream);
    addBox(1.9, 0.24, 1.98, -3.5, 0.48, -3.1, whiteMat);
    addBox(1.92, 0.26, 0.9, -3.5, 0.5, -2.55, fabricClay);
    addBox(0.62, 0.16, 0.38, -3.95, 0.66, -3.88, fabricCream);
    addBox(0.62, 0.16, 0.38, -3.05, 0.66, -3.88, fabricCream);
    // Nightstands + brass sconces
    addBox(0.48, 0.42, 0.42, -4.78, 0.21, -3.95, woodMat);
    addBox(0.48, 0.42, 0.42, -2.22, 0.21, -3.95, woodMat);
    addBox(0.08, 0.22, 0.08, -4.78, 1.15, -4.3, brassMat);
    addBox(0.08, 0.22, 0.08, -2.22, 1.15, -4.3, brassMat);
    // Floor-to-ceiling sliding wardrobe against left wall
    addBox(0.64, 2.65, 2.6, -5.36, 1.325, -2.15, accentWallMat);
    addBox(0.04, 2.6, 0.06, -5.03, 1.3, -2.15, woodMat);
    // Master bedroom rug
    addBox(2.8, 0.02, 2.0, -3.5, 0.015, -2.6, new THREE.MeshStandardMaterial({ color: 0xe3dbd0, roughness: 1 }), false);

    // ---- 4. KIDS / STUDY ROOM (back-right) ----
    // Single platform bed along right wall
    addBox(1.18, 0.36, 2.05, 4.9, 0.18, -3.15, woodMat);
    addBox(1.22, 0.72, 0.14, 4.9, 0.68, -4.25, fabricSage);
    addBox(1.08, 0.22, 1.9, 4.9, 0.46, -3.15, whiteMat);
    addBox(1.1, 0.24, 0.85, 4.9, 0.48, -2.6, fabricSage);
    addBox(0.55, 0.16, 0.36, 4.9, 0.64, -3.88, fabricClay);
    // Built-in study desk under bright window
    addBox(1.75, 0.06, 0.62, 2.3, 0.75, -4.05, woodMat);
    addBox(0.06, 0.74, 0.58, 1.48, 0.37, -4.05, woodMat);
    addBox(0.06, 0.74, 0.58, 3.12, 0.37, -4.05, woodMat);
    // Floating oak bookshelves
    addBox(1.05, 0.06, 0.26, 3.85, 1.45, -4.25, woodMat);
    addBox(1.05, 0.06, 0.26, 3.85, 1.85, -4.25, woodMat);
    // Study chair
    addBox(0.46, 0.44, 0.46, 2.3, 0.22, -3.45, fabricCream);
    addBox(0.46, 0.42, 0.08, 2.3, 0.62, -3.22, fabricSage);
    // Kids wardrobe against divider wall
    addBox(0.62, 2.6, 2.2, 0.48, 1.3, -2.7, whiteMat);
    addBox(0.04, 1.8, 0.05, 0.8, 1.25, -2.7, woodMat);
    // Playful sage rug + framed art
    addBox(2.3, 0.02, 1.75, 2.65, 0.015, -2.15, new THREE.MeshStandardMaterial({ color: 0xd4dfd6, roughness: 1 }), false);
    addBox(0.55, 0.68, 0.04, 0.12, 1.65, -0.95, fabricClay);
    addBox(0.45, 0.58, 0.04, 5.66, 1.62, -1.3, fabricSage);

    // ---- 5. BALCONY BENCH & PLANTS ----
    addBox(1.85, 0.4, 0.56, -4.65, 0.2, 5.35, woodMat);
    addBox(1.8, 0.1, 0.52, -4.65, 0.45, 5.35, fabricCream);
    [-1.0, -5.3].forEach((px) => {
      const bPot = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.15, 0.34, 14), fabricClay);
      bPot.position.set(px, 0.17, 5.55);
      scene.add(bPot);
      const bLeaf = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), new THREE.MeshStandardMaterial({ color: 0x4b7048, roughness: 0.9 }));
      bLeaf.position.set(px, 0.6, 5.55);
      scene.add(bLeaf);
    });

    // ---- INPUT HANDLING (Keyboard + Mouse Drag + Wheel + Touch) ----
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      stateRef.current.keys.add(e.code);
    };
    const onKeyUp = (e: KeyboardEvent) => {
      stateRef.current.keys.delete(e.code);
    };
    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      renderer.domElement.setPointerCapture(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;

      const s = stateRef.current;
      if (s.viewMode === "walk") {
        s.yaw -= dx * 0.0052;
        s.pitch = Math.max(-0.55, Math.min(0.45, s.pitch - dy * 0.0038));
      } else {
        s.orbitTheta -= dx * 0.0065;
        s.orbitPhi = Math.max(0.28, Math.min(1.25, s.orbitPhi - dy * 0.0055));
      }
    };
    const onPointerUp = () => {
      dragging = false;
    };
    const onWheel = (e: WheelEvent) => {
      const s = stateRef.current;
      if (s.viewMode === "dollhouse") {
        e.preventDefault();
        s.orbitRadius = Math.max(7.5, Math.min(24, s.orbitRadius + e.deltaY * 0.01));
      }
    };
    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("resize", onResize);
    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("pointerup", onPointerUp);
    renderer.domElement.addEventListener("pointercancel", onPointerUp);
    renderer.domElement.addEventListener("wheel", onWheel, { passive: false });

    // Animation Loop
    let rafId = 0;
    let lastTime = performance.now();
    let lastHudSync = 0;

    const animate = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const s = stateRef.current;

      if (s.viewMode === "walk") {
        let forward = s.touchMove.forward;
        let strafe = s.touchMove.strafe;
        let turn = s.touchMove.turn;
        const speed = s.keys.has("ShiftLeft") || s.keys.has("ShiftRight") ? 4.4 : 2.7;

        if (s.keys.has("KeyW") || s.keys.has("ArrowUp")) forward += 1;
        if (s.keys.has("KeyS") || s.keys.has("ArrowDown")) forward -= 1;
        if (s.keys.has("KeyD")) strafe += 1;
        if (s.keys.has("KeyA")) strafe -= 1;
        if (s.keys.has("ArrowLeft") || s.keys.has("KeyQ")) turn += 1;
        if (s.keys.has("ArrowRight") || s.keys.has("KeyE")) turn -= 1;

        s.yaw += turn * 1.9 * dt;

        const dirX = -Math.sin(s.yaw);
        const dirZ = -Math.cos(s.yaw);
        const rightX = Math.cos(s.yaw);
        const rightZ = -Math.sin(s.yaw);

        const moveX = (dirX * forward + rightX * strafe) * speed * dt;
        const moveZ = (dirZ * forward + rightZ * strafe) * speed * dt;

        // Sliding collision check per axis
        if (moveX !== 0 && !collidesWithWall(s.x + moveX, s.z)) {
          s.x += moveX;
        }
        if (moveZ !== 0 && !collidesWithWall(s.x, s.z + moveZ)) {
          s.z += moveZ;
        }

        camera.position.set(s.x, EYE_HEIGHT, s.z);
        camera.rotation.order = "YXZ";
        camera.rotation.y = s.yaw;
        camera.rotation.x = s.pitch;
        camera.rotation.z = 0;
      } else {
        const tx =
          s.orbitRadius * Math.sin(s.orbitPhi) * Math.sin(s.orbitTheta);
        const ty = s.orbitRadius * Math.cos(s.orbitPhi);
        const tz =
          s.orbitRadius * Math.sin(s.orbitPhi) * Math.cos(s.orbitTheta);
        camera.position.set(tx, ty, tz);
        camera.lookAt(0, 0.5, 0.3);
      }

      renderer.render(scene, camera);

      // Sync mini-map marker cleanly at ~15fps (zero main-thread drag)
      if (now - lastHudSync > 65) {
        lastHudSync = now;
        setMinimapPos({ x: s.x, z: s.z, yaw: s.yaw });
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("resize", onResize);
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);
      renderer.domElement.removeEventListener("pointercancel", onPointerUp);
      renderer.domElement.removeEventListener("wheel", onWheel);
      floorTex.dispose();
      deckTex.dispose();
      flutedTex.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglError) {
    return (
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-10 text-center">
        <p className="font-heading text-2xl font-semibold text-[var(--color-text)]">
          3D WebGL is unavailable on this browser
        </p>
        <p className="mt-2 text-sm text-[var(--color-text-muted)]">
          Please try Chrome, Edge, or Safari — or explore our{" "}
          <Link href="/projects" className="underline text-[var(--color-sage)]">
            Before vs After Library
          </Link>
          .
        </p>
      </div>
    );
  }

  // Map world coordinates (-5.8..5.8, -4.5..6.0) onto SVG minimap (0..180, 0..160)
  const mapX = (wx: number) => ((wx + 6.0) / 12.0) * 180;
  const mapY = (wz: number) => ((wz + 4.7) / 10.9) * 160;
  const arrowDeg = (-minimapPos.yaw * 180) / Math.PI;

  return (
    <div className="space-y-4">
      {/* Top Toolbar: Mode Switch + Lighting + Finish Themes */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-md border border-[var(--color-border-strong)] bg-[var(--color-bg)] p-0.5 text-xs font-semibold">
            <button
              type="button"
              onClick={() => switchMode("walk")}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded px-3 py-1.5 transition-colors ${
                viewMode === "walk"
                  ? "bg-[var(--color-sage)] text-[var(--color-bg)]"
                  : "text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
              }`}
            >
              <Footprints className="h-3.5 w-3.5" aria-hidden="true" />
              Walk (1st Person)
            </button>
            <button
              type="button"
              onClick={() => switchMode("dollhouse")}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded px-3 py-1.5 transition-colors ${
                viewMode === "dollhouse"
                  ? "bg-[var(--color-sage)] text-[var(--color-bg)]"
                  : "text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
              }`}
            >
              <Box className="h-3.5 w-3.5" aria-hidden="true" />
              Dollhouse 3D
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMood((m) => (m === "day" ? "evening" : "day"))}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[var(--color-border-strong)] bg-[var(--color-bg)] px-3 py-2 text-xs font-semibold text-[var(--color-text)] hover:bg-[var(--color-surface-muted)]"
          >
            {mood === "day" ? (
              <>
                <Sun className="h-3.5 w-3.5 text-[var(--color-accent-text)]" aria-hidden="true" />
                Daylight
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[var(--color-sage)]" aria-hidden="true" />
                Warm Evening
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => teleportTo(ROOMS[0])}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[var(--color-border-strong)] bg-[var(--color-bg)] px-3 py-2 text-xs font-semibold text-[var(--color-text)] hover:bg-[var(--color-surface-muted)]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset
          </button>
        </div>

        {/* Live Color Theme Switcher */}
        <div className="flex flex-wrap items-center gap-1.5">
          <Palette className="h-3.5 w-3.5 text-[var(--color-text-subtle)]" aria-hidden="true" />
          {FINISH_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => setPresetId(preset.id)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                presetId === preset.id
                  ? "border-[var(--color-sage)] bg-[var(--color-sage)] text-[var(--color-bg)]"
                  : "border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
              }`}
            >
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-full border border-white/60"
                style={{ backgroundColor: preset.swatch }}
              />
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Side-by-Side Layout: 3D Player + Live Mini-Map & Room Jumper */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* 3D WebGL Canvas */}
        <div className="relative overflow-hidden rounded-xl border border-[var(--color-border-strong)] bg-[#ebe5db] lg:col-span-9">
          <div
            ref={mountRef}
            data-cursor="Drag"
            className="h-[440px] w-full cursor-grab active:cursor-grabbing sm:h-[540px] lg:h-[600px]"
          />

          {/* Top-left unobtrusive hint */}
          <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[var(--color-text)]/80 px-3 py-1 text-[11px] font-medium text-[var(--color-bg)] backdrop-blur-xs">
              {viewMode === "walk"
                ? "WASD / Arrows to walk · Drag to look around"
                : "Drag to orbit · Scroll to zoom"}
            </span>
          </div>

          {/* Mobile / Clickable On-Screen Game Pad (Walk Mode) */}
          {viewMode === "walk" && (
            <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-xl bg-[var(--color-text)]/65 p-1.5 backdrop-blur-xs sm:bottom-4 sm:left-4">
              <div className="grid grid-cols-3 gap-1">
                <span />
                <button
                  type="button"
                  aria-label="Walk forward"
                  onPointerDown={() => setTouch("forward", 1)}
                  onPointerUp={() => setTouch("forward", 0)}
                  onPointerLeave={() => setTouch("forward", 0)}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md bg-[var(--color-bg)]/90 text-[var(--color-text)] active:bg-[var(--color-sage)] active:text-[var(--color-bg)]"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <span />
                <button
                  type="button"
                  aria-label="Turn left"
                  onPointerDown={() => setTouch("turn", 1)}
                  onPointerUp={() => setTouch("turn", 0)}
                  onPointerLeave={() => setTouch("turn", 0)}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md bg-[var(--color-bg)]/90 text-[var(--color-text)] active:bg-[var(--color-sage)] active:text-[var(--color-bg)]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Walk backward"
                  onPointerDown={() => setTouch("forward", -1)}
                  onPointerUp={() => setTouch("forward", 0)}
                  onPointerLeave={() => setTouch("forward", 0)}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md bg-[var(--color-bg)]/90 text-[var(--color-text)] active:bg-[var(--color-sage)] active:text-[var(--color-bg)]"
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Turn right"
                  onPointerDown={() => setTouch("turn", -1)}
                  onPointerUp={() => setTouch("turn", 0)}
                  onPointerLeave={() => setTouch("turn", 0)}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md bg-[var(--color-bg)]/90 text-[var(--color-text)] active:bg-[var(--color-sage)] active:text-[var(--color-bg)]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Side-by-Side Live Interactive Floorplan Mini-Map + Room Teleports */}
        <aside className="flex flex-col gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 lg:col-span-3">
          <div className="flex items-center justify-between">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-text)]">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              Live 2BHK Map
            </p>
            <span className="text-[10px] font-medium text-[var(--color-text-subtle)]">
              Tap room to jump
            </span>
          </div>

          <svg
            viewBox="0 0 180 160"
            role="img"
            aria-label="Interactive 2BHK and Kids Room mini-map"
            className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)]"
          >
            {/* Room Zones */}
            <rect
              x={mapX(-5.8)}
              y={mapY(-4.5)}
              width={mapX(0) - mapX(-5.8)}
              height={mapY(0) - mapY(-4.5)}
              fill="#EFE5DE"
              stroke="#C8BFB0"
              strokeWidth="1.2"
              className="cursor-pointer hover:opacity-80"
              onClick={() => teleportTo(ROOMS[2])}
            />
            <rect
              x={mapX(0)}
              y={mapY(-4.5)}
              width={mapX(5.8) - mapX(0)}
              height={mapY(0) - mapY(-4.5)}
              fill="#E3EBE5"
              stroke="#C8BFB0"
              strokeWidth="1.2"
              className="cursor-pointer hover:opacity-80"
              onClick={() => teleportTo(ROOMS[3])}
            />
            <rect
              x={mapX(-5.8)}
              y={mapY(0)}
              width={mapX(0.4) - mapX(-5.8)}
              height={mapY(4.5) - mapY(0)}
              fill="#F7F3EC"
              stroke="#C8BFB0"
              strokeWidth="1.2"
              className="cursor-pointer hover:opacity-80"
              onClick={() => teleportTo(ROOMS[0])}
            />
            <rect
              x={mapX(0.4)}
              y={mapY(0)}
              width={mapX(5.8) - mapX(0.4)}
              height={mapY(4.5) - mapY(0)}
              fill="#EEF0EC"
              stroke="#C8BFB0"
              strokeWidth="1.2"
              className="cursor-pointer hover:opacity-80"
              onClick={() => teleportTo(ROOMS[1])}
            />
            <rect
              x={mapX(-5.8)}
              y={mapY(4.5)}
              width={mapX(0) - mapX(-5.8)}
              height={mapY(6.0) - mapY(4.5)}
              fill="#E6D8C7"
              stroke="#C8BFB0"
              strokeWidth="1.2"
              className="cursor-pointer hover:opacity-80"
              onClick={() => teleportTo(ROOMS[4])}
            />

            {/* Room Labels */}
            <text x={45} y={36} fontSize="8.5" fontWeight="600" fill="#1F1E1C" textAnchor="middle">
              Master Bed
            </text>
            <text x={135} y={36} fontSize="8.5" fontWeight="600" fill="#1F1E1C" textAnchor="middle">
              Kids Room
            </text>
            <text x={49} y={102} fontSize="8.5" fontWeight="600" fill="#1F1E1C" textAnchor="middle">
              Living
            </text>
            <text x={136} y={102} fontSize="8.5" fontWeight="600" fill="#1F1E1C" textAnchor="middle">
              Kitchen
            </text>
            <text x={45} y={145} fontSize="7.5" fontWeight="600" fill="#57524A" textAnchor="middle">
              Balcony
            </text>

            {/* Live Player Direction Arrow */}
            <g
              transform={`translate(${mapX(minimapPos.x)}, ${mapY(minimapPos.z)}) rotate(${arrowDeg})`}
            >
              <polygon points="0,-7 5,5 0,2 -5,5" fill="#2C3E35" />
              <circle cx="0" cy="0" r="2.2" fill="#9E6B4F" />
            </g>
          </svg>

          {/* Teleport Buttons */}
          <div className="space-y-1.5">
            {ROOMS.map((room) => (
              <button
                key={room.id}
                type="button"
                onClick={() => teleportTo(room)}
                className={`flex w-full cursor-pointer items-center justify-between rounded-md border px-3 py-2 text-left text-xs transition-colors ${
                  activeRoom === room.id && viewMode === "walk"
                    ? "border-[var(--color-sage)] bg-[var(--color-sage)] text-[var(--color-bg)]"
                    : "border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] hover:border-[var(--color-border-strong)]"
                }`}
              >
                <span className="font-semibold">{room.label}</span>
                <span
                  className={`text-[10px] ${
                    activeRoom === room.id && viewMode === "walk"
                      ? "text-[var(--color-bg)]/80"
                      : "text-[var(--color-text-subtle)]"
                  }`}
                >
                  {room.tag}
                </span>
              </button>
            ))}
          </div>

          <Link
            href="/estimator"
            className="mt-auto inline-flex items-center justify-center gap-1.5 rounded-md bg-[var(--color-sage)] px-4 py-2.5 text-xs font-semibold text-[var(--color-bg)] hover:bg-[var(--color-sage-hover)]"
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            Price This 2BHK (From ₹5.5 L)
          </Link>
        </aside>
      </div>
    </div>
  );
}
