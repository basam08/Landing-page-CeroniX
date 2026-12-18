// Etiqueta que solo se ve en la revisión local (NEXT_PUBLIC_VER_BORRADORES=true).
export default function Borrador({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-4 inline-flex rounded-full border border-dashed border-amber-500 bg-amber-50 px-3 py-1 text-xs font-bold tracking-wide text-amber-800">
      BORRADOR · {children}
    </p>
  );
}
