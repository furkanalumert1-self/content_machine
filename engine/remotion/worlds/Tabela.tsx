// Dünya: "IHOb" (IHOP 2018; CNBC 2019: müşteri trafiği 10 çeyrektir düşüyordu; şirket yöneticisine göre kampanya sonrası 4 kat burger,
// en yoğun dönemde haftada 500 bin burger — şirket beyanı). Logo yok: düz yazılı genel tabela, genel pankek ve burger.
// 17.11/25.11 kuralı: 0. kare dolu ve hareketli, ürün görünür (tabelada P ↔ b dönüyor, altta pankek, şurup akıyor).
// Akış: 10 çeyrek düşüş → P harfi b olur, "b ne?" → burger → 4 kat (şirket beyanı) → röntgen: bilmece → merak → deneme
// → genel ders: doğrudan söyleme, merak uyandır.
// Bölümler: 0 kanca, 1 düşüş, 2 bilmece, 3 sonuç, 4 röntgen, 5 neden + ders, 6 genel ders, 7 REHBER.
import { AbsoluteFill } from 'remotion';
import { W } from '../theme.ts';
import { Figure, gir, Headline, karis, L, mix, PaperDefs, useTimeline, WorldQc, X, type WorldProps } from './kit.tsx';

const MAVI = '#1F4FA8';

function Sign({ x, y, s, flip }: { x: number; y: number; s: number; flip: number }) {
  const sc = Math.abs(Math.cos(flip * Math.PI));
  const isB = flip > 0.5;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-300} y={-110} width={600} height={220} rx={30} fill={MAVI} />
      <text x={-90} y={50} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={150} fill="#FFFFFF">IHO</text>
      <g transform={`translate(150,0) scale(${sc},1)`}>
        <text y={50} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={150} fill={isB ? '#F2C14E' : '#FFFFFF'}>{isB ? 'b' : 'P'}</text>
      </g>
    </g>
  );
}

function Pancakes({ x, y, s, t }: { x: number; y: number; s: number; t: number }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={10} rx={170} ry={26} fill="#FFFFFF" stroke="#00000020" strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={0} cy={-i * 34} rx={130} ry={26} fill="#D9A05B" stroke="#B87F3E" strokeWidth={4} />)}
      <path d={`M-60 -112 Q0 -130 60 -112 L60 ${-90 + 30 * ((t * 0.8) % 1)} Q54 ${-80 + 30 * ((t * 0.8) % 1)} 48 -100 Z`} fill="#7A3E12" opacity={0.9} />
      <rect x={-22} y={-140} width={44} height={26} rx={6} fill="#F7E7A8" />
    </g>
  );
}

function Burger({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-100 -40 Q0 -140 100 -40 Z" fill="#D9A05B" />
      <rect x={-104} y={-40} width={208} height={16} rx={6} fill="#5BB04B" />
      <rect x={-100} y={-24} width={200} height={30} rx={10} fill="#6B3A1E" />
      <rect x={-100} y={6} width={200} height={26} rx={10} fill="#D9A05B" />
    </g>
  );
}

export function Tabela({ script }: WorldProps) {
  const { t, an, bas } = useTimeline(script);
  const xr = gir(t, bas(4), 0.5) * (1 - gir(t, bas(6), 0.6));
  const bg = mix(L.bg, X.bg, xr);
  const ink = mix(L.ink, X.cyan, xr);

  const hook = 1 - gir(t, bas(1), 0.4);
  const flip0 = 0.5 - 0.5 * Math.cos(t * 2.2);
  const drop = gir(t, bas(1), 0.4) * (1 - gir(t, bas(2), 0.4));
  const bars = gir(t, an(1, 6), 1);
  const riddle = gir(t, bas(2), 0.4) * (1 - gir(t, bas(3), 0.4));
  const flip2 = gir(t, an(2, 5), 0.6);
  const ask = gir(t, an(2, 8), 0.4);
  const answer = gir(t, an(2, 13), 0.4);
  const res = gir(t, bas(3), 0.4) * (1 - gir(t, bas(4), 0.5));
  const four = gir(t, an(3, 8), 0.8);
  const week = gir(t, an(3, 12), 0.5);
  const why = gir(t, bas(4) + 0.3, 0.4) * (1 - gir(t, bas(6), 0.4));
  const node = (i: number) => gir(t, an(5, [4, 8, 14][i]), 0.4);
  const lesson = gir(t, an(5, 16), 0.5) * (1 - gir(t, bas(6), 0.4));
  const gen = gir(t, bas(6), 0.8);
  const peek = gir(t, an(6, 6), 0.6);

  return (
    <AbsoluteFill style={{ background: bg }}>
      <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0 }}>
        <PaperDefs xr={xr} />

        {hook > 0 && (
          <g opacity={hook}>
            <Sign x={540} y={620} s={1.25} flip={flip0} />
            <Pancakes x={540} y={1180} s={1.9} t={t} />
          </g>
        )}

        {drop > 0 && (
          <g opacity={drop}>
            <Pancakes x={540} y={700} s={1.1} t={t} />
            {Array.from({ length: 10 }, (_, i) => {
              const h = karis(300, 120, i / 9);
              return <rect key={i} x={150 + i * 80} y={1200 - h * Math.min(1, bars * 10 - i + 1)} width={56} height={h * Math.max(0, Math.min(1, bars * 10 - i + 1))} rx={8} fill={i > 6 ? L.accent : L.muted} />;
            })}
            <text x={540} y={1260} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={26} letterSpacing={2} fill={L.muted}>10 ÇEYREK · MÜŞTERİ AZALIYOR</text>
          </g>
        )}

        {riddle > 0 && (
          <g opacity={riddle}>
            <Sign x={540} y={620} s={1.25} flip={flip2} />
            <text x={110} y={480} fontFamily="JetBrains Mono" fontSize={30} letterSpacing={3} fill={L.muted}>2018 YAZI</text>
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <Figure x={260 + i * 280} y={1220} s={1.1} c={L.ink} face={i === 1 ? 1 : -1} />
                <g opacity={ask * (1 - answer)} transform={`translate(${300 + i * 280},${960 - (i % 2) * 30})`}>
                  <rect x={-70} y={-50} width={140} height={90} rx={20} fill="#FFFFFF" stroke={L.ink} strokeWidth={4} />
                  <text y={18} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={50} fill={L.accent}>b?</text>
                </g>
              </g>
            ))}
            {answer > 0 && (
              <g opacity={answer} transform={`translate(540,930) scale(${karis(0.6, 1, answer)})`}>
                <Burger x={0} y={0} s={1.4} />
                <text y={130} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={60} fill={L.ink}>b = burger</text>
              </g>
            )}
          </g>
        )}

        {res > 0 && (
          <g opacity={res}>
            <g transform="translate(120,520)">
              <rect width={840} height={220} rx={28} fill={MAVI} />
              <text x={50} y={130} fontFamily="Outfit" fontWeight={800} fontSize={100} fill="#FFFFFF">4 kat</text>
              <text x={50} y={186} fontFamily="JetBrains Mono" fontSize={24} letterSpacing={2} fill="#FFFFFF" opacity={0.8}>BURGER SATIŞI · ŞİRKET BEYANI</text>
            </g>
            <Burger x={240} y={960} s={0.9} />
            <text x={240} y={1060} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={26} fill={L.muted}>ÖNCE</text>
            {[0, 1, 2, 3].map((i) => (
              <g key={i} opacity={gir(four, i * 0.22, 0.3)}><Burger x={560 + (i % 2) * 230} y={900 + Math.floor(i / 2) * 120} s={0.75} /></g>
            ))}
            <text x={675} y={1100} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={26} fill={L.muted}>SONRA</text>
            <text x={540} y={1240} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={46} fill={L.ink} opacity={week}>En yoğun dönem: haftada 500 bin</text>
          </g>
        )}

        {why > 0 && (
          <g opacity={why}>
            {['BİLMECE', 'MERAK', 'DENEME'].map((w, i) => (
              <g key={w} opacity={0.25 + 0.75 * node(i)} transform={`translate(540,${620 + i * 260})`}>
                <rect x={-240} y={-70} width={480} height={140} rx={70} fill="none" stroke={xr > 0.5 ? X.cyan : L.ink} strokeWidth={6} />
                <text y={16} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={700} fontSize={44} letterSpacing={4} fill={ink}>{w}</text>
                {i < 2 && <path d="M0 80 L0 180 M-20 160 L0 184 L20 160" stroke={L.accent} strokeWidth={8} fill="none" opacity={node(i + 1)} />}
              </g>
            ))}
          </g>
        )}

        {gen > 0 && (
          <g opacity={gen}>
            <g transform="translate(540,940)">
              <rect x={-220} y={-160} width={440} height={320} rx={24} fill="#C99B66" />
              <g transform={`translate(0,-160) rotate(${-25 * peek})`}>
                <rect x={-230} y={-40} width={460} height={50} rx={10} fill="#A87C4C" />
              </g>
              <text y={60} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={200} fill="#FFFFFF" opacity={1 - peek * 0.5}>?</text>
              {peek > 0 && <circle cx={-120} cy={-210 - 40 * peek} r={16} fill="#F2C14E" opacity={peek} />}
              {peek > 0 && <circle cx={-60} cy={-250 - 40 * peek} r={10} fill="#F2C14E" opacity={peek} />}
            </g>
            <text x={540} y={1260} textAnchor="middle" fontFamily="Outfit" fontWeight={800} fontSize={56} fill={L.ink}>Merak uyandır.</text>
          </g>
        )}
      </svg>

      <WorldQc script={script} style={{ position: 'absolute', left: 90, right: W - 990, top: 262, height: 150 }}>
        <Headline show={hook}>
          <span>Tek harf değişti.</span>
          <span style={{ display: 'block', color: L.accent }}>Herkes "b ne?" dedi.</span>
        </Headline>
        <Headline show={lesson}>
          <span style={{ color: xr > 0.5 ? X.cyan : L.ink }}>Söylemedi,</span>
          <span style={{ display: 'block', color: L.accent }}>merak ettirdi.</span>
        </Headline>
      </WorldQc>
    </AbsoluteFill>
  );
}
