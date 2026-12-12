// Dünya: "Godiva" (Ülker / Yıldız Holding; Campbell basın bülteni 2007: 850 milyon dolar, Godiva yıllık satışı ~500 milyon dolar;
// Capital 2008: 80 yıllık Belçikalı marka, Türkiye tarihinin en büyük yurt dışı şirket alımı). Logo yok: genel bisküvi paketi
// ve genel altın renkli çikolata kutusu. Kişi gösterilmez.
// 17.11/25.11 kuralı: 0. kare dolu ve hareketli, ürün görünür (bisküvi paketi → altın kutu, etiket sallanıyor).
// Akış: bisküvi rafı / lüks vitrin → "SATILDI" 2007 → 850 milyon, 500 milyon → röntgen: sıfırdan yol vs hazır marka
// → genel ders: etiketin arkasına bak.
// Bölümler: 0 kanca, 1 iki dünya, 2 alım, 3 sonuç, 4 röntgen, 5 neden + ders, 6 genel ders, 7 REHBER.
import { AbsoluteFill } from 'remotion';
import { W } from '../theme.ts';
import { gir, Headline, karis, L, mix, PaperDefs, useTimeline, WorldQc, X, type WorldProps } from './kit.tsx';

const ALTIN = '#C9A227';
const KAKAO = '#4A2C1D';

function Biscuit({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-110} y={-70} width={220} height={140} rx={14} fill="#D8322B" />
      <path d="M-110 -70 L-130 -50 L-130 50 L-110 70 Z M110 -70 L130 -50 L130 50 L110 70 Z" fill="#B0261F" />
      {[-50, 0, 50].map((dx) => <circle key={dx} cx={dx} cy={0} r={30} fill="#E9B96E" stroke="#C99A55" strokeWidth={4} />)}
    </g>
  );
}

function GoldBox({ x, y, s, xr = 0, lid = 0 }: { x: number; y: number; s: number; xr?: number; lid?: number }) {
  const line = xr > 0.5 ? X.cyan : '#00000030';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-140} y={-100} width={280} height={140} rx={10} fill={xr > 0.5 ? 'none' : ALTIN} stroke={line} strokeWidth={4} />
      {lid > 0 && xr <= 0.5 && [-80, -27, 27, 80].map((dx) => <circle key={dx} cx={dx} cy={-30} r={22} fill={KAKAO} />)}
      <g transform={`translate(0,${-100 - 80 * lid}) rotate(${-10 * lid})`}>
        <rect x={-150} y={-40} width={300} height={40} rx={8} fill={xr > 0.5 ? 'none' : '#E0BC45'} stroke={line} strokeWidth={4} />
        <rect x={-14} y={-40} width={28} height={40} fill={xr > 0.5 ? 'none' : '#8E1B2E'} />
      </g>
      {xr <= 0.5 && <rect x={-14} y={-100} width={28} height={140} fill="#8E1B2E" />}
    </g>
  );
}

export function Godiva({ script }: WorldProps) {
  const { t, an, bas } = useTimeline(script);
  const xr = gir(t, bas(4), 0.5) * (1 - gir(t, bas(6), 0.6));
  const bg = mix(L.bg, X.bg, xr);
  const ink = mix(L.ink, X.cyan, xr);

  const hook = 1 - gir(t, bas(1), 0.4);
  const swing = Math.sin(t * 3) * 8;
  const two = gir(t, bas(1), 0.4) * (1 - gir(t, bas(2), 0.4));
  const lux = gir(t, an(1, 6), 0.5);
  const buy = gir(t, bas(2), 0.4) * (1 - gir(t, bas(3), 0.4));
  const stamp = gir(t, an(2, 8), 0.3);
  const res = gir(t, bas(3), 0.4) * (1 - gir(t, bas(4), 0.5));
  const bar = gir(t, an(3, 2), 0.8);
  const first = gir(t, an(3, 10), 0.5);
  const why = gir(t, bas(4) + 0.3, 0.4) * (1 - gir(t, bas(6), 0.4));
  const strike = gir(t, an(5, 4), 0.4);
  const fast = gir(t, an(5, 7), 0.6);
  const lesson = gir(t, an(5, 12), 0.5) * (1 - gir(t, bas(6), 0.4));
  const gen = gir(t, bas(6), 0.8);
  const flip = gir(t, an(6, 7), 0.6);
  const lens = gir(t, an(6, 9), 0.5);

  return (
    <AbsoluteFill style={{ background: bg }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <PaperDefs xr={xr} />

        {hook > 0 && (
          <g opacity={hook}>
            <rect x={80} y={1220} width={920} height={22} rx={6} fill="#C9C2B4" />
            <Biscuit x={270} y={1150} s={1.3} />
            <GoldBox x={760} y={1180} s={1.4} lid={0.5 + 0.5 * Math.sin(t * 2)} />
            <path d="M420 1090 Q520 1000 600 1080" stroke={L.accent} strokeWidth={8} fill="none" />
            <path d="M580 1056 L604 1086 L568 1092" stroke={L.accent} strokeWidth={8} fill="none" strokeLinejoin="round" />
            <g transform={`translate(760,700) rotate(${swing})`}>
              <path d="M0 -120 L0 -60" stroke={L.ink} strokeWidth={4} />
              <rect x={-170} y={-60} width={340} height={110} rx={16} fill={L.ink} />
              <text y={6} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={44} fill="#FFFFFF">850 milyon</text>
              <text y={38} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={22} letterSpacing={3} fill="#FFFFFF" opacity={0.8}>DOLAR</text>
            </g>
          </g>
        )}

        {two > 0 && (
          <g opacity={two}>
            <text x={130} y={560} fontFamily="JetBrains Mono" fontSize={28} letterSpacing={3} fill={L.muted}>BİSKÜVİ RAFI</text>
            <rect x={110} y={900} width={400} height={20} rx={6} fill="#C9C2B4" />
            <Biscuit x={310} y={840} s={0.9} />
            <g opacity={lux}>
              <text x={600} y={560} fontFamily="JetBrains Mono" fontSize={28} letterSpacing={3} fill={L.muted}>LÜKS VİTRİN</text>
              <path d="M600 900 L600 700 Q780 560 960 700 L960 900 Z" fill="#FFFFFF" fillOpacity={0.35} stroke="#8FA9B8" strokeWidth={4} />
              <GoldBox x={780} y={880} s={0.9} />
              <text x={780} y={980} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={24} letterSpacing={2} fill={L.ink}>BELÇİKA · 80 YILLIK</text>
            </g>
          </g>
        )}

        {buy > 0 && (
          <g opacity={buy}>
            <GoldBox x={540} y={1100} s={2.2} />
            <text x={540} y={560} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={32} letterSpacing={3} fill={L.muted}>2007 · YILDIZ HOLDİNG</text>
            {stamp > 0 && (
              <g transform={`translate(540,760) rotate(-12) scale(${karis(1.6, 1, stamp)})`} opacity={stamp}>
                <rect x={-230} y={-70} width={460} height={140} rx={16} fill="none" stroke={L.accent} strokeWidth={12} />
                <text y={26} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={80} fill={L.accent}>SATILDI</text>
              </g>
            )}
          </g>
        )}

        {res > 0 && (
          <g opacity={res}>
            <g transform="translate(120,520)">
              <rect width={840} height={220} rx={28} fill={ALTIN} />
              <text x={50} y={130} fontFamily="Outfit" fontWeight={800} fontSize={96} fill={L.ink}>850 milyon</text>
              <text x={50} y={186} fontFamily="JetBrains Mono" fontSize={24} letterSpacing={2} fill={L.ink} opacity={0.8}>DOLAR · SATIN ALMA BEDELİ</text>
            </g>
            <g transform="translate(120,820)">
              <text y={0} fontFamily="JetBrains Mono" fontSize={24} letterSpacing={2} fill={L.muted}>GODIVA'NIN YILLIK SATIŞI</text>
              <rect y={24} width={840} height={60} rx={14} fill={L.line} />
              <rect y={24} width={840 * (500 / 850) * bar} height={60} rx={14} fill={KAKAO} />
              <text x={24} y={66} fontFamily="Outfit" fontWeight={800} fontSize={32} fill="#FFFFFF" opacity={bar}>~500 milyon dolar</text>
            </g>
            <g opacity={first} transform="translate(540,1120)">
              <rect x={-420} y={-70} width={840} height={140} rx={24} fill={L.ink} />
              <text y={-6} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={38} fill="#FFFFFF">Türkiye'nin en büyük</text>
              <text y={40} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={38} fill="#FFFFFF">yurt dışı şirket alımı</text>
            </g>
            <text x={540} y={1240} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={20} letterSpacing={2} fill={L.muted} opacity={first}>CAPITAL · 2008 İTİBARIYLA</text>
          </g>
        )}

        {why > 0 && (
          <g opacity={why}>
            <g transform="translate(0,0)">
              <path d="M160 1180 C 260 820, 420 1200, 520 880 S 760 1150, 900 820" stroke={xr > 0.5 ? X.cyan : L.ink} strokeWidth={8} fill="none" strokeDasharray="18 14" opacity={0.6} />
              <text x={160} y={1240} fontFamily="JetBrains Mono" fontWeight={700} fontSize={28} letterSpacing={3} fill={ink}>SIFIRDAN MARKA</text>
              <line x1={140} y1={1230} x2={karis(140, 500, strike)} y2={1230} stroke={L.accent} strokeWidth={10} />
            </g>
            <g opacity={fast}>
              <path d={`M160 600 L${karis(160, 860, fast)} 600`} stroke={L.accent} strokeWidth={16} strokeLinecap="round" />
              <path d={`M${karis(160, 860, fast) - 30} 570 L${karis(160, 860, fast) + 10} 600 L${karis(160, 860, fast) - 30} 630`} stroke={L.accent} strokeWidth={16} fill="none" strokeLinejoin="round" />
              <text x={160} y={560} fontFamily="JetBrains Mono" fontWeight={700} fontSize={30} letterSpacing={3} fill={ink}>HAZIR MARKA</text>
              <GoldBox x={900} y={700} s={0.6} xr={xr} />
            </g>
          </g>
        )}

        {gen > 0 && (
          <g opacity={gen}>
            <g transform={`translate(540,900) scale(${Math.cos(flip * Math.PI) >= 0 ? Math.cos(flip * Math.PI) : -Math.cos(flip * Math.PI)},1)`}>
              <rect x={-220} y={-280} width={440} height={560} rx={24} fill={flip < 0.5 ? '#D8322B' : L.paper} stroke={L.ink} strokeWidth={5} />
              {flip < 0.5 ? (
                <circle cx={0} cy={0} r={110} fill="#E9B96E" />
              ) : (
                <g>
                  {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-170} y={-200 + i * 50} width={[340, 280, 300, 220, 260][i]} height={18} rx={9} fill={L.line} />)}
                  <text x={-170} y={140} fontFamily="JetBrains Mono" fontWeight={700} fontSize={30} fill={L.ink}>ÜRETİCİ:</text>
                  <text x={-170} y={190} fontFamily="JetBrains Mono" fontWeight={700} fontSize={30} fill={L.accent}>?</text>
                </g>
              )}
            </g>
            {lens > 0 && (
              <g opacity={lens} transform="translate(640,1100)">
                <circle r={90} fill="none" stroke={L.ink} strokeWidth={12} />
                <line x1={64} y1={64} x2={140} y2={140} stroke={L.ink} strokeWidth={18} strokeLinecap="round" />
              </g>
            )}
          </g>
        )}
      </svg>

      <WorldQc script={script} style={{ position: 'absolute', left: 90, right: W - 990, top: 262, height: 150 }}>
        <Headline show={hook}>
          <span>Bisküvici,</span>
          <span style={{ display: 'block', color: L.accent }}>lüks çikolatayı aldı.</span>
        </Headline>
        <Headline show={lesson}>
          <span style={{ color: xr > 0.5 ? X.cyan : L.ink }}>Sıfırdan kurmadı,</span>
          <span style={{ display: 'block', color: L.accent }}>hazırı aldı.</span>
        </Headline>
      </WorldQc>
    </AbsoluteFill>
  );
}
