// The card is a link, so it only needs a legible overview of the area.
export function AreaPreview() {
  return (
    <svg viewBox="0 0 300 160" fill="none"
      className="absolute inset-x-0 top-[54%] h-40 w-full -translate-y-1/2 mask-y-from-85% lg:top-21 lg:translate-y-0">
      <defs>
        <pattern id="area-grid" width="18" height="18" patternUnits="userSpaceOnUse">
          <path d="M18 0H0V18" stroke="#607871" strokeOpacity=".14" />
        </pattern>
      </defs>
      <path fill="url(#area-grid)" d="M0 0H300V160H0Z" />
      <g stroke="#aac7cf" strokeWidth="5" strokeLinecap="round" opacity=".55">
        <path d="M-5 35l23 5 12-6 28 8 15-7 32 12 14-9 13 3 17-11 38-3 15-9 17 2 35-16 51 9" />
        <path d="M179 29l22 10 14-3 9 10 21-4 18 12 28-14 17 2M302 70l-22 8-20-4-32 19-9 17-23 23-5 27" />
      </g>
      <path d="M91 96L127 29 183 49 216 85 155 132Z" stroke="#53766c" strokeWidth="1.5" strokeDasharray="4 4" />
      {[
        { name: "Stockholm", x: 127, y: 29, left: true },
        { name: "Nacka", x: 183, y: 49 },
        { name: "Tyresö", x: 216, y: 85 },
        { name: "Haninge", x: 155, y: 132, left: true },
        { name: "Huddinge", x: 91, y: 96, left: true },
      ].map(({ name, x, y, left }) => (
        <g key={name} transform={`translate(${x} ${y})`}>
          <circle r="9" fill="#46695e" opacity=".18" />
          <circle r="5" fill="#234439" stroke="white" strokeWidth="2" />
          <text x={left ? -12 : 12} y="4" textAnchor={left ? "end" : "start"} fontSize="12" fontWeight="600"
            fill="currentColor" stroke="var(--secondary)" strokeWidth="4" paintOrder="stroke">{name}</text>
        </g>
      ))}
    </svg>
  );
}
