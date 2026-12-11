// Hand-drawn style line art. Every stroke is a <path pathLength="1"> so CSS can
// "draw" it in (see .line-art in globals.css); #ink-wobble roughens the lines.

const circle = (cx, cy, r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
const ellipse = (cx, cy, rx, ry) => `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0`;
const rect = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}Z`;
const star = (x, y, s = 6) => `M${x - s} ${y}h${2 * s}M${x} ${y - s}v${2 * s}`;
const range = (n) => Array.from({ length: n }, (_, i) => i);

const P = ({ d, className, ...rest }) => <path pathLength="1" d={d} className={className} {...rest} />;
const Ink = ({ children }) => <g filter="url(#ink-wobble)">{children}</g>;

function LineArt({ viewBox, title, className = "", auto = false, slice = false, delay = 0, children }) {
  return (
    <svg
      viewBox={viewBox}
      role="img"
      aria-label={title}
      preserveAspectRatio={slice ? "xMidYMid slice" : undefined}
      data-reveal={auto ? undefined : true}
      style={{ "--d": `${delay}ms` }}
      className={`line-art ${auto ? "line-art--auto" : ""} ${className}`}
    >
      {children}
    </svg>
  );
}

/** Rendered once in the layout: the filter that makes strokes look inked. */
export function InkDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <filter id="ink-wobble">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" />
        <feDisplacementMap in="SourceGraphic" scale="2.5" />
      </filter>
    </svg>
  );
}

/* ---------------------------------------------------------------- fig. 1 */

export function BoardDiagram({ className }) {
  const gpio = range(20)
    .map((i) => rect(265 + i * 22, 161, 10, 10) + rect(265 + i * 22, 183, 10, 10))
    .join("");
  const socLegs = range(8)
    .map((k) => {
      const o = 342 + k * 14;
      const v = 262 + k * 14;
      return `M${o} 250v-9M${o} 370v9M330 ${v}h-9M450 ${v}h9`;
    })
    .join("");
  const ramBus = range(6).map((k) => `M459 ${276 + k * 14}H490`).join("");
  const smd = [rect(470, 400, 10, 5), rect(490, 400, 10, 5), rect(520, 420, 10, 5), rect(300, 330, 5, 10), rect(300, 346, 5, 10), rect(610, 210, 10, 5), rect(630, 210, 10, 5)].join("");

  return (
    <LineArt viewBox="0 0 1000 620" title="Annotated line drawing of a single-board computer" className={className}>
      <Ink>
        {/* board + mounting holes */}
        <P className="bold" d={`M222 150H738Q760 150 760 172V458Q760 480 738 480H222Q200 480 200 458V172Q200 150 222 150Z${circle(228, 178, 9)}${circle(732, 178, 9)}${circle(228, 452, 9)}${circle(732, 452, 9)}`} />
        {/* GPIO */}
        <P d={rect(258, 156, 444, 44)} />
        <P className="thin" d={gpio} />
        {/* SoC */}
        <P className="bold" d={rect(330, 250, 120, 120)} />
        <P d={rect(350, 270, 80, 80) + socLegs} />
        {/* RAM, Wi-Fi module with antenna */}
        <P className="bold" d={rect(490, 262, 96, 96)} />
        <P d={rect(500, 272, 76, 76)} />
        <P d={`${rect(236, 246, 64, 44)}M244 262h8v16h8v-16h8v16h8v-16h8v16h8`} />
        {/* USB ×2, Ethernet */}
        <P className="bold" d={rect(690, 205, 90, 60) + rect(690, 285, 90, 60) + rect(680, 365, 100, 80)} />
        <P className="thin" d={rect(705, 220, 70, 9) + rect(705, 242, 70, 9) + rect(705, 300, 70, 9) + rect(705, 322, 70, 9) + rect(700, 383, 70, 44) + rect(722, 427, 26, 10)} />
        {/* bottom edge: USB-C, micro-HDMI ×2, audio */}
        <P d={rect(240, 462, 44, 30) + rect(310, 465, 40, 26) + rect(370, 465, 40, 26) + circle(452, 480, 13)} />
        <P className="thin" d={`${rect(248, 471, 28, 12)}M316 472h28l-4 12h-20zM376 472h28l-4 12h-20z${circle(452, 480, 5)}`} />
        {/* microSD */}
        <P d={`${rect(184, 290, 32, 62)}M190 300h20M190 310h20M190 320h20`} />
        {/* traces */}
        <P className="thin" d={`${ramBus}M450 300H600Q640 300 640 260H690M450 352H640V400H680M380 370V430H330V465M400 370V440H390V465M360 250V215H300V200M300 268H321M216 320H300`} />
        {/* SMD parts + LEDs */}
        <P className="thin" d={smd + circle(222, 400, 4) + circle(222, 416, 4)} />
        {/* leader lines */}
        <P className="thin" d="M470 105Q492 130 480 154M122 208Q200 222 236 258M150 352Q170 336 184 326M170 530Q300 500 360 379M250 580L260 494M380 538L372 494M560 545Q580 450 560 360M796 236H782M796 316H782M796 406H782" />
        {/* title underline */}
        <P d="M20 52Q120 44 220 54T420 50" />
      </Ink>
      <text x="20" y="40" fontSize="30">fig. 1 — anatomy of a tiny computer</text>
      <text x="390" y="95" fontSize="24">40-pin GPIO header</text>
      <text x="20" y="200" fontSize="24">Wi-Fi + Bluetooth</text>
      <text x="30" y="360" fontSize="24">microSD slot</text>
      <text x="30" y="540" fontSize="24">System-on-Chip</text>
      <text x="30" y="566" fontSize="24">(CPU + GPU)</text>
      <text x="205" y="604" fontSize="24">USB-C power</text>
      <text x="330" y="560" fontSize="24">2 × micro-HDMI</text>
      <text x="520" y="572" fontSize="24">LPDDR RAM</text>
      <text x="800" y="242" fontSize="24">USB 3.0</text>
      <text x="800" y="322" fontSize="24">USB 2.0</text>
      <text x="800" y="412" fontSize="24">Gigabit Ethernet</text>
      <text x="366" y="316" fontSize="22">SoC</text>
      <text x="560" y="462" fontSize="14">MMC · CSIT · 2021</text>
    </LineArt>
  );
}

/* ---------------------------------------------------------------- mural */

const leaf = (x, y, deg, s = 1) => (
  <P key={`${x}-${y}-${deg}`} transform={`translate(${x} ${y}) rotate(${deg}) scale(${s})`} d="M0 0Q20 -11 46 0Q20 11 0 0ZM0 0H44" />
);
const flower = (x, y) =>
  range(5)
    .map((i) => {
      const a = (i * 72 * Math.PI) / 180;
      return circle(+(x + Math.cos(a) * 9).toFixed(1), +(y + Math.sin(a) * 9).toFixed(1), 7);
    })
    .join("") + circle(x, y, 2.5);

const tree = [
  [1290, 350, 50], [1230, 420, 30], [1350, 420, 70],
  [1200, 490, 20], [1260, 490, 40], [1320, 490, 60], [1380, 490, 80],
];
const edges = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]];

/** Engraving-style vignettes around the edges, empty centre for text. */
export function Mural({ className }) {
  const stars = [[330, 40], [420, 120], [560, 60], [880, 50], [60, 250], [1400, 300], [620, 820], [900, 860], [1010, 720]];
  const lattice = range(9).map((i) => `M70 ${520 + i * 40}L105 ${560 + i * 40}M105 ${520 + i * 40}L70 ${560 + i * 40}M70 ${520 + i * 40}H105`).join("");
  const hatch = range(6).map((i) => `M${1186 + i * 8} ${84 + i * 12}l-10 14`).join("");

  return (
    <LineArt viewBox="0 0 1440 900" slice title="Mural: planets, a rocket, Kanchenjunga, rhododendron, and computer-science diagrams" className={className}>
      <Ink>
        {/* saturn + moon */}
        <P d={`${circle(150, 140, 55)}M100 122Q150 110 200 122M96 140Q150 130 204 140M100 160Q150 150 200 160`} />
        <P d={ellipse(150, 140, 108, 24)} transform="rotate(-14 150 140)" />
        <P className="thin" d={ellipse(150, 140, 84, 17)} transform="rotate(-14 150 140)" />
        <P d={`${circle(270, 64, 22)}${circle(262, 58, 5)}${circle(278, 72, 3)}`} />
        <P className="thin" d={stars.map(([x, y]) => star(x, y)).join("")} />

        {/* atom */}
        {[0, 60, 120].map((deg) => (
          <P key={deg} d={ellipse(720, 110, 74, 24)} transform={`rotate(${deg} 720 110)`} />
        ))}
        <P className="solid" d={circle(720, 110, 8)} />

        {/* Kanchenjunga */}
        <P className="bold" d="M950 250L1010 190L1040 210L1100 120L1130 150L1180 70L1220 130L1250 110L1310 190L1350 170L1410 250" />
        <P className="thin" d={`M1180 70L1168 112M1180 70L1196 104M1100 120L1094 152M1100 120L1114 146M1250 110L1244 136${hatch}M1020 110q6-6 12 0q6-6 12 0M1060 90q5-5 10 0q5-5 10 0`} />

        {/* rhododendron (lali gurans) */}
        <P d="M60 470Q120 400 150 330Q170 290 210 270M150 330Q120 310 96 318" />
        {leaf(150, 330, -150)}
        {leaf(150, 330, -40, 0.9)}
        {leaf(110, 400, -160, 0.8)}
        {leaf(110, 400, -20, 0.8)}
        {leaf(96, 318, -170, 0.7)}
        <P d={flower(206, 262) + flower(228, 282) + flower(190, 286) + flower(90, 306)} />

        {/* rocket + launch tower */}
        <P className="bold" d="M200 560Q230 600 232 700V800H168V700Q170 600 200 560Z" />
        <P d={`${circle(200, 660, 14)}${circle(200, 660, 8)}M168 760L135 815L168 800M232 760L265 815L232 800M178 800L172 822H228L222 800M170 720H230M171 690H229`} />
        <P className="thin" d="M185 832q-5 25 5 45M200 830q-6 35 0 60M215 832q5 25-5 45" />
        <P d={`M70 520V880M105 520V880M105 640H170M30 880H330`} />
        <P className="thin" d={lattice} />

        {/* orbits */}
        <P d={`${circle(470, 770, 14)}${circle(470, 770, 46)}${circle(470, 770, 74)}${circle(470, 770, 102)}${circle(470, 770, 130)}`} />
        <P className="solid" d={`${circle(516, 770, 6)}${circle(418, 718, 6)}${circle(542, 842, 6)}${circle(350, 830, 6)}`} />
        <P className="thin" d="M470 748v-6M470 792v6M448 770h-6M492 770h6M455 755l-4-4M485 785l4 4M485 755l4-4M455 785l-4 4" />

        {/* binary search tree */}
        <P className="thin" d={edges.map(([a, b]) => `M${tree[a][0]} ${tree[a][1] + 18}L${tree[b][0]} ${tree[b][1] - 18}`).join("")} />
        <P d={tree.map(([x, y]) => circle(x, y, 18)).join("")} />

        {/* logic gates */}
        <P d="M1100 680H1140A30 30 0 0 1 1140 740H1100ZM1100 780Q1120 810 1100 840Q1160 840 1190 810Q1160 780 1100 780ZM1250 750H1280A20 20 0 0 1 1280 790H1250Z" />
        <P d={`${circle(1306, 770, 6)}`} />
        <P className="thin" d="M1060 695H1100M1060 725H1100M1060 795H1107M1060 825H1107M1170 710H1220V760H1250M1190 810H1220V780H1250M1312 770H1370" />
      </Ink>

      <text x="1110" y="288" fontSize="24">Kanchenjunga · 8,586 m</text>
      <text x="140" y="510" fontSize="24">lali gurans</text>
      <text x="610" y="680" fontSize="20">i. data</text>
      <text x="610" y="704" fontSize="20">ii. algorithms</text>
      <text x="610" y="728" fontSize="20">iii. networks</text>
      <text x="610" y="752" fontSize="20">iv. intelligence</text>
      <text x="1190" y="560" fontSize="22">fig. 3 — binary search tree</text>
      {tree.map(([x, y, v]) => (
        <text key={v} x={x} y={y + 6} fontSize="18" textAnchor="middle">{v}</text>
      ))}
      <text x="1042" y="700" fontSize="18">A</text>
      <text x="1042" y="730" fontSize="18">B</text>
      <text x="1042" y="800" fontSize="18">C</text>
      <text x="1042" y="830" fontSize="18">D</text>
      <text x="1378" y="776" fontSize="18">Y</text>
      <text x="1090" y="882" fontSize="22">Y = ¬(A·B · (C+D))</text>
    </LineArt>
  );
}

/* ---------------------------------------------------------------- core values */

const bust = (cx, cy) =>
  `${circle(cx, cy, 15)}M${cx - 30} ${cy + 56}Q${cx - 28} ${cy + 24} ${cx} ${cy + 22}Q${cx + 28} ${cy + 24} ${cx + 30} ${cy + 56}`;

export function CommunityArt({ className, delay }) {
  const heads = [[80, 150], [140, 132], [200, 122], [260, 132], [320, 150]];
  const nodes = [[110, 48], [200, 30], [290, 48], [155, 84], [245, 84]];
  const links = [[5, 0], [6, 3], [7, 3], [7, 4], [8, 4], [9, 2], [0, 3], [3, 1], [1, 4], [4, 2], [0, 1], [1, 2]];
  const pt = (i) => (i < 5 ? [nodes[i][0], nodes[i][1]] : [heads[i - 5][0], heads[i - 5][1] - 15]);
  // node indices: 0-4 = graph nodes, 5-9 = tops of heads
  const edges = links.map(([a, b]) => `M${pt(a).join(" ")}L${pt(b).join(" ")}`).join("");

  return (
    <LineArt viewBox="0 0 400 260" title="People connected as nodes of a network" className={className} delay={delay}>
      <Ink>
        <P d={heads.map(([x, y]) => bust(x, y)).join("")} />
        <P className="thin" d={edges} />
        <P className="solid" d={nodes.map(([x, y]) => circle(x, y, 5)).join("")} />
        <P d="M36 210H364" />
      </Ink>
      <text x="40" y="246" fontSize="22">fig. 4 — every member, a node</text>
    </LineArt>
  );
}

const gear = (cx, cy, r, n, depth = 11) => {
  const pts = range(n * 4).map((i) => {
    const a = (i / (n * 4)) * Math.PI * 2;
    const rr = i % 4 < 2 ? r : r - depth;
    return `${(cx + Math.cos(a) * rr).toFixed(1)} ${(cy + Math.sin(a) * rr).toFixed(1)}`;
  });
  return `M${pts.join("L")}Z${circle(cx, cy, r * 0.32)}${circle(cx, cy, 5)}`;
};

// Turns a gear about its own centre (user units; SVG transform-box defaults to view-box).
const spin = (cx, cy, seconds, reverse) => ({
  transformOrigin: `${cx}px ${cy}px`,
  animation: `gear-spin ${seconds}s linear infinite${reverse ? " reverse" : ""}`,
});

export function CollaborationArt({ className, delay }) {
  return (
    <LineArt viewBox="0 0 400 260" title="Three meshed gears turning together" className={className} delay={delay}>
      <Ink>
        <g style={spin(140, 128, 24)}><P d={gear(140, 128, 62, 12)} /></g>
        <g style={spin(232, 128, 16, true)}><P d={gear(232, 128, 42, 8)} transform="rotate(22.5 232 128)" /></g>
        <g style={spin(271, 82, 12)}><P d={gear(271, 82, 30, 6)} /></g>
        <P className="thin" d="M62 70Q80 40 112 34M112 34l-12-4M112 34l-8 10M330 150Q338 182 312 200M312 200l12 0M312 200l2-12" />
      </Ink>
      <text x="40" y="236" fontSize="22">fig. 5 — no gear turns alone</text>
    </LineArt>
  );
}

export function InnovationArt({ className, delay }) {
  const rays = [-160, -125, -90, -55, -20, 0, 180]
    .map((deg) => {
      const a = (deg * Math.PI) / 180;
      const p = (r) => `${(200 + Math.cos(a) * r).toFixed(1)} ${(110 + Math.sin(a) * r).toFixed(1)}`;
      return `M${p(98)}L${p(122)}`;
    })
    .join("");

  return (
    <LineArt viewBox="0 0 400 290" title="A light bulb whose filament becomes a circuit" className={className} delay={delay}>
      <Ink>
        <P className="bold" d="M200 40C150 40 120 80 120 115C120 145 140 160 155 180C162 190 165 200 165 210H235C235 200 238 190 245 180C260 160 280 145 280 115C280 80 250 40 200 40Z" />
        <P d="M165 210H235M168 222H232M170 234H230M178 246H222M186 246Q200 262 214 246" />
        <P d="M186 210V160L178 140M214 210V160L222 140M178 140l6-10l6 10l6-10l6 10l6-10l6 10l6-10" />
        <P className="thin" d={`${rays}M150 100Q160 70 190 62`} />
        <P className="thin" d={`M280 160H330V120H360M330 160V200H352${circle(366, 120, 6)}${circle(358, 200, 6)}`} />
        <P className="thin" d={star(80, 60, 7) + star(330, 60, 5) + star(70, 190, 5)} />
      </Ink>
      <text x="40" y="284" fontSize="22">fig. 6 — idea → prototype → ship</text>
    </LineArt>
  );
}

/** A long Himalayan ridge, drawn across the top of the footer. */
export function Ridge({ className }) {
  return (
    <LineArt viewBox="0 0 1440 140" slice title="Line drawing of a mountain ridge" className={className}>
      <Ink>
        <P className="bold" d="M0 130L80 100L130 112L210 60L250 80L330 30L380 70L420 55L500 98L560 84L640 40L690 64L760 12L810 52L860 40L940 90L1010 70L1080 104L1150 58L1200 76L1270 36L1330 72L1380 62L1440 96" />
        <P className="thin" d="M330 30L320 58M330 30L344 52M640 40L632 66M760 12L748 50M760 12L778 44M1270 36L1262 62M1270 36L1284 58M1150 58L1144 80" />
      </Ink>
    </LineArt>
  );
}
