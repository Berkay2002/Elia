/** Metres to drawing units. The drawing is to scale: 1 metre is 50 units both ways. */
const m = (metres: number) => metres * 50;
const ground = 250;
const wall = m(2.6);
const near = wall + m(3.6);
const limit = near + m(3.1);
const boundary = limit + m(4.5);

const label = "fill-ink text-[23px] font-semibold sm:text-[17px]";
const note = "fill-stone-600 text-[23px] sm:text-[15px]";

function Measure({ from, to, y, text }: { from: number; to: number; y: number; text: string }) {
  return (
    <g>
      <path d={`M${from} ${y}H${to}M${from} ${y - 7}v14M${to} ${y - 7}v14`} className="fill-none stroke-ink" strokeWidth="1.5" />
      <text x={(from + to) / 2} y={y + 30} textAnchor="middle" className={label}>{text}</text>
    </g>
  );
}

/** How high a deck or a fence may be without a building permit, seen from the side. The numbers are in the text below it. */
export function PermitDrawing() {
  return (
    <figure className="mt-6 mb-8">
      <svg viewBox={`0 40 ${boundary + 14} 260`} role="img" aria-label="Tomten från sidan: högst 1,8 meter inom 3,6 meter från huset, högst 1,2 meter längre bort och 4,5 meter till tomtgränsen." className="w-full">
        <path d={`M0 ${ground}V56L${wall} 95V${ground}Z`} className="fill-stone-200" />
        <path d={`M0 44L${wall + 26} 91V103L0 56Z`} className="fill-stone-500" />
        <rect x="30" y={ground - m(2.1)} width={m(0.9)} height={m(2.1)} className="fill-stone-50" />

        <rect x={wall} y={ground - m(1.8)} width={near - wall} height={m(1.8)} className="fill-[#896036]/25" />
        <rect x={near} y={ground - m(1.2)} width={limit - near} height={m(1.2)} className="fill-[#896036]/25" />
        <path d={`M${wall} ${ground - m(1.8)}H${near}V${ground - m(1.2)}H${limit}`} className="fill-none stroke-[#896036]" strokeWidth="3" />
        <path d={`M${limit} ${ground - m(1.2)}H${boundary}`} className="fill-none stroke-[#896036]" strokeWidth="2" strokeDasharray="6 6" />

        <text x={(wall + near) / 2} y={ground - m(1.8) / 2 + 7} textAnchor="middle" className={label}>högst 1,8 m</text>
        <text x={(near + limit) / 2} y={ground - m(1.2) / 2 + 7} textAnchor="middle" className={label}>högst 1,2 m</text>
        <text x={(limit + boundary) / 2} y={ground - m(1.2) - 40} textAnchor="middle" className={note}>
          <tspan>Om grannen</tspan><tspan x={(limit + boundary) / 2} dy="26">säger ja skriftligt</tspan>
        </text>

        <path d={`M0 ${ground}H${boundary + 14}`} className="stroke-ink" strokeWidth="2" />
        <path d={`M${boundary} ${ground}V120`} className="stroke-ink" strokeWidth="2" strokeDasharray="10 5 2 5" />
        <text x={boundary} y="106" textAnchor="end" className={note}>Tomtgräns</text>
        <Measure from={wall} to={near} y={ground + 14} text="3,6 m" />
        <Measure from={limit} to={boundary} y={ground + 14} text="4,5 m" />
      </svg>
      <figcaption className="mt-3 text-sm text-stone-600">Altan och plank utan bygglov, sett från sidan. Ritningen är skalenlig.</figcaption>
    </figure>
  );
}
