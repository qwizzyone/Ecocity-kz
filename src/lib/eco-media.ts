const wiki = (file: string) =>
  "https://" + "commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(file) + "?width=900";

export const cityPhotos: Record<string, string> = {
  burabay: wiki("Lake Burabai.jpg"),
  balkhash: wiki("Lake Balkhash, Kazakhstan.jpg"),
  aktobe: wiki("Aktobe Central mosque (exterior).jpg"),
  almaty: wiki("Almaty city skyline.jpg"),
  aral: wiki("The Aral sea is drying up. Bay of Zhalanash, Ship Cemetery, Aralsk, Kazakhstan.jpg"),
  astana: wiki("Nurjol Boulevard, Astana.jpg"),
  atyrau: wiki("Ural River Atyrau.JPG"),
  charyn: wiki("Charyn Canyon, Kazakhstan 01.jpg"),
  ekibastuz: wiki("Ekibastuz GRES-2 Power Station.jpg"),
  karaganda: wiki("Караганда, этнопарк сверху.jpg"),
  kokshetau: wiki("Kokshetau city.JPG"),
  kostanay: wiki("Kostanay 110000, Kazakhstan - panoramio (1).jpg"),
  kyzylorda: wiki("Кызылорда, вокзал.jpg"),
  oral: wiki("Uralsk Kazakh Drama Theatre.JPG"),
  oskemen: wiki("Dramteatr-oskemen.jpg"),
  pavlodar: wiki("Irtysh river view. Pavlodar, May 2009. 01.JPG"),
  petropavl: wiki("Petropavl-sculpture.jpg"),
  semey: wiki("Semipalatinsk Bridge.jpg"),
  shymkent: wiki("Ordabassy-Square-Shymkent-Kazakhstan.jpg"),
  taldykorgan: wiki("Талдыкорган, станция (1).jpg"),
  taraz: wiki("Karakhan Mausoleum.JPG"),
  temirtau: wiki("Temirtau.jpg"),
  turkistan: wiki("Mausoleum of Khoja Ahmed Yasawi in Turkestan, Kazakhstan.jpg"),
  zhezkazgan: wiki("City of Zhez.JPG"),
};
