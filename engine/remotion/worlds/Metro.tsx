// Dünya: "Metro marketi" (Tesco Homeplus, Seul 2011; AFP/Phys.org: 500 ürün, 13:00'ten önceki sipariş aynı gün;
// Business Today vaka çalışması: online satış %130 — ajansın ödül başvurusuna dayanıyor). Logo yok: genel ürün kutucukları.
// 17.11/25.11 kuralı: 0. kare dolu ve hareketli, ürün görünür (metro duvarında raf fotoğrafı, telefon kodu okutuyor, sepet doluyor).
// Akış: perondaki bekleyenler → duvar rafa döner, okut, aynı gün teslim → %130 (ajans) → röntgen: bekleme süresi sepete döner
// → mağazan: kargo kutusunda sepete ekleyen karekod.
// Bölümler: 0 kanca, 1 peron, 2 sanal raf, 3 sonuç, 4 röntgen, 5 neden + ders, 6 mağazan, 7 REHBER.
import { AbsoluteFill } from 'remotion';
import { W } from '../theme.ts';
import { Figure, gir, Headline, karis, L, mix, PaperDefs, useTimeline, WorldQc, X, type WorldProps } from './kit.tsx';

const URUN = ['#E8402A', '#F2C14E', '#2E9E5B', '#3B6FD8', '#D94F9B', '#F08A24', '#7B4FD9', '#1BA6A6'];

function Tile({ x, y, i, s = 1 }: { x: number; y: number; i: number; s?: number }) {
  const c = URUN[i % URUN.length];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-46} y={-46} width={92} height={92} rx={10} fill="#FFFFFF" />
      {i % 3 === 0 && <rect x={-22} y={-34} width={44} height={68} rx={8} fill={c} />}
      {i % 3 === 1 && <circle r={30} fill={c} />}
      {i % 3 === 2 && <rect x={-32} y={-24} width={64} height={48} rx={6} fill={c} />}
    </g>
  );
}

function Qr({ x, y, s }: { x: number; y: number; s: number }) {
  const cells = Array.from({ length: 49 }, (_, i) => (Math.imul(i + 7, 2654435761) >>> 0) % 5 < 2 || [0, 6, 42, 48].includes(i));
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-80} y={-80} width={160} height={160} fill="#FFFFFF" />
      {cells.map((on, i) => on && <rect key={i} x={-70 + (i % 7) * 20} y={-70 + Math.floor(i / 7) * 20} width={20} height={20} fill={L.ink} />)}
    </g>
  );
}

function Phone({ x, y, s, scan }: { x: number; y: number; s: number; scan: number }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-90} y={-170} width={180} height={340} rx={28} fill={L.ink} />
      <rect x={-76} y={-140} width={152} height={280} rx={14} fill="#2A2A2A" />
      <rect x={-56} y={-70} width={112} height={112} fill="none" stroke="#FFFFFF" strokeWidth={4} strokeDasharray="20 10" />
      <line x1={-56} x2={56} y1={-70 + 112 * scan} y2={-70 + 112 * scan} stroke={L.accent} strokeWidth={5} />
    </g>
  );
}

export function Metro({ script }: WorldProps) {
  const { t, an, bas } = useTimeline(script);
  const xr = gir(t, bas(4), 0.5) * (1 - gir(t, bas(6), 0.6));
  const bg = mix(L.bg, X.bg, xr);
  const ink = mix(L.ink, X.cyan, xr);
  const scan = (t * 1.2) % 1;

  // ---- kanca
  const hook = 1 - gir(t, bas(1), 0.4);
  const added = Math.floor(t * 1.2);
  // ---- 1: peron
  const plat = gir(t, bas(1), 0.4) * (1 - gir(t, bas(2), 0.4));
  // ---- 2: duvar rafa döner
  const wall = gir(t, bas(2), 0.4) * (1 - gir(t, bas(3), 0.4));
  const photo = gir(t, an(2, 9), 0.6);
  const order = gir(t, an(2, 16), 0.5);
  const truck = gir(t, an(2, 22), Math.max(0.8, bas(3) - an(2, 22) - 0.3));
  // ---- 3
  const res = gir(t, bas(3), 0.4) * (1 - gir(t, bas(4), 0.5));
  const bar = gir(t, an(3, 5), 0.8);
  // ---- 5
  const why = gir(t, bas(4) + 0.3, 0.4) * (1 - gir(t, bas(6), 0.4));
  const turn = gir(t, an(5, 6), 0.8);
  const lesson = gir(t, an(5, 8), 0.5) * (1 - gir(t, bas(6), 0.4));
  // ---- 6
  const shop = gir(t, bas(6), 0.8);
  const scan6 = gir(t, an(6, 6), 0.5);
  const done = gir(t, an(6, 9), 0.4);

  return (
    <AbsoluteFill style={{ background: bg }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <PaperDefs xr={xr} />

        {hook > 0 && (
          <g opacity={hook}>
            <rect x={60} y={480} width={960} height={560} rx={20} fill="#D8D2C6" />
            <rect x={60} y={1040} width={960} height={30} fill="#F2C14E" />
            {Array.from({ length: 24 }, (_, i) => <Tile key={i} x={150 + (i % 8) * 112} y={560 + Math.floor(i / 8) * 130} i={i} />)}
            <Phone x={760} y={1080} s={1.4} scan={scan} />
            <g transform="translate(300,1170)">
              <rect x={-200} y={-60} width={400} height={120} rx={60} fill={L.ink} opacity={0.4 + 0.6 * ((added % 2) ? 1 : 0.6)} />
              <text y={16} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={40} fill="#FFFFFF">+ Sepete eklendi</text>
            </g>
          </g>
        )}

        {plat > 0 && (
          <g opacity={plat}>
            <rect x={60} y={1200} width={960} height={30} fill="#F2C14E" />
            <rect x={60} y={500} width={960} height={600} rx={20} fill="#D8D2C6" />
            {[0, 1, 2, 3, 4].map((i) => <Figure key={i} x={180 + i * 180} y={1190} s={1.1} c={L.ink} face={-1} walk={0} />)}
            <g transform="translate(540,700)">
              <rect x={-260} y={-70} width={520} height={140} rx={16} fill={L.ink} />
              <text y={18} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={700} fontSize={36} fill="#F2C14E">TREN BEKLENİYOR</text>
            </g>
            <text x={110} y={470} fontFamily="JetBrains Mono" fontSize={30} letterSpacing={3} fill={L.muted}>2011 · SEUL · METRO</text>
          </g>
        )}

        {wall > 0 && (
          <g opacity={wall}>
            <rect x={60} y={480} width={960} height={560} rx={20} fill="#D8D2C6" />
            {Array.from({ length: 24 }, (_, i) => (
              <g key={i} opacity={gir(t, an(2, 9) + i * 0.03, 0.2)}><Tile x={150 + (i % 8) * 112} y={560 + Math.floor(i / 8) * 130} i={i + 3} /></g>
            ))}
            <text x={110} y={460} fontFamily="JetBrains Mono" fontSize={28} letterSpacing={3} fill={L.muted} opacity={photo}>DUVARDA 500 ÜRÜN</text>
            <g opacity={order}>
              <Phone x={300} y={1160} s={0.9} scan={scan} />
              <text x={420} y={1140} fontFamily="Outfit" fontWeight={800} fontSize={40} fill={L.ink}>13:00'ten önce sipariş</text>
              <text x={420} y={1190} fontFamily="Outfit" fontWeight={800} fontSize={40} fill={L.accent}>→ aynı gün kapında</text>
            </g>
            {truck > 0 && (
              <g transform={`translate(${karis(-200, 900, truck)},1270)`}>
                <rect x={-90} y={-60} width={130} height={60} rx={8} fill={L.accent} />
                <rect x={40} y={-44} width={50} height={44} rx={6} fill={L.ink} />
                <circle cx={-60} cy={4} r={14} fill={L.ink} /><circle cx={60} cy={4} r={14} fill={L.ink} />
              </g>
            )}
          </g>
        )}

        {res > 0 && (
          <g opacity={res}>
            <g transform="translate(120,520)">
              <rect width={840} height={220} rx={28} fill={L.ink} />
              <text x={50} y={130} fontFamily="Outfit" fontWeight={800} fontSize={100} fill="#FFFFFF">%130</text>
              <text x={50} y={186} fontFamily="JetBrains Mono" fontSize={24} letterSpacing={2} fill="#FFFFFF" opacity={0.8}>ONLINE SATIŞ ARTIŞI · AJANS BEYANI</text>
            </g>
            {[0, 1].map((i) => {
              const h = i === 0 ? 220 : karis(220, 506, bar);
              return (
                <g key={i} transform={`translate(${330 + i * 420},1200)`}>
                  <rect x={-110} y={-h} width={220} height={h} rx={18} fill={i === 0 ? L.line : L.accent} />
                  <text y={50} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={26} letterSpacing={2} fill={L.muted}>{i === 0 ? 'ÖNCE' : 'SONRA'}</text>
                </g>
              );
            })}
          </g>
        )}

        {why > 0 && (
          <g opacity={why}>
            <g transform="translate(140,760)">
              <rect width={800} height={140} rx={20} fill="none" stroke={xr > 0.5 ? X.cyan : L.ink} strokeWidth={5} />
              <rect width={800 * (1 - turn)} height={140} rx={20} fill={xr > 0.5 ? X.cyan : L.muted} opacity={0.25} />
              <rect x={800 * (1 - turn)} width={800 * turn} height={140} rx={20} fill={L.accent} opacity={0.85} />
              <text x={400} y={90} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={700} fontSize={40} letterSpacing={3} fill={turn > 0.5 ? '#FFFFFF' : ink}>{turn > 0.5 ? 'SEPET' : 'BEKLEME'}</text>
            </g>
            <text x={540} y={1020} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={28} letterSpacing={3} fill={ink}>TREN GELENE KADAR</text>
          </g>
        )}

        {shop > 0 && (
          <g opacity={shop}>
            <path d="M160 1220 L700 1220 L700 760 L160 760 Z" fill="#C99B66" />
            <path d="M160 760 L260 640 L800 640 L700 760 Z" fill="#B48552" />
            <path d="M700 760 L800 640 L800 1100 L700 1220 Z" fill="#A87C4C" />
            <Qr x={430} y={990} s={1.3} />
            <text x={430} y={1170} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={22} letterSpacing={2} fill="#FFFFFF">OKUT, SEPETE EKLENSİN</text>
            <g opacity={scan6}><Phone x={860} y={900} s={1} scan={scan} /></g>
            {done > 0 && (
              <g opacity={done} transform="translate(780,600)">
                <rect x={-200} y={-50} width={400} height={100} rx={50} fill={L.good} />
                <text y={14} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={38} fill="#FFFFFF">Sepete eklendi ✓</text>
              </g>
            )}
          </g>
        )}
      </svg>

      <WorldQc script={script} style={{ position: 'absolute', left: 90, right: W - 990, top: 262, height: 150 }}>
        <Headline show={hook}>
          <span>Tren beklerken</span>
          <span style={{ display: 'block', color: L.accent }}>sepet doldu.</span>
        </Headline>
        <Headline show={lesson}>
          <span style={{ color: xr > 0.5 ? X.cyan : L.ink }}>Ölü zaman,</span>
          <span style={{ display: 'block', color: L.accent }}>sepete döndü.</span>
        </Headline>
      </WorldQc>
    </AbsoluteFill>
  );
}
