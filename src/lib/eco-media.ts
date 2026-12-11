const wiki = (file: string) =>
  "https://" + "commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(file) + "?width=900";

export const cityPhotos: Record<string, string> = {
  burabay: wiki("Burabay Lake, Kazakhstan.jpg"),
  balkhash: wiki("Lake Balkhash from space.jpg"),
  aktobe: wiki("Aktobe central mosque.jpg"),
  almaty: wiki("Almaty city skyline.jpg"),
  aral: wiki("Aral Sea 1989-2014.jpg"),
  astana: wiki("Nurjol Boulevard, Astana.jpg"),
  atyrau: wiki("Atyrau bridge over Ural river.jpg"),
  charyn: wiki("Charyn Canyon, Kazakhstan.jpg"),
  ekibastuz: wiki("Ekibastuz GRES-2.jpg"),
  karaganda: wiki("Karaganda Palace of Culture of Miners.jpg"),
  kokshetau: wiki("Kokshetau central square.jpg"),
  kostanay: wiki("Kostanay mosque.jpg"),
  kyzylorda: wiki("Kyzylorda railway station.jpg"),
  oral: wiki("Uralsk Cathedral of Christ the Savior.jpg"),
  oskemen: wiki("Ust-Kamenogorsk Ulba bridge.jpg"),
  pavlodar: wiki("Pavlodar Annunciation Cathedral.jpg"),
  petropavl: wiki("Petropavlovsk Residence of Abylai Khan.jpg"),
  semey: wiki("Semey Suspension Bridge.jpg"),
  shymkent: wiki("Kazakhstan Shymkent.jpg"),
  taldykorgan: wiki("Taldykorgan central square.jpg"),
  taraz: wiki("Aisha Bibi Mausoleum.jpg"),
  temirtau: wiki("Temirtau metallurgical plant.jpg"),
  turkistan: wiki("Mausoleum of Khoja Ahmed Yasawi in Turkistan.jpg"),
  zhezkazgan: wiki("Zhezkazgan copper smelter.jpg"),
};
