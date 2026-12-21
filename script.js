/* =========================================================
   BIDET LOCATIONS — edit this list.
   status: "meron" (has bidet) or "wala" (no bidet)
   verified: "YYYY-MM-DD" (leave "" if not yet set)
   lat/lng: null if the map pin is not known yet (shows in the list only)
   note: optional short remark shown on the card
   ========================================================= */
const LOCATIONS = [
  { name: "UP School of Economics", building: "Encarnacion Hall",
    address: "168 Osmeña Avenue (Guerrero corner Osmeña Streets), Diliman, Quezon City",
    lat: 14.656184900917104, lng: 121.07382536389579, status: "meron", verified: "", note: "" },
  { name: "SM City San Pablo", building: "",
    address: "Maharlika Highway, San Rafael, San Pablo City, Laguna",
    lat: 14.071444, lng: 121.301876, status: "meron", verified: "2026-11-08", note: "" },
  { name: "San Pablo Cathedral", building: "",
    address: "Maximino Magcase Street, San Pablo City, Laguna",
    lat: 14.069543, lng: 121.326941, status: "meron", verified: "2026-11-08", note: "" },
  { name: "DepEd SDO San Pablo City", building: "Schools Division Office",
    address: "Rizal Avenue, San Pablo City, Laguna",
    lat: 14.071557, lng: 121.322925, status: "meron", verified: "2026-11-08", note: "" },
  { name: "Oli's Selfietea and Coffee", building: "",
    address: "San Pablo City, Laguna",
    lat: 14.071732503492628, lng: 121.32534240676148, status: "meron", verified: "2026-11-08", note: "" },
  { name: "Shell Highway San Pablo", building: "",
    address: "Maharlika Highway, San Pablo City, Laguna",
    lat: 14.07102141985933, lng: 121.31012782495648, status: "meron", verified: "2026-11-08", note: "" },
  { name: "Ultimart Shopping Plaza", building: "",
    address: "Hermanos Belen Street, San Pablo City, Laguna",
    lat: 14.067356, lng: 121.32619, status: "wala", verified: "2026-11-08", note: "" },
  { name: "Petron Plaza San Pablo", building: "",
    address: "Rizal Avenue, San Pablo City, Laguna",
    lat: 14.0719625, lng: 121.320828125, status: "wala", verified: "2026-11-09", note: "" },
  { name: "Prosperity Food House", building: "",
    address: "A. Bonifacio Street, San Pablo City, Laguna",
    lat: 14.069693, lng: 121.324851, status: "meron", verified: "2026-11-10", note: "" },
  { name: "Puregold San Pablo", building: "",
    address: "Cipriano B. Colago Avenue, San Pablo City, Laguna",
    lat: 14.073268486461561, lng: 121.3165907907586, status: "wala", verified: "2026-11-10", note: "" },
  { name: "Wilcon Depot San Pablo", building: "",
    address: "Maharlika Highway, Bagong Bayan, San Pablo City, Laguna",
    lat: 14.066503, lng: 121.317438, status: "meron", verified: "2026-11-10", note: "" },
  { name: "Yobing San Pablo", building: "",
    address: "Malvar Street, San Pablo City, Laguna",
    lat: 14.071078010923683, lng: 121.32541555463762, status: "meron", verified: "2026-11-11", note: "" },
  { name: "Liceo de San Pablo", building: "",
    address: "Marcos Paulino Avenue, San Pablo City, Laguna",
    lat: 14.068857, lng: 121.327224, status: "wala", verified: "2026-11-11", note: "" },
  { name: "San Pablo Colleges", building: "",
    address: "Hermanos Belen Street, San Pablo City, Laguna",
    lat: 14.066812, lng: 121.327297, status: "meron", verified: "2026-11-11", note: "" },
  { name: "Jollibee Bay-Calauan Highway", building: "",
    address: "Bay-Calauan Highway, Laguna",
    lat: 14.150464250478949, lng: 121.31377180370353, status: "meron", verified: "2026-11-11", note: "" },
  { name: "McDonald's Bay-Calauan", building: "",
    address: "Bay–Calauan Highway, Laguna",
    lat: 14.178787925559512, lng: 121.28815083800214, status: "wala", verified: "2026-11-11", note: "" },
  { name: "Mami ni Tita Osang", building: "",
    address: "147 Canossa Lane, Lakeside Park Subdivision, San Pablo City, Laguna",
    lat: 14.077193, lng: 121.323095, status: "meron", verified: "2026-11-11", note: "" },
  { name: "McDonald's San Pablo Plaza", building: "",
    address: "35 Rizal Avenue, San Pablo City, Laguna",
    lat: 14.07066823938428, lng: 121.32396209140911, status: "meron", verified: "2026-11-11", note: "" },
  { name: "Kapenings Cafe San Pablo", building: "",
    address: "San Pablo City, Laguna",
    lat: 14.063257084166999, lng: 121.32475254073914, status: "meron", verified: "2026-11-11", note: "" },
  { name: "PSA San Pablo", building: "",
    address: "Hilario Batralo Street, San Roque, San Pablo City, Laguna",
    lat: 14.071588, lng: 121.310354, status: "meron", verified: "2026-11-11", note: "" },
  { name: "Laguna College San Pablo", building: "",
    address: "Paseo de Escudero Street, San Pablo City, Laguna",
    lat: 14.072479, lng: 121.326262, status: "wala", verified: "2026-11-11", note: "" },
  { name: "St. Joseph School San Pablo", building: "",
    address: "Cipriano B. Colago Avenue, San Pablo City, Laguna",
    lat: 14.072405, lng: 121.316978, status: "meron", verified: "2026-11-11", note: "" },
  { name: "LSPU San Pablo", building: "",
    address: "Lt. Cosico Avenue, Del Remedio, San Pablo City, Laguna",
    lat: 14.082915, lng: 121.313185, status: "wala", verified: "2026-11-11", note: "" },
  { name: "Prosperity Food House (Regidor)", building: "",
    address: "Regidor Street, San Pablo City, Laguna",
    lat: 14.068475, lng: 121.324392, status: "meron", verified: "2026-11-11", note: "" },
  { name: "CMDI San Pablo", building: "",
    address: "San Pablo City, Laguna",
    lat: 14.130102487801539, lng: 121.25995325094047, status: "meron", verified: "2026-11-11", note: "" },
  { name: "Canossa College San Pablo", building: "",
    address: "Azcarate Circle, Lakeside Park Subdivision, San Pablo City, Laguna",
    lat: 14.077058, lng: 121.322168, status: "meron", verified: "2026-11-11", note: "" },
  { name: "STI San Pablo", building: "",
    address: "San Pablo City, Laguna",
    lat: 14.069661047728012, lng: 121.32358132038425, status: "wala", verified: "2026-11-12", note: "" },
  { name: "Kumon San Pablo", building: "",
    address: "San Pablo City, Laguna",
    lat: 14.067017835583457, lng: 121.32849585648752, status: "meron", verified: "2026-11-12", note: "" },
  { name: "Race Court San Pablo", building: "",
    address: "San Pablo City, Laguna",
    lat: 14.067177756741994, lng: 121.30889538162396, status: "meron", verified: "2026-11-12", note: "" },
  { name: "San Pablo City Hall", building: "",
    address: "Trece Martirez Street, San Pablo City, Laguna",
    lat: 14.074558, lng: 121.324901, status: "meron", verified: "2026-11-12", note: "" },
  { name: "Doña Leonila Park", building: "",
    address: "San Pablo City, Laguna",
    lat: 14.074958, lng: 121.325503, status: "meron", verified: "2026-11-12", note: "" },
  { name: "Liceo de Bay", building: "",
    address: "Rizal Avenue, San Agustin, Bay, Laguna",
    lat: 14.180502, lng: 121.283994, status: "meron", verified: "2026-11-12", note: "" },
  { name: "Cleanfuel San Mateo", building: "",
    address: "Calauan–San Pablo Road, San Mateo, San Pablo City, Laguna",
    lat: 14.107334, lng: 121.299773, status: "meron", verified: "2026-11-12", note: "" },
  { name: "McDonald's Nagcarlan Road", building: "",
    address: "San Pablo–Nagcarlan Road, San Pablo City, Laguna",
    lat: 14.134533054724418, lng: 121.41594017737977, status: "meron", verified: "2026-11-12", note: "" },
  { name: "Community General Hospital", building: "",
    address: "104 Cipriano B. Colago Avenue Extension, San Pablo City, Laguna",
    lat: 14.0736, lng: 121.312715, status: "meron", verified: "2026-11-12", note: "" },
  { name: "Letran Calamba", building: "",
    address: "Colegio de San Juan de Letran Calamba, Bucal, Calamba, Laguna",
    lat: 14.188802, lng: 121.16581, status: "meron", verified: "2026-11-12", note: "" },
  { name: "South Lakes Integrated School", building: "",
    address: "San Pablo City, Laguna",
    lat: 14.070306560273767, lng: 121.3359665801226, status: "meron", verified: "2026-11-12", note: "" },
  { name: "St. Therese Montessori School", building: "",
    address: "San Pablo City, Laguna",
    lat: 14.067205885456136, lng: 121.28852179234889, status: "meron", verified: "2026-11-12", note: "" },
  { name: "After Five Coffee", building: "",
    address: "San Pablo City, Laguna",
    lat: 14.072234480467548, lng: 121.32601600141113, status: "meron", verified: "2026-11-14", note: "" },
  { name: "STI College Calamba", building: "",
    address: "Calamba, Laguna",
    lat: 14.202784099673659, lng: 121.15882451266201, status: "wala", verified: "2026-11-14", note: "" },
  { name: "STI College Batangas", building: "",
    address: "Batangas City, Batangas",
    lat: 13.771073413578266, lng: 121.06472573963892, status: "wala", verified: "2026-11-14", note: "" },
  { name: "Philippine Women's University CDCEC", building: "",
    address: "Calamba, Laguna",
    lat: 14.205381497101333, lng: 121.15691276424582, status: "wala", verified: "2026-11-14", note: "" },
  { name: "De La Salle Lipa", building: "",
    address: "Lipa City, Batangas",
    lat: 13.94172597819369, lng: 121.14808504704556, status: "meron", verified: "2026-11-16", note: "" },
  { name: "STI College Fairview", building: "",
    address: "Fairview, Quezon City",
    lat: 14.71617669294916, lng: 121.06238761768937, status: "meron", verified: "2026-11-16", note: "" },
  { name: "Lyceum of the Philippines University Batangas", building: "",
    address: "Batangas City, Batangas",
    lat: 13.764276759914011, lng: 121.0655531335497, status: "meron", verified: "2026-11-16", note: "" },
  { name: "STI College Sta. Cruz", building: "",
    address: "Santa Cruz, Laguna",
    lat: 14.278724723765238, lng: 121.41671031583026, status: "meron", verified: "2026-11-16", note: "" },
  { name: "UP Los Baños", building: "",
    address: "Los Baños, Laguna",
    lat: 14.165353046418472, lng: 121.24075321027456, status: "meron", verified: "2026-11-16", note: "" },
  { name: "Calamba Doctors' College", building: "",
    address: "Calamba, Laguna",
    lat: 14.216360489203675, lng: 121.14273676531715, status: "meron", verified: "2026-11-16", note: "" },
  { name: "Laguna College of Business and Arts", building: "",
    address: "Calamba, Laguna",
    lat: 14.210944800366356, lng: 121.16238504705107, status: "wala", verified: "2026-11-16", note: "" },
  { name: "SSS San Pablo", building: "",
    address: "San Pablo City, Laguna",
    lat: 14.065949336595992, lng: 121.32735473910877, status: "meron", verified: "2026-11-16", note: "" },
  { name: "National University Laguna", building: "",
    address: "Calamba, Laguna",
    lat: 14.178393520528667, lng: 121.13661283355783, status: "meron", verified: "2026-11-16", note: "" },
  { name: "STI College Santa Rosa", building: "",
    address: "Santa Rosa, Laguna",
    lat: 14.295315715051565, lng: 121.10416796451483, status: "wala", verified: "2026-11-16", note: "" },
  { name: "Colegio ng Lungsod ng Batangas", building: "",
    address: "Batangas City, Batangas",
    lat: 13.752941207086955, lng: 121.05129674199094, status: "meron", verified: "2026-11-16", note: "" },
  { name: "Carmel Mall Canlubang", building: "",
    address: "Canlubang, Calamba, Laguna",
    lat: 14.213418690285538, lng: 121.11001393355819, status: "wala", verified: "2026-11-16", note: "" },
  { name: "Jio's Kitchenette", building: "",
    address: "Quezon City",
    lat: 14.788591760742596, lng: 121.0708446912424, status: "meron", verified: "2026-11-16", note: "" },
  { name: "Lyceum de San Pablo", building: "",
    address: "San Pablo City, Laguna",
    lat: 14.058075036608846, lng: 121.32491563116876, status: "wala", verified: "2026-11-16", note: "" },
  { name: "Pamantasan ng Lungsod ng San Pablo", building: "",
    address: "San Pablo City, Laguna",
    lat: 14.063260031886974, lng: 121.33973376979515, status: "meron", verified: "2026-11-16", note: "" },
  { name: "Mapúa Malayan Colleges Laguna", building: "",
    address: "Cabuyao, Laguna",
    lat: 14.243352770673553, lng: 121.11396664705251, status: "meron", verified: "2026-11-17", note: "" },
  { name: "FCD Central Institute", building: "",
    address: "San Pablo City, Laguna",
    lat: 14.066858349962445, lng: 121.32508640286848, status: "wala", verified: "2026-11-17", note: "" },
  { name: "STI College Lipa", building: "",
    address: "Lipa City, Batangas",
    lat: 13.940811404467182, lng: 121.1604884586873, status: "wala", verified: "2026-11-17", note: "" },
  { name: "STI College Ortigas-Cainta", building: "",
    address: "Cainta, Rizal",
    lat: 14.582440717503138, lng: 121.12642989123758, status: "wala", verified: "2026-11-17", note: "" },
  { name: "Polytechnic University of the Philippines Santo Tomas", building: "",
    address: "Santo Tomas, Batangas",
    lat: 14.10897826938917, lng: 121.1442596121246, status: "meron", verified: "2026-11-17", note: "" },
  { name: "Our Lady of Fatima University Santa Rosa", building: "",
    address: "Santa Rosa, Laguna",
    lat: 14.304401355819845, lng: 121.10374924096446, status: "meron", verified: "2026-11-17", note: "" },
  { name: "Jollibee Calauan", building: "",
    address: "Calauan, Laguna",
    lat: 14.145859942386137, lng: 121.31623194096066, status: "meron", verified: "2026-11-17", note: "" },
  { name: "STI College Lucena", building: "",
    address: "Lucena City, Quezon",
    lat: 13.92999023940433, lng: 121.61307208937401, status: "wala", verified: "2026-11-17", note: "" },
  { name: "Fitness Expert Gym San Pablo", building: "",
    address: "San Pablo City, Laguna",
    lat: 14.072030975734029, lng: 121.32656148699014, status: "meron", verified: "2026-11-17", note: "" },
  { name: "Shakey's Pizza Parlor Los Baños", building: "",
    address: "Los Baños, Laguna",
    lat: 14.176434322057958, lng: 121.25954974890121, status: "meron", verified: "2026-11-17", note: "" },
  { name: "Lyceum of the Philippines University Laguna", building: "",
    address: "Calamba, Laguna",
    lat: 14.158659521306767, lng: 121.13719951027433, status: "meron", verified: "2026-11-17", note: "" },
  { name: "Petron Infanta", building: "",
    address: "Infanta, Quezon",
    lat: 14.733009843514349, lng: 121.63998541663629, status: "meron", verified: "2026-11-17", note: "" },
  { name: "Central Mall Biñan", building: "",
    address: "Biñan, Laguna",
    lat: 14.332953904341638, lng: 121.08319711768229, status: "wala", verified: "2026-11-17", note: "" },
  { name: "San Pablo City Science Integrated High School", building: "",
    address: "San Pablo City, Laguna",
    lat: 14.06482728720969, lng: 121.34194794203128, status: "meron", verified: "2026-11-17", note: "" },
  { name: "City College of Calamba", building: "",
    address: "Calamba, Laguna",
    lat: 14.21240269994687, lng: 121.16842111767957, status: "meron", verified: "2026-11-17", note: "" },
  { name: "SM City Sto. Tomas", building: "",
    address: "Santo Tomas, Batangas",
    lat: 14.10612877147268, lng: 121.15122749439426, status: "meron", verified: "2026-11-17", note: "" },
  { name: "Pamantasan ng Cabuyao", building: "",
    address: "Cabuyao, Laguna",
    lat: 14.25941665539802, lng: 121.134267848903, status: "meron", verified: "2026-11-18", note: "" },
  { name: "Isabang Town Center", building: "",
    address: "Isabang, Quezon",
    lat: 13.961765228966353, lng: 121.56767841582338, status: "meron", verified: "2026-11-18", note: "" },
  { name: "Armal Plaza Building", building: "",
    address: "Pasig City",
    lat: 14.583468716727406, lng: 121.08760872431186, status: "meron", verified: "2026-11-18", note: "" },
  { name: "La Consolacion College Biñan", building: "",
    address: "Biñan, Laguna",
    lat: 14.32670499452966, lng: 121.07862614466687, status: "meron", verified: "2026-11-18", note: "" },
  { name: "SM City Santa Rosa", building: "",
    address: "Santa Rosa, Laguna",
    lat: 14.311755203573698, lng: 121.0986860280077, status: "meron", verified: "2026-11-18", note: "" },
  { name: "St. Vincent College of Cabuyao", building: "",
    address: "Cabuyao, Laguna",
    lat: 14.233007078306402, lng: 121.14908878143962, status: "meron", verified: "2026-11-18", note: "" },
  { name: "STI Academic Center San Jose del Monte", building: "",
    address: "San Jose del Monte, Bulacan",
    lat: 14.779050111447177, lng: 121.07544311954096, status: "wala", verified: "2026-11-18", note: "" },
  { name: "STI College Legazpi", building: "",
    address: "Legazpi City, Albay",
    lat: 13.141500023316647, lng: 123.74972184518005, status: "wala", verified: "2026-11-18", note: "" },
  { name: "Kolehiyo ng Lungsod ng Lipa", building: "",
    address: "Lipa City, Batangas",
    lat: 13.962985151952532, lng: 121.1748943102709, status: "meron", verified: "2026-11-18", note: "" },
  { name: "Cafe Almo", building: "",
    address: "Laguna",
    lat: 14.325295905274354, lng: 121.09501224890413, status: "meron", verified: "2026-11-18", note: "" },
  { name: "Dunkin' Nagcarlan", building: "",
    address: "Nagcarlan, Laguna",
    lat: 14.136543417740011, lng: 121.41595244705002, status: "meron", verified: "2026-11-18", note: "" },
  { name: "Puregold San Pablo Highway", building: "",
    address: "Maharlika Highway, San Pablo City, Laguna",
    lat: 14.053433979479907, lng: 121.33690858567434, status: "wala", verified: "2026-11-18", note: "" },
  { name: "Victory Mall and Market Tanauan", building: "",
    address: "Tanauan, Batangas",
    lat: null, lng: null, status: "meron", verified: "2026-11-18", note: "Map pin needed" },
  { name: "Starbucks Vega Arcade UPLB", building: "",
    address: "Los Baños, Laguna",
    lat: 14.16799621117724, lng: 121.24412343911037, status: "wala", verified: "2026-11-18", note: "" },
  { name: "Ayala Malls Nuvali", building: "",
    address: "Nuvali, Santa Rosa, Laguna",
    lat: 14.236913753477806, lng: 121.05844389015876, status: "meron", verified: "2026-11-18", note: "" },
  { name: "STI College Carmona", building: "",
    address: "Carmona, Cavite",
    lat: 14.323360513020457, lng: 121.06279292117024, status: "wala", verified: "2026-11-18", note: "" },
  { name: "Polytechnic University of the Philippines Maragondon", building: "",
    address: "Maragondon, Cavite",
    lat: 14.275910246618073, lng: 120.73352201134922, status: "wala", verified: "2026-11-30", note: "" },
  { name: "Polytechnic University of the Philippines Santa Rosa", building: "",
    address: "Santa Rosa, Laguna",
    lat: 14.313748784866648, lng: 121.10726908144186, status: "wala", verified: "2026-11-30", note: "" },
  { name: "Southern Luzon State University", building: "",
    address: "Lucban, Quezon",
    lat: 14.112785751541669, lng: 121.56152837588458, status: "meron", verified: "2026-11-18", note: "" },
  { name: "iMall Canlubang", building: "",
    address: "Canlubang, Calamba, Laguna",
    lat: 14.213629993793818, lng: 121.11788422747027, status: "wala", verified: "2026-11-18", note: "" },
  { name: "SM City Lipa", building: "",
    address: "Lipa City, Batangas",
    lat: 13.954775344956062, lng: 121.1636602028666, status: "meron", verified: "2026-11-18", note: "" },
  { name: "Polytechnic University of the Philippines Quezon City", building: "",
    address: "Quezon City",
    lat: 14.7000378719971, lng: 121.08259427959906, status: "meron", verified: "2026-11-18", note: "" },
  { name: "First Asia Institute of Technology and Humanities", building: "",
    address: "Tanauan, Batangas",
    lat: 14.077665206994194, lng: 121.15049703884063, status: "meron", verified: "2026-11-18", note: "" },
  { name: "Healthway QualiMed Hospital Santa Rosa", building: "",
    address: "Santa Rosa, Laguna",
    lat: 14.232342077878926, lng: 121.05386024836702, status: "meron", verified: "2026-11-18", note: "" },
  { name: "Burger King Altaraza", building: "",
    address: "San Jose del Monte, Bulacan",
    lat: 14.77733417730515, lng: 121.07518257043135, status: "meron", verified: "2026-11-18", note: "" },
  { name: "YOUTOFU Restaurant", building: "",
    address: "San Pablo City, Laguna",
    lat: 14.076705212964969, lng: 121.31521205445118, status: "meron", verified: "2026-11-19", note: "" },
  { name: "University of Batangas Kumintang Ibaba", building: "",
    address: "Batangas City, Batangas",
    lat: 13.764032206340772, lng: 121.05953685933909, status: "meron", verified: "2026-11-19", note: "" },
  { name: "SM City Batangas", building: "",
    address: "Batangas City, Batangas",
    lat: 13.755459224721728, lng: 121.06887387772889, status: "meron", verified: "2026-11-19", note: "" },
  { name: "STI College Tanauan", building: "",
    address: "Tanauan, Batangas",
    lat: 14.083988655976562, lng: 121.14624628699119, status: "meron", verified: "2026-11-19", note: "" },
  { name: "Laguna State Polytechnic University Siniloan", building: "",
    address: "Siniloan, Laguna",
    lat: 14.41354188675086, lng: 121.44868812844598, status: "wala", verified: "2026-11-19", note: "" },
  { name: "Jollibee Turbina", building: "",
    address: "Calamba, Laguna",
    lat: 14.185703513136852, lng: 121.13698792746986, status: "meron", verified: "2026-11-19", note: "" },
  { name: "STI College Caloocan", building: "",
    address: "Caloocan City",
    lat: 14.657927921369454, lng: 120.9774499949418, status: "wala", verified: "2026-11-19", note: "" },
  { name: "Robinsons Town Mall Los Baños", building: "",
    address: "Los Baños, Laguna",
    lat: 14.17739153556037, lng: 121.2425810841991, status: "wala", verified: "2026-11-19", note: "" },
  { name: "Polytechnic University of the Philippines Calauan", building: "",
    address: "Calauan, Laguna",
    lat: 14.148434754070639, lng: 121.31268208699213, status: "meron", verified: "2026-11-19", note: "" },
  { name: "McDonald's Pagsanjan", building: "",
    address: "Pagsanjan, Laguna",
    lat: 14.274025148012777, lng: 121.4509161047245, status: "wala", verified: "2026-11-19", note: "" },
  { name: "Robinsons Easymart Hilario", building: "",
    address: "San Pablo City, Laguna",
    lat: 14.06959025409469, lng: 121.31204355630366, status: "meron", verified: "2026-11-19", note: "" },
  { name: "Cavite State University Carmona", building: "",
    address: "Carmona, Cavite",
    lat: 14.317097633604797, lng: 121.06529971027813, status: "meron", verified: "2026-11-18", note: "" },
  { name: "STI College Bacoor", building: "",
    address: "Bacoor, Cavite",
    lat: 14.445799440941117, lng: 120.95273694890695, status: "meron", verified: "2026-11-19", note: "" },
  { name: "Balai Silayan Restaurant", building: "",
    address: "Nagcarlan, Laguna",
    lat: 14.138900439831401, lng: 121.41750963911038, status: "meron", verified: "2026-11-19", note: "" },
  { name: "Laguna State Polytechnic University Los Baños", building: "",
    address: "Los Baños, Laguna",
    lat: 14.187003318682752, lng: 121.23239103726057, status: "wala", verified: "2026-11-19", note: "" },
  { name: "Arellano University Andres Bonifacio Campus", building: "",
    address: "Pasig City",
    lat: 14.573381509946406, lng: 121.0803030563131, status: "wala", verified: "2026-11-19", note: "" },
  { name: "Batangas State University JPLPC Malvar", building: "",
    address: "Malvar, Batangas",
    lat: 14.045194580746369, lng: 121.15700462137762, status: "meron", verified: "2026-11-19", note: "" },
  { name: "City College of Tagaytay", building: "",
    address: "Tagaytay City, Cavite",
    lat: 14.101594607990451, lng: 120.93799285182246, status: "wala", verified: "2026-11-19", note: "" },
  { name: "Pavilion Mall Biñan", building: "",
    address: "Biñan, Laguna",
    lat: 14.32677057982246, lng: 121.08717759296111, status: "meron", verified: "2026-11-19", note: "" },
  { name: "STI College Marikina", building: "",
    address: "Marikina City",
    lat: null, lng: null, status: "meron", verified: "2026-11-19", note: "Map pin needed" },
  { name: "UNITOP Santa Rosa", building: "",
    address: "Santa Rosa, Laguna",
    lat: 14.293728920267185, lng: 121.1037544758885, status: "meron", verified: "2026-11-19", note: "" },
  { name: "Laguna State Polytechnic University Santa Cruz (Main)", building: "",
    address: "Santa Cruz, Laguna",
    lat: 14.263725078779567, lng: 121.39336413603883, status: "wala", verified: "2026-11-19", note: "" },
  { name: "Philippine Normal University Manila", building: "",
    address: "Manila",
    lat: 14.587155747537553, lng: 120.98351634395361, status: "meron", verified: "2026-11-19", note: "" },
  { name: "STI College Las Piñas", building: "",
    address: "Las Piñas City",
    lat: 14.45000653051777, lng: 120.9812581633783, status: "wala", verified: "2026-11-19", note: "" },
  { name: "University of Perpetual Help System JONELTA GMA", building: "",
    address: "GMA, Cavite",
    lat: 14.28651368240114, lng: 121.0030341825387, status: "meron", verified: "2026-11-19", note: "" },
  { name: "Olivarez Plaza Mall Los Baños", building: "",
    address: "Los Baños, Laguna",
    lat: 14.179184480334266, lng: 121.23987781397642, status: "meron", verified: "2026-11-19", note: "" },
  { name: "Enchanted Kingdom", building: "",
    address: "Santa Rosa, Laguna",
    lat: 14.282409941809451, lng: 121.09615901134954, status: "meron", verified: "2026-11-22", note: "" },
  { name: "Alorica by the Bay", building: "",
    address: "Pasay City",
    lat: 14.541401392972421, lng: 120.98212099493928, status: "wala", verified: "2026-11-22", note: "" }
];

{
const WALK_KMH = 4.8;          // average walking speed
const DETOUR = 1.3;            // straight line -> street distance factor (used when routing is unavailable)
const ICON = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIIAAACJCAIAAABvpndpAAAfN0lEQVR4Xu19CXRbx3nuzMW+g+BOUNxXiaKofYlkSZYcL4psy1G81W7iKmlOauc1yXNeGp+8c955r0nbxHXaxk5b201a75Zt2bItKZYsSyS1chHFfQVXcAFIgNjXe++8M3dICCJBYiGoSiS/g3MsE8DFvfPNv84//0Dw4AsgFMRCPgDA46NDvrtIUMvFFodnkS4+F1RysfXW/qhMIvT5aD/DBm6JusXPvIKQWKHhtsAKDbcFVmi4LbBCw22BFRpuC6zQcFtghYbbAis03BZYoeG2wAoNtwVw4igGUBDO+BaLUOAvgfdu/GkF8yI6GigIEcLjHTzoszHX6EMAIMbUNxAC5GoriI4GsYC/KlmVm5qwqUCrlkkwKwCxLPIz7JvnGjr04wAAiVDw8LbVGoXEbHePW51un59hWT/D+mnGRzNeP+31MyxCNMP4Gdbrp/00S7NBuUaOJcLO8mEoUhogAKWrkp/as/7e9YW5qQl+hvH5GZplGQaxiFVJxb1j5s7hCYQQhODglpLHd5X7aMZPMzSDR9nnp700Y3d7bS78ohnW4/c7PX6zw2W2u60uj8vrt7u9CKBBo9Xu9jo9PpfX7/L6PX6aSN5sRResFu90wiKloVib9Nqzj+SmJlS19r36Rc013YjD46MZlozRcwe25aYmUBAyCLl9dFP/2OO7ynkU5AsFROFMq58bQwcBoCiIEGBYlmERkRhMj89PRMfl9bt9/mGTzWBxjE7aTXaXbtQ8YXeabC6L08NxFhpE9d1ZIhURDRq55O3/+ZiPZh7+1Vs13frgp4ec6rjcMXRo+2qZWGB3+xBCo2Y7+QyEUyMSNJsDhoGb4xDwKIqH/TWeiJgJmZgKsh8zgBDw0rTV6dGNmg0Wh9XlGbc5r+lGTtR1Ojw+8jNyiRAAgHUhVn1Y3QUcitvWFIWngUfBnzy0M0Ule+LF92u79WQ+B2Yi+UfroOGpPRVyscjh8SEErulGGJad7U3dxN+0pQ5YbGpaVoLNNqEGcb9DOBUL+GK1PEUlnxYywOdRD//yrU9r2iGEEiH/+Yd3rclKHZqwOD3+fuPk0ITVRzMGi93i9Lix6vPRLDtDxc14qFuPMDRAALQa5UNbS75s1F3pHAqpByAADo9PIuQrpcJhM4IAjFnsdpdXJRPH9jw3fClOXIhcBZRMQM44fiCA+KZ2l+WerO9kWKwSTXbX/RuLhHwsVB4fTZSn3e0l5qdzeGLEjBVdY9+o2eHWT1iDZxVRaPP7gYuBcDRAmK5RJMilp+q7GG4SzWYCQmh1eYxWZ4pK3q6fAAAYrc4L7QMPbCya1tLxQTA9ATKI17u5MDM9QTE0YYUQtg0Z7W5vglxS2awzWpxquSRJKS1MTxLyeXwetaMki6Igj6JYFtEs2zk8rjfZ6nuGr3QONfaNmuwuP40NXsgnXTyEoQEhlKSUiQT8WeHaDSCEPHgOOtflple29kMutmgZMHA0oNlWIb6AENIMo01UFqQnDk1YEULXe0f7DJMKieiDiy1/+LKeZZFIwM9MUiol4uwUdV6qJlEpXZeTJhML0xMUSQpZQXrSfesLIYT9xsn2ofF63XBlS1/roNFodUx5IIuP8LZByKc4mzkzbA4AAeD1090jptJVKVNqBIGzTbqfPrKLhHvzfDcuoCCVliDfVKitau1nETI73KcbujcXarcUrnq3qol4vbpRM4SwoXcEAWztVFKxRChIVslkYsG63PSsJPWG/Iy8VM09FQVfX19wZP+m1iHD8avt71U1meyuWxDBhFdKdhyAMVnJqvnvxmR3r8/LAACwLNZbI2YbzbBCPi8uAz0/KAoK+bydpTn/dqqG8xHQscutv3h078aCjFS1vN84SUx8wPKzLLI4PVaXZ3TSziLUMmQkBTIykWBL0aoHt5Qc2rZmX3n+vvL8Zx/Y9sNXPzvX3ItQmMTBAhEmtQchMGPfgqnITZ8nRIIQdo9MJCqkGrmEqKEO/UTroPHWZSoQ2FiQkZYgJ9a1XY91S16qZl1uGsNNi2CQZAzDooApxuIOgNPrP9/c++P/OLn+R7978h+PfnylTaOQvPfTx//fn92TqpbPqQ3igTA0IAScXp+fZhIVUh51U/AV+B9szbiojYJwQ35GwNkYMFricYcRAUKQqpY/sLGY04rQRzOf1rQrpaKpv4S7BjstKYSxSafn/eqmI7879r2XP24ZMPz1wR2vP3eIPNoiIQwNLBeLmeyuDI1SJRXzpmMBLOMAiPi88uy0v9i/8a2fPPrmj7+1KllVnpMW8DIb+0fnMexxBwTw0Z1rA37tn651W5ye+zYUpahkMaQ6EAA2l/dkXdeR3x073dB934aif/3BQxV56XG/bQK+SBBafQs4tY4Q8tL0iNm+vSQrP10zYrZJhIKclITSzOTtJVnlOWkF6YnEACCEp+TO0uzfn7qKEOLzgMnuohmWhw38It38DRAvYEtR5uZCbVP/GIRwaMLSPGC4a03OYzvXvnq6du47gHwKzjUIAIBhs+3Iy8f+6bsHDu8o+/e/evjp3x7tX7CU83kUEOCBCdwVX8TVqs4G/igWcPxur8F8T0XBTx7aqZKJtYnK7OQEpUQUiGzJPzglBQszklIT5JMONwCgzzg56fQkKqQhrx9fQAi5uJ16aOvqzpEJCAHNsnU9+h0lWU/vXX/0UrN77mJcHo+aaxAIaJb9mze+sLm839m38dVnH/neK8fGLI6F3D+hgMeN8JQ02JzekFcMlBJDAOq6h390kH94RxmEeNZz0xsHOBzwP0isgBBKUcsy1IohI/bfh4xWs92lkUsWO3QgIHf19YqC3x6/MOnwIIQqW/qe3rN+bXbajuLslgGDD6cLpxK3wWoKQhg8COS5ZsTSDpfvl0fPp6hkj2xf85df3/LCm6d9NBNy3CLB7FLi8HEDAEBvspLAEnsUQaIUDG4+MiI+PzNJdbVLT1FwdNI2OG4p1ibdgtCBDByNHWv1+ryMr5p6IYTtQ+Ojk/ZEhfSDnz1BMziP6/PTbh/dOmRwevw+mnZ7abvba3F7mnrHXF6f3e01Wp1El7q8fh/NBJY9WITGJu3/592z24uzHtu59kRdZ2VLXxxzHuFpQAA09I4YLY60BMX8VFOQEgv55dlpH11qxS6Wxz84biE+6y0wDyT3p5aJtxWvOt+Mx2hg3HKhrb88J41hEDFgEiFfJcM+1c0zCPsbnAvLWl2eYZPN7va1Dhqa+sdquvRtQ0avnyYuSdvQ+C/ePvPK9x984q7yq51Dbt9NUrUQRFQSYHf7dGOTkQQBAh4vNy1BKsLLDG6fv0M/gZckbtWqDEVBPo/auzaPGCQ/zXxe20kE5WbBJRn4G5ODy7fjGDBRLi3PSftaadb3793y4jP3v/v8Y//3yf0km0vM39ELzRfbBw5sLC7OTIrBAZsL4WkgT3CuuTcs28T056clJitlxD0aGJ8k0dOtWXLmUi5wfV5GfrqGaIzzLb1Xu4YIC1xGZiYoCpJUDQGPR/EokrwBIgGvID3x+UM73/jx4USFhDy+20f/8ew1lUx8ZP8mbBTDDkpkCE8DQVP/KBO0YjwXWMSqZWKFRIRtCYStg0Y/w9wKj/UGkEoq/sbmEjLubh/9dx9Uurz+qKYCoYTP4xGXZP+6gg9+9uTa7FTiCFxqH7imG3lsVzk2e5GNcliEp4H8Un3PyITNFVYvQQhT1fKMRAWOSxEyWByGhfl20YLon0PbVuO0CudWnLrWdeZ6T9g7D4lASnNnafZvvnN/XpqGS5fZT9R1ysXCZ/ZvjPb2YldKZApYnO7O4fGwWp6CUCoSZCWpye9NOtzN/QYS3N1KFKYn3rehiPyij2Ze/KR6cMKCF0Wjvw/CBI+i9lfk//XBHXiBnUedvt5td3sf2ro6O1kdF1kPLw0Ebh/dPGDAa13hnkTA463LJSkNvDDW2D9KrhD2i3EBGTWKgt++e71CIiJ2taZL//cfVo5bnQzL4iWEIETyo+SaEOBrHthU7PHTzf2Gk3Wd6QmKu8vz4uIERkQDi5CPZq7pRpxeH8ljzwOEULE2mYw7BKCype+WOawBIAS2l2Qd3FKCiz8A8DPsf5699t2Xj51u6HF68Wr59MwADI4nWIZIytwzjDAhF4v+8S8eKNEm0Sz7+1NXAQAHN5emqOKQfI2IBoKukQmz3R12/kAIi7VJMpGA+NrtQ+ORGJU4ggyZVCT4/r1btBolcWa8NHOqvuupl44+9Mu3Xjl5pUM/Qew25ylh34jcAIOLdDgfexaI1clNTfibw7tlIkFdz/BXTbqdq7PXZKWEHZOwCB++BdA7hmtSspJV80fFEIIkpWxtdtqVriEIgMHq6Bk1aeSSxV6DCwYO9gHYuTr7H75z349eOzFucxL/1eb2nmvuPdfcKxUKkpTSdbnpmUnKNI0yN1mtTVQqJKIkpUwqEqhlYj4miEuTBSkdisKB+v0bi+6pKDh+tf2t89fv21B0eEfZ2UbdAlfoIqWBRWjC5qrXDW8u1JJkakjgVAzLigS8zYWZmAYu13RNN7K1aFXYGbEY+NaOslS1/KVPLpxv6XN6sEYlMYHHT+tNNr3JBgBQyEQOl1fE54uFfG2iMk2t2Fyo3V9RsLUoUyIUzJhzPIpKUsiO3LOpsqXvSufQNd3IQ1tLX/ykumfUvJD7j0IpMSx7uWMwAmOLh37v2rzAbXWPmuJix6ICmcUUBXevyX39h4+89tyhg1tKklUyrHm4dTdiDQJ2y0vTFqenddB4tkn362PVT7109IU3z9hcOO8ZbDOIxtu3Lv/RnWuNVsfJ+k6lVPyD+7dGdW+zEak0EFS29Dk8PrlYOI9eIqJcuipZIuSTXg/1PcMmu5vTSwu82+gwrU9QslL22M61j35trcnuqunW946Zz7f0mmyugXGLw+2TSgReXFU7VeKHEGJwIs/xL59d6h0zv/7DQ8lKTF4wRHzezw/vOVnfdbZR9+d71x/eUfby51f6jZMxG4koaEDcGsj55r4Dm4rCKvpVSaq8VE3bkBECvP4zYXOqZSIK3IoKgRngbnVqQicppfdz8cSzD2wjpXxGq9Pp9XcNT1idnq6Riet9o22DRrfPzyKsvk43dP/Tp5deOLxHJhYElRni0tusZNULh/f877fPXGgfeGpPxf6K/P84Ux+zUx6FUiLi/Mez9aTnxlw/ydkDIBMLs5JxEEdR0Gx338p16dnAFpus+k+V1WKRFQl4mYmqDfkZu1bnfO/rm54/tPO3Rw68/9PHX3324TVZqZArG/DRzFvnrzf0jsyuGUQIfGNz8dqctHerGnkUvH9DcYIcV99GJ7DTiI4GAMCfrnVd6hicXe4QDBJsbyrQcmUpwOXzGa0OClIxT5a4YHZejyTyAqUOEhE/O0X95O51x37+ZxsLtDwu5tBPWP/wZT1XG3hj5hELoU1UPrNvQ33P8Mm6rnW5aXmpU/nEGBAdDRBXhjGvnLg8bsUuIAlJQ8w+LvOYoVEIeHjoHW5fY99YYKfCbYip9CqXW2VZlJ+m+Ydv3xuIOY5fbbvWOzJjonM+Ibq7PH9bcdbntR3aROXustwQleuRIToaSIXP6es9v/zgvNnuBgBX3c5mAkJcklWkTdLIpUQXDIxPurz+cHmQ/36QXDcAYEdJ9jP7NwbqZX5zrHp2mpbHo7SJyl9/574f3L9VyOc9uKWUCFAMiI4GArvb929/uvrg377ZrjcSbUgizwAfZOg1cqlKxmV1IOzCvtKU8xcMlr3pRfab0AwT9Jrxv8Fv3fSjcQSxHM8+sC0nRU2q307UdZxv6QsZXa/JSiE5tK1FmbvXYIGIAbHQQCokr3QN7fvFH/7Xf/6ppls/YXP5ubwMt3Vn6pWWIM9KVpPwddzmNNtdFF4uxlt6aAbv7cG7shiyG4720rTHj19uL+3y0g4P3ohgc/kmHW6j1WmwOMcmHeQ1Ov0yO3A5YSBTF8PDzwXiZSQppf/jGzvI6qnbR7/xVYPN7Z1LoBG3zeK5A9sFQfUWkSMKh/VmI4xhtDpeOn7xnarG8py0Ym1yZqJyVZIK16xzPobJ7iKLDSy38PDS8YsF6Rq8H5FlueV7LD/EW+fkCDEM4vMpp8fn9eNNc2R8yep8cOItIHMKiSg/LXFDfsbDW0tVMvFiFB7cXZ6nlonHrU6E0MX2gdpu/f51BTN+KBCdIAT3rctfl5te3zMc7aSIkQYCUp/LTdKe0w09fB4l5E+tWOEgiMVkkE+yCL1X3TTDys2YWQghVVCvvUChylxOIM5MUFAs4H9e2/FfPzosFc1MPMQMwvS41fn8H0+Z7C4ypqOT9g8utuwuy+XzKPyQN4OkbZRS0Te3r2noHZnfk5yNGJVSMAKJAbJv0OnBOzjdPppojMAnEfasbnrhvwS9ZswgkqAlEhPyhd9lkcdPf3S5tbqtP2wGPkKQu+oZNT3x4vtfNuoCl0UIfVrT3jk8TnYLzL4at2KKfafMRFW04UMcaLghGdyoBb9m6DEyssGvBYLEJSSuXOClgqYL9kF+fazqQvtA8J4fxO1ieun4RW5vY0j/EPuNuakJxGJHhbjR8N8FhFBuSkJFbnpwSWjMYFm8r7u6tf/oxWY/zczgFgLwfnXzlc6huUoyKAgT5OLdZbkkBIn8Nu5sGngUXJWkOvqzJzI0uJQtbKZrfpA5ziL0+plah9sXUr48fvq1L2o9fjqky0RWS/euzSOGalnQQEFYlpX6u+8f3MDtMlogBwQUBfsNlqrW/pBDSGKIyta+OuwLhV40pShIyt2j2vV3B0tDokLy2+8euHd9IS5njkYDzAWi8Ot1wxanZy6FggAYNds/utRCWiTMvhRCSMjnP7NvQ1TrcXcwDQI+rzA9UcDDejhy8Z8XePB7Rk3zf4hh2ferm4fGrVyziZlMkKzfI9vXlGYmR24c4vUAtxoUhONW5+e1nXFvBuT1h2lLzrlMjl99eN7PRUUzmCAV+Xwe9c0dayIflDuVBtIP49S1TpPdFccCdwCAeLrdyvz46FIrbpsQyoYQH+nBLVHUztypNBDU94x06ifmiqeiBx7UVUl463FYODy+V05enauul2HZ3FTNpkJt2OtMuQYRfu42BLaWk/bPajtIJi5eKEhPDNupAXEFpZUtfVWt/STNG/zrOFtOUSqpaPeaHJzdieDO7mAaiF4+UddhsrlIIiGC550PxLoWZSRlaJRhL8UiZLK7PrrcYneHqGTkdkXBPWvzSC1IWNzhNHD74I/XtM9b+RgFWBYlyMUVeemRTGGGZT+v7WwbMoZ0mSgKrslKJSvBYcFXciszs0F2ggrn2K67SBAKeHPdzzz449n6x3aVS3Fp14J2d3EhMI66HtxaeqGjPxLpsro971Y3bSvOAgBRMyNIKBbyn757/blW3OshGEI+T8ingvNg4XeCLtKIhwR186bMSABxb7PByube+zYUkRKpSL41F4i1X5eTJqR4uPQ2gmu9W9n47b3rNxVoZ7XLwZXUe8vy0lWKjmHc3yiApXmoDMOiz2o78IbASIYtHFjEajXK3FRNhJG52eF++cSVkE4zQkAtE0cSQNzZtoEkDCgIq1v7O/TjXFHkgqggQ6+WScqyUyO/1AcXm8n+3NlllgCAeyoKw66M3vE0EH+pzzBZ1doPcPlsuNkeDhSkRALe2uxU3Mwr3IcJvH7m7cpGnJQN9esF6Ym5qQnzX2pJ0MBt/j1V30U6uUY+i0PbJ66+b0O+Vi0TR6iXEEJnG3XX+3CrlhkCgRAQ8CmuPdt8RCwFGohqutg+UK8bjmqxZW5DTRWka1QycYRpEoQLsSxvV16fEUiS5sA0wzq55qTzYInQQHbDv1PZSELaBQoEhCBNreBS6JE6XhCAT660Nc4SCABAc79haAJ3u1gWNCAAPr7Sphtb0HaPYNxdnh/5mgHCtViuvz16zu27sQebjPyZ6z3BBx6G1oSRGaE7ABAAi9PzxrmGeKwAYWwpzEyJLBVBAAE4drntXHMfGf2pKhub873qprDDt3RoIDL/aU37wLglLsUyaQny7cVZETpLRG5YhP7ls0tjFjvZ+evx0//86aVhsy3sRZYODWQb/YDRcrF9ACws0xfwau7dUBiVA4xD+s7B//qqgWGRy+d/t6rx9TN1YfO1uMlbWHm5g8Ai5PD4Tjf0HNxcKhXx+bzYNxcRzbZrdU6yUhphVoMIhN3t+82xqmu6YRahi22DuPAyghFcUjQQVLX2DZtsJZkLaqdFmmSlJShyUzUmuzsq12vS6fnwUiuxFpFwgOU4AqruJLAIDU1YP6/tWHijDgihTCzYWJARFQcBcx05B0uQBlL0/05Vo9fPLHAtCAIo4vPX52ZIRYJoo0JSIBo5lpo0EAV9vW/0qybdAvNLxDwUZyYn4K6Ni4slSAPxDl8/U+elF7RYwnXAQYXpiauScH+KReVhCdJAqhYvtQ829Y9FmBSaCxDAZBXu/xFVJWQMWII0EJgdrqmOIguYyFwbJXxUSgwjGxWWJg2kh9KXjbqxSUckLQLnAYSwIi8d96eIalyjxNKkgfjszf1jLQMGHrWgbfEQ4nWbitzFapJOsGRpQFgvuT++0rrAI5Pwug2Penjb6ijnd3RYsjSQHOeZ6z1cn4jwLQJDItB5cnNhpozr8btIWNI0ANBnmHzjq4YFFpMhBNblpJXnpIVNlMaMpUwDCeVeOXnFhPtKxLgkR6IHiUiwuTBz8az0EqeBwseIWb5o6A7bQXY+ZwkftUHtXJ2tkAgXSSCWOA0kaDh+tc3m8sa8FkSyGnmpmkDP9LhjqdPArQVd04104SNOYpzKnK/FpmsUOKsRdwaWtsMaAEl9X2wfICeMxzaMPIpKUcm3Fq2ablIWZyxxaSCgGVwB7/RE17d+BigINxVow5ZBxoZlQQMC4GrnUF2PnhwEEDPW52XgVjUxf39uLAsaSDHZa6frFtItHELcbbIwI3ERWFg2NCAATtbhnTmx1fSRPj08inpwS2nkpXyRY7lIA+QadOOzn6JbnbwB0s9179o8sYAfd720XGggA/dZbceoGddyRT5PgwEhLM9Jy05Rx+j5rtgGUkzWZzDXdOuJhomWCdLxU8jnbcc73eKM5SINpNGcxek53dDt5RpTxTCQJADcUpjJi1uXjiksIxpI7czZJp2J64EZk0Dgi2woyEhUSKMtmZkf/GR16P3TpFmXItawMzbweRQ5mXfxYHV7v2joPrJ/E4vY2Z0L5wEnP/gAWG2ianORtqZHH5NEYfAoyIrx9uEA+OMWZ8jfDhzNGvLdRYI6qPPk4uH3J698a0eZQiKKsGdo8HIFt3uHAQgYJ0OPWySI8WjWpQRujdpw5nrPI9vDN9oh3TKJSaBZVjdqPn617dOa9tZBY3zHZAmWEocFzbJvnGs4sLlYLAjx+AGbMe3XQpfXV9Olf/1M3Ym6DtKDL+4O67KjgaS+63XDVzqH7lqdwwtq8BIggGhtu9vXNmSsbOk7UddZ263HXWWnCYjFzZoXy44GshpqtrsvtA3sLM2GXGvjgPYnSxJ6k/XLRt3ZRl29brjfMEkar5JhJP+Jqlo7EixLGrgTKitb+o7cszFFJUcs3hxEDkFo6Te8fqbu89qO0Uk7PX1oS2Duk3PiSczBo2Ace/AuRxoIWgcNfYbJNLXC6fWPmG11Pfr3qpqqWvtt3AEHs+c7BLjJYqpaXqJNfvyuct2o6VcfVsZLLJYpDSxCRqvz48ttEzbX2SbdV4267lETaUNMRjZY+UCAz1TcUrRq79q83WW5ZVmpSqnoYvvArz6sjJeRWKY0kNzGv566+trpWooPbQ5vIL1BRhafLsMZhGSl9Js7yp68a11xZpJaJqEgbqoBIYikA1nkWL40AABcPj8EQCm/qSkDOSZRKRHlpmq+9bWyx3aVZyWruOQHZ5ynfdVEhTRZKR23uSIf63mwrGmY4flAgPt+lWQm37Umd3dZztdKs5NVMnJcFOkbPeUscc1REuTiYm3yhG0gLnppudMQcEP5FPXApqKn9lRszNemJShEAh4+HW567gcX15B6GQigRsGdNxtDjnAWVmjABdvP7Nvw/KFdJdqkQAsYvMFknromzpRvLsz8tAZvOV04VmjAuQ2GxXvcAto/bGEZ+UCEjXMjwfJabwgJhMCHF1s+udLGjW0Uze9TVHJyDtbCsULDlMv08zdPTzo8XJu48EaXqKv8NE2aWh6X9Z8VGjg3FADdmPm107V+ZuporvlBUhoiAV8ti8+W6RUaptxWCMB71U3dI6YIhIH7CkJyiTArOT5bpldouIGWQcPRC81zHVMyAxSkxAJ+iloeXoVFgBUapkBOkXu78nr36MT8wcDUmaZc1iNe6z8rNNwAAqDXMPnrj6oDJ43OnsfkBEGiuHpJ1VMEkz0sVmi4CRCAoxebL7QPzJjo3Nma+KxeLqwDVpfnrfPXn37pg9ZBY1yU0kr4NhM+mvnNsep1OelqmZgkvEnXZ4bF1Wb6CetHl1vfr27qM0xG3pcyLFZouAlkvaG6rf/VL2qeO7BdIuIjBMYm7bXdw7U9+poufWPf6ITdFa/VngBWaJgJBPC5PX/3YWXzgKEiN31g3FLd2q83WfEmxuk167goomCs0BAaNrf3narGd6oaydu4zi62utfIsGKi5wTk1uCIIxRj7XHEWJGGOUEOJY94JBeEFWm4LbBCw22BFRpuC/x/pRrLAYw1ovMAAAAASUVORK5CYII=";
const PH_BOUNDS = [[4.5,116.8],[21.2,126.7]];

const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmtKm = km => km < 1 ? Math.round(km*1000) + " m" : km.toFixed(km < 10 ? 2 : 1) + " km";
const fmtMin = m => m < 60 ? Math.max(1, Math.round(m)) + " min" : Math.floor(m/60) + " hr " + Math.round(m%60) + " min";
const fmtDate = d => { if(!d) return "Verification date not set"; const [y,m,dd]=d.split("-").map(Number); return "Verified " + new Date(y,m-1,dd).toLocaleDateString("en-PH",{year:"numeric",month:"short",day:"numeric"}); };
function haversine(a, b){
  const R=6371, r=x=>x*Math.PI/180, dLat=r(b.lat-a.lat), dLng=r(b.lng-a.lng);
  const h=Math.sin(dLat/2)**2+Math.cos(r(a.lat))*Math.cos(r(b.lat))*Math.sin(dLng/2)**2;
  return 2*R*Math.asin(Math.sqrt(h));
}

// --- Map (OpenStreetMap data via CARTO basemap) ---
const map = L.map("map", {zoomControl:true}).fitBounds(PH_BOUNDS);
// Free map tiles, no API key. If one server refuses (e.g. OSM blocks pages opened
// as a local file), the app switches to the next one automatically.
const OSM = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
const TILES = [
  {url:"https://tile.openstreetmap.org/{z}/{x}/{y}.png", o:{maxZoom:19, attribution:OSM}},
  {url:"https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png", o:{maxZoom:19, subdomains:"abc", attribution:OSM+', Tiles style by <a href="https://www.hotosm.org/">HOT</a> hosted by <a href="https://openstreetmap.fr/">OSM France</a>'}},
  {url:"https://{s}.tile.openstreetmap.fr/osmfr/{z}/{x}/{y}.png", o:{maxZoom:19, subdomains:"abc", attribution:OSM+', tiles by <a href="https://openstreetmap.fr/">OSM France</a>'}},
  {url:"https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", o:{maxZoom:19, attribution:'Tiles &copy; Esri &mdash; Esri, HERE, Garmin, OpenStreetMap contributors'}}
];
let tileIdx = 0, tileLayer = null;
function useTiles(i){
  if (tileLayer) map.removeLayer(tileLayer);
  let ok = 0, bad = 0;
  tileLayer = L.tileLayer(TILES[i].url, {...TILES[i].o, referrerPolicy:"strict-origin-when-cross-origin"})
    .on("tileload", () => ok++)
    .on("tileerror", () => { if (++bad >= 4 && ok === 0 && tileIdx < TILES.length-1) useTiles(++tileIdx); })
    .addTo(map);
}
useTiles(0);

const NO = '<svg class="no" viewBox="0 0 40 40" preserveAspectRatio="none" aria-hidden="true"><line x1="-2" y1="-2" x2="42" y2="42" stroke="#e11d2a" stroke-width="6"/></svg>';
const pinIcon = cls => L.divIcon({className:"", html:`<div class="pin ${cls}"><div class="b"><img src="${ICON}" alt="">${cls==="wala"?NO:""}</div></div>`, iconSize:[44,52], iconAnchor:[22,52], popupAnchor:[0,-48]});
const meIcon = L.divIcon({className:"", html:'<div class="me"></div>', iconSize:[20,20], iconAnchor:[10,10]});

let me = null, meMarker = null, routeLine = null, selected = null, nearestId = null, picking = false;
const routes = {};   // id -> {km, min, real}

const places = LOCATIONS.map((p,i) => ({...p, id:i, pinned: p.lat != null && p.lng != null}));
let filter = "all";   // "all" | "meron" | "wala"
const shown = p => filter === "all" || p.status === filter;
places.filter(p => p.pinned).forEach(p => {
  p.marker = L.marker([p.lat,p.lng], {icon:pinIcon(p.status==="wala"?"wala":"")}).addTo(map)
    .bindPopup(() => popupHtml(p))
    .on("click", () => select(p.id, false));
});
const pinned = places.filter(p => p.pinned);
if (pinned.length) map.fitBounds(L.latLngBounds(pinned.map(p=>[p.lat,p.lng])).pad(0.2), {maxZoom:16});

function popupHtml(p){
  const d = me ? `<br><b style="text-transform:none">${fmtKm(haversine(me,p))}</b> away` : "";
  return `<b>${esc(p.name)}</b><br>${esc(p.building||"")}<br><span style="font-size:12px">${p.status==="wala"?"WALA":"MERON"} · ${esc(fmtDate(p.verified))}</span>${d}`;
}

function render(){
  const q = $("q").value.trim().toLowerCase();
  places.filter(p => p.pinned).forEach(p => { if (shown(p)) { if (!map.hasLayer(p.marker)) p.marker.addTo(map); } else map.removeLayer(p.marker); });
  let rows = places.filter(p => shown(p) && (!q || [p.name,p.building,p.address].join(" ").toLowerCase().includes(q)));
  rows.forEach(p => { p.km = me && p.pinned ? haversine(me,p) : null; });
  if (me) rows.sort((a,b) => (a.km ?? 1e9) - (b.km ?? 1e9));
  $("status").innerHTML = me
    ? `<b>${rows.length}</b> location${rows.length===1?"":"s"}, nearest first.`
    : `Showing <b>${rows.length}</b> location${rows.length===1?"":"s"}. Share your location to see distances.`;
  $("list").innerHTML = rows.map(p => {
    const r = routes[p.id];
    const est = p.km!=null ? `<span class="km">${fmtKm(p.km)} away</span><span>🚶 ~${fmtMin(p.km*DETOUR/WALK_KMH*60)} walk (est.)</span>` : "";
    const gm = `https://www.google.com/maps/dir/?api=1&travelmode=walking&destination=${p.lat},${p.lng}${me?`&origin=${me.lat},${me.lng}`:""}`;
    return `<div class="card${selected===p.id?" sel":""}" data-id="${p.id}" tabindex="0">
      <div class="top"><h3>${esc(p.name)}</h3><span class="badge ${p.status==="wala"?"wala":""}">${p.status==="wala"?"WALA":"MERON"}</span></div>
      <div class="addr">${p.building?esc(p.building)+", ":""}${esc(p.address)}</div>
      <div class="meta">${est}</div>
      <div class="ver">${esc(fmtDate(p.verified))}${p.note?` · <span class="note">${esc(p.note)}</span>`:""}</div>
      ${r ? `<div class="route-info">Walking route: <b>${fmtKm(r.km)}</b> · <b>${fmtMin(r.min)}</b>${r.real?"":" (estimated — routing service unreachable)"}</div>` : ""}
      ${p.pinned ? `<div class="actions">
        <button type="button" data-route="${p.id}">Walking route</button>
        <a href="${gm}" target="_blank" rel="noopener">Open in Google Maps</a>
      </div>` : ""}
    </div>`;
  }).join("") || `<p style="padding:8px 6px;color:var(--soft)">No matches.</p>`;
}

function select(id, fly=true){
  selected = id;
  const p = places[id];
  if (!p.pinned){ render(); return; }
  if (fly) map.flyTo([p.lat,p.lng], Math.max(map.getZoom(),17), {duration:.6});
  p.marker.openPopup();
  render();
  document.querySelector(`.card[data-id="${id}"]`)?.scrollIntoView({block:"nearest",behavior:"smooth"});
}

function setMe(latlng, label){
  me = {lat:latlng.lat, lng:latlng.lng};
  if (meMarker) meMarker.setLatLng(latlng); else meMarker = L.marker(latlng,{icon:meIcon,zIndexOffset:1000}).addTo(map).bindPopup("You are here");
  if (label) meMarker.bindPopup(label);
  Object.keys(routes).forEach(k=>delete routes[k]);
  if (routeLine){ map.removeLayer(routeLine); routeLine=null; }
  hint("");
  render();
}

function hint(t){ const h=$("hint"); h.textContent=t; h.style.display=t?"block":"none"; }

function getLocation(){
  return new Promise(resolve => {
    if (!navigator.geolocation) return resolve(false);
    hint("Getting your location…");
    navigator.geolocation.getCurrentPosition(
      pos => { setMe(L.latLng(pos.coords.latitude,pos.coords.longitude)); resolve(true); },
      ()  => resolve(false),
      {enableHighAccuracy:true, timeout:10000, maximumAge:60000});
  });
}
function askPick(){
  picking = true;
  hint("Location unavailable — tap the map where you are");
  map.getContainer().style.cursor = "crosshair";
}
map.on("click", e => {
  if (!picking) return;
  picking = false; map.getContainer().style.cursor = "";
  setMe(e.latlng, "Your chosen location");
  if (pendingNearest){ pendingNearest=false; goNearest(); }
});

async function ensureMe(){
  if (me) return true;
  if (await getLocation()) return true;
  askPick(); return false;
}

let pendingNearest = false;
async function goNearest(){
  if (!(await ensureMe())){ pendingNearest = true; return; }
  const cands = places.filter(p => p.status !== "wala" && p.pinned);
  if (!cands.length) return hint("No bidet locations yet");
  const best = cands.reduce((a,b) => haversine(me,a) <= haversine(me,b) ? a : b);
  if (nearestId!=null) places[nearestId].marker.setIcon(pinIcon(places[nearestId].status==="wala"?"wala":""));
  nearestId = best.id; best.marker.setIcon(pinIcon("near"));
  $("q").value = "";
  if (filter === "wala") setFilter("all");
  await drawRoute(best.id);
}

async function drawRoute(id){
  if (!(await ensureMe())) return;
  const p = places[id];
  selected = id;
  if (routeLine){ map.removeLayer(routeLine); routeLine=null; }
  hint("Finding a walking route…");
  let coords = null, km, min, real = false;
  try {
    const url = `https://routing.openstreetmap.de/routed-foot/route/v1/driving/${me.lng},${me.lat};${p.lng},${p.lat}?overview=full&geometries=geojson`;
    const ctrl = new AbortController(); const t = setTimeout(()=>ctrl.abort(), 8000);
    const res = await fetch(url, {signal:ctrl.signal}); clearTimeout(t);
    const j = await res.json();
    if (j.code === "Ok" && j.routes?.length){
      const r = j.routes[0];
      coords = r.geometry.coordinates.map(([x,y]) => [y,x]);
      km = r.distance/1000; min = km/WALK_KMH*60; real = true;
    }
  } catch(e) {}
  if (!coords){
    coords = [[me.lat,me.lng],[p.lat,p.lng]];
    km = haversine(me,p)*DETOUR; min = km/WALK_KMH*60;
  }
  routes[id] = {km, min, real};
  routeLine = L.layerGroup([
    L.polyline(coords,{color:"#fff",weight:9,opacity:.9}),
    L.polyline(coords,{color:"#004e7a",weight:5,dashArray:real?null:"8 8"})
  ]).addTo(map);
  map.fitBounds(L.latLngBounds(coords).pad(0.25), {maxZoom:18});
  hint("");
  p.marker.openPopup();
  render();
  document.querySelector(`.card[data-id="${id}"]`)?.scrollIntoView({block:"nearest",behavior:"smooth"});
}

// events
$("nearest").addEventListener("click", goNearest);
$("locate").addEventListener("click", async () => { if (!(await getLocation())) askPick(); else map.flyTo([me.lat,me.lng], 16); });
$("q").addEventListener("input", render);
function setFilter(f){
  filter = f;
  document.querySelectorAll("#filters button").forEach(b => b.setAttribute("aria-pressed", b.dataset.f === f));
  render();
}
$("filters").addEventListener("click", e => { const b = e.target.closest("button[data-f]"); if (b) setFilter(b.dataset.f); });
$("list").addEventListener("click", e => {
  const rb = e.target.closest("[data-route]");
  if (rb){ e.stopPropagation(); drawRoute(+rb.dataset.route); return; }
  if (e.target.closest("a")) return;
  const c = e.target.closest(".card"); if (c) select(+c.dataset.id);
});
$("list").addEventListener("keydown", e => { const c=e.target.closest(".card"); if (c && e.key==="Enter" && e.target===c) select(+c.dataset.id); });

render();
}
