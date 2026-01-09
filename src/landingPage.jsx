import React, { useRef, useEffect } from "react";
import * as THREE from "three";
import vertexShader from "./shaders/vertex.glsl";
import fragmentShader from "./shaders/fragment.glsl";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const ThreeIcosahedron = () => {
  const mountRef = useRef();

  useEffect(() => {
    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      mountRef.current.clientWidth / mountRef.current.clientHeight,
      0.1,
      100
    );
    camera.position.z = 3;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(
      mountRef.current.clientWidth,
      mountRef.current.clientHeight
    );
    mountRef.current.appendChild(renderer.domElement);

    // Handle resizing
    const handleResize = () => {
      if (!mountRef.current) return;
      const width = mountRef.current.clientWidth;
      const height = mountRef.current.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener("resize", handleResize);

    // Geometry and material
    const geometry = new THREE.IcosahedronGeometry(2, 50, 50);
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uColorChange: { value: 0 },
      },
    });

    const sphere = new THREE.Mesh(geometry, material);
    sphere.position.y = -2.4;
    scene.add(sphere);

    var tl = gsap.timeline({
      scrollTrigger: {
        trigger: mountRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 2,
      },
    });

    tl.to(
      sphere.position,
      {
        y: 0,
        z: -2,
        ease: "power2.inOut",
      },
      "<"
    ).to(
      material.uniforms.uColorChange,
      {
        value: 1,
        ease: "power2.inOut",
      },
      "<"
    )
      .to(".landing h1", {
        opacity: 0,
      }, 
      "<")
      .to(".landing p", {
        opacity: 1,
      }, 
        );


    const clock = new THREE.Clock();
    // Animation loop
    const animate = () => {
      renderer.render(scene, camera);
      material.uniforms.uTime.value = clock.getElapsedTime();
      requestAnimationFrame(animate);
    };
    animate();

    // Cleanup
    return () => {
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="w-screen h-screen overflow-hidden z-[-1] sticky top-0 left-0 pointer-events-none"
    />
  );
};

export default ThreeIcosahedron;
