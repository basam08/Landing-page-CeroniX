"use client";

import { ContactShadows, Environment, Lightformer, RoundedBox } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";

export type Quien = "empleo" | "resenas" | "los-dos";
type Puntero = RefObject<{ x: number; y: number }>;

const ORO = "#f5b62e";
const TONOS = {
  negro: { cuerpo: "#3f3f43", junta: "#77777a", visor: "#000000" },
  blanco: { cuerpo: "#ffffff", junta: "#c9c9c9", visor: "#0a0a0a" },
};

function estrella() {
  const s = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? 0.075 : 0.17;
    const a = Math.PI / 2 + (i * Math.PI) / 5;
    if (i) s.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    else s.moveTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  s.closePath();
  return new THREE.ExtrudeGeometry(s, { depth: 0.04, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 3 });
}

function Curriculum() {
  return (
    <group>
      <RoundedBox args={[0.86, 1.14, 0.035]} radius={0.017} smoothness={3}>
        <meshStandardMaterial color="#ffffff" roughness={0.6} />
      </RoundedBox>
      <mesh position={[-0.24, 0.36, 0.022]}>
        <circleGeometry args={[0.11, 32]} />
        <meshBasicMaterial color="#161616" />
      </mesh>
      {[
        [0.12, 0.4, 0.42, 0.055, "#161616"],
        [0.06, 0.31, 0.3, 0.035, "#a3a3a3"],
        [0, 0.12, 0.64, 0.035, "#c4c4c4"],
        [0, 0.03, 0.64, 0.035, "#c4c4c4"],
        [-0.08, -0.06, 0.48, 0.035, "#c4c4c4"],
        [-0.14, -0.22, 0.36, 0.05, "#161616"],
        [0, -0.33, 0.64, 0.035, "#c4c4c4"],
        [-0.05, -0.42, 0.54, 0.035, "#c4c4c4"],
      ].map(([x, y, w, h, c]) => (
        <mesh key={`${y}`} position={[x as number, y as number, 0.022]}>
          <planeGeometry args={[w as number, h as number]} />
          <meshBasicMaterial color={c as string} />
        </mesh>
      ))}
    </group>
  );
}

function Estrellas({ quieto }: { quieto: boolean }) {
  const geo = useMemo(() => estrella(), []);
  const grupo = useRef<THREE.Group>(null);
  useEffect(() => () => geo.dispose(), [geo]);

  // Una ola suave: cada estrella crece un poco detrás de la anterior
  useFrame(({ clock }) => {
    if (quieto) return;
    grupo.current?.children.forEach((e, i) => {
      const ola = Math.max(0, Math.sin(clock.elapsedTime * 1.6 - i * 0.45));
      e.scale.setScalar(1 + ola * 0.18);
      e.rotation.y = ola * 0.5;
    });
  });

  return (
    <group ref={grupo}>
      {[-2, -1, 0, 1, 2].map((i) => (
        <mesh key={i} geometry={geo} position={[i * 0.44, -(i * i) * 0.055, 0]}>
          <meshStandardMaterial color={ORO} metalness={0.1} roughness={0.35} />
        </mesh>
      ))}
    </group>
  );
}

type Punto = [number, number, number];

// Brazo que va del hombro a la mano, con su articulación
function Brazo({ hombro, mano, color, junta }: { hombro: Punto; mano: Punto; color: string; junta: string }) {
  const a = new THREE.Vector3(...hombro);
  const b = new THREE.Vector3(...mano);
  const rumbo = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
  return (
    <group>
      <mesh position={a}>
        <sphereGeometry args={[0.19, 32, 24]} />
        <meshStandardMaterial color={junta} metalness={0.6} roughness={0.35} />
      </mesh>
      <mesh position={a.clone().lerp(b, 0.55)} quaternion={rumbo}>
        <capsuleGeometry args={[0.15, a.distanceTo(b) * 0.75, 12, 28]} />
        <meshPhysicalMaterial color={color} roughness={0.32} clearcoat={0.8} clearcoatRoughness={0.2} />
      </mesh>
    </group>
  );
}

function Robot({ tipo, x, y, giro, quieto, puntero }: { tipo: "empleo" | "resenas"; x: number; y: number; giro: number; quieto: boolean; puntero: Puntero }) {
  const todo = useRef<THREE.Group>(null);
  const cabeza = useRef<THREE.Group>(null);
  const ojos = useRef<THREE.Group>(null);
  const brazo = useRef<THREE.Group>(null);
  const empleo = tipo === "empleo";
  const tono = empleo ? TONOS.negro : TONOS.blanco;
  const fase = empleo ? 0 : 1.7;

  useFrame(({ clock }, dt) => {
    if (quieto || !todo.current || !cabeza.current || !ojos.current || !brazo.current) return;
    const t = clock.elapsedTime + fase;
    const d = Math.min(dt, 0.05);
    todo.current.position.y = Math.sin(t * 1.3) * 0.06;
    // La cabeza sigue al ratón, sin girarse más de lo natural
    cabeza.current.rotation.y = THREE.MathUtils.damp(cabeza.current.rotation.y, puntero.current.x * 0.4 - giro * 0.5, 4, d);
    cabeza.current.rotation.x = THREE.MathUtils.damp(cabeza.current.rotation.x, puntero.current.y * 0.22, 4, d);
    ojos.current.scale.y = t % 4.2 < 0.13 ? 0.12 : 1;
    brazo.current.rotation.z = empleo ? Math.sin(t * 1.3 + 0.6) * 0.02 : Math.sin(t * 2.4) * 0.09;
  });

  const piel = <meshPhysicalMaterial color={tono.cuerpo} roughness={0.32} clearcoat={0.8} clearcoatRoughness={0.2} />;
  const junta = <meshStandardMaterial color={tono.junta} metalness={0.7} roughness={0.35} />;

  return (
    <group position={[x, y, 0]} rotation={[0, giro, 0]}>
      <group ref={todo}>
        <group ref={cabeza} position={[0, 0.95, 0]}>
          <RoundedBox args={[1.72, 1.24, 1.2]} radius={0.42} smoothness={8}>
            {piel}
          </RoundedBox>
          <RoundedBox args={[1.4, 0.84, 0.3]} radius={0.14} smoothness={6} position={[0, 0, 0.49]}>
            <meshPhysicalMaterial color={tono.visor} roughness={0.12} clearcoat={1} />
          </RoundedBox>
          <group ref={ojos} position={[0, 0.02, 0.65]}>
            {[-0.27, 0.27].map((ox) => (
              <mesh key={ox} position={[ox, 0, 0]}>
                <capsuleGeometry args={[0.075, 0.13, 8, 20]} />
                <meshBasicMaterial color="#ffffff" toneMapped={false} />
              </mesh>
            ))}
          </group>
          {[-0.89, 0.89].map((ox) => (
            <mesh key={ox} position={[ox, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.24, 0.24, 0.14, 40]} />
              {junta}
            </mesh>
          ))}
        </group>

        <mesh position={[0, 0.25, 0]}>
          <cylinderGeometry args={[0.24, 0.3, 0.26, 40]} />
          {junta}
        </mesh>
        <RoundedBox args={[1.32, 1.24, 0.98]} radius={0.44} smoothness={8} position={[0, -0.45, 0]}>
          {piel}
        </RoundedBox>

        {empleo ? (
          <group ref={brazo}>
            <Brazo hombro={[-0.68, -0.2, 0.05]} mano={[-0.5, -0.62, 0.72]} color={tono.cuerpo} junta={tono.junta} />
            <Brazo hombro={[0.68, -0.2, 0.05]} mano={[0.5, -0.62, 0.72]} color={tono.cuerpo} junta={tono.junta} />
            <group position={[0, -0.5, 0.86]} rotation={[-0.2, 0, 0.03]} scale={0.92}>
              <Curriculum />
            </group>
          </group>
        ) : (
          <>
            <Brazo hombro={[-0.68, -0.2, 0.05]} mano={[-0.92, -0.85, 0.2]} color={tono.cuerpo} junta={tono.junta} />
            <group position={[0.68, -0.2, 0.05]}>
              <group ref={brazo}>
                <Brazo hombro={[0, 0, 0]} mano={[0.42, 0.56, 0.22]} color={tono.cuerpo} junta={tono.junta} />
              </group>
            </group>
          </>
        )}
        {!empleo && (
          <group position={[0, 1.98, 0.1]}>
            <Estrellas quieto={quieto} />
          </group>
        )}
      </group>
    </group>
  );
}

export default function RobotModelos({ quien, quieto, activo }: { quien: Quien; quieto: boolean; activo: boolean }) {
  const puntero = useRef({ x: 0, y: 0 });
  const dos = quien === "los-dos";
  const alto = dos ? -0.35 : quien === "resenas" ? -0.45 : -0.2;

  useEffect(() => {
    if (quieto) return;
    const mover = (e: PointerEvent) => {
      puntero.current = { x: (e.clientX / window.innerWidth) * 2 - 1, y: (e.clientY / window.innerHeight) * 2 - 1 };
    };
    window.addEventListener("pointermove", mover, { passive: true });
    return () => window.removeEventListener("pointermove", mover);
  }, [quieto]);

  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0.6, dos ? 9.2 : 6.6], fov: 32 }} frameloop={quieto ? "demand" : activo ? "always" : "never"} gl={{ antialias: true, alpha: true, toneMapping: THREE.NeutralToneMapping }}>
      <ambientLight intensity={0.9} />
      <directionalLight position={[3, 5, 5]} intensity={1.8} />
      {/* Luces de estudio dibujadas aquí mismo: no se descarga ninguna imagen */}
      <Environment resolution={128} frames={1}>
        <Lightformer intensity={2.4} position={[0, 4, 3]} scale={[6, 2, 1]} />
        <Lightformer intensity={1.6} position={[-5, 1, 2]} rotation-y={Math.PI / 2} scale={[4, 3, 1]} />
        <Lightformer intensity={2} position={[5, 1, 1]} rotation-y={-Math.PI / 2} scale={[4, 1.2, 1]} />
      </Environment>
      {quien !== "resenas" && <Robot tipo="empleo" x={dos ? -1.38 : 0} y={alto} giro={dos ? 0.22 : -0.18} quieto={quieto} puntero={puntero} />}
      {quien !== "empleo" && <Robot tipo="resenas" x={dos ? 1.08 : 0} y={alto} giro={dos ? -0.28 : -0.18} quieto={quieto} puntero={puntero} />}
      {quien !== "resenas" && <ContactShadows position={[0, alto - 1.25, 0]} opacity={0.3} scale={9} blur={2.4} far={2} frames={1} />}
    </Canvas>
  );
}
