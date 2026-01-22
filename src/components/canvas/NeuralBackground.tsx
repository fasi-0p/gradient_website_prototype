"use client";
import React, { useEffect, useRef } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';
import * as THREE from 'three';

// --- SHADERS ---
const particleVertexShader = `
  attribute float size;
  attribute float rotation;
  attribute vec3 customColor;
  varying vec3 vColor;
  varying float vRotation;
  varying float vAlpha;
  void main() {
    vColor = customColor;
    vRotation = rotation;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    
    // Scale particle size by distance
    gl_PointSize = size * (400.0 / -mvPosition.z);
    
    gl_Position = projectionMatrix * mvPosition;

    // Fog/Depth logic: Fade out particles further than 180 units
    float depth = -mvPosition.z;
    vAlpha = smoothstep(180.0, 80.0, depth); 
  }
`;

const particleFragmentShader = `
  uniform sampler2D map;
  varying vec3 vColor;
  varying float vRotation;
  varying float vAlpha;
  void main() {
    // Rotate texture coordinates
    float c = cos(vRotation);
    float s = sin(vRotation);
    vec2 rotatedUV = vec2(
      (gl_PointCoord.x - 0.5) * c - (gl_PointCoord.y - 0.5) * s + 0.5,
      (gl_PointCoord.x - 0.5) * s + (gl_PointCoord.y - 0.5) * c + 0.5
    );
    
    vec4 texColor = texture2D(map, rotatedUV);
    
    // Discard pixels with low alpha to maintain shape sharpness
    if (texColor.a < 0.2) discard;
    
    gl_FragColor = vec4(vColor, texColor.a * vAlpha * 0.9); 
  }
`;

export const NeuralBackground = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const scrollRotation = useTransform(scrollY, [0, 5000], [0, 2]); 

  useEffect(() => {
    if (!mountRef.current) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x030305, 0.002);
    
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 30;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    // --- TEXTURE ---
    const createTechTexture = (): THREE.Texture => {
        const canvas = document.createElement('canvas');
        canvas.width = 128;
        canvas.height = 128;
        const ctx = canvas.getContext('2d');
        if (!ctx) return new THREE.CanvasTexture(canvas);
        
        // Draw sharp filled triangle
        ctx.beginPath();
        ctx.moveTo(64, 10);
        ctx.lineTo(118, 110);
        ctx.lineTo(10, 110);
        ctx.closePath();
        
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
        
        const texture = new THREE.CanvasTexture(canvas);
        return texture;
    };

    // --- PARTICLES ---
    const particleCount = 5400;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    const rotations = new Float32Array(particleCount);
    const targetZOffsets = new Float32Array(particleCount); 
    
    const color1 = new THREE.Color("#8B5CF6");
    const color2 = new THREE.Color("#06B6D4");
    const colorWhite = new THREE.Color("#FFFFFF");

    for (let i = 0; i < particleCount; i++) {
      const r = 35 + Math.random() * 30;
      const theta = 2 * Math.PI * Math.random();
      const phi = Math.acos(2 * Math.random() - 1);
      
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
      
      targetZOffsets[i] = (Math.random() - 0.5) * 20; 

      const mixedColor = color1.clone().lerp(color2, Math.random());
      mixedColor.lerp(colorWhite, 0.1); 
      
      colors[i * 3] = mixedColor.r;
      colors[i * 3 + 1] = mixedColor.g;
      colors[i * 3 + 2] = mixedColor.b;

      sizes[i] = 0.3 + Math.random() * 0.5; 
      rotations[i] = Math.random() * 2 * Math.PI;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('customColor', new THREE.BufferAttribute(colors, 3)); 
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('rotation', new THREE.BufferAttribute(rotations, 1));

    const material = new THREE.ShaderMaterial({
      uniforms: {
        map: { value: createTechTexture() },
      },
      vertexShader: particleVertexShader,
      fragmentShader: particleFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // --- CORE ---
    const sphereGeo = new THREE.IcosahedronGeometry(10, 1);
    const wireframeMaterial = new THREE.MeshBasicMaterial({ 
        color: 0x8B5CF6, 
        wireframe: true, 
        transparent: true, 
        opacity: 0.05 
    });
    const sphere = new THREE.Mesh(sphereGeo, wireframeMaterial);
    scene.add(sphere);

    // --- ANIMATION LOOP ---
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX - window.innerWidth / 2) * 0.0005;
      mouseY = (event.clientY - window.innerHeight / 2) * 0.0005;
    };
    document.addEventListener('mousemove', handleMouseMove);

    const clock = new THREE.Clock();
    let frameId: number;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      targetX = mouseX * 2;
      targetY = mouseY * 2;
      
      const currentScroll = window.scrollY;
      const warpStart = 3500;
      const warpEnd = 5500; 
      
      const isWarping = currentScroll > warpStart && currentScroll < warpEnd;
      const isOutro = currentScroll >= warpEnd;

      const posAttribute = particles.geometry.attributes.position;
      const colorAttribute = particles.geometry.attributes.customColor;
      
      if (isOutro) {
          particles.rotation.z += 0.002;
          camera.position.z += (50 - camera.position.z) * 0.05;
          
          for (let i = 0; i < particleCount; i++) {
             const x = posAttribute.getX(i);
             const y = posAttribute.getY(i);
             const angle = Math.atan2(y, x);
             const targetColor = new THREE.Color().copy(color1).lerp(color2, (Math.sin(angle * 3 + elapsedTime) + 1) / 2);
             
             const r = colorAttribute.getX(i);
             const g = colorAttribute.getY(i);
             const b = colorAttribute.getZ(i);
             const current = new THREE.Color(r, g, b);
             current.lerp(targetColor, 0.05);
             colorAttribute.setXYZ(i, current.r, current.g, current.b);

             let z = posAttribute.getZ(i);
             z += (targetZOffsets[i] - z) * 0.03; 
             posAttribute.setZ(i, z);
          }
          colorAttribute.needsUpdate = true;
          posAttribute.needsUpdate = true;
          sphere.material.opacity = 0.1;
          sphere.scale.setScalar(1 + Math.sin(elapsedTime * 2) * 0.1);
          sphere.material.color.setHex(0x06B6D4);

      } else if (isWarping) {
        const speed = 0.5 + ((currentScroll - warpStart) * 0.001) * 0.8;
        particles.rotation.z += speed * 0.02;
        
        const targetCamZ = Math.max(5, 30 - ((currentScroll - warpStart) * 0.001) * 15);
        camera.position.z += (targetCamZ - camera.position.z) * 0.1;

        for (let i = 0; i < particleCount; i++) {
             let z = posAttribute.getZ(i);
             z += speed * 3; 
             if (z > camera.position.z + 10) z = -180; 
             posAttribute.setZ(i, z);
             colorAttribute.setXYZ(i, 1, 1, 1);
        }
        posAttribute.needsUpdate = true;
        colorAttribute.needsUpdate = true;
        sphere.material.opacity = 0;

      } else {
        particles.rotation.y += 0.05 * (targetX - particles.rotation.y);
        particles.rotation.x += 0.05 * (targetY - particles.rotation.x);
        particles.rotation.y += 0.001;
        camera.position.z += (30 - camera.position.z) * 0.05;
        sphere.rotation.y -= 0.002;
        sphere.scale.setScalar(1 + Math.sin(elapsedTime * 0.8) * 0.02);
        sphere.material.opacity = 0.03;
      }

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('mousemove', handleMouseMove);
      if (mountRef.current) mountRef.current.removeChild(renderer.domElement);
      geometry.dispose();
      material.dispose();
    };
  }, []); // Removed scrollY from dependencies to prevent re-instantiation

  return (
    <motion.div 
        ref={mountRef} 
        style={{ rotateY: scrollRotation, position: 'fixed', top: 0, left: 0, width: '100%', height: '100%' }}
        className="fixed inset-0 z-0 pointer-events-none" 
    />
  );
};