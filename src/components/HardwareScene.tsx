"use client";

import { motion } from "framer-motion";

// Dibujos de la simulación de cobro. `step`: 0 esperando, 1 baja la mano,
// 2 cobrando, 3 aprobado, 4 viaja el aviso, 5 caja abierta.

const VIEW = "0 -60 320 480";
const SKIN = "#e7e2dc";
const SKIN_LINE = "#9c948a";
const EASE = [0.2, 0.7, 0.2, 1] as const;

function Contactless({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g stroke={color} strokeWidth="2.5" strokeLinecap="round" fill="none">
      <path d={`M${x} ${y - 4}q4 4 0 8`} />
      <path d={`M${x + 6} ${y - 8}q8 8 0 16`} />
      <path d={`M${x + 12} ${y - 12}q12 12 0 24`} />
    </g>
  );
}

function HandWithCard({ step }: { step: number }) {
  const touching = step === 1 || step === 2;
  const waiting = step === 0;

  return (
    <motion.g
      initial={false}
      animate={{ y: touching ? (step === 2 ? 6 : 0) : waiting ? [-92, -78, -92] : -110 }}
      transition={
        waiting
          ? { duration: 3, repeat: Infinity, ease: "easeInOut" }
          : { duration: step === 1 ? 0.9 : 0.6, ease: EASE }
      }
    >
      {/* Manga y puño */}
      <path d="M186 -330H282L246 30H172Z" fill="#262626" stroke="#525252" strokeWidth="2" />
      <rect x="168" y="24" width="84" height="22" rx="6" fill="#fafafa" />
      {/* Yemas que asoman por detrás de la tarjeta */}
      {[118, 138, 158].map((y) => (
        <rect key={y} x={80 + (y - 118) / 8} y={y} width="42" height="18" rx="9" fill={SKIN} stroke={SKIN_LINE} strokeWidth="1.5" />
      ))}
      {/* Dorso de la mano, de la muñeca a la tarjeta */}
      <path
        d="M178 44C160 54 132 64 118 90C108 110 110 130 120 142L204 132C232 120 248 90 244 44Z"
        fill={SKIN}
        stroke={SKIN_LINE}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M134 98C146 82 166 74 190 72" stroke={SKIN_LINE} strokeWidth="1.5" fill="none" strokeLinecap="round" />

      {/* Tarjeta */}
      <g transform="rotate(-7 160 148)">
        <rect x="94" y="106" width="134" height="86" rx="11" fill="url(#card)" stroke="#ffffff" strokeOpacity="0.5" />
        <rect x="108" y="130" width="24" height="18" rx="4" fill="#d4af6a" />
        <path d="M108 139h24M120 130v18" stroke="#8a6d37" strokeWidth="1" />
        <Contactless x={196} y={140} color="#ffffff" />
        <text x="108" y="176" fill="#ffffff" fontSize="10" letterSpacing="2">
          •••• 4821
        </text>
      </g>

      {/* Pulgar por delante */}
      <path
        d="M243 56C250 94 236 122 208 134C196 139 186 148 175 143C164 137 167 123 178 118C192 111 204 102 208 84C212 68 224 52 243 56Z"
        fill={SKIN}
        stroke={SKIN_LINE}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M177 124c-6 2-8 9-4 13 5 3 11 0 13-5z" fill="#f6f3ef" stroke={SKIN_LINE} strokeWidth="1" />
    </motion.g>
  );
}

export function Terminal({ step }: { step: number }) {
  const approved = step >= 3;

  return (
    <svg viewBox={VIEW} className="h-auto w-full" aria-hidden="true">
      <defs>
        <linearGradient id="card" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#525252" />
          <stop offset="1" stopColor="#0a0a0a" />
        </linearGradient>
      </defs>

      <ellipse cx="160" cy="408" rx="110" ry="10" fill="#ffffff" opacity="0.07" />
      <rect x="82" y="178" width="156" height="228" rx="26" fill="#1c1c1c" stroke="#6b6b6b" strokeWidth="2" />

      <motion.rect
        x="98"
        y="198"
        width="124"
        height="90"
        rx="12"
        animate={{ fill: approved ? "#ffffff" : "#000000" }}
        stroke="#404040"
      />
      {approved ? (
        <g>
          <motion.path
            d="M145 226l11 11 21-22"
            fill="none"
            stroke="#000000"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.4 }}
          />
          <text x="160" y="268" textAnchor="middle" fill="#000000" fontSize="14" fontWeight="700">
            Aprobado
          </text>
        </g>
      ) : (
        <g textAnchor="middle" fill="#ffffff">
          <text x="160" y="240" fontSize="26" fontWeight="800">
            12,50 €
          </text>
          <text x="160" y="266" fontSize="11" opacity="0.65">
            {step === 2 ? "Cobrando…" : "Acerca la tarjeta"}
          </text>
        </g>
      )}

      {[0, 1, 2].map((row) =>
        [0, 1, 2].map((col) => (
          <rect key={`${row}-${col}`} x={104 + col * 40} y={304 + row * 24} width="32" height="16" rx="6" fill="#3a3a3a" />
        )),
      )}
      <rect x="104" y="378" width="52" height="16" rx="6" fill="#737373" />
      <rect x="164" y="378" width="52" height="16" rx="6" fill="#ffffff" />

      {/* Ondas del pago sin contacto */}
      {step === 2 &&
        [0, 1, 2].map((i) => (
          <motion.circle
            key={i}
            cx="160"
            cy="182"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2"
            initial={{ r: 20, opacity: 0.8 }}
            animate={{ r: 130, opacity: 0 }}
            transition={{ duration: 1.1, delay: i * 0.25, repeat: Infinity }}
          />
        ))}

      <HandWithCard step={step} />
    </svg>
  );
}

export function CashRegister({ step }: { step: number }) {
  const open = step >= 5;

  return (
    <svg viewBox={VIEW} className="h-auto w-full" aria-hidden="true">
      <defs>
        <clipPath id="ticket-slot">
          <rect x="30" y="-60" width="100" height="282" />
        </clipPath>
      </defs>

      <ellipse cx="160" cy="408" rx="140" ry="10" fill="#ffffff" opacity="0.07" />

      {/* Ticket que sale de la impresora */}
      <g clipPath="url(#ticket-slot)">
        <motion.g initial={false} animate={{ y: open ? 0 : 100 }} transition={{ duration: 1, delay: open ? 0.35 : 0 }}>
          <path d="M52 130l7 6 7-6 7 6 7-6 7 6 7-6 6 6V226H52Z" fill="#fafafa" />
          {[150, 164, 178, 192].map((y, i) => (
            <rect key={y} x="60" y={y} width={i % 2 ? 26 : 38} height="4" rx="2" fill="#a3a3a3" />
          ))}
          <rect x="60" y="208" width="38" height="7" rx="2" fill="#171717" />
        </motion.g>
      </g>
      <rect x="42" y="222" width="74" height="54" rx="10" fill="#262626" stroke="#6b6b6b" strokeWidth="2" />
      <rect x="50" y="220" width="58" height="6" rx="3" fill="#000000" />

      {/* Pantalla */}
      <rect x="182" y="214" width="20" height="56" fill="#2e2e2e" />
      <rect x="132" y="112" width="152" height="108" rx="14" fill="#1c1c1c" stroke="#6b6b6b" strokeWidth="2" />
      <motion.rect x="142" y="122" width="132" height="88" rx="8" animate={{ fill: open ? "#ffffff" : "#000000" }} />
      <g textAnchor="middle" fill={open ? "#000000" : "#ffffff"}>
        <text x="208" y="166" fontSize={open ? 24 : 18} fontWeight="800">
          {open ? "+12,50 €" : "Caja"}
        </text>
        <text x="208" y="190" fontSize="11" opacity="0.65">
          {open ? "Venta apuntada" : "Esperando cobro"}
        </text>
      </g>

      {/* Mueble */}
      <path d="M62 266H258L282 298H38Z" fill="#2e2e2e" stroke="#6b6b6b" strokeWidth="2" />
      <rect x="38" y="298" width="244" height="62" fill="#050505" stroke="#6b6b6b" strokeWidth="2" />

      {/* Interior del cajón, visible al abrirse */}
      <motion.g
        initial={false}
        animate={{ scaleY: open ? 1 : 0, opacity: open ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 170, damping: 16 }}
        style={{ originY: 0 }}
      >
        <path d="M46 302H274L282 354H38Z" fill="#3f3f3f" />
        {[58, 104, 150].map((x, i) => (
          <g key={x}>
            <rect x={x} y="310" width="38" height="34" rx="3" fill={["#d9f0d0", "#d6e4f5", "#f5e1c8"][i]} />
            <circle cx={x + 19} cy="327" r="8" fill="none" stroke="#525252" strokeWidth="1.5" />
          </g>
        ))}
        {[
          [212, 316],
          [236, 320],
          [258, 316],
          [224, 338],
          [250, 340],
        ].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="9" fill="#d4af6a" stroke="#8a6d37" strokeWidth="1.5" />
        ))}
      </motion.g>

      {/* Frente del cajón */}
      <motion.g
        initial={false}
        animate={{ y: open ? 52 : 0 }}
        transition={{ type: "spring", stiffness: 170, damping: 16 }}
      >
        <rect x="34" y="298" width="252" height="62" rx="8" fill="#262626" stroke="#8a8a8a" strokeWidth="2" />
        <rect x="132" y="323" width="56" height="10" rx="5" fill="#0a0a0a" />
        <circle cx="258" cy="328" r="6" fill="#0a0a0a" stroke="#8a8a8a" />
      </motion.g>
    </svg>
  );
}
