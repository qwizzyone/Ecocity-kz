const wiki = (file: string) =>
  "https://" + "commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(file) + "?width=900";

  
export const cityPhotos: Record<string, string> = {
  burabay: wiki("Burabay Lake, Kazakhstan.jpg"),
  balkhash: wiki("Lake Balkhash from space.jpg"),
  aktobe: wiki("Aktobe city.jpg"),
  almaty: wiki("Almaty city skyline.jpg"),
  aral: wiki("Aral Sea 1989-2014.jpg"),
  astana: wiki("Nurjol Boulevard, Astana.jpg"),
  atyrau: wiki("Atyrau Ural River.jpg"),
  charyn: wiki("Charyn Canyon, Kazakhstan.jpg"),
  ekibastuz: wiki("Ekibastuz GRES-2.jpg"),
  karaganda: wiki("Karaganda Independence Square.jpg"),
  kokshetau: wiki("Kokshetau view.jpg"),
  kostanay: wiki("Kostanay city center.jpg"),
  kyzylorda: wiki("Kyzylorda Syr Darya.jpg"),
  oral: wiki("Uralsk Ural River.jpg"),
  oskemen: wiki("Ust-Kamenogorsk Irtysh.jpg"),
  pavlodar: wiki("Pavlodar Irtysh embankment.jpg"),
  petropavl: wiki("Petropavl city.jpg"),
  semey: wiki("Semey Suspension Bridge.jpg"),
  shymkent: wiki("Kazakhstan Shymkent.jpg"),
  taldykorgan: wiki("Taldykorgan city.jpg"),
  taraz: wiki("Taraz Aisha Bibi.jpg"),
  temirtau: wiki("Temirtau city.jpg"),
  turkistan: wiki("Mausoleum of Khoja Ahmed Yasawi in Turkistan.jpg"),
  zhezkazgan: wiki("Zhezkazgan city.jpg"),
};
