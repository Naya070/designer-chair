'use client';
import { useEffect, useMemo, useRef } from 'react';
import { ContactShadows, useGLTF } from '@react-three/drei';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import * as THREE from 'three';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const GROUP_POSITION: [number, number, number] = [0, 20, 0];
const MODEL_ROTATION: [number, number, number] = [-0.8, 1.2, 1.2];

export function ChairModel() {
  const groupRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF('/models/chair.glb');

  useEffect(() => {
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }, [scene]);

  const shadowConfig = useMemo(() => {
    scene.updateMatrixWorld(true);
    const inverseSceneWorld = scene.matrixWorld.clone().invert();
    const sceneTargetMatrix = new THREE.Matrix4().compose(
      scene.position,
      new THREE.Quaternion().setFromEuler(new THREE.Euler(...MODEL_ROTATION)),
      scene.scale
    );
    const box = new THREE.Box3();
    const meshBox = new THREE.Box3();
    const toGroup = new THREE.Matrix4();

    scene.traverse((child) => {
      const mesh = child as THREE.Mesh;
      if (mesh.isMesh && mesh.geometry) {
        mesh.geometry.computeBoundingBox();
        if (mesh.geometry.boundingBox) {
          meshBox.copy(mesh.geometry.boundingBox);
          toGroup.copy(sceneTargetMatrix).multiply(inverseSceneWorld).multiply(mesh.matrixWorld);
          meshBox.applyMatrix4(toGroup);
          box.union(meshBox);
        }
      }
    });

    if (box.isEmpty()) {
      box.setFromObject(scene);
    }

    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z) || 10;
    const yMargin = Math.max(size.y * 0.01, 0.01);

    return {
      localPosition: [center.x, box.min.y - yMargin, center.z] as [number, number, number],
      scale: maxDim * 2,
      far: maxDim * 1.8,
    };
  }, [scene]);

  useGSAP(() => {
    if (!groupRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#scroll-container',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
      },
    });

    tl.to(groupRef.current.rotation, { y: Math.PI * 1.8, x: 0, z: -0.6 }, 0)
      .to(groupRef.current.position, { y: 0, x: 0, z: 0 }, 0)

      .to(groupRef.current.rotation, { y: 0, x: 0, z: 0 }, 1)
      .to(groupRef.current.position, { y: 0, x: 100, z: 100 }, 1)

      .to(groupRef.current.rotation, { y: Math.PI * 2, x: 0, z: 0 }, 2)
      .to(groupRef.current.position, { y: 0, x: 0, z: 0 }, 2);

    ScrollTrigger.refresh();
  });

  return (
    <>
      <group ref={groupRef} position={GROUP_POSITION}>
        <primitive object={scene} rotation={MODEL_ROTATION} />
      </group>
      <ContactShadows
        position={shadowConfig.localPosition}
        opacity={0.35}
        scale={shadowConfig.scale}
        blur={2}
        far={shadowConfig.far}
        resolution={512}
        color="#000"
      />
    </>
  );
}
