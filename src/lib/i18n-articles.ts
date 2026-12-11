import type { Language } from "./i18n";

export type ArticleTranslation = {
  category: string;
  title: string;
  intro: string;
  paragraphs: string[];
  takeaway: string;
};

export const categoryTranslations: Record<string, Record<Exclude<Language, "ru">, string>> = {
  "Обзор": { kz: "Шолу", en: "Overview" },
  "Воздух": { kz: "Ауа", en: "Air" },
  "Вода": { kz: "Су", en: "Water" },
  "Земля": { kz: "Жер", en: "Land" },
  "Природа": { kz: "Табиғат", en: "Nature" },
  "Практика": { kz: "Тәжірибе", en: "Practice" },
};

export const articleTranslations: Record<
  Exclude<Language, "ru">,
  Record<string, ArticleTranslation>
> = {
  kz: {
    overview: {
      category: "Шолу",
      title: "Қазақстан экологиясы: жалпы көрініс",
      intro: "Бір ел — әртүрлі ландшафттар мен әртүрлі экологиялық міндеттер: тау өзендерінен индустриялық қалаларға дейін.",
      paragraphs: [
        "Қазақстан далаларды, шөлдерді, орманды даланы және таулы аймақтарды біріктіреді. Экологиялық жағдай біркелкі емес: кей аумақтарда суды қорғау, басқаларында ауа сапасы, топырақ немесе табиғи тіршілік ортасын сақтау маңыздырақ.",
        "Өнеркәсіптік мұра, қалалардың жылдам өсуі және климаттың өзгеруі кешенді тәсілді талап етеді. Бір көрсеткіш бойынша бүкіл қала ортасының денсаулығын бағалауға болмайды: ауа, су, жер және биоәртүрлілікті бақылау қажет.",
        "Ресми мониторинг пен ашық экологиялық ақпарат шешім қабылдауға көмектеседі. Жарияланымның қай жерге, күнге және өлшем әдісіне қатысты екенін әрқашан тексеріңіз.",
      ],
      takeaway: "Өңірдің жалпы сипаттамасы нақты бақылауларды алмастырмайды. EcoCity KZ платформасындағы сандық мысалдар әзірге оқу мақсатында.",
    },
    air: {
      category: "Ауа",
      title: "Қаладағы ауа неге өзгереді",
      intro: "Шығарынды көздері, ауа райы және рельеф бірге әрекет етеді. Күрделі формулаларсыз түсініктірек қарастырайық.",
      paragraphs: [
        "Көлік, жылыту және өнеркәсіптік процестер бөлшектер мен газдарды шығарады. Жол және құрылыс шаңы да ауа құрамына әсер етеді. Әртүрлі ластағыштардың көздері әртүрлі — бәріне бір шешім жоқ.",
        "Жел қоспалардың таралуына көмектеседі, ал температурлық инверсия оларды бетке жақын ұстап қалуы мүмкін. Таулы қалаларда рельеф ауа массаларының қозғалысын күрделендіреді. Сондықтан бірдей шығарындылар әртүрлі концентрациямен сәйкес келуі мүмкін.",
        "PM2.5, PM10, NO₂, SO₂ және CO ластанудың әртүрлі жақтарын көрсетеді. ДДҰ ауа ластануын денсаулыққа маңызды қауп факторы ретінде қарастырады, бірақ жеке ұсыныстар өзекті бақылаулар мен мамандар кеңесіне сүйенуі керек.",
      ],
      takeaway: "Бірдей заттарды, өлшем бірліктерін және орташалау кезеңдерін салыстырыңыз. Мөлдір ауа ластанудың жоқтығын білдірмеуі мүмкін.",
    },
    water: {
      category: "Су",
      title: "Су ресурстары: бастаудан кранға дейін",
      intro: "Өзендер қалаларды, ауыл шаруашылығын және табиғи аумақтарды байланыстырады. Су әкімшілік шекарада аяқталмайды.",
      paragraphs: [
        "Қазақстанның ірі өзендерінің бір бөлігі трансшекаралық алаптарға жатады. Олардың жағдайы бүкіл су жинау аумағында су алу, ағынды реттеу және ағынды суларды тазарту жөніндегі шешімдерге байланысты.",
        "Ауыл шаруашылығы, өнеркәсіп және коммуналдық жүйелер суды әртүрлі пайдаланады. Желілердегі шығынды азайту, заманауи суару әдістері және ағынды суларды тазарту су қоймаларына түсетін жүктемені азайтады.",
        "Су мөлшері мен сапасының мәселелерін жеке қарастыру керек. Ағын жеткілікті болған кезде де ластану суды пайдалануды шектеп, экожүйелерге зиян келтіруі мүмкін.",
      ],
      takeaway: "Үйде суды үнемдеңіз, май мен химикаттарды кәрізге құймаңыз, өзен жағалауларын қорғаңыз.",
    },
    lakes: {
      category: "Су",
      title: "Балқаш, Каспий және Қазақстан өзендері",
      intro: "Әр су қоймасының өз тарихы бар, бірақ ортақ қажеттілік — орқайтты су балансы мен таза жағалаулар.",
      paragraphs: [
        "Балқаш өзендердің, ең алдымен Іле өзенінің ағынына байланысты. Батыс және шығыс бөліктерінің айырмашылығы оны ерекше экожүйеге айналдырады. Су балансының өзгеруі жағалау тіршілік ортасына әсер етеді.",
        "Каспий теңізі — тұйық су қоймасы. Деңгейінің ауытқуы жағалау аумақтары мен инфрақұрылымға әсер етеді. Мұнай-газ қызметі мен кеме қатынасы ластанудың алдын алу шараларын талап етеді.",
        "Ертіс, Жайық, Сырдария, Іле, Есіл және басқа өзендер қалалар мен табиғи қауымдастықтарды қамтамасыз етеді. Олардың жағдайын жалпы әсер бойынша емес, нақты учаскелер мен ресми бақылаулар бойынша бағалау керек.",
      ],
      takeaway: "Су жанында қоқыс қалдырмаңыз және рұқсат етілмеген жерлерде жағалауға жақын келмеңіз. Жағалау өсімдіктері су қоймасын қорғайды.",
    },
    aral: {
      category: "Су",
      title: "Арал теңізі: жад және қалпына келтіру",
      intro: "Арал тарихы су жөніндегі шешімдердің табиғатқа, денсаулыққа және экономикаға ондаған жыл бойы әсер ететінін ескертеді.",
      paragraphs: [
        "Арал теңізін нәрлendірген өзендерден көп су алу оның кішеюінің басты факторы болды. Кұрғаған түбінде жел шаң мен тұздарды тасымалдайтын аумақтар пайда болды.",
        "Салдары балық шаруашылығына, жергілікті экономикаға және өмір жағдайларына әсер етті. Қазақстандағы Солтүстік Арал жобалары су ресурстарын басқару ішінара қалпына келтіруді қолдай алатынын көрсетеді.",
        "Экожүйелерді қалпына келтіру ұзақ мерзімді бақылауды, келісілген шешімдерді және адамдардың қажеттіліктерін ескеруді талап етеді. Кұрғаған түпке сексеуіл отырғызу — шаң тасымалын азайту тәсілдерінің бірі.",
      ],
      takeaway: "Арал тарихы үмітсіздікке емес, жауапкершілікпен су пайдалануға негіз болуы керек.",
    },
    soil: {
      category: "Жер",
      title: "Шөлейттену және топырақты сақтау",
      intro: "Сау топырақ суды ұстап, өсімдіктерді қолдайды және аумақтардың құрғақ кезеңдерді еңсеруіне көмектеседі.",
      paragraphs: [
        "Жердің деградациясына эрозия, тұздану және өсімдік жамылғысының жоғалуы кіреді. Құрғақ өңірлерде шамадан тыс мал жаю мен ұтымсыз суару қаупі күшейтуі мүмкін.",
        "Топырақ қорғау ауыл шаруашылығы, жайылымдарды ұқыпты басқару және жергілікті өсімдіктерді қалпына келтіру жерді сақтауға көмектеседі. Отырғызу ғана емес, кейінгі күтім де маңызды.",
        "Далалар мен шөлдерді бос аумақ деп санауға болмайды: олардың өз экожүйелері бар. Су мен жергілікті түрлерді ескермей бейімделмеген ағаштарды жаппай отырғызу орқайтты болмауы мүмкін.",
      ],
      takeaway: "Табиғи аумақтарда рұқсат етілген жолдардан тыс жүрмеңіз және өсімдік жамылғысын жоймаңыз.",
    },
    forests: {
      category: "Табиғат",
      title: "Ормандар және табиғи аумақтар",
      intro: "Ормандарды сақтау — тек ағаштар ғана емес, су, топырақ, жануарлар және адамдардың қауіпсіздігі.",
      paragraphs: [
        "Қазақстанның ормандары әртүрлі: солтүстіктегі қарағайлы ормандардан тау ормандары мен сексеуілдерге дейін. Олар тіршілік ортасын қолдайды және су режимін реттеуге қатысады.",
        "Өрттер, заңсыз ағаш кесу және шамадан тыс рекреациялық жүктеме зиян келтіруі мүмкін. Өрттің алдын алу және келу ережелерін сақтау бұзылғаннан кейін қалпына келтіруден маңыздырақ.",
        "Биоәртүрлілікті сақтау үшін байланысқан табиғи аумақтар қажет. Қалалық жасыл аймақтар пайдалы, бірақ тұтас табиғи экожүйелерді алмастырмайды.",
      ],
      takeaway: "Тыйым салынған жерлерде от жақпаңыз. Қоқысты алып кетіп, жануарларды қашықтықтан бақылаңыз.",
    },
    industry: {
      category: "Ауа",
      title: "Өнеркәсіп, көлік және энергия",
      intro: "Қалаларға энергия мен жұмыс орындары қажет — міндет олардың дамуының экологиялық бағасын азайту.",
      paragraphs: [
        "Энергетика, металлургия, тау-кен өнеркәсібі және шикізат өңдеу әртүрлі жүктеме тудырады: ауаға шығарындылар, қалдықтар, ағынды сулар және ландшафт өзгерістері. Бағаалау өндірістің толық циклін ескеруі керек.",
        "Өнеркәсіп үшін шығарындыларды тазарту, қалдықтарды қауіпсіз басқару және тиімдірек технологияларды енгізу маңызды. Ашық бақылау уәделерді ғана емес, нәтижені де қадағалауға мүмкіндік береді.",
        "Қоғамдық көлікті, ыңғайлы жаяу бағыттарды және энергия тиімді ғимараттарды дамыту қала шығарындыларын азайтуға көмектеседі. Жеке әрекеттер жүйелі өзгерістерді толықтырады, бірақ алмастырмайды.",
      ],
      takeaway: "Тексерілген бақылауларсыз мәселені бір кәсіпорынға немесе бір көзге жеңілдетпеңіз.",
    },
    parks: {
      category: "Табиғат",
      title: "Ұлттық парктер: табиғатқа ұқыппен саяхаттау",
      intro: "Бурабай, Алтынемел, Шарын және Іле Алатауы ел табиғатымен таныстырып, оған ұқыпты қарауды үйретеді.",
      paragraphs: [
        "Бурабай көлдер мен қарағайлы ормандарымен танымал. Іле Алатауы паркі тау экожүйелерін, Шарын шатқалдар мен өзен ландшафттарын қорғайды. Алтынемел шөлді және таулы табиғи кешендерді ұсынады.",
        "Әр парктің өз бағыттары, ережелері, маусымдық шектеулері және қорғау міндеттері бар. Сапардан бұрын әкімшіліктен келу шарттарын нақтылаңыз: табиғи тәуекелдер мен бағыттардың қолжетімділігі өзгереді.",
        "Рұқсат етілген соқпақтарда жүріңіз, жануарларды азықтандырмаңыз және өсімдіктерді жинаңыз. Жауапкершілігі жоғары гидтерді таңдап, әкелген заттарыңыздың бәрін алып кетіңіз.",
      ],
      takeaway: "Жақсы сапар табиғатта із емес, естелік қалдырады.",
    },
    people: {
      category: "Тәжірибе",
      title: "Әркім не істей алады",
      intro: "Жауапкершілікпен тұтыну және қала өміріне қатысу экологияға қамқорлықты әдетке айналдыруға көмектеседі.",
      paragraphs: [
        "Ұдайы қайталай алатын әрекеттерден бастаңыз: су мен энергияны үнемдеңіз, артық орауды азайтыңыз, заттарды ұзағырақ пайдаланыңыз. Орқайтты әдеттер бір реттік символдық іс-шаралардан пайдалырақ.",
        "Қалаңыздағы жеке жинау ережелерін нақтылаңыз. Әр контейнер пластиктің барлық түрін қабылдамайды; батареялар мен электрониканы мамандандырылған пункттерге тапсыру керек.",
        "Қоғамдық қатысу да маңызды: ұқыпты тазалау жұмыстары, ағаштарға күтім, полигондар туралы өтініштер және қала жобаларын талқылау. Ақпаратты тексеріп, расталмаған алаңдатар хабарлардың орнына дереккөздермен бөлісіңіз.",
      ],
      takeaway: "Алдағы аптаға бір әдетті таңдап, келесісін біртіндеп қосыңыз.",
    },
  },
  en: {
    overview: {
      category: "Overview",
      title: "Kazakhstan's ecology: the big picture",
      intro: "One country, different landscapes and environmental challenges: from mountain rivers to industrial cities.",
      paragraphs: [
        "Kazakhstan encompasses steppes, deserts, forest-steppe and high mountains. Environmental conditions vary: some areas need greater focus on water protection, others on air quality, soils or natural habitats.",
        "Industrial heritage, rapid urban growth and climate change require an integrated approach. No single indicator can capture the health of an entire urban environment: air, water, land and biodiversity all need monitoring.",
        "Official monitoring and open environmental information support decision-making. Always check the location, date and measurement method to which a publication refers.",
      ],
      takeaway: "A general regional profile does not replace specific observations. Numerical examples on EcoCity KZ are currently educational.",
    },
    air: {
      category: "Air",
      title: "Why urban air changes",
      intro: "Emission sources, weather and terrain act together. Let's explore this without complex formulas.",
      paragraphs: [
        "Transport, heating and industrial processes emit particles and gases. Road and construction dust also affect air composition. Different pollutants have different sources, so there is no single solution for all of them.",
        "Wind helps disperse pollutants, while a temperature inversion can trap them near the surface. In mountain cities, terrain complicates air movement. Identical emissions can therefore lead to different concentrations.",
        "PM2.5, PM10, NO₂, SO₂ and CO reflect different aspects of pollution. The WHO identifies air pollution as an important health risk factor, but individual advice should be based on current observations and professional guidance.",
      ],
      takeaway: "Compare the same substances, units and averaging periods. Clear air does not necessarily mean an absence of pollution.",
    },
    water: {
      category: "Water",
      title: "Water resources: from source to tap",
      intro: "Rivers connect cities, agriculture and natural areas. Water does not stop at an administrative boundary.",
      paragraphs: [
        "Some of Kazakhstan's major rivers belong to transboundary basins. Their condition depends on decisions about water abstraction, flow regulation and discharge treatment across the entire catchment.",
        "Agriculture, industry and municipal systems use water differently. Reducing network losses, modern irrigation and wastewater treatment can ease pressure on bodies of water.",
        "Water quantity and water quality need separate consideration. Even with sufficient flow, pollution can restrict water use and harm ecosystems.",
      ],
      takeaway: "Save water at home, never pour oils or chemicals down the drain, and protect riverbanks.",
    },
    lakes: {
      category: "Water",
      title: "Balkhash, the Caspian and Kazakhstan's rivers",
      intro: "Every body of water has its own history, but all need a sustainable water balance and clean shores.",
      paragraphs: [
        "Balkhash depends on river inflow, above all from the Ili. Differences between its western and eastern parts make it a particularly interesting ecosystem. Changes in the water balance affect shoreline habitats.",
        "The Caspian Sea is an enclosed body of water. Fluctuations in its level affect coastal areas and infrastructure. Oil and gas activity and shipping require pollution prevention measures.",
        "The Irtysh, Ural, Syr Darya, Ili, Yesil and other rivers support cities and natural communities. Their condition should be assessed using specific sites and official observations, not general impressions.",
      ],
      takeaway: "Leave no litter near water and do not drive to the shore outside permitted areas. Shoreline vegetation protects the water.",
    },
    aral: {
      category: "Water",
      title: "The Aral Sea: memory and restoration",
      intro: "The Aral's history shows how water decisions affect nature, health and economies for decades.",
      paragraphs: [
        "Heavy abstraction from the rivers feeding the Aral Sea was the main factor in its shrinkage. Areas formed on the exposed seabed from which wind carries dust and salts.",
        "The consequences affected fishing, local economies and living conditions. Northern Aral projects in Kazakhstan show that water management can support partial restoration.",
        "Restoring ecosystems requires long-term observation, coordinated decisions and consideration of people's needs. Planting saxaul on the dried seabed is one approach to reducing dust transport.",
      ],
      takeaway: "The Aral's story is not a reason for despair, but an argument for responsible water use.",
    },
    soil: {
      category: "Land",
      title: "Desertification and soil protection",
      intro: "Healthy soil retains water, supports plants and helps areas endure dry periods.",
      paragraphs: [
        "Land degradation includes erosion, salinisation and loss of vegetation. In arid regions, overgrazing and inefficient irrigation can increase the risk.",
        "Soil-conserving agriculture, careful pasture management and restoring native vegetation help protect land. Follow-up care matters as much as planting.",
        "Steppes and deserts are not empty spaces: they have ecosystems of their own. Mass planting of unsuitable trees without regard for water and native species may be unsustainable.",
      ],
      takeaway: "Stay on permitted roads in natural areas and do not destroy vegetation.",
    },
    forests: {
      category: "Nature",
      title: "Forests and natural areas",
      intro: "Protecting forests means protecting not only trees, but also water, soils, animals and human safety.",
      paragraphs: [
        "Kazakhstan's forests are diverse, from northern pine forests to mountain forests and saxaul groves. They support habitats and help regulate water systems.",
        "Fires, illegal logging and excessive recreational pressure can cause damage. Fire prevention and following visitor rules matter more than restoration after destruction.",
        "Connected natural areas are needed to preserve biodiversity. Urban green spaces are useful, but they do not replace intact natural ecosystems.",
      ],
      takeaway: "Do not light fires where prohibited. Take your litter with you and observe animals from a distance.",
    },
    industry: {
      category: "Air",
      title: "Industry, transport and energy",
      intro: "Cities need energy and jobs; the task is to reduce the environmental cost of their development.",
      paragraphs: [
        "Energy, metallurgy, mining and raw-material processing create different impacts: air emissions, waste, discharges and landscape changes. Assessments should consider the full production cycle.",
        "Industry needs emission treatment, safe waste handling and more efficient technologies. Transparent monitoring makes it possible to track results, not just promises.",
        "Developing public transport, convenient walking routes and energy-efficient buildings helps reduce urban emissions. Individual actions complement, but do not replace, systemic changes.",
      ],
      takeaway: "Do not reduce the issue to one enterprise or source without verified observations.",
    },
    parks: {
      category: "Nature",
      title: "National parks: travel with care",
      intro: "Burabay, Altyn-Emel, Charyn and Ile-Alatau reveal the country's nature and encourage a careful approach to it.",
      paragraphs: [
        "Burabay is known for its lakes and pine forests. Ile-Alatau protects mountain ecosystems, Charyn protects canyons and river landscapes, and Altyn-Emel encompasses desert and mountain natural complexes.",
        "Each park has its own routes, rules, seasonal restrictions and conservation priorities. Check visiting conditions with the administration before travelling: natural risks and route availability change.",
        "Stay on permitted trails, do not feed animals or collect plants. Choose responsible guides and take away everything you bring.",
      ],
      takeaway: "A good trip leaves memories, not traces on nature.",
    },
    people: {
      category: "Practice",
      title: "What everyone can do",
      intro: "Responsible consumption and participation in city life help turn environmental care into a habit.",
      paragraphs: [
        "Start with actions you can repeat: save water and energy, reduce unnecessary packaging and use items for longer. Sustainable habits are more useful than one-off symbolic gestures.",
        "Check separate waste collection rules in your city. Not every container accepts every type of plastic; batteries and electronics must go to specialised collection points.",
        "Civic participation matters too: careful clean-ups, tree care, reports about illegal dumps and discussion of urban projects. Verify information and share sources rather than unconfirmed alarming messages.",
      ],
      takeaway: "Choose one habit for the coming week and gradually add another.",
    },
  },
};
