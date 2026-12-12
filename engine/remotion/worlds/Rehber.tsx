// Dünya: "Lastikçinin rehberi" (Michelin 1900: Fransa'da 2.897 kayıtlı otomobil, 35.000 adet bedava rehber — L'argus;
// 1926 yıldızlar, 1900–2017 arası 30 milyon+ satış — Michelin UK, şirket kaynağı). Logo ve maskot yok: düz kırmızı kitap, genel lastik.
// 0. kare: yolda dönen lastikli araba, önünde açılan kırmızı rehber, yıldız parlıyor.
// Akış: az araba → bedava rehber yığını → yıldızlar + 30 milyon+ → röntgen: rehber → yol → lastik döngüsü → genel ders: işe yarar bir şey ver.
import { AbsoluteFill } from 'remotion';
import { W } from '../theme.ts';
import { gir, Headline, karis, L, mix, PaperDefs, useTimeline, WorldQc, X, type WorldProps } from './kit.tsx';

const KIRMIZI = '#B8261E';

function Wheel({ x, y, r, a }: { x: number; y: number; r: number; a: number }) {
  return (
    <g transform={`translate(${x},${y}) rotate(${a})`}>
      <circle r={r} fill="#222" />
      <circle r={r * 0.55} fill="#9A9A9A" />
      {[0, 60, 120].map((d) => <rect key={d} x={-r * 0.06} y={-r * 0.5} width={r * 0.12} height={r} fill="#555" transform={`rotate(${d})`} />)}
    </g>
  );
}

function Car({ x, y, s, a }: { x: number; y: number; s: number; a: number }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-170 -20 L-170 -80 L-90 -80 L-60 -150 L70 -150 L110 -80 L170 -70 L170 -20 Z" fill="#2F5E8C" />
      <path d="M-50 -138 L60 -138 L92 -86 L-80 -86 Z" fill="#CFE4F2" />
      <Wheel x={-100} y={-14} r={44} a={a} />
      <Wheel x={110} y={-14} r={44} a={a} />
    </g>
  );
}

function Book({ x, y, s, stars = 0, rot = 0 }: { x: number; y: number; s: number; stars?: number; rot?: number }) {
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
      <rect x={-110} y={-150} width={220} height={300} rx={12} fill={KIRMIZI} />
      <rect x={-110} y={-150} width={22} height={300} fill="#8E1B15" />
      <text x={10} y={-60} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={40} fill="#FFFFFF">REHBER</text>
      <text x={10} y={-20} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={20} fill="#FFFFFF" opacity={0.8}>1900</text>
      {[0, 1, 2].map((i) => (
        <text key={i} x={-40 + i * 50} y={70} textAnchor="middle" fontSize={50} fill="#F2C14E" opacity={Math.max(0, Math.min(1, stars * 3 - i))}>★</text>
      ))}
    </g>
  );
}

export function Rehber({ script }: WorldProps) {
  const { t, an, bas } = useTimeline(script);
  const xr = gir(t, bas(4), 0.5) * (1 - gir(t, bas(6), 0.6));
  const bg = mix(L.bg, X.bg, xr);
  const ink = mix(L.ink, X.cyan, xr);

  const hook = 1 - gir(t, bas(1), 0.4);
  const few = gir(t, bas(1), 0.4) * (1 - gir(t, bas(2), 0.4));
  const fewN = gir(t, an(1, 5), 0.8);
  const free = gir(t, bas(2), 0.4) * (1 - gir(t, bas(3), 0.4));
  const stack = gir(t, an(2, 6), 1.2);
  const hand = gir(t, an(2, 10), 0.6);
  const star = gir(t, bas(3), 0.4) * (1 - gir(t, bas(4), 0.5));
  const stars = gir(t, an(3, 1), 1);
  const big = gir(t, an(3, 9), 0.6);
  const loop = gir(t, bas(4) + 0.3, 0.4) * (1 - gir(t, bas(6), 0.4));
  const node = (i: number) => gir(t, an(5, [6, 11, 16][i] ?? 0), 0.4);
  const lesson = gir(t, an(5, 14), 0.5) * (1 - gir(t, bas(6), 0.4));
  const gen = gir(t, bas(6), 0.8);
  const give = gir(t, an(6, 8), 0.8);
  const spin = t * 260;

  return (
    <AbsoluteFill style={{ background: bg }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <PaperDefs xr={xr} />

        {hook > 0 && (
          <g opacity={hook}>
            <rect x={0} y={1230} width={1080} height={70} fill="#5E5E5E" />
            {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={((i * 260 - t * 400) % 1300 + 1300) % 1300 - 160} y={1260} width={120} height={10} fill="#FFFFFF" />)}
            <Car x={540} y={1236} s={1.3} a={spin} />
            <g transform={`translate(540,${720 + Math.sin(t * 3) * 10})`}>
              <Book x={0} y={0} s={1.35} stars={Math.min(1, t / 1.5)} rot={-4} />
            </g>
          </g>
        )}

        {few > 0 && (
          <g opacity={few}>
            <text x={540} y={560} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={30} letterSpacing={3} fill={L.muted}>1900 · FRANSA</text>
            <text x={540} y={760} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={170} fill={L.ink}>{Math.round(2897 * fewN).toLocaleString('tr-TR')}</text>
            <text x={540} y={840} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={30} letterSpacing={2} fill={L.muted}>KAYITLI OTOMOBİL · TÜM ÜLKE</text>
            <rect x={0} y={1180} width={1080} height={60} fill="#C9C5BC" />
            <Car x={karis(-200, 540, fewN)} y={1186} s={0.8} a={spin} />
          </g>
        )}

        {free > 0 && (
          <g opacity={free}>
            {Array.from({ length: 12 }, (_, i) => (
              <g key={i} opacity={Math.max(0, Math.min(1, stack * 12 - i))}>
                <Book x={300 + (i % 4) * 150} y={620 + Math.floor(i / 4) * 40} s={0.5} rot={(i % 3) - 1} />
              </g>
            ))}
            <text x={540} y={960} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={90} fill={L.ink}>35.000 adet</text>
            <g opacity={hand} transform={`translate(${karis(760, 600, hand)},1140)`}>
              <Book x={0} y={0} s={0.5} rot={-10} />
              <text x={-150} y={20} textAnchor="end" fontFamily="Outfit" fontWeight={800} fontSize={70} fill={L.good}>bedava</text>
            </g>
          </g>
        )}

        {star > 0 && (
          <g opacity={star}>
            <Book x={540} y={720} s={1.2} stars={stars} />
            <text x={540} y={970} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={30} letterSpacing={3} fill={L.muted}>1926 · YILDIZLAR</text>
            <g opacity={big}>
              <text x={540} y={1130} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={120} fill={KIRMIZI}>30 milyon+</text>
              <text x={540} y={1190} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={24} letterSpacing={2} fill={L.muted}>1900–2017 · ŞİRKET KAYNAĞI</text>
            </g>
          </g>
        )}

        {loop > 0 && (
          <g opacity={loop} transform="translate(540,900)">
            <circle r={260} fill="none" stroke={xr > 0.5 ? X.cyan : L.ink} strokeWidth={4} strokeDasharray="14 14" opacity={0.5} />
            {['REHBER', 'YOL', 'LASTİK'].map((w, i) => {
              const a = (-90 + i * 120) * (Math.PI / 180);
              return (
                <g key={w} opacity={0.25 + 0.75 * node(i)} transform={`translate(${Math.cos(a) * 260},${Math.sin(a) * 260})`}>
                  <rect x={-130} y={-50} width={260} height={100} rx={50} fill={bg} stroke={xr > 0.5 ? X.cyan : L.ink} strokeWidth={6} />
                  <text y={14} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={700} fontSize={38} letterSpacing={3} fill={ink}>{w}</text>
                </g>
              );
            })}
            <g transform={`rotate(${t * 40})`}><path d="M0 -150 A150 150 0 0 1 130 75" stroke={L.accent} strokeWidth={8} fill="none" /></g>
          </g>
        )}

        {gen > 0 && (
          <g opacity={gen}>
            <g transform="translate(300,1000)">
              <circle cy={-150} r={30} fill={L.ink} />
              <path d="M0 -118 L0 -40 M0 -40 L-30 40 M0 -40 L30 40 M0 -100 L80 -80" stroke={L.ink} strokeWidth={10} strokeLinecap="round" fill="none" />
            </g>
            <g transform="translate(780,1000)">
              <circle cy={-150} r={30} fill={L.ink} />
              <path d="M0 -118 L0 -40 M0 -40 L-30 40 M0 -40 L30 40 M0 -100 L-80 -80" stroke={L.ink} strokeWidth={10} strokeLinecap="round" fill="none" />
            </g>
            <g transform={`translate(${karis(400, 540, give)},${900 - Math.sin(give * Math.PI) * 60})`}>
              <Book x={0} y={0} s={0.45} stars={1} />
            </g>
            <text x={540} y={1240} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={56} fill={L.ink}>İşe yarar bir şey ver.</text>
          </g>
        )}
      </svg>

      <WorldQc script={script} style={{ position: 'absolute', left: 90, right: W - 990, top: 262, height: 150 }}>
        <Headline show={hook}>
          <span>Lastikçi,</span>
          <span style={{ display: 'block', color: L.accent }}>yemek rehberi yaptı.</span>
        </Headline>
        <Headline show={lesson}>
          <span style={{ color: xr > 0.5 ? X.cyan : L.ink }}>Reklam değil,</span>
          <span style={{ display: 'block', color: L.accent }}>yola çıkma sebebi.</span>
        </Headline>
      </WorldQc>
    </AbsoluteFill>
  );
}
