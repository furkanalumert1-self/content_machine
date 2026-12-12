// Dünya: "Cezve" (Arçelik Telve; Ekonomi Gazetesi: ilk Türk kahvesi makinesi 2004'te Telve adıyla; Türkiye Gazetesi 2024:
// 32 ülkede 5 milyondan fazla, 2023'te 500 bin adetle rekor — şirket beyanı). Logo yok: genel bakır cezve ve genel küçük makine.
// 17.11/25.11 kuralı: 0. kare dolu ve hareketli, ürün görünür (ocakta köpüren cezve ve yanında fincanı dolduran makine).
// Akış: cezve başında bekleyen figür, köpük taşmak üzere → tek tuş, fincan dolar, köpük aynı → 5 milyon+/32 ülke, 2023 rekor
// → röntgen: aynı fincan/köpük, bekleme çizilir → mağazan: üç adımlık kullanım videosu.
// Bölümler: 0 kanca, 1 cezve, 2 makine, 3 sonuç, 4 röntgen, 5 neden + ders, 6 mağazan, 7 REHBER.
import { AbsoluteFill } from 'remotion';
import { W } from '../theme.ts';
import { Figure, gir, Headline, karis, L, mix, PaperDefs, useTimeline, WorldQc, X, type WorldProps } from './kit.tsx';

const BAKIR = '#B8652F';
const KAHVE = '#4A2C1D';
const KOPUK = '#C9A27A';

function Pot({ x, y, s, foam, xr = 0 }: { x: number; y: number; s: number; foam: number; xr?: number }) {
  const c = xr > 0.5 ? X.cyan : '#00000030';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-70 -150 L70 -150 L90 0 L-90 0 Z" fill={xr > 0.5 ? 'none' : BAKIR} stroke={c} strokeWidth={4} />
      <path d="M70 -110 L220 -130 L222 -112 L80 -88 Z" fill={xr > 0.5 ? 'none' : '#3A2A20'} stroke={c} strokeWidth={3} />
      <path d="M-70 -150 Q-90 -160 -100 -150" stroke={xr > 0.5 ? X.cyan : BAKIR} strokeWidth={10} fill="none" />
      {foam > 0 && <path d={`M-68 -150 Q-40 ${-150 - 60 * foam} 0 ${-150 - 70 * foam} Q40 ${-150 - 60 * foam} 68 -150 Z`} fill={xr > 0.5 ? 'none' : KOPUK} stroke={xr > 0.5 ? X.cyan : 'none'} strokeWidth={3} />}
    </g>
  );
}

function Cup({ x, y, s, fill, xr = 0 }: { x: number; y: number; s: number; fill: number; xr?: number }) {
  const c = xr > 0.5 ? X.cyan : L.ink;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={90} ry={16} fill={xr > 0.5 ? 'none' : '#FFFFFF'} stroke={c} strokeWidth={3} />
      <path d="M-50 -80 L50 -80 L40 0 L-40 0 Z" fill={xr > 0.5 ? 'none' : '#FFFFFF'} stroke={c} strokeWidth={4} />
      <path d="M50 -60 Q80 -50 46 -24" stroke={c} strokeWidth={6} fill="none" />
      {fill > 0 && xr <= 0.5 && <path d={`M${-40 - 10 * fill} ${-80 * fill} L${40 + 10 * fill} ${-80 * fill} L40 0 L-40 0 Z`} fill={KAHVE} />}
      {fill > 0.9 && <ellipse cx={0} cy={-78} rx={48} ry={8} fill={xr > 0.5 ? 'none' : KOPUK} stroke={xr > 0.5 ? X.cyan : 'none'} strokeWidth={3} />}
    </g>
  );
}

function Machine({ x, y, s, lit }: { x: number; y: number; s: number; lit: number }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-130} y={-330} width={260} height={330} rx={30} fill="#E9E4DC" stroke="#00000030" strokeWidth={4} />
      <rect x={-100} y={-300} width={200} height={70} rx={16} fill={L.ink} />
      <circle cx={0} cy={-265} r={22} fill={mix(L.muted, L.accent, lit)} />
      <rect x={-90} y={-200} width={180} height={150} rx={12} fill="#D3CCC0" />
      <rect x={-110} y={-30} width={220} height={20} rx={6} fill="#B9B3A8" />
    </g>
  );
}

function Flame({ x, y, t }: { x: number; y: number; t: number }) {
  return (
    <g transform={`translate(${x},${y})`}>
      {[-50, 0, 50].map((dx, i) => (
        <path key={i} d={`M${dx - 14} 0 Q${dx} ${-40 - 10 * Math.sin(t * 9 + i)} ${dx + 14} 0 Z`} fill={i === 1 ? '#F2C14E' : '#3B6FD8'} />
      ))}
    </g>
  );
}

export function Cezve({ script }: WorldProps) {
  const { t, an, bas } = useTimeline(script);
  const xr = gir(t, bas(4), 0.5) * (1 - gir(t, bas(6), 0.6));
  const bg = mix(L.bg, X.bg, xr);
  const ink = mix(L.ink, X.cyan, xr);

  // ---- kanca: köpüren cezve + fincanı dolduran makine
  const hook = 1 - gir(t, bas(1), 0.4);
  const foamLoop = 0.5 + 0.5 * Math.sin(t * 3);
  const pour = (t * 0.5) % 1;
  // ---- 1: cezve başında bekleme
  const stove = gir(t, bas(1), 0.4) * (1 - gir(t, bas(2), 0.4));
  const rise = gir(t, bas(1), Math.max(1, bas(2) - bas(1) - 0.3));
  // ---- 2: tek tuş
  const mach = gir(t, bas(2), 0.4) * (1 - gir(t, bas(3), 0.4));
  const press = gir(t, an(2, 6), 0.3);
  const fill2 = gir(t, an(2, 8), Math.max(0.8, an(2, 14) - an(2, 8)));
  // ---- 3
  const res = gir(t, bas(3), 0.4) * (1 - gir(t, bas(4), 0.5));
  const rec = gir(t, an(3, 10), 0.5);
  // ---- 5
  const why = gir(t, bas(4) + 0.3, 0.4) * (1 - gir(t, bas(6), 0.4));
  const strike = gir(t, an(5, 4), 0.4);
  const lesson = gir(t, an(5, 7), 0.5) * (1 - gir(t, bas(6), 0.4));
  // ---- 6
  const shop = gir(t, bas(6), 0.8);
  const steps = (i: number) => gir(t, an(6, 9) + i * 0.35, 0.35);

  return (
    <AbsoluteFill style={{ background: bg }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <PaperDefs xr={xr} />

        {hook > 0 && (
          <g opacity={hook}>
            <rect x={80} y={1180} width={920} height={24} rx={6} fill="#C9C2B4" />
            <rect x={130} y={1120} width={320} height={60} rx={10} fill="#3A3A3A" />
            <Flame x={290} y={1120} t={t} />
            <Pot x={260} y={1080} s={1.3} foam={0.6 + 0.4 * foamLoop} />
            <Machine x={750} y={1180} s={1.6} lit={1} />
            <Cup x={750} y={1130} s={0.9} fill={pour} />
            <path d={`M750 ${880} L750 ${880 + 160 * Math.min(1, pour * 2)}`} stroke={KAHVE} strokeWidth={8} opacity={pour < 0.6 ? 1 : 0} />
          </g>
        )}

        {stove > 0 && (
          <g opacity={stove}>
            <rect x={140} y={1160} width={520} height={70} rx={12} fill="#3A3A3A" />
            <Flame x={400} y={1160} t={t} />
            <Pot x={380} y={1110} s={2} foam={rise} />
            <Figure x={820} y={1240} s={1.5} c={L.ink} face={-1} />
            <g transform="translate(820,640)">
              <circle r={90} fill={L.paper} stroke={L.ink} strokeWidth={8} />
              <path d={`M0 0 L0 -60 M0 0 L${50 * Math.cos(t * 3)} ${50 * Math.sin(t * 3)}`} stroke={L.accent} strokeWidth={8} strokeLinecap="round" />
            </g>
            <text x={140} y={540} fontFamily="JetBrains Mono" fontSize={30} letterSpacing={3} fill={rise > 0.85 ? L.accent : L.muted}>{rise > 0.85 ? 'KÖPÜK TAŞMAK ÜZERE' : 'BAŞINDA BEKLE'}</text>
          </g>
        )}

        {mach > 0 && (
          <g opacity={mach}>
            <Machine x={540} y={1220} s={1.95} lit={press} />
            <Cup x={540} y={1150} s={1.3} fill={fill2} />
            {fill2 > 0 && fill2 < 1 && <path d="M540 930 L540 1050" stroke={KAHVE} strokeWidth={10} />}
            <g transform={`translate(540,${703 + 10 * press})`} opacity={1 - press * 0.5}>
              <circle r={30} fill="none" stroke={L.accent} strokeWidth={6} opacity={press > 0 && press < 1 ? 1 : 0} />
            </g>
            <text x={540} y={500} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={32} letterSpacing={3} fill={L.muted}>2004 · TEK TUŞ</text>
          </g>
        )}

        {res > 0 && (
          <g opacity={res}>
            <g transform="translate(120,520)">
              <rect width={840} height={220} rx={28} fill={BAKIR} />
              <text x={50} y={130} fontFamily="Outfit" fontWeight={800} fontSize={100} fill="#FFFFFF">5 milyon+</text>
              <text x={50} y={186} fontFamily="JetBrains Mono" fontSize={24} letterSpacing={2} fill="#FFFFFF" opacity={0.85}>32 ÜLKE · ŞİRKET AÇIKLAMASI</text>
            </g>
            {Array.from({ length: 32 }, (_, i) => (
              <circle key={i} cx={170 + (i % 8) * 106} cy={830 + Math.floor(i / 8) * 80} r={26}
                fill={gir(t, bas(3) + 0.3 + i * 0.03, 0.2) > 0.5 ? BAKIR : L.line} />
            ))}
            <g opacity={rec} transform="translate(540,1200)">
              <rect x={-360} y={-46} width={720} height={92} rx={46} fill={L.ink} />
              <text y={12} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={700} fontSize={28} letterSpacing={2} fill="#FFFFFF">2023 · 500 BİN ADET · REKOR</text>
            </g>
          </g>
        )}

        {why > 0 && (
          <g opacity={why}>
            <Cup x={330} y={1080} s={2} fill={1} xr={xr} />
            <text x={330} y={1180} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={700} fontSize={28} letterSpacing={2} fill={ink}>AYNI FİNCAN</text>
            <text x={330} y={1230} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={700} fontSize={28} letterSpacing={2} fill={ink}>AYNI KÖPÜK</text>
            <g transform="translate(760,940)">
              <circle r={130} fill="none" stroke={xr > 0.5 ? X.cyan : L.ink} strokeWidth={8} />
              <path d="M0 0 L0 -90 M0 0 L70 40" stroke={xr > 0.5 ? X.cyan : L.ink} strokeWidth={10} strokeLinecap="round" />
              <text y={200} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={700} fontSize={28} letterSpacing={2} fill={ink}>BAŞINDA BEKLEME</text>
              <line x1={-170} y1={170} x2={karis(-170, 170, strike)} y2={karis(170, -170, strike)} stroke={L.accent} strokeWidth={12} opacity={strike} />
            </g>
          </g>
        )}

        {shop > 0 && (
          <g opacity={shop}>
            <rect x={90} y={440} width={900} height={840} rx={36} fill={L.paper} stroke={L.line} strokeWidth={4} />
            <text x={140} y={520} fontFamily="Outfit" fontWeight={800} fontSize={38} fill={L.ink}>Ürün sayfası</text>
            <rect x={140} y={560} width={800} height={360} rx={24} fill={L.ink} />
            <path d="M510 680 L510 800 L610 740 Z" fill="#FFFFFF" />
            <text x={170} y={600} fontFamily="JetBrains Mono" fontSize={22} letterSpacing={2} fill="#FFFFFF" opacity={0.7}>NASIL KULLANILIR · 15 SN</text>
            {['Doldur', 'Bas', 'İç'].map((w, i) => (
              <g key={w} opacity={steps(i)} transform={`translate(${270 + i * 270},1080)`}>
                <rect x={-115} y={-80} width={230} height={160} rx={22} fill={i === 2 ? L.accent : L.line} />
                <text y={-14} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={24} letterSpacing={2} fill={i === 2 ? '#FFFFFF' : L.muted}>ADIM {i + 1}</text>
                <text y={42} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={44} fill={i === 2 ? '#FFFFFF' : L.ink}>{w}</text>
              </g>
            ))}
          </g>
        )}
      </svg>

      <WorldQc script={script} style={{ position: 'absolute', left: 90, right: W - 990, top: 262, height: 150 }}>
        <Headline show={hook}>
          <span>Fincan aynı, köpük aynı.</span>
          <span style={{ display: 'block', color: L.accent }}>Cezve başında bekleme yok.</span>
        </Headline>
        <Headline show={lesson}>
          <span style={{ color: xr > 0.5 ? X.cyan : L.ink }}>Ritüele dokunmadı,</span>
          <span style={{ display: 'block', color: L.accent }}>zahmeti aldı.</span>
        </Headline>
      </WorldQc>
    </AbsoluteFill>
  );
}
