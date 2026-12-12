// Dünya: "18 milyon" (Wendy's 2017: bir öğrenci bir yıl bedava nugget için kaç retweet gerektiğini sordu, cevap 18 milyon;
// tweet 3,42 milyon kez paylaşıldı, o güne kadarki rekor; hedef tutmasa da nuggetlar verildi ve 100 bin dolar bağış — CBS Pittsburgh, TechCrunch).
// Logo ve gerçek kişi yok: genel telefon, genel paylaşım simgesi, markasız nugget kutusu.
// 0. kare: telefonda sayaç dönüyor, nuggetlar kutudan zıplıyor.
import { AbsoluteFill } from 'remotion';
import { W } from '../theme.ts';
import { Figure, gir, Headline, karis, L, mix, PaperDefs, useTimeline, WorldQc, X, type WorldProps } from './kit.tsx';

const MAVI = '#1D9BF0';

function Nug({ x, y, r = 0, s = 1 }: { x: number; y: number; r?: number; s?: number }) {
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      <path d="M-40 -18 Q-36 -36 -6 -34 Q30 -40 40 -14 Q48 16 20 28 Q-14 38 -36 22 Q-50 6 -40 -18 Z" fill="#D9963E" stroke="#B0722A" strokeWidth={4} />
      <circle cx={-10} cy={-6} r={4} fill="#B0722A" /><circle cx={14} cy={8} r={3} fill="#B0722A" />
    </g>
  );
}

function Box({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-120 -40 L120 -40 L100 120 L-100 120 Z" fill="#E8402A" />
      <path d="M-120 -40 L-150 -110 L150 -110 L120 -40" fill="#C9351F" />
      <text y={60} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={40} fill="#FFFFFF">NUGGET</text>
    </g>
  );
}

function Retweet({ x, y, s, c }: { x: number; y: number; s: number; c: string }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} fill="none" stroke={c} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M-40 10 L-40 -20 L30 -20 M15 -35 L30 -20 L15 -5" />
      <path d="M40 -10 L40 20 L-30 20 M-15 35 L-30 20 L-15 5" />
    </g>
  );
}

function Phone({ x, y, s, children }: { x: number; y: number; s: number; children?: React.ReactNode }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-200} y={-360} width={400} height={720} rx={50} fill="#1A1A1A" />
      <rect x={-180} y={-330} width={360} height={660} rx={30} fill="#FFFFFF" />
      {children}
    </g>
  );
}

const fmt = (n: number) => n.toLocaleString('tr-TR', { maximumFractionDigits: 0 });

export function Nugget({ script }: WorldProps) {
  const { t, an, bas } = useTimeline(script);
  const xr = gir(t, bas(4), 0.5) * (1 - gir(t, bas(6), 0.6));
  const bg = mix(L.bg, X.bg, xr);
  const ink = mix(L.ink, X.cyan, xr);

  const hook = 1 - gir(t, bas(1), 0.4);
  const ask = gir(t, bas(1), 0.4) * (1 - gir(t, bas(2), 0.4));
  const q = gir(t, an(1, 6), 0.6);
  const reply = gir(t, bas(2), 0.4) * (1 - gir(t, bas(3), 0.4));
  const big = gir(t, an(2, 4), 0.5);
  const crowd = gir(t, an(2, 9), 1);
  const rec = gir(t, bas(3), 0.4) * (1 - gir(t, bas(4), 0.5));
  const cnt = gir(t, an(3, 1), 2.2);
  const bar = gir(t, an(3, 5), 1);
  const win = gir(t, bas(4) + 0.3, 0.4) * (1 - gir(t, bas(6), 0.4));
  const node = (i: number) => gir(t, an(5, [3, 8, 14][i] ?? 0), 0.4);
  const lesson = gir(t, an(5, 16), 0.5) * (1 - gir(t, bas(6), 0.4));
  const gen = gir(t, bas(6), 0.8);

  return (
    <AbsoluteFill style={{ background: bg }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <PaperDefs xr={xr} />

        {hook > 0 && (
          <g opacity={hook}>
            <Phone x={360} y={860} s={0.95}>
              <Retweet x={0} y={-120} s={2.2} c={MAVI} />
              <text y={60} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={50} fill={L.ink}>{fmt(18_000_000 * Math.min(1, t / 2.5))}</text>
              <text y={120} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={24} fill={L.muted}>RETWEET?</text>
            </Phone>
            <Box x={820} y={1180} s={1} />
            {Array.from({ length: 4 }, (_, i) => {
              const u = (t * 0.8 + i / 4) % 1;
              return <Nug key={i} x={790 + i * 22} y={1120 - Math.sin(u * Math.PI) * 340} r={u * 400} s={1.1} />;
            })}
          </g>
        )}

        {ask > 0 && (
          <g opacity={ask}>
            <Phone x={540} y={860} s={1}>
              <text x={-150} y={-260} fontFamily="JetBrains Mono" fontSize={22} fill={L.muted}>2017 · BİR ÖĞRENCİ</text>
              <g opacity={q}>
                <rect x={-160} y={-220} width={320} height={220} rx={24} fill="#EEF5FB" />
                <text x={-140} y={-160} fontFamily="Outfit" fontWeight={600} fontSize={30} fill={L.ink}>Bir yıl bedava</text>
                <text x={-140} y={-118} fontFamily="Outfit" fontWeight={600} fontSize={30} fill={L.ink}>nugget için kaç</text>
                <text x={-140} y={-76} fontFamily="Outfit" fontWeight={600} fontSize={30} fill={L.ink}>retweet gerekir?</text>
              </g>
              <Nug x={0} y={140} s={2} r={Math.sin(t * 2) * 10} />
            </Phone>
          </g>
        )}

        {reply > 0 && (
          <g opacity={reply}>
            <text x={540} y={700} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={160} fill={L.accent} transform={`translate(540,640) scale(${karis(0.6, 1, big)}) translate(-540,-640)`} opacity={big}>18 milyon</text>
            {Array.from({ length: 15 }, (_, i) => (
              <g key={i} opacity={Math.max(0, Math.min(1, crowd * 15 - i))}>
                <Figure x={160 + (i % 5) * 190} y={1000 + Math.floor(i / 5) * 120} s={0.5} c={L.ink} walk={t * 2 + i * 0.3} />
                <Retweet x={200 + (i % 5) * 190} y={890 + Math.floor(i / 5) * 120} s={0.45} c={MAVI} />
              </g>
            ))}
          </g>
        )}

        {rec > 0 && (
          <g opacity={rec}>
            <text x={540} y={720} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={130} fill={L.ink}>{(3.42 * cnt).toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} milyon</text>
            <text x={540} y={790} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={26} letterSpacing={2} fill={L.muted}>RETWEET · O GÜNE KADARKİ REKOR</text>
            <g transform="translate(140,920)">
              <rect width={800} height={60} rx={30} fill="#D9D6CF" />
              <rect width={800 * 0.19 * bar} height={60} rx={30} fill={MAVI} />
              <text x={800} y={110} textAnchor="end" fontFamily="JetBrains Mono" fontSize={26} fill={L.muted}>HEDEF: 18 MİLYON</text>
            </g>
            <text x={540} y={1200} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={56} fill={L.accent} opacity={bar}>Hedef tutmadı. Rekor kırıldı.</text>
          </g>
        )}

        {win > 0 && (
          <g opacity={win}>
            {['NUGGET VERİLDİ', '100 BİN DOLAR BAĞIŞ', 'KAYBEDEN YOK'].map((w, i) => (
              <g key={w} opacity={0.25 + 0.75 * node(i)} transform={`translate(540,${640 + i * 240})`}>
                <rect x={-330} y={-70} width={660} height={140} rx={70} fill="none" stroke={i === 2 ? L.accent : xr > 0.5 ? X.cyan : L.ink} strokeWidth={6} />
                <text y={16} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={700} fontSize={40} letterSpacing={3} fill={i === 2 ? L.accent : ink}>{w}</text>
              </g>
            ))}
          </g>
        )}

        {gen > 0 && (
          <g opacity={gen}>
            <g transform="translate(540,900)">
              <rect x={-90} y={-90} width={180} height={180} rx={24} fill="#FFFFFF" stroke={L.ink} strokeWidth={6} transform={`rotate(${t * 30})`} />
              {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={[-40, 40, -40, 40, 0, -40][i]} cy={[-40, 40, 40, -40, 0, 0][i]} r={14} fill={L.ink} transform={`rotate(${t * 30})`} />)}
              {Array.from({ length: 8 }, (_, i) => {
                const a = (i / 8) * Math.PI * 2;
                return <Figure key={i} x={Math.cos(a) * 320} y={Math.sin(a) * 220 + 20} s={0.45} c={L.ink} face={Math.cos(a) > 0 ? -1 : 1} />;
              })}
            </g>
            <text x={540} y={1260} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={60} fill={L.ink}>Oyun kur.</text>
          </g>
        )}
      </svg>

      <WorldQc script={script} style={{ position: 'absolute', left: 90, right: W - 990, top: 262, height: 150 }}>
        <Headline show={hook}>
          <span>Bir nugget sorusu</span>
          <span style={{ display: 'block', color: L.accent }}>rekor kırdı.</span>
        </Headline>
        <Headline show={lesson}>
          <span style={{ color: xr > 0.5 ? X.cyan : L.ink }}>Hedef tutmadı,</span>
          <span style={{ display: 'block', color: L.accent }}>söz yine tutuldu.</span>
        </Headline>
      </WorldQc>
    </AbsoluteFill>
  );
}
