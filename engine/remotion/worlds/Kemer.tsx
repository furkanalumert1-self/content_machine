// Dünya: "Emniyet kemeri" (Volvo; Volvo Group Heritage: üç noktalı kemer 1959'da bir Volvo mühendisi tarafından geliştirildi,
// patent dünyaya ücretsiz verildi; Volvo'ya göre en az 1 milyon hayat — şirket tahmini). Logo, gerçek kişi ve kaza görüntüsü yok.
// 17.11/25.11 kuralı: 0. kare dolu ve hareketli, ürün görünür (koltukta üç noktalı kemer, toka takılıp "klik").
// Akış: iki nokta → üç nokta (1959) → patent kilidi açılır, kemer her renkte arabaya gider → 1 milyon+ (Volvo'nun tahmini)
// → röntgen: tek araba yerine bütün arabalar → genel ders: tek başına tutma, paylaş.
// Bölümler: 0 kanca, 1 buluş, 2 patent, 3 sonuç, 4 röntgen, 5 neden + ders, 6 genel ders, 7 REHBER.
import { AbsoluteFill } from 'remotion';
import { W } from '../theme.ts';
import { gir, Headline, karis, L, mix, PaperDefs, Person, useTimeline, WorldQc, X, type WorldProps } from './kit.tsx';

const RENK = ['#3B6FD8', '#E8402A', '#2E9E5B', '#F2C14E', '#7B4FD9', '#151515'];

/** Koltuk + oturan figür + kemer; three: 0 iki noktalı, 1 üç noktalı; lock 0–1 tokanın takılması. */
function Seat({ x, y, s, three, lock, xr = 0 }: { x: number; y: number; s: number; three: number; lock: number; xr?: number }) {
  const c = xr > 0.5 ? X.cyan : '#5A5A5A';
  const belt = xr > 0.5 ? X.cyan : '#2B2B2B';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-130} y={-420} width={200} height={360} rx={40} fill={xr > 0.5 ? 'none' : '#8A8F98'} stroke={c} strokeWidth={4} />
      <rect x={-130} y={-80} width={300} height={90} rx={30} fill={xr > 0.5 ? 'none' : '#7A7F88'} stroke={c} strokeWidth={4} />
      <circle cx={-20} cy={-330} r={44} fill={xr > 0.5 ? 'none' : L.ink} stroke={xr > 0.5 ? X.cyan : 'none'} strokeWidth={4} />
      <path d="M-20 -286 L-20 -110" stroke={xr > 0.5 ? X.cyan : L.ink} strokeWidth={26} strokeLinecap="round" />
      <path d="M-20 -110 L120 -110 L130 0" stroke={xr > 0.5 ? X.cyan : L.ink} strokeWidth={26} strokeLinecap="round" fill="none" />
      {/* bel kemeri */}
      <path d="M-110 -100 L110 -100" stroke={belt} strokeWidth={14} strokeLinecap="round" />
      {/* omuz kemeri (üçüncü nokta) */}
      <path d={`M60 -300 L${karis(60, 20, three)} ${karis(-300, -100, three)}`} stroke={belt} strokeWidth={14} strokeLinecap="round" opacity={three} />
      <rect x={karis(140, 10, lock) - 20} y={-118} width={40} height={36} rx={8} fill={xr > 0.5 ? 'none' : '#C9C2B4'} stroke={c} strokeWidth={4} />
    </g>
  );
}

function Car({ x, y, s, c }: { x: number; y: number; s: number; c: string }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-110 0 L-110 -40 L-60 -44 L-30 -84 L50 -84 L80 -44 L110 -40 L110 0 Z" fill={c} />
      <rect x={-22} y={-76} width={60} height={30} rx={6} fill="#FFFFFF" opacity={0.6} />
      <circle cx={-62} cy={2} r={20} fill={L.ink} /><circle cx={62} cy={2} r={20} fill={L.ink} />
    </g>
  );
}

export function Kemer({ script }: WorldProps) {
  const { t, an, bas } = useTimeline(script);
  const xr = gir(t, bas(4), 0.5) * (1 - gir(t, bas(6), 0.6));
  const bg = mix(L.bg, X.bg, xr);
  const ink = mix(L.ink, X.cyan, xr);

  const hook = 1 - gir(t, bas(1), 0.4);
  const loop = (t * 0.7) % 1;
  const lock0 = gir(loop, 0.1, 0.35);
  const inv = gir(t, bas(1), 0.4) * (1 - gir(t, bas(2), 0.4));
  const three = gir(t, an(1, 9), 0.7);
  const pat = gir(t, bas(2), 0.4) * (1 - gir(t, bas(3), 0.4));
  const unlock = gir(t, an(2, 5), 0.5);
  const fly = gir(t, an(2, 10), Math.max(0.8, bas(3) - an(2, 10) - 0.3));
  const res = gir(t, bas(3), 0.4) * (1 - gir(t, bas(4), 0.5));
  const why = gir(t, bas(4) + 0.3, 0.4) * (1 - gir(t, bas(6), 0.4));
  const all = gir(t, an(5, 10), 0.9);
  const lesson = gir(t, an(5, 16), 0.5) * (1 - gir(t, bas(6), 0.4));
  const gen = gir(t, bas(6), 0.8);
  const open = gir(t, an(6, 8), 0.6);

  return (
    <AbsoluteFill style={{ background: bg }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <PaperDefs xr={xr} />

        {hook > 0 && (
          <g opacity={hook}>
            <Seat x={520} y={1260} s={1.9} three={1} lock={lock0} />
            {lock0 > 0.95 && loop < 0.7 && (
              <text x={820} y={1000} fontFamily="Outfit" fontWeight={800} fontSize={80} fill={L.accent}>klik</text>
            )}
          </g>
        )}

        {inv > 0 && (
          <g opacity={inv}>
            <Seat x={520} y={1260} s={1.7} three={three} lock={1} />
            <text x={110} y={520} fontFamily="JetBrains Mono" fontSize={32} letterSpacing={3} fill={L.muted}>1959 · {three > 0.5 ? 'ÜÇ NOKTALI KEMER' : 'İKİ NOKTA'}</text>
            {[[-110, -100], [110, -100], [60, -300]].map(([dx, dy], i) => (
              <circle key={i} cx={520 + dx * 1.7} cy={1260 + dy * 1.7} r={22} fill={L.accent} opacity={i < 2 ? 1 : three} />
            ))}
          </g>
        )}

        {pat > 0 && (
          <g opacity={pat}>
            <g transform="translate(540,760)">
              <rect x={-220} y={-260} width={440} height={520} rx={16} fill={L.paper} stroke={L.ink} strokeWidth={5} />
              <text y={-180} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={700} fontSize={44} letterSpacing={6} fill={L.ink}>PATENT</text>
              {[0, 1, 2, 3].map((i) => <rect key={i} x={-160} y={-120 + i * 50} width={[320, 280, 300, 200][i]} height={18} rx={9} fill={L.line} />)}
              <g transform="translate(0,140)">
                <rect x={-60} y={-30} width={120} height={90} rx={14} fill={unlock > 0.5 ? L.good : L.accent} />
                <path d={`M-36 -30 L-36 -66 Q0 -110 36 -66 L36 ${-30 - 30 * unlock}`} stroke={unlock > 0.5 ? L.good : L.accent} strokeWidth={14} fill="none" />
              </g>
            </g>
            {RENK.map((c, i) => {
              const tx = 180 + i * 145; const u = gir(fly, i * 0.1, 0.5);
              return (
                <g key={c} opacity={u}>
                  <Car x={tx} y={1260} s={0.6} c={c} />
                  <path d={`M540 ${1020} Q${(540 + tx) / 2} ${1080} ${tx} ${1200}`} stroke={L.muted} strokeWidth={3} strokeDasharray="8 8" fill="none" />
                </g>
              );
            })}
            <text x={540} y={1330} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={26} letterSpacing={2} fill={L.muted} opacity={fly}>HERKESE ÜCRETSİZ</text>
          </g>
        )}

        {res > 0 && (
          <g opacity={res}>
            <g transform="translate(120,520)">
              <rect width={840} height={220} rx={28} fill={L.ink} />
              <text x={50} y={130} fontFamily="Outfit" fontWeight={800} fontSize={100} fill="#FFFFFF">1 milyon+</text>
              <text x={50} y={186} fontFamily="JetBrains Mono" fontSize={24} letterSpacing={2} fill="#FFFFFF" opacity={0.8}>HAYAT · VOLVO'NUN TAHMİNİ</text>
            </g>
            {Array.from({ length: 80 }, (_, i) => (
              <Person key={i} x={160 + (i % 16) * 50} y={850 + Math.floor(i / 16) * 80} s={2}
                c={gir(t, bas(3) + 0.3 + i * 0.02, 0.2) > 0.5 ? L.good : L.line} />
            ))}
          </g>
        )}

        {why > 0 && (
          <g opacity={why}>
            {RENK.concat(RENK).map((c, i) => {
              const on = i === 0 || all > 0.5;
              return (
                <g key={i} opacity={on ? 1 : 0.2}>
                  <Car x={210 + (i % 4) * 220} y={700 + Math.floor(i / 4) * 200} s={0.75} c={xr > 0.5 ? X.cyan : c} />
                </g>
              );
            })}
            <text x={540} y={1300} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={700} fontSize={30} letterSpacing={3} fill={ink}>{all > 0.5 ? 'HER ARABADA' : 'SADECE VOLVO'}</text>
          </g>
        )}

        {gen > 0 && (
          <g opacity={gen}>
            <g transform="translate(540,900)">
              <rect x={-200} y={-120} width={400} height={240} rx={24} fill="#C99B66" />
              <path d={`M-200 -120 L${-200 - 40 * open} ${-120 - 160 * open} L0 ${-120 - 40 * open} Z`} fill="#A87C4C" />
              <path d={`M200 -120 L${200 + 40 * open} ${-120 - 160 * open} L0 ${-120 - 40 * open} Z`} fill="#A87C4C" />
              {open > 0 && [0, 1, 2, 3, 4, 5].map((i) => {
                const a = -Math.PI / 2 + (i - 2.5) * 0.45;
                const r = 220 + 160 * open;
                return <circle key={i} cx={Math.cos(a) * r} cy={-120 + Math.sin(a) * r * 0.9} r={26} fill={RENK[i]} opacity={open} />;
              })}
            </g>
            <text x={540} y={1240} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={56} fill={L.ink}>{open > 0.5 ? 'Herkesle paylaş.' : 'Tek başına tut?'}</text>
          </g>
        )}
      </svg>

      <WorldQc script={script} style={{ position: 'absolute', left: 90, right: W - 990, top: 262, height: 150 }}>
        <Headline show={hook}>
          <span>Her arabada var.</span>
          <span style={{ display: 'block', color: L.accent }}>Volvo bedava verdi.</span>
        </Headline>
        <Headline show={lesson}>
          <span style={{ color: xr > 0.5 ? X.cyan : L.ink }}>Paylaştı,</span>
          <span style={{ display: 'block', color: L.accent }}>ama akılda kalan Volvo.</span>
        </Headline>
      </WorldQc>
    </AbsoluteFill>
  );
}
