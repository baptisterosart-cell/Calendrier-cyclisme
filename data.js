// Chaque ligne : [nom, type, pays, debut, fin, identifiant PCS, categorie]
// type : "hommes" ou "femmes"
// identifiant PCS : la partie de l'adresse ProCyclingStats après /race/
// categorie : "WT" (WorldTour) ou "PRO" (ProSeries)
const LIGNES = [
  // ===== WORLDTOUR HOMMES =====
  ["Santos Tour Down Under", "hommes", "Australie", "2027-01-19", "2027-01-24", "tour-down-under", "WT"],
  ["Great Ocean Road Race", "hommes", "Australie", "2027-01-31", "2027-01-31", "cadel-evans-great-ocean-road-race", "WT"],
  ["UAE Tour", "hommes", "Émirats arabes unis", "2027-02-15", "2027-02-21", "uae-tour", "WT"],
  ["Omloop Nieuwsblad", "hommes", "Belgique", "2027-02-27", "2027-02-27", "omloop-het-nieuwsblad", "WT"],
  ["Strade Bianche", "hommes", "Italie", "2027-03-06", "2027-03-06", "strade-bianche", "WT"],
  ["Paris-Nice", "hommes", "France", "2027-03-07", "2027-03-14", "paris-nice", "WT"],
  ["Tirreno-Adriatico", "hommes", "Italie", "2027-03-08", "2027-03-14", "tirreno-adriatico", "WT"],
  ["Milano-Sanremo", "hommes", "Italie", "2027-03-20", "2027-03-20", "milano-sanremo", "WT"],
  ["Volta a Catalunya", "hommes", "Espagne", "2027-03-22", "2027-03-28", "volta-a-catalunya", "WT"],
  ["Ronde van Brugge", "hommes", "Belgique", "2027-03-24", "2027-03-24", "classic-brugge-de-panne", "WT"],
  ["E3 Saxo Classic", "hommes", "Belgique", "2027-03-26", "2027-03-26", "e3-harelbeke", "WT"],
  ["In Flanders Fields (Gand-Wevelgem)", "hommes", "Belgique", "2027-03-28", "2027-03-28", "gent-wevelgem", "WT"],
  ["Dwars door Vlaanderen", "hommes", "Belgique", "2027-03-31", "2027-03-31", "dwars-door-vlaanderen", "WT"],
  ["Tour des Flandres", "hommes", "Belgique", "2027-04-04", "2027-04-04", "ronde-van-vlaanderen", "WT"],
  ["Itzulia Basque Country", "hommes", "Espagne", "2027-04-05", "2027-04-10", "itzulia-basque-country", "WT"],
  ["Paris-Roubaix", "hommes", "France", "2027-04-11", "2027-04-11", "paris-roubaix", "WT"],
  ["Amstel Gold Race", "hommes", "Pays-Bas", "2027-04-18", "2027-04-18", "amstel-gold-race", "WT"],
  ["La Flèche Wallonne", "hommes", "Belgique", "2027-04-21", "2027-04-21", "la-fleche-wallone", "WT"],
  ["Liège-Bastogne-Liège", "hommes", "Belgique", "2027-04-25", "2027-04-25", "liege-bastogne-liege", "WT"],
  ["Tour de Romandie", "hommes", "Suisse", "2027-04-27", "2027-05-02", "tour-de-romandie", "WT"],
  ["Eschborn-Francfort", "hommes", "Allemagne", "2027-05-02", "2027-05-02", "eschborn-frankfurt", "WT"],
  ["Giro d'Italia", "hommes", "Italie", "2027-05-08", "2027-05-30", "giro-d-italia", "WT"],
  ["Tour Auvergne-Rhône-Alpes", "hommes", "France", "2027-06-06", "2027-06-13", "dauphine", "WT"],
  ["Copenhagen Sprint", "hommes", "Danemark", "2027-06-13", "2027-06-13", "copenhagen-sprint", "WT"],
  ["Tour de Suisse", "hommes", "Suisse", "2027-06-16", "2027-06-20", "tour-de-suisse", "WT"],
  ["Tour de France", "hommes", "France", "2027-07-02", "2027-07-25", "tour-de-france", "WT"],
  ["Donostia San Sebastián Klasikoa", "hommes", "Espagne", "2027-07-31", "2027-07-31", "san-sebastian", "WT"],
  ["Tour de Pologne", "hommes", "Pologne", "2027-08-02", "2027-08-08", "tour-de-pologne", "WT"],
  ["ADAC Cyclassics", "hommes", "Allemagne", "2027-08-15", "2027-08-15", "hamburg-cyclassics", "WT"],
  ["Renewi Tour", "hommes", "Belgique", "2027-08-18", "2027-08-22", "benelux-tour", "WT"],
  ["Bretagne Classic", "hommes", "France", "2027-08-22", "2027-08-22", "bretagne-classic", "WT"],
  ["Vuelta a España", "hommes", "Espagne", "2027-09-04", "2027-09-26", "vuelta-a-espana", "WT"],
  ["GP Cycliste de Québec", "hommes", "Canada", "2027-09-10", "2027-09-10", "gp-quebec", "WT"],
  ["GP Cycliste de Montréal", "hommes", "Canada", "2027-09-12", "2027-09-12", "gp-montreal", "WT"],
  ["Il Lombardia", "hommes", "Italie", "2027-10-09", "2027-10-09", "il-lombardia", "WT"],
  ["Tour of Guangxi", "hommes", "Chine", "2027-10-12", "2027-10-17", "gree-tour-of-guangxi", "WT"],

  // ===== WORLDTOUR FEMMES =====
  ["Santos Tour Down Under Femmes", "femmes", "Australie", "2027-01-22", "2027-01-24", "tour-down-under-we", "WT"],
  ["Great Ocean Road Race Femmes", "femmes", "Australie", "2027-01-30", "2027-01-30", "cadel-evans-great-ocean-road-race-we", "WT"],
  ["UAE Tour Femmes", "femmes", "Émirats arabes unis", "2027-02-03", "2027-02-06", "uae-tour-women", "WT"],
  ["Omloop Nieuwsblad Femmes", "femmes", "Belgique", "2027-02-27", "2027-02-27", "omloop-het-nieuwsblad-we", "WT"],
  ["Strade Bianche Femmes", "femmes", "Italie", "2027-03-06", "2027-03-06", "strade-bianche-we", "WT"],
  ["Trofeo Alfredo Binda", "femmes", "Italie", "2027-03-14", "2027-03-14", "trofeo-alfredo-binda-we", "WT"],
  ["Milano-Sanremo Femmes", "femmes", "Italie", "2027-03-20", "2027-03-20", "milano-sanremo-we", "WT"],
  ["Ronde van Brugge Femmes", "femmes", "Belgique", "2027-03-25", "2027-03-25", "classic-brugge-de-panne-we", "WT"],
  ["In Flanders Fields Femmes", "femmes", "Belgique", "2027-03-28", "2027-03-28", "gent-wevelgem-we", "WT"],
  ["Dwars door Vlaanderen Femmes", "femmes", "Belgique", "2027-03-31", "2027-03-31", "dwars-door-vlaanderen-we", "WT"],
  ["Tour des Flandres Femmes", "femmes", "Belgique", "2027-04-04", "2027-04-04", "ronde-van-vlaanderen-we", "WT"],
  ["Paris-Roubaix Femmes", "femmes", "France", "2027-04-11", "2027-04-11", "paris-roubaix-we", "WT"],
  ["Amstel Gold Race Femmes", "femmes", "Pays-Bas", "2027-04-18", "2027-04-18", "amstel-gold-race-we", "WT"],
  ["La Flèche Wallonne Femmes", "femmes", "Belgique", "2027-04-21", "2027-04-21", "la-fleche-wallone-we", "WT"],
  ["Liège-Bastogne-Liège Femmes", "femmes", "Belgique", "2027-04-25", "2027-04-25", "liege-bastogne-liege-we", "WT"],
  ["Itzulia Women", "femmes", "Espagne", "2027-05-14", "2027-05-16", "itzulia-women", "WT"],
  ["Vuelta a Burgos Femmes", "femmes", "Espagne", "2027-05-20", "2027-05-23", "vuelta-a-burgos-feminas", "WT"],
  ["Giro d'Italia Women", "femmes", "Italie", "2027-05-29", "2027-06-06", "giro-d-italia-women", "WT"],
  ["Copenhagen Sprint Femmes", "femmes", "Danemark", "2027-06-12", "2027-06-12", "copenhagen-sprint-we", "WT"],
  ["Tour de Suisse Femmes", "femmes", "Suisse", "2027-06-16", "2027-06-20", "tour-de-suisse-women", "WT"],
  ["Tour de France Femmes", "femmes", "France", "2027-07-30", "2027-08-07", "tour-de-france-femmes", "WT"],
  ["Tour of Britain Women", "femmes", "Grande-Bretagne", "2027-08-11", "2027-08-15", "tour-of-britain-women", "WT"],
  ["Classic Lorient Agglomération", "femmes", "France", "2027-08-21", "2027-08-21", "classic-lorient-agglomeration-we", "WT"],
  ["Tour de Romandie Féminin", "femmes", "Suisse", "2027-09-10", "2027-09-12", "tour-de-romandie-feminin", "WT"],
  ["Vuelta España Femenina", "femmes", "Espagne", "2027-10-03", "2027-10-10", "la-vuelta-femenina", "WT"],
  ["Tour of Chongming Island", "femmes", "Chine", "2027-10-12", "2027-10-14", "tour-of-chongming-island-we", "WT"],

  // ===== PROSERIES HOMMES =====
  ["Surf Coast Classic", "hommes", "Australie", "2027-01-28", "2027-01-28", "surf-coast-classic", "PRO"],
  ["Muscat Classic", "hommes", "Oman", "2027-01-31", "2027-01-31", "muscat-classic", "PRO"],
  ["Tour of Oman", "hommes", "Oman", "2027-02-01", "2027-02-05", "tour-of-oman", "PRO"],
  ["Figueira Champions Classic", "hommes", "Portugal", "2027-02-13", "2027-02-13", "figueira-champions-classic", "PRO"],
  ["Clásica de Almería", "hommes", "Espagne", "2027-02-14", "2027-02-14", "clasica-de-almeria", "PRO"],
  ["Vuelta a Andalucía", "hommes", "Espagne", "2027-02-17", "2027-02-21", "ruta-del-sol", "PRO"],
  ["Volta ao Algarve", "hommes", "Portugal", "2027-02-17", "2027-02-21", "volta-ao-algarve", "PRO"],
  ["Faun-Ardèche Classic", "hommes", "France", "2027-02-27", "2027-02-27", "faun-ardeche-classic", "PRO"],
  ["Faun Drôme Classic", "hommes", "France", "2027-02-28", "2027-02-28", "faun-drome-classic", "PRO"],
  ["Kuurne-Bruxelles-Kuurne", "hommes", "Belgique", "2027-02-28", "2027-02-28", "kuurne-brussel-kuurne", "PRO"],
  ["Trofeo Laigueglia", "hommes", "Italie", "2027-03-03", "2027-03-03", "trofeo-laigueglia", "PRO"],
  ["Milano-Torino", "hommes", "Italie", "2027-03-17", "2027-03-17", "milano-torino", "PRO"],
  ["Nokere Koerse", "hommes", "Belgique", "2027-03-17", "2027-03-17", "nokere-koerse", "PRO"],
  ["GP de Denain", "hommes", "France", "2027-03-18", "2027-03-18", "gp-de-denain", "PRO"],
  ["Bredene Koksijde Classic", "hommes", "Belgique", "2027-03-19", "2027-03-19", "bredene-koksijde-classic", "PRO"],
  ["GP Miguel Induráin", "hommes", "Espagne", "2027-04-03", "2027-04-03", "gp-miguel-indurain", "PRO"],
  ["Région Pays de la Loire Tour", "hommes", "France", "2027-04-06", "2027-04-09", "tour-des-pays-de-la-loire", "PRO"],
  ["Scheldeprijs", "hommes", "Belgique", "2027-04-07", "2027-04-07", "scheldeprijs", "PRO"],
  ["Brabantse Pijl", "hommes", "Belgique", "2027-04-16", "2027-04-16", "brabantse-pijl", "PRO"],
  ["Tour of the Alps", "hommes", "Italie", "2027-04-19", "2027-04-23", "tour-of-the-alps", "PRO"],
  ["Tour of Turkiye", "hommes", "Turquie", "2027-04-25", "2027-05-02", "tour-of-turkey", "PRO"],
  ["GP du Morbihan", "hommes", "France", "2027-05-08", "2027-05-08", "gp-du-morbihan", "PRO"],
  ["Tro-Bro Léon", "hommes", "France", "2027-05-09", "2027-05-09", "tro-bro-leon", "PRO"],
  ["Tour de Hongrie", "hommes", "Hongrie", "2027-05-12", "2027-05-16", "tour-de-hongrie", "PRO"],
  ["Classique Dunkerque", "hommes", "France", "2027-05-18", "2027-05-18", "classique-dunkerque", "PRO"],
  ["Quatre Jours de Dunkerque", "hommes", "France", "2027-05-19", "2027-05-23", "4-jours-de-dunkerque", "PRO"],
  ["Tour of Norway", "hommes", "Norvège", "2027-05-27", "2027-05-30", "tour-of-norway", "PRO"],
  ["Boucles de la Mayenne", "hommes", "France", "2027-05-27", "2027-05-30", "boucles-de-la-mayenne", "PRO"],
  ["Tour de Wallonie", "hommes", "Belgique", "2027-05-31", "2027-06-04", "tour-de-wallonie", "PRO"],
  ["Brussels Cycling Classic", "hommes", "Belgique", "2027-06-06", "2027-06-06", "brussels-cycling-classic", "PRO"],
  ["Circuit Franco-Belge", "hommes", "Belgique", "2027-06-09", "2027-06-09", "circuit-franco-belge", "PRO"],
  ["Tour of Belgium", "hommes", "Belgique", "2027-06-16", "2027-06-20", "baloise-belgium-tour", "PRO"],
  ["Tour of Slovenia", "hommes", "Slovénie", "2027-06-17", "2027-06-20", "tour-of-slovenia", "PRO"],
  ["Tour of Magnificent Qinghai", "hommes", "Chine", "2027-07-10", "2027-07-17", "tour-of-qinghai-lake", "PRO"],
  ["Tour of Denmark", "hommes", "Danemark", "2027-07-28", "2027-08-01", "danmark-rundt", "PRO"],
  ["Vuelta a Burgos", "hommes", "Espagne", "2027-08-03", "2027-08-07", "vuelta-a-burgos", "PRO"],
  ["Arctic Race of Norway", "hommes", "Norvège", "2027-08-12", "2027-08-15", "arctic-race-of-norway", "PRO"],
  ["Czech Tour", "hommes", "Tchéquie", "2027-08-12", "2027-08-15", "czech-cycling-tour", "PRO"],
  ["Deutschland Tour", "hommes", "Allemagne", "2027-08-18", "2027-08-22", "deutschland-tour", "PRO"],
  ["GP de Fourmies", "hommes", "France", "2027-09-12", "2027-09-12", "grand-prix-de-fourmies", "PRO"],
  ["GP de Wallonie", "hommes", "Belgique", "2027-09-15", "2027-09-15", "gp-de-wallonie", "PRO"],
  ["Tour de Luxembourg", "hommes", "Luxembourg", "2027-09-15", "2027-09-19", "skoda-tour-de-luxembourg", "PRO"],
  ["Flandrien 0.0 Classic", "hommes", "Belgique", "2027-09-18", "2027-09-18", "flandrien-classic", "PRO"],
  ["CRO Race", "hommes", "Croatie", "2027-09-22", "2027-09-26", "cro-race", "PRO"],
  ["GP Industria & Artigianato", "hommes", "Italie", "2027-09-26", "2027-09-26", "gp-industria-artigianato", "PRO"],
  ["Coppa Sabatini", "hommes", "Italie", "2027-09-30", "2027-09-30", "coppa-sabatini", "PRO"],
  ["Giro dell'Emilia", "hommes", "Italie", "2027-10-02", "2027-10-02", "giro-dell-emilia", "PRO"],
  ["Tour de Langkawi", "hommes", "Malaisie", "2027-10-03", "2027-10-10", "tour-de-langkawi", "PRO"],
  ["Münsterland Giro", "hommes", "Allemagne", "2027-10-03", "2027-10-03", "munsterland-giro", "PRO"],
  ["Coppa Bernocchi", "hommes", "Italie", "2027-10-04", "2027-10-04", "coppa-bernocchi", "PRO"],
  ["Tre Valli Varesine", "hommes", "Italie", "2027-10-05", "2027-10-05", "tre-valli-varesine", "PRO"],
  ["Gran Piemonte", "hommes", "Italie", "2027-10-07", "2027-10-07", "gran-piemonte", "PRO"],
  ["Paris-Tours", "hommes", "France", "2027-10-10", "2027-10-10", "paris-tours", "PRO"],
  ["Giro del Veneto", "hommes", "Italie", "2027-10-13", "2027-10-13", "giro-del-veneto", "PRO"],
  ["Veneto Classic", "hommes", "Italie", "2027-10-17", "2027-10-17", "veneto-classic", "PRO"],
  ["Japan Cup", "hommes", "Japon", "2027-10-17", "2027-10-17", "japan-cup-cycle-road-race", "PRO"],

  // ===== CYCLO-CROSS VISMA (programme officiel de l'équipe) =====
  // Hommes : Wout van Aert / Femmes : Viktória Chladoňová
  // Pour le cyclo-cross, le dernier champ est "CX" et l'identifiant PCS est celui du coureur
  ["Cyclo-cross Anvers (Coupe du monde) · Van Aert", "hommes", "Belgique", "2026-12-19", "2026-12-19", "wout-van-aert", "CX"],
  ["Cyclo-cross Koksijde (Coupe du monde) · Van Aert", "hommes", "Belgique", "2026-12-20", "2026-12-20", "wout-van-aert", "CX"],
  ["Cyclo-cross Gavere (Coupe du monde) · Van Aert", "hommes", "Belgique", "2026-12-26", "2026-12-26", "wout-van-aert", "CX"],
  ["Cyclo-cross Diegem (Superprestige) · Van Aert", "hommes", "Belgique", "2026-12-30", "2026-12-30", "wout-van-aert", "CX"],
  ["Cyclo-cross Baal · Van Aert", "hommes", "Belgique", "2027-01-01", "2027-01-01", "wout-van-aert", "CX"],
  ["Cyclo-cross Zonhoven · Van Aert", "hommes", "Belgique", "2027-01-03", "2027-01-03", "wout-van-aert", "CX"],
  ["Championnats de Belgique de cyclo-cross, Bilzen · Van Aert", "hommes", "Belgique", "2027-01-10", "2027-01-10", "wout-van-aert", "CX"],
  ["Cyclo-cross Hamme · Van Aert", "hommes", "Belgique", "2027-01-23", "2027-01-23", "wout-van-aert", "CX"],
  ["Championnats du monde de cyclo-cross, Ostende · Van Aert", "hommes", "Belgique", "2027-01-31", "2027-01-31", "wout-van-aert", "CX"],

  ["Cyclo-cross Mol · Chladoňová", "femmes", "Belgique", "2026-12-17", "2026-12-17", "viktoria-chladonova", "CX"],
  ["Cyclo-cross Anvers (Coupe du monde) · Chladoňová", "femmes", "Belgique", "2026-12-19", "2026-12-19", "viktoria-chladonova", "CX"],
  ["Cyclo-cross Gavere (Coupe du monde) · Chladoňová", "femmes", "Belgique", "2026-12-26", "2026-12-26", "viktoria-chladonova", "CX"],
  ["Cyclo-cross Namur (Coupe du monde) · Chladoňová", "femmes", "Belgique", "2026-12-27", "2026-12-27", "viktoria-chladonova", "CX"],
  ["Cyclo-cross Benidorm (Coupe du monde) · Chladoňová", "femmes", "Espagne", "2027-01-17", "2027-01-17", "viktoria-chladonova", "CX"],
  ["Cyclo-cross Hamme · Chladoňová", "femmes", "Belgique", "2027-01-23", "2027-01-23", "viktoria-chladonova", "CX"],
  ["Cyclo-cross Hoogerheide (Coupe du monde) · Chladoňová", "femmes", "Pays-Bas", "2027-01-24", "2027-01-24", "viktoria-chladonova", "CX"],
  ["Championnats du monde de cyclo-cross, Ostende · Chladoňová", "femmes", "Belgique", "2027-01-31", "2027-01-31", "viktoria-chladonova", "CX"]
];

// Courses sur route où Wout van Aert est engagé : ajoute ici le nom exact de la course
// (tel qu'écrit dans la liste ci-dessus) pour qu'elle s'affiche en doré.
const VAN_AERT_ROUTE = [
  // "Paris-Roubaix",
  // "Tour des Flandres"
];

const COURSES = LIGNES.map(l => ({
  nom: l[0],
  type: l[1],
  pays: l[2],
  debut: l[3],
  fin: l[4],
  categorie: l[6],
  // Doré si Wout van Aert est engagé (cyclo-cross : programme officiel ; route : liste manuelle)
  vanAert: l[5] === "wout-van-aert" || VAN_AERT_ROUTE.indexOf(l[0]) !== -1,
  // Route : liste officielle des partants, toutes équipes confondues
  // Cyclo-cross : page du coureur de Visma sur ProCyclingStats
  partants: l[6] === "CX"
    ? "https://www.procyclingstats.com/rider/" + l[5]
    : "https://www.procyclingstats.com/race/" + l[5] + "/2027/startlist",
  // Route : page de la course pour suivre le direct et les résultats
  // Cyclo-cross : calendrier de l'équipe, où figure cette course
  live: l[6] === "CX"
    ? "https://www.teamvismaleaseabike.com/calendar/"
    : "https://www.procyclingstats.com/race/" + l[5] + "/2027"
}));