// Dünya: "2 numara" (Avis 1960'lar: "yalnızca 2 numarayız, o yüzden daha çok çabalıyoruz" kampanyası; TIME 1964'e göre kiralamalar %28 arttı,
// filo 16.600 araçtan 36.000'e çıktı). Logo yok: genel kiralık araba, düz "2" rozeti. Rakip adı verilmez, kimse kötülenmez.
// 0. kare: kürsünün 2. basamağında araba, üstünde "2" rozeti dönüyor, araba motor titreşimiyle hareketli.
// Akış: herkes "en iyisi biziz" → reklam: 2 numarayız, daha çok çabalarız → %28 ve filo → röntgen: zayıflık → söz → güven → genel ders.
import { AbsoluteFill } from 'remotion';
import { W } from '../theme.ts';
import { gir, Headline, karis, L, mix, PaperDefs, useTimeline, WorldQc, X, type WorldProps } from './kit.tsx';

const KIRMIZI = '#D2312B';

function Car({ x, y, s, c = KIRMIZI, v = 0 }: { x: number; y: number; s: number; c?: string; v?: number }) {
  return (
    <g transform={`translate(${x},${y + v}) scale(${s})`}>
      <path d="M-160 -20 L-160 -70 L-100 -80 L-60 -140 L70 -140 L110 -80 L160 -66 L160 -20 Z" fill={c} />
      <path d="M-50 -128 L58 -128 L90 -84 L-84 -84 Z" fill="#CFE4F2" />
      <circle cx={-95} cy={-14} r={38} fill="#222" /><circle cx={-95} cy={-14} r={16} fill="#999" />
      <circle cx={100} cy={-14} r={38} fill="#222" /><circle cx={100} cy={-14} r={16} fill="#999" />
    </g>
  );
}

function Badge({ x, y, s, r = 0 }: { x: number; y: number; s: number; r?: number }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${r})`}>
      <circle r={80} fill={KIRMIZI} />
      <circle r={66} fill="none" stroke="#FFFFFF" strokeWidth={4} />
      <text y={36} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={110} fill="#FFFFFF">2</text>
    </g>
  );
}

export function Iki({ script }: WorldProps) {
  const { t, an, bas } = useTimeline(script);
  const xr = gir(t, bas(4), 0.5) * (1 - gir(t, bas(6), 0.6));
  const bg = mix(L.bg, X.bg, xr);
  const ink = mix(L.ink, X.cyan, xr);
  const vib = Math.sin(t * 40) * 2;

  const hook = 1 - gir(t, bas(1), 0.4);
  const brag = gir(t, bas(1), 0.4) * (1 - gir(t, bas(2), 0.4));
  const second = gir(t, an(1, 10), 0.6);
  const ad = gir(t, bas(2), 0.4) * (1 - gir(t, bas(3), 0.4));
  const line2 = gir(t, an(2, 10), 0.6);
  const res = gir(t, bas(3), 0.4) * (1 - gir(t, bas(4), 0.5));
  const pct = gir(t, an(3, 6), 1);
  const fleet = gir(t, an(3, 11), 1.2);
  const why = gir(t, bas(4) + 0.3, 0.4) * (1 - gir(t, bas(6), 0.4));
  const node = (i: number) => gir(t, an(5, [3, 8, 15][i] ?? 0), 0.4);
  const lesson = gir(t, an(5, 10), 0.5) * (1 - gir(t, bas(6), 0.4));
  const gen = gir(t, bas(6), 0.8);
  const plus = gir(t, an(6, 9), 0.6);

  return (
    <AbsoluteFill style={{ background: bg }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <PaperDefs xr={xr} />

        {hook > 0 && (
          <g opacity={hook}>
            <rect x={140} y={1000} width={300} height={260} fill="#C9C5BC" />
            <rect x={440} y={880} width={300} height={380} fill="#B4AFA4" />
            <rect x={740} y={1080} width={220} height={180} fill="#D6D2C9" />
            <text x={290} y={1150} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={90} fill="#FFFFFF">2</text>
            <text x={590} y={1100} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={90} fill="#FFFFFF">1</text>
            <text x={850} y={1200} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={80} fill="#FFFFFF">3</text>
            <Car x={290} y={1000} s={0.85} v={vib} />
            <Badge x={290} y={660} s={1.4} r={Math.sin(t * 2) * 12} />
          </g>
        )}

        {brag > 0 && (
          <g opacity={brag}>
            <text x={540} y={520} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={30} letterSpacing={3} fill={L.muted}>1960'LAR · ARAÇ KİRALAMA</text>
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(${240 + i * 300},${700 + (i % 2) * 40})`}>
                <rect x={-130} y={-60} width={260} height={120} rx={24} fill="#FFFFFF" stroke={L.ink} strokeWidth={4} />
                <text y={-6} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={36} fill={L.ink}>En iyisi</text>
                <text y={36} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={36} fill={L.ink}>biziz!</text>
              </g>
            ))}
            <g opacity={second}>
              <Car x={540} y={1180} s={1} v={vib} />
              <Badge x={820} y={1030} s={0.7} />
              <text x={540} y={1280} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={26} letterSpacing={2} fill={L.muted}>AVIS: SEKTÖRDE İKİNCİ</text>
            </g>
          </g>
        )}

        {ad > 0 && (
          <g opacity={ad} transform="translate(540,880)">
            <rect x={-380} y={-440} width={760} height={880} fill="#F7F6F3" stroke="#C9C5BC" strokeWidth={4} />
            <text y={-330} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={24} letterSpacing={3} fill={L.muted}>DERGİ İLANI</text>
            <Badge x={0} y={-160} s={1.3} />
            <text y={60} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={56} fill={L.ink}>Biz yalnızca</text>
            <text y={130} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={56} fill={L.ink}>2 numarayız.</text>
            <g opacity={line2}>
              <text y={240} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={44} fill={KIRMIZI}>O yüzden daha çok</text>
              <text y={300} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={44} fill={KIRMIZI}>çabalıyoruz.</text>
            </g>
          </g>
        )}

        {res > 0 && (
          <g opacity={res}>
            <text x={540} y={700} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={170} fill={KIRMIZI}>%{Math.round(28 * pct)}</text>
            <text x={540} y={770} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={26} letterSpacing={2} fill={L.muted}>KİRALAMA ARTIŞI · TIME (1964)</text>
            <g opacity={fleet}>
              <rect x={140} y={900} width={karis(0, 800 * (16600 / 36000), fleet)} height={70} rx={14} fill={L.muted} />
              <text x={150} y={1010} fontFamily="JetBrains Mono" fontSize={28} fill={L.ink}>16.600 araç</text>
              <rect x={140} y={1080} width={karis(0, 800, fleet)} height={70} rx={14} fill={KIRMIZI} />
              <text x={150} y={1190} fontFamily="JetBrains Mono" fontSize={28} fill={L.ink}>{Math.round(karis(16600, 36000, fleet)).toLocaleString('tr-TR')} araç</text>
            </g>
          </g>
        )}

        {why > 0 && (
          <g opacity={why}>
            {['ZAYIF YAN', 'SÖZ', 'GÜVEN'].map((w, i) => (
              <g key={w} opacity={0.25 + 0.75 * node(i)} transform={`translate(540,${620 + i * 260})`}>
                <rect x={-260} y={-70} width={520} height={140} rx={70} fill="none" stroke={xr > 0.5 ? X.cyan : L.ink} strokeWidth={6} />
                <text y={16} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={700} fontSize={44} letterSpacing={4} fill={ink}>{w}</text>
                {i < 2 && <path d="M0 80 L0 180 M-20 160 L0 184 L20 160" stroke={L.accent} strokeWidth={8} fill="none" opacity={node(i + 1)} />}
              </g>
            ))}
          </g>
        )}

        {gen > 0 && (
          <g opacity={gen}>
            <g transform="translate(540,900)">
              <rect x={-300} y={-120} width={600} height={240} rx={30} fill="#FFFFFF" stroke={L.ink} strokeWidth={5} />
              <text x={-40} y={30} textAnchor="end" fontFamily="Outfit" fontWeight={800} fontSize={64} fill={L.ink}>Zayıflık</text>
              <text x={10} y={30} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={80} fill={L.accent} opacity={plus}>+</text>
              <text x={60} y={30} fontFamily="Outfit" fontWeight={800} fontSize={64} fill={L.good} opacity={plus}>söz</text>
            </g>
            <text x={540} y={1240} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={56} fill={L.ink}>Söyle ve söz ver.</text>
          </g>
        )}
      </svg>

      <WorldQc script={script} style={{ position: 'absolute', left: 90, right: W - 990, top: 262, height: 150 }}>
        <Headline show={hook}>
          <span>İkinci olduğunu</span>
          <span style={{ display: 'block', color: L.accent }}>reklamda söyledi.</span>
        </Headline>
        <Headline show={lesson}>
          <span style={{ color: xr > 0.5 ? X.cyan : L.ink }}>Zayıflığını</span>
          <span style={{ display: 'block', color: L.accent }}>söze çevirdi.</span>
        </Headline>
      </WorldQc>
    </AbsoluteFill>
  );
}
