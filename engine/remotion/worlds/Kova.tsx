// Dünya: "Kova özrü" (KFC İngiltere, Şubat 2018 tavuk sıkıntısı; Fortune: yüzlerce şube kapandı, tam sayfa özür ilanı;
// Campaign Asia ajans vaka sayfası: 3 ayda 1 milyar+ erişim, 1 gümüş + 3 altın aslan — ajans beyanı).
// Logo yok: genel kırmızı-beyaz çizgili kova; harfler yer değiştirir ama kaba okunuş gösterilmez (ilan bulanık, harfler karışık).
// 17.11/25.11 kuralı: 0. kare dolu ve hareketli, ürün görünür (boş kova, üstünde yer değiştiren harfler).
// Akış: şubeler kapanır → gazete ilanı: boş kova + kısa özür → 1 milyar+/3 ay, aslanlar → röntgen: saklamadı/kısa/esprili
// → mağazan: gecikmede dürüst bilgi mesajı (indirimsiz).
// Bölümler: 0 kanca, 1 şubeler, 2 ilan, 3 sonuç, 4 röntgen, 5 neden + ders, 6 mağazan, 7 REHBER.
import { AbsoluteFill } from 'remotion';
import { W } from '../theme.ts';
import { gir, Headline, karis, L, mix, PaperDefs, useTimeline, WorldQc, X, type WorldProps } from './kit.tsx';

const KIRMIZI = '#C8102E';
// Kaba okunuş (F-C-K) bilerek yok.
const DIZILIS = [[0, 1, 2], [1, 0, 2], [2, 0, 1], [0, 2, 1], [2, 1, 0]];
const HARF = ['K', 'F', 'C'];

function Bucket({ x, y, s, xr = 0 }: { x: number; y: number; s: number; xr?: number }) {
  const line = xr > 0.5 ? X.cyan : '#00000030';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <clipPath id={`kv${x}${y}`}><path d="M-120 -260 L120 -260 L90 0 L-90 0 Z" /></clipPath>
      <path d="M-120 -260 L120 -260 L90 0 L-90 0 Z" fill={xr > 0.5 ? 'none' : '#FFFFFF'} stroke={line} strokeWidth={5} />
      {xr <= 0.5 && (
        <g clipPath={`url(#kv${x}${y})`}>
          {[-100, -40, 20, 80].map((dx) => <rect key={dx} x={dx} y={-260} width={30} height={260} fill={KIRMIZI} />)}
        </g>
      )}
      <ellipse cx={0} cy={-260} rx={120} ry={22} fill={xr > 0.5 ? 'none' : '#E9E4DC'} stroke={line} strokeWidth={4} />
      <ellipse cx={0} cy={-260} rx={100} ry={14} fill={xr > 0.5 ? 'none' : '#3A3A3A'} opacity={0.35} />
    </g>
  );
}

function Letters({ x, y, size, k, blur = 0 }: { x: number; y: number; size: number; k: number; blur?: number }) {
  const d = DIZILIS[k % DIZILIS.length];
  return (
    <g transform={`translate(${x},${y})`} filter={blur ? 'url(#bulanik)' : undefined}>
      {d.map((h, i) => (
        <text key={i} x={(i - 1) * size * 0.8} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={size} fill={L.ink}>{HARF[h]}</text>
      ))}
    </g>
  );
}

export function Kova({ script }: WorldProps) {
  const { t, an, bas } = useTimeline(script);
  const xr = gir(t, bas(4), 0.5) * (1 - gir(t, bas(6), 0.6));
  const bg = mix(L.bg, X.bg, xr);
  const ink = mix(L.ink, X.cyan, xr);

  // ---- kanca
  const hook = 1 - gir(t, bas(1), 0.4);
  const shuffle = Math.floor(t * 2.5);
  const wob = Math.sin(t * 4) * 4;
  // ---- 1: şubeler kapanır
  const shops = gir(t, bas(1), 0.4) * (1 - gir(t, bas(2), 0.4));
  const closed = (i: number) => gir(t, an(1, 6) + i * 0.08, 0.25);
  // ---- 2: ilan
  const ad = gir(t, bas(2), 0.4) * (1 - gir(t, bas(3), 0.4));
  const adIn = gir(t, an(2, 2), 0.5);
  const sorry = gir(t, an(2, 15), 0.5);
  // ---- 3
  const res = gir(t, bas(3), 0.4) * (1 - gir(t, bas(4), 0.5));
  const lions = gir(t, an(3, 10), 0.5);
  // ---- 5
  const why = gir(t, bas(4) + 0.3, 0.4) * (1 - gir(t, bas(6), 0.4));
  const tag = (i: number) => gir(t, an(5, [1, 5, 8][i]), 0.4);
  const lesson = gir(t, an(5, 10), 0.5) * (1 - gir(t, bas(6), 0.4));
  // ---- 6
  const shop = gir(t, bas(6), 0.8);
  const msg = gir(t, an(6, 4), 0.5);
  const noDisc = gir(t, an(6, 14), 0.4);

  return (
    <AbsoluteFill style={{ background: bg }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <defs><filter id="bulanik"><feGaussianBlur stdDeviation="9" /></filter></defs>
        <PaperDefs xr={xr} />

        {hook > 0 && (
          <g opacity={hook}>
            <rect x={140} y={1230} width={800} height={20} rx={6} fill="#C9C2B4" />
            <g transform={`rotate(${wob},540,1230)`}><Bucket x={540} y={1230} s={2} /></g>
            <Letters x={540} y={640} size={150} k={shuffle} />
            {[0, 1, 2].map((i) => (
              <circle key={i} cx={karis(420, 660, i / 2)} cy={700 - ((t * 2 + i * 0.3) % 1) * 40} r={6} fill={L.accent} opacity={0.7} />
            ))}
          </g>
        )}

        {shops > 0 && (
          <g opacity={shops}>
            <text x={110} y={520} fontFamily="JetBrains Mono" fontSize={30} letterSpacing={3} fill={L.muted}>ŞUBAT 2018 · İNGİLTERE</text>
            {Array.from({ length: 15 }, (_, i) => {
              const x = 200 + (i % 5) * 170; const y = 700 + Math.floor(i / 5) * 200;
              const c = closed(i);
              return (
                <g key={i} transform={`translate(${x},${y})`}>
                  <rect x={-70} y={-60} width={140} height={120} rx={10} fill={L.paper} stroke={L.ink} strokeWidth={4} />
                  <rect x={-70} y={-60} width={140} height={30} fill={KIRMIZI} />
                  <rect x={-22} y={10} width={44} height={50} fill={mix('#F2C14E', '#3A3A3A', c)} />
                  {c > 0.5 && (
                    <g transform="rotate(-10)">
                      <rect x={-60} y={-20} width={120} height={36} rx={6} fill={L.ink} />
                      <text y={8} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={700} fontSize={20} fill="#FFFFFF">KAPALI</text>
                    </g>
                  )}
                </g>
              );
            })}
            <text x={540} y={1260} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={52} fill={L.ink} opacity={closed(14)}>Yüzlerce şube kapandı</text>
          </g>
        )}

        {ad > 0 && (
          <g opacity={ad}>
            <g transform={`translate(540,${karis(1100, 860, adIn)}) rotate(${karis(8, -2, adIn)})`} opacity={adIn}>
              <rect x={-380} y={-420} width={760} height={840} rx={8} fill="#F4F1EA" stroke="#00000030" strokeWidth={4} />
              <text x={-340} y={-370} fontFamily="JetBrains Mono" fontSize={22} letterSpacing={3} fill={L.muted}>TAM SAYFA İLAN</text>
              <Bucket x={0} y={120} s={1.3} />
              <Letters x={0} y={-290} size={100} k={3} blur={1} />
              <g opacity={sorry}>
                {[0, 1, 2].map((i) => <rect key={i} x={-300} y={190 + i * 44} width={[600, 540, 420][i]} height={22} rx={11} fill="#B9B3A8" />)}
                <text x={0} y={370} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={44} fill={L.ink}>Özür dileriz.</text>
              </g>
            </g>
          </g>
        )}

        {res > 0 && (
          <g opacity={res}>
            <g transform="translate(120,520)">
              <rect width={840} height={220} rx={28} fill={KIRMIZI} />
              <text x={50} y={130} fontFamily="Outfit" fontWeight={800} fontSize={100} fill="#FFFFFF">1 milyar+</text>
              <text x={50} y={186} fontFamily="JetBrains Mono" fontSize={24} letterSpacing={2} fill="#FFFFFF" opacity={0.85}>ERİŞİM · 3 AY · AJANS BEYANI</text>
            </g>
            <g opacity={lions}>
              {[0, 1, 2, 3].map((i) => (
                <g key={i} transform={`translate(${255 + i * 190},1000)`}>
                  <circle r={74} fill={i < 3 ? '#F2C14E' : '#C9CDD2'} stroke="#00000020" strokeWidth={6} />
                  <text y={18} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={48} fill={L.ink}>★</text>
                </g>
              ))}
              <text x={540} y={1160} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={26} letterSpacing={2} fill={L.muted}>CANNES · 3 ALTIN + 1 GÜMÜŞ</text>
            </g>
          </g>
        )}

        {why > 0 && (
          <g opacity={why}>
            <Bucket x={540} y={1290} s={1.2} xr={xr} />
            {['SAKLAMADI', 'KISA VE DÜRÜST', 'ESPRİLİ'].map((w, i) => (
              <g key={w} opacity={tag(i)} transform={`translate(540,${560 + i * 120})`}>
                <rect x={-260} y={-46} width={520} height={92} rx={46} fill="none" stroke={xr > 0.5 ? X.cyan : L.ink} strokeWidth={5} />
                <text y={14} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={700} fontSize={34} letterSpacing={3} fill={ink}>{w}</text>
              </g>
            ))}
          </g>
        )}

        {shop > 0 && (
          <g opacity={shop}>
            <rect x={240} y={440} width={600} height={860} rx={60} fill={L.ink} />
            <rect x={265} y={500} width={550} height={760} rx={30} fill={L.paper} />
            <text x={540} y={560} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={22} letterSpacing={2} fill={L.muted}>SENİN MAĞAZAN · 13:30</text>
            <g opacity={msg} transform="translate(300,620)">
              <rect width={480} height={260} rx={28} fill="#FFFFFF" stroke={L.line} strokeWidth={3} />
              <text x={30} y={66} fontFamily="Outfit" fontWeight={800} fontSize={34} fill={L.ink}>Siparişin bir gün</text>
              <text x={30} y={110} fontFamily="Outfit" fontWeight={800} fontSize={34} fill={L.ink}>gecikecek.</text>
              <text x={30} y={166} fontFamily="Outfit" fontSize={28} fill={L.muted}>Yarın kapında.</text>
              <text x={30} y={210} fontFamily="Outfit" fontSize={28} fill={L.muted}>Özür dileriz.</text>
            </g>
            <g opacity={noDisc} transform="translate(540,1040) rotate(-4)">
              <rect x={-220} y={-50} width={440} height={100} rx={20} fill={L.good} />
              <text y={14} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={36} fill="#FFFFFF">İndirim yok, dürüstlük var</text>
            </g>
          </g>
        )}
      </svg>

      <WorldQc script={script} style={{ position: 'absolute', left: 90, right: W - 990, top: 262, height: 150 }}>
        <Headline show={hook}>
          <span>Tavuk bitti.</span>
          <span style={{ display: 'block', color: L.accent }}>Özür ödül aldı.</span>
        </Headline>
        <Headline show={lesson}>
          <span style={{ color: xr > 0.5 ? X.cyan : L.ink }}>Hatayı saklamadı,</span>
          <span style={{ display: 'block', color: L.accent }}>esprili özür diledi.</span>
        </Headline>
      </WorldQc>
    </AbsoluteFill>
  );
}
