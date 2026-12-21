/* =========================================================
   BIDET LOCATIONS — edit this list.
   status: "meron" (has bidet) or "wala" (no bidet)
   verified: "YYYY-MM-DD" (leave "" if not yet set)
   lat/lng: null if the map pin is not known yet (shows in the list only)
   note: optional short remark shown on the card
   verifier: optional username of the person who checked it (shown as "Verified … by …")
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
const ICON = "data:image/png;base64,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";       // bidet sprayer, white on transparent (used as a mask so it can be recoloured)
const PH_BOUNDS = [[4.5,116.8],[21.2,126.7]];
document.documentElement.style.setProperty("--ico", `url("${ICON}")`);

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

// --- Icons ---
const WALK = '<svg class="walk" viewBox="0 0 24 24" aria-hidden="true"><circle cx="13.6" cy="3.6" r="2.3" fill="currentColor"/><path d="M12.4 7.6 9 9.3 7.8 13M12.4 7.6l-1.5 6 3.4 3.2.9 5.2M12.4 7.6l2.4 3.3 3.2 1.2M10.9 13.6 9.4 17.6 6.3 21.4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ME_SVG = '<svg class="mepin" viewBox="0 0 32 42" aria-hidden="true"><path d="M16 40.5S29.5 27.6 29.5 16A13.5 13.5 0 0 0 2.5 16C2.5 27.6 16 40.5 16 40.5z" fill="#1e90ff" stroke="#fff" stroke-width="2.6"/><circle cx="16" cy="12.6" r="4.4" fill="#fff"/><path d="M8.6 24.2c1-3.9 4-6 7.4-6s6.4 2.1 7.4 6z" fill="#fff"/></svg>';
const NO = '<svg class="no" viewBox="0 0 40 40" preserveAspectRatio="none" aria-hidden="true"><line x1="-2" y1="-2" x2="42" y2="42" stroke="#e11d2a" stroke-width="6"/></svg>';
const pinIcon = cls => L.divIcon({className:"", html:`<div class="pin ${cls}"><div class="b"><span class="ico"></span>${cls==="wala"?NO:""}</div></div>`, iconSize:[44,52], iconAnchor:[22,52], popupAnchor:[0,-48]});
const meIcon = L.divIcon({className:"", html:`<div class="me">${ME_SVG}<span class="pulse"></span></div>`, iconSize:[32,42], iconAnchor:[16,41], popupAnchor:[0,-38]});
$("locate").insertAdjacentHTML("afterbegin", ME_SVG);

// --- Map + switchable base maps (all free, no API key) ---
const map = L.map("map", {zoomControl:true}).fitBounds(PH_BOUNDS);
const OSM = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
const ESRI = 'Tiles &copy; <a href="https://www.esri.com/">Esri</a>';
const BASEMAPS = [
  {name:"OpenStreetMap",  url:"https://tile.openstreetmap.org/{z}/{x}/{y}.png", o:{maxZoom:19, attribution:OSM}},
  {name:"Humanitarian",   url:"https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png", o:{maxZoom:19, subdomains:"abc", attribution:OSM+', style by <a href="https://www.hotosm.org/">HOT</a>, hosted by <a href="https://openstreetmap.fr/">OSM France</a>'}},
  {name:"OSM France",     url:"https://{s}.tile.openstreetmap.fr/osmfr/{z}/{x}/{y}.png", o:{maxZoom:19, subdomains:"abc", attribution:OSM+', tiles by <a href="https://openstreetmap.fr/">OSM France</a>'}},
  {name:"CyclOSM",        url:"https://{s}.tile-cyclosm.openstreetmap.fr/cyclosm/{z}/{x}/{y}.png", o:{maxZoom:19, subdomains:"abc", attribution:OSM+', style by <a href="https://www.cyclosm.org/">CyclOSM</a>'}},
  {name:"Topographic",    url:"https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", o:{maxZoom:17, subdomains:"abc", attribution:OSM+', <a href="https://opentopomap.org/">OpenTopoMap</a> (CC-BY-SA)'}},
  {name:"Esri Streets",   url:"https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", o:{maxZoom:19, attribution:ESRI+' &mdash; Esri, HERE, Garmin, OpenStreetMap contributors'}},
  {name:"Satellite",      url:"https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", o:{maxZoom:19, attribution:ESRI+' &mdash; Esri, Maxar, Earthstar Geographics'}}
];
const layers = BASEMAPS.map(b => L.tileLayer(b.url, {...b.o, referrerPolicy:"strict-origin-when-cross-origin"}));
const byName = Object.fromEntries(BASEMAPS.map((b,i) => [b.name, layers[i]]));
L.control.layers(byName, null, {position:"topright"}).addTo(map);

let saved = null; try { saved = localStorage.getItem("mbb-basemap"); } catch(e) {}
let current = Math.max(0, BASEMAPS.findIndex(b => b.name === saved));
let userPicked = saved != null;
// If the default map server refuses (OSM blocks pages opened as a local file), try the next one.
layers.forEach((l,i) => {
  let ok = 0, bad = 0;
  l.on("tileload", () => ok++).on("tileerror", () => {
    if (++bad >= 4 && ok === 0 && !userPicked && i === current && current < layers.length-1){
      map.removeLayer(l); current++; layers[current].addTo(map);
    }
  });
});
layers[current].addTo(map);
map.on("baselayerchange", e => {
  userPicked = true; current = layers.indexOf(e.layer);
  try { localStorage.setItem("mbb-basemap", e.name); } catch(err) {}
});

let me = null, meMarker = null, routeLine = null, selected = null, nearestId = null, picking = false;
const routes = {};   // id -> {km, min, real}

const places = LOCATIONS.map((p,i) => ({...p, id:i, pinned: p.lat != null && p.lng != null}));
let filter = "all";   // "all" | "meron" | "wala"
const shown = p => filter === "all" || p.status === filter;
const baseCls = p => p.status === "wala" ? "wala" : "";
places.filter(p => p.pinned).forEach(p => {
  p.marker = L.marker([p.lat,p.lng], {icon:pinIcon(baseCls(p))}).addTo(map)
    .bindPopup(() => popupHtml(p))
    .on("click", () => select(p.id, false));
});
const pinned = places.filter(p => p.pinned);
if (pinned.length) map.fitBounds(L.latLngBounds(pinned.map(p=>[p.lat,p.lng])).pad(0.2), {maxZoom:16});

const verText = p => esc(fmtDate(p.verified)) + (p.verifier ? ` by <b class="by">${esc(p.verifier)}</b>` : "");
function popupHtml(p){
  const d = me ? `<br><b style="text-transform:none">${fmtKm(haversine(me,p))}</b> away` : "";
  return `<b>${esc(p.name)}</b><br>${esc(p.building||"")}<br><span style="font-size:12px">${p.status==="wala"?"WALA":"MERON"} · ${verText(p)}</span>${d}`;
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
    const est = p.km!=null ? `<span class="km">${fmtKm(p.km)} away</span><span class="w">${WALK}~${fmtMin(p.km*DETOUR/WALK_KMH*60)} walk (est.)</span>` : "";
    const gm = `https://www.google.com/maps/dir/?api=1&travelmode=walking&destination=${p.lat},${p.lng}${me?`&origin=${me.lat},${me.lng}`:""}`;
    return `<div class="card${selected===p.id?" sel":""}" data-id="${p.id}" tabindex="0">
      <div class="top"><h3>${esc(p.name)}</h3><span class="badge ${p.status==="wala"?"wala":""}">${p.status==="wala"?"WALA":"MERON"}</span></div>
      <div class="addr">${p.building?esc(p.building)+", ":""}${esc(p.address)}</div>
      <div class="meta">${est}</div>
      <div class="ver">${verText(p)}${p.note?` · <span class="note">${esc(p.note)}</span>`:""}</div>
      ${r ? `<div class="route-info">${WALK}<span>Walking route: <b>${fmtKm(r.km)}</b> · <b>${fmtMin(r.min)}</b>${r.real?"":" (estimated — routing service unreachable)"}</span></div>` : ""}
      ${p.pinned ? `<div class="actions">
        <button type="button" data-route="${p.id}">${WALK}Walking route</button>
        <a href="${gm}" target="_blank" rel="noopener">Open in Google Maps</a>
      </div>` : ""}
    </div>`;
  }).join("") || `<p style="padding:8px 6px;color:var(--soft)">No matches.</p>`;
}

// Selecting a pin highlights its card but never scrolls the list.
function select(id, fly=true){
  selected = id;
  const p = places[id];
  if (!p.pinned){ render(); return; }
  if (fly) map.flyTo([p.lat,p.lng], Math.max(map.getZoom(),17), {duration:.6});
  p.marker.openPopup();
  render();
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
  if (nearestId!=null) places[nearestId].marker.setIcon(pinIcon(baseCls(places[nearestId])));
  nearestId = best.id; best.marker.setIcon(pinIcon("near"));
  $("q").value = "";
  if (filter === "wala") setFilter("all");
  await drawRoute(best.id);
  $("list").scrollTop = 0;   // nearest is always the first card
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
}

// --- Submit update dialog ---
const EMAIL = "hello@neoantonio.com";
const TEMPLATE = "Place name: \nCoordinates: \nBidet status (Meron / Wala): \nDate checked: \nUsername (for verifier credit): \n";
const dlg = $("submit-dlg");
$("submit").addEventListener("click", () => { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open",""); });
dlg.addEventListener("click", e => { if (e.target === dlg || e.target.closest("[data-close]")) dlg.close(); });
$("mailto").href = `mailto:${EMAIL}?subject=${encodeURIComponent("May Bidet Ba? map update")}&body=${encodeURIComponent(TEMPLATE)}`;
async function copy(text, btn){
  const old = btn.textContent;
  try { await navigator.clipboard.writeText(text); btn.textContent = "Copied!"; }
  catch(e){ btn.textContent = "Couldn't copy"; }
  setTimeout(() => btn.textContent = old, 1600);
}
$("copy-email").addEventListener("click", e => copy(EMAIL, e.currentTarget));
$("copy-tpl").addEventListener("click", e => copy(TEMPLATE, e.currentTarget));
document.querySelectorAll(".howto [role=tab]").forEach(t => t.addEventListener("click", () => {
  document.querySelectorAll(".howto [role=tab]").forEach(x => x.setAttribute("aria-selected", x === t));
  document.querySelectorAll(".howto [role=tabpanel]").forEach(p => p.hidden = p.id !== t.getAttribute("aria-controls"));
}));

// --- Events ---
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
