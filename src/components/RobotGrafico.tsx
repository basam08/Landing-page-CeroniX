"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import type { Quien } from "./three/RobotModelos";

const RobotModelos = dynamic(() => import("./three/RobotModelos"), { ssr: false });

// Si el navegador no puede con el 3D, la página sigue igual pero sin dibujo
class SinRomper extends Component<{ children: ReactNode }, { fallo: boolean }> {
  state = { fallo: false };
  static getDerivedStateFromError() {
    return { fallo: true };
  }
  render() {
    return this.state.fallo ? null : this.props.children;
  }
}

// Se carga al acercarse a la pantalla y se para al salir de ella.
export default function RobotGrafico({ quien, className = "" }: { quien: Quien; className?: string }) {
  const caja = useRef<HTMLDivElement>(null);
  const quieto = usePrefersReducedMotion();
  const [cerca, setCerca] = useState(false);
  const [cargado, setCargado] = useState(false);

  useEffect(() => {
    if (!caja.current) return;
    const ojo = new IntersectionObserver(
      ([e]) => {
        setCerca(e.isIntersecting);
        if (e.isIntersecting) setCargado(true);
      },
      { rootMargin: "200px" },
    );
    ojo.observe(caja.current);
    return () => ojo.disconnect();
  }, []);

  return (
    <div ref={caja} aria-hidden="true" className={`pointer-events-none ${className}`}>
      {cargado && (
        <SinRomper>
          <RobotModelos quien={quien} quieto={quieto} activo={cerca} />
        </SinRomper>
      )}
    </div>
  );
}
