// Dünya: "Hazır kahve paketi" (Mehmet Efendi 1871: kahveyi kavurup öğütüp kâğıt pakette hazır sattı — şirket tarihçesi;
// bugün beş kıtada 60 ülke — Cumhuriyet). Logo yok: düz kâğıt paket, genel çekirdek ve değirmen.
// 0. kare: kâğıt paketten öğütülmüş kahve akıyor, çekirdekler dönen değirmene düşüyor.
// Akış: yeşil çekirdek + evde kavurma → dükkânda kavur, öğüt, pakete koy → 60 ülke → röntgen: zahmetli adımları üstlen → genel ders.
import { AbsoluteFill } from 'remotion';
import { W } from '../theme.ts';
import { Figure, gir, Headline, karis, L, mix, PaperDefs, useTimeline, WorldQc, X, type WorldProps } from './kit.tsx';

const KAHVE = '#5A3420';
const YESIL = '#9DB36B';

function Bean({ x, y, c, r = 0, s = 1 }: { x: number; y: number; c: string; r?: number; s?: number }) {
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      <ellipse rx={22} ry={30} fill={c} />
      <path d="M0 -26 Q-8 0 0 26" stroke="#00000055" strokeWidth={4} fill="none" />
    </g>
  );
}

function Packet({ x, y, s, fill = 1 }: { x: number; y: number; s: number; fill?: number }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-120 -170 L120 -170 L135 170 L-135 170 Z" fill="#E9D8B4" stroke="#B89C6A" strokeWidth={5} />
      <path d="M-120 -170 L-100 -200 L100 -200 L120 -170" fill="#D8C49A" stroke="#B89C6A" strokeWidth={5} />
      <rect x={-130} y={170 - 300 * fill} width={260} height={300 * fill} fill={KAHVE} opacity={0.18} />
      <text y={-60} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={44} fill={KAHVE}>KAHVE</text>
      <text y={-14} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={17} fill={KAHVE}>KAVRULMUŞ · ÖĞÜTÜLMÜŞ</text>
      <text y={60} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={26} fill={KAHVE}>1871</text>
    </g>
  );
}

function Grinder({ x, y, s, a }: { x: number; y: number; s: number; a: number }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-90 -60 L90 -60 L70 120 L-70 120 Z" fill="#8A6A48" stroke="#5E4630" strokeWidth={5} />
      <path d="M-110 -100 L110 -100 L90 -60 L-90 -60 Z" fill="#B08A5E" />
      <g transform={`translate(0,-110) rotate(${a})`}>
        <path d="M0 0 L110 0" stroke="#333" strokeWidth={12} strokeLinecap="round" />
        <circle cx={110} r={18} fill="#333" />
      </g>
    </g>
  );
}

function Pan({ x, y, s, t, beans }: { x: number; y: number; s: number; t: number; beans: string }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {[0, 1, 2].map((i) => <path key={i} d={`M${-40 + i * 40} 40 q10 -20 0 -40 q-10 -20 0 -40`} stroke="#E8402A" strokeWidth={6} fill="none" opacity={0.4 + 0.4 * Math.sin(t * 6 + i)} transform="translate(0,90)" />)}
      <ellipse cx={0} cy={20} rx={150} ry={36} fill="#333" />
      <rect x={140} y={10} width={150} height={20} rx={10} fill="#333" />
      {Array.from({ length: 7 }, (_, i) => <Bean key={i} x={-100 + i * 33} y={6 + Math.sin(t * 8 + i) * 6} c={beans} r={i * 30} s={0.7} />)}
    </g>
  );
}

export function Degirmen({ script }: WorldProps) {
  const { t, an, bas } = useTimeline(script);
  const xr = gir(t, bas(4), 0.5) * (1 - gir(t, bas(6), 0.6));
  const bg = mix(L.bg, X.bg, xr);
  const ink = mix(L.ink, X.cyan, xr);

  const hook = 1 - gir(t, bas(1), 0.4);
  const green = gir(t, bas(1), 0.4) * (1 - gir(t, bas(2), 0.4));
  const home = gir(t, an(1, 7), 0.6);
  const shop = gir(t, bas(2), 0.4) * (1 - gir(t, bas(3), 0.4));
  const roast = gir(t, an(2, 4), 0.6);
  const grind = gir(t, an(2, 6), 0.6);
  const pack = gir(t, an(2, 10), 0.6);
  const world = gir(t, bas(3), 0.4) * (1 - gir(t, bas(4), 0.5));
  const pins = gir(t, an(3, 4), 1.4);
  const steps = gir(t, bas(4) + 0.3, 0.4) * (1 - gir(t, bas(6), 0.4));
  const cross = (i: number) => gir(t, an(5, [4, 6, 11][i] ?? 0), 0.4);
  const lesson = gir(t, an(5, 10), 0.5) * (1 - gir(t, bas(6), 0.4));
  const gen = gir(t, bas(6), 0.8);

  return (
    <AbsoluteFill style={{ background: bg }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <PaperDefs xr={xr} />

        {hook > 0 && (
          <g opacity={hook}>
            <Grinder x={330} y={1100} s={1.3} a={t * 220} />
            {Array.from({ length: 5 }, (_, i) => {
              const u = ((t * 0.9 + i / 5) % 1);
              return <Bean key={i} x={330 + Math.sin(i * 2) * 30} y={karis(560, 930, u)} c={KAHVE} r={u * 360} s={0.9} />;
            })}
            <Packet x={760} y={900} s={1.25} fill={0.4 + 0.3 * Math.sin(t * 2) ** 2} />
          </g>
        )}

        {green > 0 && (
          <g opacity={green}>
            <text x={540} y={520} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={30} letterSpacing={3} fill={L.muted}>O DÖNEM SATILAN</text>
            {Array.from({ length: 9 }, (_, i) => <Bean key={i} x={300 + (i % 3) * 240} y={640 + Math.floor(i / 3) * 90} c={YESIL} r={i * 40} s={1.3} />)}
            <g opacity={home}>
              <Pan x={430} y={1080} s={1.1} t={t} beans={mix(YESIL, KAHVE, (Math.sin(t * 2) + 1) / 2)} />
              <Figure x={860} y={1260} s={1} c={L.ink} face={-1} />
              <text x={540} y={1270} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={26} letterSpacing={2} fill={L.muted}>HERKES EVDE KAVURUYOR</text>
            </g>
          </g>
        )}

        {shop > 0 && (
          <g opacity={shop}>
            {[
              { k: 'KAVUR', u: roast, x: 200 },
              { k: 'ÖĞÜT', u: grind, x: 540 },
              { k: 'PAKETLE', u: pack, x: 880 },
            ].map((s, i) => (
              <g key={s.k} opacity={0.2 + 0.8 * s.u}>
                <text x={s.x} y={560} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={700} fontSize={32} letterSpacing={3} fill={L.ink}>{s.k}</text>
                {i === 0 && <Pan x={s.x - 40} y={760} s={0.85} t={t} beans={KAHVE} />}
                {i === 1 && <Grinder x={s.x} y={800} s={0.9} a={t * 260 * s.u} />}
                {i === 2 && <Packet x={s.x} y={800} s={0.7} fill={s.u * 0.8} />}
                {i < 2 && <path d={`M${s.x + 120} 800 l60 0 m-20 -20 l20 20 l-20 20`} stroke={L.accent} strokeWidth={7} fill="none" opacity={s.u} />}
              </g>
            ))}
            <g opacity={pack}>
              <Figure x={760} y={1260} s={1} c={L.ink} face={-1} />
              <text x={420} y={1200} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={60} fill={L.good}>Hazır.</text>
            </g>
          </g>
        )}

        {world > 0 && (
          <g opacity={world}>
            <g transform="translate(540,820)">
              <circle r={300} fill="#DCE6EC" stroke={L.muted} strokeWidth={4} />
              <path d="M-300 0 L300 0 M0 -300 L0 300" stroke={L.muted} strokeWidth={2} opacity={0.4} />
              <ellipse rx={150} ry={300} fill="none" stroke={L.muted} strokeWidth={2} opacity={0.4} />
              {Array.from({ length: 24 }, (_, i) => {
                const a = i * 2.4;
                const r = 60 + ((i * 53) % 220);
                return <circle key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r * 0.9} r={10} fill={KAHVE} opacity={Math.max(0, Math.min(1, pins * 24 - i))} />;
              })}
            </g>
            <text x={540} y={1240} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={100} fill={L.ink}>60 ülke</text>
            <text x={540} y={1290} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={24} letterSpacing={2} fill={L.muted}>BEŞ KITA · BASINA GÖRE</text>
          </g>
        )}

        {steps > 0 && (
          <g opacity={steps}>
            {['KAVURMA', 'ÖĞÜTME', 'PİŞİRME'].map((w, i) => (
              <g key={w} transform={`translate(540,${640 + i * 220})`}>
                <rect x={-260} y={-70} width={520} height={140} rx={24} fill="none" stroke={i === 2 ? L.accent : xr > 0.5 ? X.cyan : L.ink} strokeWidth={6} />
                <text y={16} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={700} fontSize={44} letterSpacing={4} fill={i === 2 ? L.accent : ink}>{w}</text>
                {i < 2 && <path d={`M-220 0 L${karis(-220, 220, cross(i))} 0`} stroke={L.accent} strokeWidth={10} strokeLinecap="round" />}
                <text x={300} y={14} fontFamily="JetBrains Mono" fontSize={26} fill={ink} opacity={i < 2 ? cross(i) : cross(2)}>{i < 2 ? 'DÜKKÂN' : 'MÜŞTERİ'}</text>
              </g>
            ))}
          </g>
        )}

        {gen > 0 && (
          <g opacity={gen}>
            <Packet x={540} y={860} s={1.1} fill={0.6} />
            <g transform={`translate(540,860) scale(${karis(1.3, 1, gen)})`} opacity={gir(t, an(6, 6), 0.6)}>
              <circle r={240} fill="none" stroke={L.accent} strokeWidth={8} strokeDasharray="20 14" />
            </g>
            <text x={540} y={1240} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={46} fill={L.ink}>Sıradan olan, bir zamanlar yeniydi.</text>
          </g>
        )}
      </svg>

      <WorldQc script={script} style={{ position: 'absolute', left: 90, right: W - 990, top: 262, height: 150 }}>
        <Headline show={hook}>
          <span>Kahveyi öğütüp</span>
          <span style={{ display: 'block', color: L.accent }}>hazır sattı.</span>
        </Headline>
        <Headline show={lesson}>
          <span style={{ color: xr > 0.5 ? X.cyan : L.ink }}>Zahmetli işi</span>
          <span style={{ display: 'block', color: L.accent }}>müşterinin yerine yaptı.</span>
        </Headline>
      </WorldQc>
    </AbsoluteFill>
  );
}
