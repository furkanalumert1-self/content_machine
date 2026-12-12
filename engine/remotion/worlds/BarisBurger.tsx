// Dünya: "Barış burgeri" (Burger King 2015: NYT ve Chicago Tribune'e tam sayfa açık mektup; 21 Eylül Barış Günü için iki burgeri
// birleştirme teklifi; McDonald's kibarca reddetti, McWhopper yapılmadı — Fortune 2015). Logo yok: iki markasız burger (turuncu ve kırmızı ambalaj),
// genel gazete sayfası. Kimse suçlanmıyor; ret nazik ret olarak anlatılıyor.
// 0. kare: iki burger ortada birbirine yaklaşıyor, aralarında beyaz bayrak dalgalanıyor.
import { AbsoluteFill } from 'remotion';
import { W } from '../theme.ts';
import { gir, Headline, karis, L, mix, PaperDefs, useTimeline, WorldQc, X, type WorldProps } from './kit.tsx';

const TURUNCU = '#E58A2B';
const KIRMIZI = '#C8322A';

function Burger({ x, y, s, wrap, dash = false }: { x: number; y: number; s: number; wrap: string; dash?: boolean }) {
  const st = dash ? { fill: 'none', stroke: L.muted, strokeWidth: 5, strokeDasharray: '14 10' } : {};
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-110 -30 Q0 -150 110 -30 Z" fill="#D9A05B" {...st} />
      {!dash && [-50, -10, 30].map((d) => <ellipse key={d} cx={d} cy={-80} rx={7} ry={4} fill="#F4E4BE" />)}
      <rect x={-116} y={-30} width={232} height={16} rx={6} fill="#5BB04B" {...st} />
      <rect x={-110} y={-14} width={220} height={34} rx={12} fill="#6B3A1E" {...st} />
      <rect x={-110} y={20} width={220} height={30} rx={12} fill="#D9A05B" {...st} />
      {!dash && <path d="M-130 30 L130 30 L110 110 L-110 110 Z" fill={wrap} />}
    </g>
  );
}

function Flag({ x, y, t }: { x: number; y: number; t: number }) {
  const w = (k: number) => Math.sin(t * 5 + k) * 10;
  return (
    <g transform={`translate(${x},${y})`}>
      <path d="M0 0 L0 -300" stroke="#555" strokeWidth={8} />
      <path d={`M0 -300 Q50 ${-310 + w(0)} 100 -300 T200 ${-300 + w(1)} L200 ${-180 + w(2)} Q150 ${-190 + w(1)} 100 -180 T0 -180 Z`} fill="#FFFFFF" stroke="#BBB" strokeWidth={3} />
    </g>
  );
}

export function BarisBurger({ script }: WorldProps) {
  const { t, an, bas } = useTimeline(script);
  const xr = gir(t, bas(4), 0.5) * (1 - gir(t, bas(6), 0.6));
  const bg = mix(L.bg, X.bg, xr);
  const ink = mix(L.ink, X.cyan, xr);

  const hook = 1 - gir(t, bas(1), 0.4);
  const near = 0.5 + 0.5 * Math.sin(t * 1.6);
  const paper = gir(t, bas(1), 0.4) * (1 - gir(t, bas(2), 0.4));
  const ad = gir(t, an(1, 4), 0.8);
  const merge = gir(t, bas(2), 0.4) * (1 - gir(t, bas(3), 0.4));
  const join = gir(t, an(2, 9), 1);
  const date = gir(t, an(2, 14), 0.5);
  const no = gir(t, bas(3), 0.4) * (1 - gir(t, bas(4), 0.5));
  const nope = gir(t, an(3, 14), 0.6);
  const fork = gir(t, bas(4) + 0.3, 0.4) * (1 - gir(t, bas(6), 0.4));
  const branch = (i: number) => gir(t, an(5, [8, 14][i] ?? 0), 0.5);
  const lesson = gir(t, an(5, 18), 0.5) * (1 - gir(t, bas(6), 0.4));
  const gen = gir(t, bas(6), 0.8);
  const shake = gir(t, an(6, 8), 0.8);

  return (
    <AbsoluteFill style={{ background: bg }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <PaperDefs xr={xr} />

        {hook > 0 && (
          <g opacity={hook}>
            <Flag x={440} y={860} t={t} />
            <Burger x={karis(220, 300, near)} y={1100} s={1.15} wrap={TURUNCU} />
            <Burger x={karis(860, 780, near)} y={1100} s={1.15} wrap={KIRMIZI} />
          </g>
        )}

        {paper > 0 && (
          <g opacity={paper}>
            <g transform={`translate(540,${karis(1000, 850, ad)}) rotate(${karis(-6, -2, ad)})`}>
              <rect x={-340} y={-420} width={680} height={840} fill="#F7F6F3" stroke="#C9C5BC" strokeWidth={4} />
              <text y={-340} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={40} fill={L.ink}>GAZETE · TAM SAYFA</text>
              <path d="M-300 -310 L300 -310" stroke={L.ink} strokeWidth={4} />
              <text y={-220} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={70} fill={L.ink}>Açık mektup</text>
              <text y={-150} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={38} fill={L.muted}>Sevgili rakibimiz,</text>
              {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-280} y={-100 + i * 44} width={i % 3 === 2 ? 380 : 560} height={14} rx={7} fill="#CFCBC2" />)}
              <Burger x={-130} y={340} s={0.5} wrap={TURUNCU} />
              <Burger x={130} y={340} s={0.5} wrap={KIRMIZI} />
            </g>
            <text x={540} y={1320} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={26} letterSpacing={2} fill={L.muted}>2015 · İKİ GAZETE</text>
          </g>
        )}

        {merge > 0 && (
          <g opacity={merge}>
            <Burger x={karis(260, 540, join)} y={karis(1000, 760, join)} s={1} wrap={TURUNCU} />
            <Burger x={karis(820, 540, join)} y={karis(1000, 960, join)} s={1} wrap={KIRMIZI} />
            <g opacity={date}>
              <rect x={340} y={1120} width={400} height={130} rx={20} fill="#FFFFFF" stroke={L.ink} strokeWidth={4} />
              <text x={540} y={1180} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={54} fill={L.ink}>21 Eylül</text>
              <text x={540} y={1226} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={22} letterSpacing={2} fill={L.muted}>GELİR: BARIŞ DERNEĞİ</text>
            </g>
          </g>
        )}

        {no > 0 && (
          <g opacity={no}>
            <Burger x={540} y={820} s={1.3} wrap={L.muted} dash />
            <g transform="translate(540,560)">
              <rect x={-300} y={-70} width={600} height={140} rx={30} fill="#FFFFFF" stroke={L.ink} strokeWidth={4} />
              <text y={16} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={44} fill={L.ink}>Nazik bir ret.</text>
            </g>
            <g opacity={nope}>
              <text x={540} y={1160} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={80} fill={L.accent}>Hiç yapılmadı.</text>
            </g>
          </g>
        )}

        {fork > 0 && (
          <g opacity={fork}>
            <g transform="translate(540,560)">
              <rect x={-170} y={-60} width={340} height={120} rx={60} fill="none" stroke={xr > 0.5 ? X.cyan : L.ink} strokeWidth={6} />
              <text y={14} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={700} fontSize={40} letterSpacing={3} fill={ink}>TEKLİF</text>
            </g>
            {['KABUL', 'RET'].map((w, i) => (
              <g key={w} opacity={0.25 + 0.75 * branch(i)}>
                <path d={`M540 630 L${i ? 790 : 290} 860`} stroke={L.accent} strokeWidth={7} />
                <g transform={`translate(${i ? 790 : 290},940)`}>
                  <rect x={-170} y={-70} width={340} height={140} rx={24} fill="none" stroke={xr > 0.5 ? X.cyan : L.ink} strokeWidth={6} />
                  <text y={-6} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={700} fontSize={38} letterSpacing={3} fill={ink}>{w}</text>
                  <text y={40} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={26} fill={ink} opacity={0.8}>{i ? 'yine konuşulur' : 'tarihi ortaklık'}</text>
                </g>
              </g>
            ))}
          </g>
        )}

        {gen > 0 && (
          <g opacity={gen}>
            <g transform={`translate(${karis(380, 470, shake)},940)`}>
              <path d="M-200 0 L0 0" stroke={TURUNCU} strokeWidth={60} strokeLinecap="round" />
              <circle r={50} fill="#E8C4A0" />
            </g>
            <g transform={`translate(${karis(700, 610, shake)},940)`}>
              <path d="M0 0 L200 0" stroke={KIRMIZI} strokeWidth={60} strokeLinecap="round" />
              <circle r={50} fill="#D9AE86" />
            </g>
            <text x={540} y={1240} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={60} fill={L.ink}>El uzat.</text>
          </g>
        )}
      </svg>

      <WorldQc script={script} style={{ position: 'absolute', left: 90, right: W - 990, top: 262, height: 150 }}>
        <Headline show={hook}>
          <span>Rakibine</span>
          <span style={{ display: 'block', color: L.accent }}>barış önerdi.</span>
        </Headline>
        <Headline show={lesson}>
          <span style={{ color: xr > 0.5 ? X.cyan : L.ink }}>Kaybetmeyeceği</span>
          <span style={{ display: 'block', color: L.accent }}>bir teklif yaptı.</span>
        </Headline>
      </WorldQc>
    </AbsoluteFill>
  );
}
