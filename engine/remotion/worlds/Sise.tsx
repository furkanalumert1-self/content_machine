// Dünya: "Cam şişe" (Dimes; Capital 2005: Mayıs 2003'te cam şişe ve açılıp kapanan "fliptap" kapak; şişeli ürünlerde satış
// 2002'de 5 milyon adet, 2003'te 10 milyonu aştı — haberde şirket kaynaklı). Logo yok: genel cam şişe, düz etiket bandı.
// Eski ambalaj kaynakta yazmadığı için gösterilmez.
// 17.11/25.11 kuralı: 0. kare dolu ve hareketli, ürün görünür (meyve suyu dolu cam şişe, kapak açılıp kapanıyor).
// Akış: Mayıs 2003 rafta yeni şişe → aç, iç, kapat → 5 milyon → 10 milyon+ → röntgen: aynı meyve suyu, günün içinde
// → mağazan: ürün nerede kullanılıyor, ambalajı o ana göre tasarla, küçük partiyle dene.
// Bölümler: 0 kanca, 1 raf, 2 kapak, 3 sonuç, 4 röntgen, 5 neden + ders, 6 mağazan, 7 REHBER.
import { AbsoluteFill } from 'remotion';
import { W } from '../theme.ts';
import { gir, Headline, karis, L, mix, PaperDefs, useTimeline, WorldQc, X, type WorldProps } from './kit.tsx';

const SU = '#F08A24';

/** Cam şişe; open 0–1 kapağın açıklığı, level 0–1 doluluk. */
function Bottle({ x, y, s, open, level, xr = 0 }: { x: number; y: number; s: number; open: number; level: number; xr?: number }) {
  const line = xr > 0.5 ? X.cyan : '#8FA9B8';
  const body = 'M-60 0 L-60 -230 Q-60 -270 -30 -290 L-30 -340 L30 -340 L30 -290 Q60 -270 60 -230 L60 0 Z';
  const top = -230 * level;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <clipPath id={`sb${x}${y}`}><path d={body} /></clipPath>
      {xr <= 0.5 && <rect x={-60} y={top} width={120} height={-top} fill={SU} clipPath={`url(#sb${x}${y})`} />}
      <path d={body} fill={xr > 0.5 ? 'none' : '#FFFFFF'} fillOpacity={0.25} stroke={line} strokeWidth={5} />
      {xr <= 0.5 && <rect x={-60} y={-170} width={120} height={70} fill="#2E9E5B" opacity={0.9} />}
      <path d="M-40 -220 L-40 -40" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.5} />
      <g transform={`translate(30,-340) rotate(${-110 * open})`}>
        <rect x={-64} y={-26} width={64} height={26} rx={6} fill={xr > 0.5 ? 'none' : '#E8402A'} stroke={xr > 0.5 ? X.cyan : 'none'} strokeWidth={3} />
      </g>
      <rect x={-34} y={-346} width={68} height={10} rx={4} fill={xr > 0.5 ? 'none' : '#C9C2B4'} stroke={xr > 0.5 ? X.cyan : 'none'} strokeWidth={2} />
    </g>
  );
}

export function Sise({ script }: WorldProps) {
  const { t, an, bas } = useTimeline(script);
  const xr = gir(t, bas(4), 0.5) * (1 - gir(t, bas(6), 0.6));
  const bg = mix(L.bg, X.bg, xr);
  const ink = mix(L.ink, X.cyan, xr);

  // ---- kanca: kapak açılıp kapanır, şişe sallanır
  const hook = 1 - gir(t, bas(1), 0.4);
  const flip = Math.max(0, Math.sin(t * 3));
  // ---- 1: raf
  const shelf = gir(t, bas(1), 0.4) * (1 - gir(t, bas(2), 0.4));
  const arrive = gir(t, an(1, 4), 0.6);
  // ---- 2: aç, iç, kapat
  const cap = gir(t, bas(2), 0.4) * (1 - gir(t, bas(3), 0.4));
  const o1 = gir(t, an(2, 4), 0.3) * (1 - gir(t, an(2, 10), 0.3));
  const sip = gir(t, an(2, 8), 0.5);
  const w = (i: number) => gir(t, an(2, [6, 8, 10][i]), 0.3);
  // ---- 3
  const res = gir(t, bas(3), 0.4) * (1 - gir(t, bas(4), 0.5));
  const grow = gir(t, an(3, 9), 0.9);
  // ---- 5
  const why = gir(t, bas(4) + 0.3, 0.4) * (1 - gir(t, bas(6), 0.4));
  const path = gir(t, an(5, 5), 1.2);
  const lesson = gir(t, an(5, 10), 0.5) * (1 - gir(t, bas(6), 0.4));
  // ---- 6
  const shop = gir(t, bas(6), 0.8);
  const pick = gir(t, an(6, 5), 0.4);
  const test = gir(t, an(6, 11), 0.4);

  return (
    <AbsoluteFill style={{ background: bg }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <PaperDefs xr={xr} />

        {hook > 0 && (
          <g opacity={hook}>
            <rect x={140} y={1240} width={800} height={22} rx={6} fill="#C9C2B4" />
            <g transform={`rotate(${Math.sin(t * 2) * 3},540,1240)`}><Bottle x={540} y={1240} s={2.2} open={flip} level={0.8} /></g>
            {flip > 0.6 && <text x={720} y={480 + 20 * Math.sin(t * 6)} fontFamily="Outfit" fontWeight={800} fontSize={60} fill={L.accent}>klik</text>}
          </g>
        )}

        {shelf > 0 && (
          <g opacity={shelf}>
            <rect x={100} y={1160} width={880} height={22} rx={6} fill="#C9C2B4" />
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i} opacity={gir(t, an(1, 4) + i * 0.12, 0.3)}>
                <Bottle x={200 + i * 170} y={karis(1100, 1160, arrive)} s={1.15} open={0} level={0.85} />
              </g>
            ))}
            <text x={110} y={520} fontFamily="JetBrains Mono" fontSize={30} letterSpacing={3} fill={L.muted}>MAYIS 2003 · YENİ ŞİŞE</text>
          </g>
        )}

        {cap > 0 && (
          <g opacity={cap}>
            <Bottle x={400} y={1260} s={2.3} open={o1} level={karis(0.85, 0.6, sip)} />
            {['AÇ', 'İÇ', 'KAPAT'].map((x, i) => (
              <g key={x} opacity={w(i)} transform={`translate(800,${640 + i * 180})`}>
                <rect x={-150} y={-60} width={300} height={120} rx={60} fill={i === 2 ? L.accent : L.ink} />
                <text y={20} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={54} fill="#FFFFFF">{x}</text>
              </g>
            ))}
          </g>
        )}

        {res > 0 && (
          <g opacity={res}>
            {[0, 1].map((i) => {
              const h = i === 0 ? 260 : karis(260, 540, grow);
              return (
                <g key={i} transform={`translate(${330 + i * 420},1180)`}>
                  <rect x={-120} y={-h} width={240} height={h} rx={18} fill={i === 0 ? L.line : SU} />
                  <text y={-h - 30} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={50} fill={L.ink}>{i === 0 ? '5 milyon' : grow > 0.95 ? '10 milyon+' : ''}</text>
                  <text y={50} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={28} letterSpacing={2} fill={L.muted}>{i === 0 ? '2002' : '2003'}</text>
                </g>
              );
            })}
            <text x={540} y={1290} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={22} letterSpacing={2} fill={L.muted}>ADET · ŞİRKET KAYNAKLI · CAPITAL</text>
          </g>
        )}

        {why > 0 && (
          <g opacity={why}>
            <Bottle x={260} y={1180} s={1.6} open={0} level={0.85} xr={xr} />
            <text x={260} y={1240} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={700} fontSize={26} letterSpacing={2} fill={ink}>AYNI MEYVE SUYU</text>
            {['MASA', 'ÇANTA', 'YOL', 'İŞ'].map((p, i) => {
              const on = path * 4 > i;
              return (
                <g key={p} transform={`translate(${520 + (i % 2) * 260},${640 + Math.floor(i / 2) * 260})`} opacity={on ? 1 : 0.25}>
                  <rect x={-110} y={-80} width={220} height={160} rx={24} fill="none" stroke={xr > 0.5 ? X.cyan : L.ink} strokeWidth={5} />
                  <text y={14} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={700} fontSize={34} letterSpacing={3} fill={ink}>{p}</text>
                </g>
              );
            })}
          </g>
        )}

        {shop > 0 && (
          <g opacity={shop}>
            <rect x={90} y={440} width={900} height={840} rx={36} fill={L.paper} stroke={L.line} strokeWidth={4} />
            <text x={140} y={530} fontFamily="Outfit" fontWeight={800} fontSize={42} fill={L.ink}>Ürünün nerede kullanılıyor?</text>
            {['Evde', 'Yolda', 'İşte'].map((p, i) => (
              <g key={p} transform={`translate(${260 + i * 280},720)`}>
                <rect x={-120} y={-80} width={240} height={160} rx={24} fill={i === 1 && pick > 0.5 ? L.accent : L.line} />
                <text y={16} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={46} fill={i === 1 && pick > 0.5 ? '#FFFFFF' : L.ink}>{p}</text>
              </g>
            ))}
            <text x={540} y={920} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={26} letterSpacing={2} fill={L.muted} opacity={pick}>AMBALAJI O ANA GÖRE TASARLA</text>
            <g opacity={test} transform="translate(540,1100)">
              <rect x={-360} y={-70} width={720} height={140} rx={28} fill={L.ink} />
              <text y={16} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={44} fill="#FFFFFF">Önce küçük bir partiyle dene</text>
            </g>
          </g>
        )}
      </svg>

      <WorldQc script={script} style={{ position: 'absolute', left: 90, right: W - 990, top: 262, height: 150 }}>
        <Headline show={hook}>
          <span>Aynı meyve suyu.</span>
          <span style={{ display: 'block', color: L.accent }}>Yeni şişe.</span>
        </Headline>
        <Headline show={lesson}>
          <span style={{ color: xr > 0.5 ? X.cyan : L.ink }}>Ambalaj, ürünü</span>
          <span style={{ display: 'block', color: L.accent }}>günün içine soktu.</span>
        </Headline>
      </WorldQc>
    </AbsoluteFill>
  );
}
