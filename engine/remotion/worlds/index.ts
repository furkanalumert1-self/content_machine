// Özel çizim dünyaları: konu bankasında story.world bu anahtarlardan birini gösterir.
import type { ComponentType } from 'react';
import type { WorldProps } from './kit.tsx';
import { Ceket } from './Ceket.tsx';
import { Cukur } from './Cukur.tsx';
import { Aclik } from './Aclik.tsx';
import { Seffaf } from './Seffaf.tsx';
import { Kavanoz } from './Kavanoz.tsx';
import { Deneme } from './Deneme.tsx';
import { FiyatPaket } from './FiyatPaket.tsx';
import { Cezve } from './Cezve.tsx';
import { Kova } from './Kova.tsx';
import { Metro } from './Metro.tsx';
import { Sise } from './Sise.tsx';
import { Kemer } from './Kemer.tsx';
import { Godiva } from './Godiva.tsx';
import { Tabela } from './Tabela.tsx';
import { Rehber } from './Rehber.tsx';
import { Degirmen } from './Degirmen.tsx';
import { BarisBurger } from './BarisBurger.tsx';
import { Nugget } from './Nugget.tsx';
import { Kumbara } from './Kumbara.tsx';
import { Iki } from './Iki.tsx';
import { Alici } from './Alici.tsx';
import { Cizim } from './Cizim.tsx';
import { Depo } from './Depo.tsx';
import { Detour } from './Detour.tsx';
import { Fiyat9 } from './Fiyat9.tsx';
import { Fragman } from './Fragman.tsx';
import { Gevrek } from './Gevrek.tsx';
import { Isim } from './Isim.tsx';
import { Karanlik } from './Karanlik.tsx';
import { Isimli } from './Isimli.tsx';
import { Kuf } from './Kuf.tsx';
import { Ortak } from './Ortak.tsx';
import { Piyano } from './Piyano.tsx';
import { Raf } from './Raf.tsx';
import { Recel } from './Recel.tsx';
import { Stratos } from './Stratos.tsx';
import { TekTik } from './TekTik.tsx';
import { Tugla } from './Tugla.tsx';
import { Zaman } from './Zaman.tsx';
import { Tuzak } from './Tuzak.tsx';

export const WORLDS: Record<string, ComponentType<WorldProps>> = {
  tuzak: Tuzak,
  recel: Recel,
  fiyat9: Fiyat9,
  stratos: Stratos,
  piyano: Piyano,
  isim: Isim,
  raf: Raf,
  detour: Detour,
  cukur: Cukur,
  ceket: Ceket,
  tugla: Tugla,
  tektik: TekTik,
  zaman: Zaman,
  kuf: Kuf,
  karanlik: Karanlik,
  fragman: Fragman,
  alici: Alici,
  isimli: Isimli,
  cizim: Cizim,
  ortak: Ortak,
  gevrek: Gevrek,
  depo: Depo,
  aclik: Aclik,
  seffaf: Seffaf,
  kavanoz: Kavanoz,
  deneme: Deneme,
  fiyatpaket: FiyatPaket,
  cezve: Cezve,
  kova: Kova,
  metro: Metro,
  sise: Sise,
  kemer: Kemer,
  godiva: Godiva,
  tabela: Tabela,
  rehber: Rehber,
  degirmen: Degirmen,
  barisburger: BarisBurger,
  nugget: Nugget,
  kumbara: Kumbara,
  iki: Iki,
};
