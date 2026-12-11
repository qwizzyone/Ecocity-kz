import type { Language } from "./i18n";

export const pollutantTranslations: Record<string, Record<Exclude<Language, "ru">, {
  title: string;
  unit: string;
  description: string;
  sources: string;
  note: string;
}>> = {
  pm: {
    kz: {
      title: "Ұсақ бөлшектер",
      unit: "мкг/м³",
      description: "Диаметрі 2,5 микрометрге дейінгі бөлшектер: өте ұсақ болғандықтан тыныс жолдарына терең өтуі мүмкін.",
      sources: "Отынның жануы, көлік, өнеркәсіп.",
      note: "Шекті мәндер ғана емес, әсер етудің ұзақтығы да маңызды.",
    },
    en: {
      title: "Fine particles",
      unit: "μg/m³",
      description: "Particles up to 2.5 micrometres in diameter: small enough to penetrate deep into the respiratory system.",
      sources: "Fuel combustion, transport and industry.",
      note: "Not only peak values but also the duration of exposure matter.",
    },
  },
  pm10: {
    kz: {
      title: "Ауадағы шаң",
      unit: "мкг/м³",
      description: "Диаметрі 10 микрометрге дейінгі бөлшектер. Оларға жол, құрылыс және табиғи шаң кіреді.",
      sources: "Құрылыс алаңдары, жолдар, құрғақ топырақ және жел.",
      note: "Жолдарды тазалау және шаңды бақылау шығарындыларды азайтуға көмектеседі.",
    },
    en: {
      title: "Airborne dust",
      unit: "μg/m³",
      description: "Particles up to 10 micrometres in diameter, including road, construction and natural dust.",
      sources: "Construction sites, roads, dry soil and wind.",
      note: "Road cleaning and dust control help reduce emissions.",
    },
  },
  no2: {
    kz: {
      title: "Азот диоксиді",
      unit: "мкг/м³",
      description: "Отын жоғары температурада жанғанда пайда болатын және тыныс жолдарын тітіркендіретін газ.",
      sources: "Автокөліктер, қазандықтар және энергетика.",
      note: "Қозғалысы тығыз жолдардың маңындағы концентрация қала орташасынан өзгеше болуы мүмкін.",
    },
    en: {
      title: "Nitrogen dioxide",
      unit: "μg/m³",
      description: "A gas formed during high-temperature fuel combustion that irritates the respiratory system.",
      sources: "Vehicles, boiler plants and energy generation.",
      note: "Concentrations near busy roads can differ from the urban average.",
    },
  },
  so2: {
    kz: {
      title: "Күкірт диоксиді",
      unit: "мкг/м³",
      description: "Күкірті бар отынды және кейбір өнеркәсіптік процестерде пайда болатын газ.",
      sources: "Көмір энергетикасы, металлургия, шикізат өңдеу.",
      note: "Отын сапасын бақылау және шығарындыларды тазарту өте маңызды.",
    },
    en: {
      title: "Sulfur dioxide",
      unit: "μg/m³",
      description: "A gas formed by burning sulfur-containing fuel and during some industrial processes.",
      sources: "Coal power, metallurgy and raw-material processing.",
      note: "Fuel quality controls and emission treatment are especially important.",
    },
  },
  co: {
    kz: {
      title: "Көмірқышқыл газы",
      unit: "мкг/м³",
      description: "Отын толық жанбағанда пайда болатын түссіз және иіссіз газ.",
      sources: "Қозғалтқыштар, пештер, ақаулары бар жылыту жабдығы.",
      note: "Сыртқы ауа деректері үй ішіндегі CO датчигін алмастырмайды.",
    },
    en: {
      title: "Carbon monoxide",
      unit: "µg/m³",
      description: "A colourless, odourless gas produced by incomplete fuel combustion.",
      sources: "Engines, stoves and faulty heating equipment.",
      note: "Outdoor air data do not replace an indoor CO detector.",
    },
  },
};

export const problemTranslations: Record<Exclude<Language, "ru">, { title: string; text: string }[]> = {
  kz: [
    { title: "Ірі қалалардағы ауа", text: "Көлік, жылыту және өнеркәсіп ауаға әсер етеді. Рельеф пен желсіз ауа райы қоспалардың жиналуын күшейтуі мүмкін." },
    { title: "Су — ортақ ресурс", text: "Өзендер мен көлдердің жағдайы су алуға, ағынды суларды тазартуға және трансшекаралық алаптардағы ынтымақтастыққа байланысты." },
    { title: "Топырақ және құрғақшылық", text: "Эрозия, тұздану және жайылымдарға шамадан тыс жүктеме жерлердің орқайттылығын төмендетуі мүмкін." },
    { title: "Қалдықтар және тұтыну", text: "Жеке жинау жинау, тасымалдау және қайта өңдеуден тұратын түсінікті тізбек болғанда жұмыс істейді." },
  ],
  en: [
    { title: "Air in large cities", text: "Transport, heating and industry affect the air. Terrain and calm conditions can increase pollutant build-up." },
    { title: "Water as a shared resource", text: "The condition of rivers and lakes depends on abstraction, wastewater treatment and cooperation in transboundary basins." },
    { title: "Soils and aridity", text: "Erosion, salinisation and excessive pasture pressure can reduce land resilience." },
    { title: "Waste and consumption", text: "Separate collection works when there is a clear chain: collection, transport and recycling." },
  ],
};

export const tipTranslations: Record<Exclude<Language, "ru">, { title: string; steps: string[] }[]> = {
  kz: [
    { title: "Азғыр шығарынды", steps: ["Қысқа сапарларды біріктіріп, жаяу бағыттарды таңдаңыз.", "Ыңғайлы жерлерде қоғамдық көлікті пайдаланыңыз.", "Қоқыс пен жапырақты өртемеңіз."] },
    { title: "Суды үнемдеңіз", steps: ["Ақпаларды жөндеп, қажет емес кезде кранды жабыңыз.", "Кір жуғыш машинаны толық жүктемемен іске қосыңыз.", "Жергілікті шектеулерді ескеріп, өсімдіктерді таңертең немесе кешке суырыңыз."] },
    { title: "Саналы сұрыптаңыз", steps: ["Қайта өңдеу пункті не қабылдайтынын нақтылаңыз.", "Орауды босатып, мүмкіндігінше тазалаңыз.", "Батареяларды, шамдарды және электрониканы жеке тапсырыңыз."] },
    { title: "Аз пластик", steps: ["Қапшық пен қайта қолданылатын бөтелкені өзіңізбен алыңыз.", "Орауы аз тауарларды таңдаңыз.", "Заттарды ауыстырмас бұрын ұзағырақ пайдаланыңыз."] },
    { title: "Жасыл күнделікті өмір", steps: ["Қажетсіз жарықты өшіріңіз.", "Заттарды жөндеп, пайдалануға жарамдыларын басқаларға беріңіз.", "Тамақ қалдықтарын азайту үшін сатып алуды жоспарлаңыз."] },
    { title: "Ұқыппен көгалдандырыңыз", steps: ["Отырғызуды аумаққа жауаптылармен келісіңіз.", "Жергілікті климатқа сай түрлерді таңдаңыз.", "Суару мен күтімді жоспарлаңыз: отырғызу тек бастамасы."] },
  ],
  en: [
    { title: "Fewer exhaust emissions", steps: ["Combine short trips and choose walking routes.", "Use public transport where convenient.", "Do not burn rubbish or leaves."] },
    { title: "Conserve water", steps: ["Fix leaks and turn off taps when not needed.", "Run washing machines with a full load.", "Water plants in the morning or evening, following local restrictions."] },
    { title: "Sort waste thoughtfully", steps: ["Check what your local recycling point accepts.", "Empty and, where possible, clean packaging.", "Take batteries, lamps and electronics to separate collection points."] },
    { title: "Less plastic", steps: ["Carry a bag and reusable bottle.", "Choose products with minimal packaging.", "Use items for longer before replacing them."] },
    { title: "Everyday green habits", steps: ["Turn off unnecessary lights.", "Repair items and give usable ones to others.", "Plan purchases to reduce food waste."] },
    { title: "Plant with care", steps: ["Agree planting with those responsible for the site.", "Choose species suited to the local climate.", "Plan watering and maintenance: planting is only the start."] },
  ],
};

export const factTranslations: Record<Exclude<Language, "ru">, { value: string; title: string; text: string }[]> = {
  kz: [
    { value: "Каспий", title: "Тұйық су қоймасы", text: "Каспий теңізі — Жердегі ең ірі тұйық су қоймасы. Оның экожүйесі өзен ағыны мен климат жағдайларына байланысты." },
    { value: "Балқаш", title: "Екі әртүрлі сипат", text: "Көлдің батыс бөлігі негізінен тұщы, шығыс бөлігі тұздырақ. Іле өзені оның су балансында шешуші рөл атқарады." },
    { value: "Арал", title: "Бүкіл өңірге сабақ", text: "Арал теңізінің кішеюі су пайдалану жөніндегі шешімдердің табиғат пен адамдардың өмірін қалай өзгерте алатынын көрсетеді." },
    { value: "Дала", title: "Бос кеңістік емес", text: "Қазақстанның далалары, шөлдері мен таулары көптеген түрлердің тіршілік ортасы. Оларды сақтау ормандарды қорғау сияқты маңызды." },
  ],
  en: [
    { value: "Caspian", title: "An enclosed body of water", text: "The Caspian Sea is the world's largest enclosed body of water. Its ecosystem depends on river inflow and climatic conditions." },
    { value: "Balkhash", title: "Two different characters", text: "The lake's western part is mostly fresh, while the east is saltier. The Ili River plays a key role in its water balance." },
    { value: "Aral", title: "A lesson for the whole region", text: "The shrinking Aral Sea shows how water-use decisions can transform nature and people's lives." },
    { value: "Steppe", title: "Not an empty space", text: "Kazakhstan's steppes, deserts and mountains are home to many species. Protecting them is as important as protecting forests." },
  ],
};

export const publicationTranslations: Record<Exclude<Language, "ru">, { title: string; organization: string; date: string; text: string }[]> = {
  kz: [
    { title: "Қазақстанның экологиялық басымдықтары — 2026", organization: "Қазақстандағы БҰҰ", date: "Сәуір 2026", text: "Ауа мен су сапасы, қалдықтар, биоәртүрлілік және әрекет басымдықтарына шолу." },
    { title: "2025 жылғы қоршаған орта күйі", organization: "Қазгидромет", date: "2025 жылғы есеп", text: "Ресми бюллетень: ауа, беткі сулар, топырақ және бақылау нәтижелері." },
    { title: "Экологиялық мониторинг қалай құрылған", organization: "Қазгидромет", date: "Анықтамалық материал", text: "Бақылау посттарында не өлшенеді және тексерілген дереккөз неге маңызды." },
  ],
  en: [
    { title: "Kazakhstan's environmental priorities — 2026", organization: "UN in Kazakhstan", date: "April 2026", text: "An overview of air and water quality, waste, biodiversity and priorities for action." },
    { title: "State of the environment in 2025", organization: "Kazhydromet", date: "2025 report", text: "Official bulletin: air, surface waters, soils and observation results." },
    { title: "How environmental monitoring works", organization: "Kazhydromet", date: "Reference article", text: "What monitoring stations measure and why a verified source matters." },
  ],
};
