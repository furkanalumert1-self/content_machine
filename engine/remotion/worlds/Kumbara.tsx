// Dünya: "Raftaki kumbara" (İş Bankası 1928'de tasarrufu yaymak için evlere kumbara dağıttı — Time Out İstanbul, banka "İlklerimiz";
// Dijital Kumbara sözleşmesi: bozuk para bölmesi yalnızca şubede açılır). Logo yok: düz metal kumbara, genel ev rafı.
// 0. kare: rafta kumbara, yukarıdan bozuk paralar yarıktan düşüyor, takvim yaprağı 1928.
// Akış: evlere dağıtım → nesiller boyu rafta → bugün dijital, bölme şubede açılır → röntgen: öğüt değil eşya, her gün göz önünde → genel ders.
import { AbsoluteFill } from 'remotion';
import { W } from '../theme.ts';
import { Figure, gir, Headline, karis, L, mix, PaperDefs, useTimeline, WorldQc, X, type WorldProps } from './kit.tsx';

const METAL = '#8C99A6';
const SARI = '#E3B341';

function Bank({ x, y, s, lock = 0, digital = false }: { x: number; y: number; s: number; lock?: number; digital?: boolean }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-120} y={-150} width={240} height={300} rx={digital ? 40 : 110} fill={digital ? '#3D4A57' : METAL} stroke="#5D6873" strokeWidth={6} />
      <rect x={-50} y={-130} width={100} height={14} rx={7} fill="#2A2F35" />
      {digital && (
        <g>
          <rect x={-80} y={-80} width={160} height={70} rx={10} fill="#9FE3B0" />
          <text y={-34} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={30} fill="#1E4A2C">₺ ···</text>
        </g>
      )}
      <rect x={-70} y={30} width={140} height={90} rx={12} fill="#2A2F35" opacity={0.25} />
      <g transform={`translate(0,${75 - 10 * lock})`} opacity={digital ? 0.4 + 0.6 * lock : 0}>
        <rect x={-24} y={-10} width={48} height={40} rx={6} fill={SARI} />
        <path d="M-14 -10 L-14 -26 Q0 -44 14 -26 L14 -10" stroke={SARI} strokeWidth={8} fill="none" />
      </g>
    </g>
  );
}

function Coin({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse rx={26} ry={26} fill={SARI} stroke="#B88A20" strokeWidth={4} />
      <ellipse rx={14} ry={14} fill="none" stroke="#B88A20" strokeWidth={3} />
    </g>
  );
}

export function Kumbara({ script }: WorldProps) {
  const { t, an, bas } = useTimeline(script);
  const xr = gir(t, bas(4), 0.5) * (1 - gir(t, bas(6), 0.6));
  const bg = mix(L.bg, X.bg, xr);
  const ink = mix(L.ink, X.cyan, xr);

  const hook = 1 - gir(t, bas(1), 0.4);
  const dist = gir(t, bas(1), 0.4) * (1 - gir(t, bas(2), 0.4));
  const houses = gir(t, an(1, 6), 1.4);
  const gens = gir(t, bas(2), 0.4) * (1 - gir(t, bas(3), 0.4));
  const gi = (i: number) => gir(t, an(2, [8, 9, 10][i] ?? 0), 0.5);
  const dig = gir(t, bas(3), 0.4) * (1 - gir(t, bas(4), 0.5));
  const lockU = gir(t, an(3, 5), 0.6);
  const why = gir(t, bas(4) + 0.3, 0.4) * (1 - gir(t, bas(6), 0.4));
  const node = (i: number) => gir(t, an(5, [2, 9, 16][i] ?? 0), 0.4);
  const lesson = gir(t, an(5, 12), 0.5) * (1 - gir(t, bas(6), 0.4));
  const gen = gir(t, bas(6), 0.8);
  const glance = gir(t, an(6, 9), 0.6);

  return (
    <AbsoluteFill style={{ background: bg }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <PaperDefs xr={xr} />

        {hook > 0 && (
          <g opacity={hook}>
            <rect x={120} y={1200} width={840} height={26} rx={6} fill="#A47A4C" />
            <Bank x={540} y={1045} s={1.2} />
            {Array.from({ length: 3 }, (_, i) => {
              const u = (t * 0.9 + i / 3) % 1;
              return <g key={i} opacity={u < 0.85 ? 1 : (1 - u) / 0.15}><Coin x={540} y={karis(480, 880, u)} s={1.2} /></g>;
            })}
            <g transform="translate(830,620) rotate(4)">
              <rect x={-90} y={-110} width={180} height={220} rx={10} fill="#FFFFFF" stroke={L.line} strokeWidth={4} />
              <rect x={-90} y={-110} width={180} height={50} rx={10} fill={L.accent} />
              <text y={50} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={64} fill={L.ink}>1928</text>
            </g>
          </g>
        )}

        {dist > 0 && (
          <g opacity={dist}>
            <text x={540} y={520} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={30} letterSpacing={3} fill={L.muted}>1928 · EVLERE KUMBARA</text>
            {Array.from({ length: 6 }, (_, i) => {
              const u = Math.max(0, Math.min(1, houses * 6 - i));
              const hx = 220 + (i % 3) * 320;
              const hy = 820 + Math.floor(i / 3) * 360;
              return (
                <g key={i} transform={`translate(${hx},${hy})`}>
                  <path d="M-110 0 L0 -100 L110 0 L110 150 L-110 150 Z" fill="#FFFFFF" stroke={L.ink} strokeWidth={5} />
                  <g opacity={u} transform={`translate(0,${karis(-200, 70, u)})`}><Bank x={0} y={0} s={0.3} /></g>
                </g>
              );
            })}
          </g>
        )}

        {gens > 0 && (
          <g opacity={gens}>
            <rect x={120} y={1060} width={840} height={22} rx={6} fill="#A47A4C" />
            <Bank x={540} y={940} s={0.6} />
            {[
              { l: 'DEDE', s: 1.15 },
              { l: 'BABA · ANNE', s: 1 },
              { l: 'ÇOCUK', s: 0.75 },
            ].map((g, i) => (
              <g key={g.l} opacity={gi(i)}>
                <Figure x={230 + i * 310} y={1240} s={g.s} c={L.ink} face={i === 2 ? -1 : 1} />
                <text x={230 + i * 310} y={1290} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={24} letterSpacing={2} fill={L.muted}>{g.l}</text>
              </g>
            ))}
            <text x={540} y={620} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={60} fill={L.ink}>Nesilden nesile.</text>
          </g>
        )}

        {dig > 0 && (
          <g opacity={dig}>
            <Bank x={540} y={820} s={1.4} digital lock={lockU} />
            <g opacity={lockU} transform="translate(540,1180)">
              <rect x={-300} y={-60} width={600} height={120} rx={24} fill="#FFFFFF" stroke={L.ink} strokeWidth={4} />
              <text y={14} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={44} fill={L.ink}>Bozuk para: şubede açılır</text>
            </g>
          </g>
        )}

        {why > 0 && (
          <g opacity={why}>
            {['ÖĞÜT', 'EŞYA', 'HER GÜN GÖZ ÖNÜNDE'].map((w, i) => (
              <g key={w} opacity={0.25 + 0.75 * node(i)} transform={`translate(540,${640 + i * 240})`}>
                <rect x={-330} y={-70} width={660} height={140} rx={70} fill="none" stroke={i === 0 ? L.muted : xr > 0.5 ? X.cyan : L.ink} strokeWidth={6} />
                <text y={16} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={700} fontSize={40} letterSpacing={3} fill={i === 0 ? L.muted : ink}>{w}</text>
                {i === 0 && <path d={`M-260 0 L${karis(-260, 260, node(0))} 0`} stroke={L.accent} strokeWidth={10} strokeLinecap="round" />}
              </g>
            ))}
          </g>
        )}

        {gen > 0 && (
          <g opacity={gen}>
            <rect x={120} y={1060} width={840} height={22} rx={6} fill="#A47A4C" />
            <Bank x={700} y={940} s={0.6} />
            <Figure x={340} y={1240} s={1.1} c={L.ink} face={1} />
            <path d="M370 1120 L640 960" stroke={L.accent} strokeWidth={5} strokeDasharray="12 10" opacity={glance} />
            <text x={540} y={620} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={60} fill={L.ink}>Göz önüne koy.</text>
          </g>
        )}
      </svg>

      <WorldQc script={script} style={{ position: 'absolute', left: 90, right: W - 990, top: 262, height: 150 }}>
        <Headline show={hook}>
          <span>Öğüt vermedi,</span>
          <span style={{ display: 'block', color: L.accent }}>kumbara verdi.</span>
        </Headline>
        <Headline show={lesson}>
          <span style={{ color: xr > 0.5 ? X.cyan : L.ink }}>Biriktirmeyi</span>
          <span style={{ display: 'block', color: L.accent }}>her gün hatırlattı.</span>
        </Headline>
      </WorldQc>
    </AbsoluteFill>
  );
}
