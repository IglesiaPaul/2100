// js/geopolitique.js - Données de la page « Géopolitique des partis »
//
// Règles de saisie :
// - une position = un résumé, une date et au moins une source consultable ;
// - statut "actuel"    : programme, vote ou déclaration de 2025-2026 ;
//   statut "ancien"    : dernière position trouvée antérieure à 2025, à confirmer ;
//   statut "partiel"   : position déduite d'un vote ou d'un texte qui ne traite pas toute la question ;
//   statut "manquant"  : aucune source solide trouvée (on ne devine pas).
// - "groupe" renvoie à une famille définie dans le thème : c'est un classement de la rédaction du site.

const geoMaj = "2026-12-30";

const geoSources = {
    te_candidats: ["Toute l'Europe, candidats déclarés", "https://www.touteleurope.eu/vie-politique-des-etats-membres/presidentielle-2027-qui-sont-les-candidats-deja-declares/"],
    // LFI
    lfi_eu: ["L'Avenir en commun 2027, Europe", "https://melenchon2027.fr/programme/livre/un-monde-ordonne/chapitre1"],
    lfi_paix: ["L'Avenir en commun 2027, paix et défense", "https://melenchon2027.fr/programme/livre/un-monde-ordonne/chapitre2"],
    lfi_coop: ["L'Avenir en commun 2027, coopérations", "https://melenchon2027.fr/programme/livre/un-monde-ordonne/chapitre3"],
    te_lfi: ["Toute l'Europe, programme de J.-L. Mélenchon", "https://www.touteleurope.eu/vie-politique-des-etats-membres/programmes-de-la-presidentielle-2027-l-europe-en-confrontation-de-jean-luc-melenchon/"],
    ps_accord: ["Public Sénat, accord Écologistes-LFI", "https://www.publicsenat.fr/actualites/politique/presidentielle-2027-que-contient-laccord-historique-conclu-entre-les-ecologistes-et-lfi"],
    fi_accord: ["franceinfo, M. Tondelier sur l'accord", "https://www.franceinfo.fr/elections/sur-l-otan-sur-l-ukraine-et-sur-l-europe-je-souscris-a-chaque-mot-de-l-accord-avec-lfi-pour-la-presidentielle-affirme-marine-tondelier_8310681.html"],
    aa_chine: ["Agence Anadolu, discours sur la Chine", "https://www.aa.com.tr/fr/pr%C3%A9sidentielle-francaise/pr%C3%A9sidentielle-2027-m%C3%A9lenchon-plaide-pour-une-sortie-de-lotan-et-un-rapprochement-avec-la-chine/3981220"],
    pp_chine: ["Parlons Politique, « non-alignement coopératif »", "https://www.parlons-politique.fr/international/faut-il-sortir-la-france-de-lotan-pour-gagner-en-autonomie-diplomatique-melenchon-pose-une-rupture-qui-divise-jusqua-lukraine_22261/"],
    // Écologistes
    eco: ["Programme des Écologistes (PDF)", "https://lesecologistes.fr/document/3N4JsAEmq6vsx42IITGNZa/vdef-programme-1.pdf"],
    // PCF
    pcf_paix: ["PCF, cahier Paix et défense (PDF)", "https://assets.nationbuilder.com/pcf/pages/41211/attachments/original/1779954906/document_cahier_paix_ppp_stc.pdf"],
    pcf_cn: ["PCF, résolution du Conseil national", "https://www.pcf.fr/resolution_cn_halte_engrenage_guerrier"],
    pcf_voeux: ["PCF, vœux 2026 de Fabien Roussel", "https://www.pcf.fr/posts/1POZxi459Lt6zf7AUwcOSb/voeux-2026-fabien-roussel"],
    pcf_pal: ["Lettre commune sur la Palestine", "https://www.pcf.fr/lettre-au-president-palestine-2025"],
    // PS - Place publique
    pp: ["Place publique, Acte I (PDF)", "https://place-publique.eu/document/6J8wjk3EW8dBCLwKxa7J96/projet-placepublique-acte1.pdf"],
    ps_pal: ["Orange Actu, R. Glucksmann sur la Palestine", "https://actu.orange.fr/videos/politique/reconnaissance-de-l-etat-palestinien-ce-moment-est-venu-affirme-raphael-glucksmann-place-publique-CNT000002dZ5yO.html"],
    te_ps: ["Toute l'Europe, programme de R. Glucksmann", "https://www.touteleurope.eu/vie-politique-des-etats-membres/programmes-de-la-presidentielle-2027-l-europe-puissante-de-raphael-glucksmann/"],
    // Renaissance
    ren_front: ["Programme de G. Attal, frontières", "https://attalpresident.fr/programme/frontieres"],
    ren_avoirs: ["G. Attal, avoirs russes gelés", "https://attalpresident.fr/programme/mesures/saisir-avoirs-russes-geles"],
    ren_nuc: ["G. Attal, parapluie nucléaire", "https://attalpresident.fr/programme/mesures/bouclier-antimissile-parapluie-nucleaire"],
    ren_eue: ["G. Attal, États-Unis d'Europe", "https://attalpresident.fr/programme/mesures/etats-unis-d-europe"],
    ren_chine: ["G. Attal, taxes sur les produits chinois", "https://attalpresident.fr/programme/mesures/taxer-produits-chinois-vendus-a-perte"],
    ren_merc: ["G. Attal, refuser le Mercosur", "https://attalpresident.fr/programme/mesures/refuser-mercosur"],
    ren_pal: ["Public Sénat, G. Attal sur la Palestine", "https://www.publicsenat.fr/actualites/parlementaire/gaza-la-reconnaissance-dun-etat-palestinien-nest-pas-un-tabou-mais-doit-etre-utile-au-processus-declare-gabriel-attal"],
    te_ren: ["Toute l'Europe, programme de G. Attal", "https://www.touteleurope.eu/vie-politique-des-etats-membres/programmes-de-la-presidentielle-2027-l-europe-souveraine-dans-le-programme-de-gabriel-attal/"],
    // Horizons
    hor_def: ["Programme d'É. Philippe, défense", "https://www.edouardphilippe.fr/programme/defense"],
    hor_ent: ["Programme d'É. Philippe, entreprises", "https://www.edouardphilippe.fr/programme/entreprises"],
    hor_imm: ["Programme d'É. Philippe, immigration", "https://www.edouardphilippe.fr/programme/immigration"],
    hor_gc: ["Le Grand Continent, texte d'É. Philippe", "https://legrandcontinent.eu/fr/2026/06/18/philippe-moment-gaullien/"],
    hor_pal: ["Orange Actu, réserves d'É. Philippe", "https://actu.orange.fr/politique/reconnaissance-de-la-palestine-edouard-philippe-emet-des-reserves-magic-CNT000002jKbdQ.html"],
    te_hor: ["Toute l'Europe, programme d'É. Philippe", "https://www.touteleurope.eu/vie-politique-des-etats-membres/programmes-de-la-presidentielle-2027-l-europe-combative-d-edouard-philippe/"],
    // LR
    lr_14: ["Les Républicains, discours du 14 juillet", "https://republicains.fr/actualites/2026/07/14/lunite-nationale-premiere-de-nos-armes/"],
    lr_nuc: ["Les Républicains, tribune sur la dissuasion", "https://republicains.fr/actualites/2026/03/01/la-dissuasion-nucleaire-francaise-ne-se-partage-pas/"],
    lr_elec: ["Les Républicains, plan électricité (PDF)", "https://republicains.fr/wp-content/uploads/2026/05/LR_Electricite_vFF070626.pdf"],
    lr_merc: ["Brut, B. Retailleau sur le Mercosur", "https://www.brut.media/fr/articles/retailleau-previent-si-macron-vote-pour-le-mercosur-il-prend-le-risque-dune-censure-du-gouvernement"],
    lr_pal: ["Public Sénat, B. Retailleau sur la Palestine", "https://www.publicsenat.fr/actualites/parlementaire/a-travers-la-palestine-monsieur-melenchon-drague-lelectorat-musulman-affirme-bruno-retailleau"],
    lr_eco: ["Public Sénat, plan d'économies", "https://www.publicsenat.fr/actualites/economie/presidentielle-2027-bruno-retailleau-sengage-sur-un-plan-deconomies-de-pres-de-200-milliards-deuros-sil-est-elu"],
    te_lr: ["Toute l'Europe, programme de B. Retailleau", "https://www.touteleurope.eu/vie-politique-des-etats-membres/presidentielle-2027-l-europe-des-etats-dans-le-programme-de-bruno-retailleau/"],
    // Nouvelle Énergie
    ne_dip: ["Le Diplomate, entretien avec D. Lisnard", "https://lediplomate.media/exclusif-grand-entretien-david-lisnard-strategie-france-dans-nouveau-desordre-mondial/"],
    ne_ukr: ["Nouvelle Énergie, guerre en Ukraine", "https://www.unenouvelleenergie.fr/questions/quelle-est-la-position-de-david-lisnard-sur-la-guerre-en-ukraine/"],
    ne_imm: ["Nouvelle Énergie, immigration", "https://www.unenouvelleenergie.fr/notre-programme/immigration/"],
    te_ne: ["Toute l'Europe, programme de D. Lisnard", "https://www.touteleurope.eu/vie-politique-des-etats-membres/programmes-de-la-presidentielle-2027-l-europe-des-projets-de-david-lisnard/"],
    ne_pal: ["Europe 1, D. Lisnard sur la Palestine", "https://www.europe1.fr/international/reconnaissance-dun-etat-palestinien-cet-engagement-fourvoie-la-france-juge-david-lisnard-765242"],
    // RN
    rn_cnews: ["CNews, M. Le Pen sur l'OTAN et la dissuasion", "https://www.cnews.fr/france/2026-09-24/guerre-en-ukraine-la-dissuasion-nucleaire-nappartient-qua-la-france-juge-marine"],
    rn_lcp: ["LCP, M. Le Pen sur l'aide à l'Ukraine", "https://lcp.fr/actualites/ukraine-marine-le-pen-revendique-un-soutien-sans-faille-mais-veut-fermer-le-robinet"],
    rn_nat: ["The National, politique étrangère de M. Le Pen", "https://www.thenationalnews.com/news/europe/2026/11/27/what-would-french-foreign-policy-look-like-under-a-marine-le-pen-presidency/"],
    rn_orl: ["Discours de M. Le Pen à Orléans", "https://marinelepen.com/actualites/discours-de-marine-le-pen-a-orleans"],
    rn_pal: ["Europe 1, M. Le Pen sur la Palestine", "https://www.europe1.fr/international/reconnaitre-maintenant-letat-de-palestine-cest-donner-quitus-au-hamas-denonce-marine-le-pen-772805"],
    te_rn: ["Toute l'Europe, programme de M. Le Pen", "https://www.touteleurope.eu/vie-politique-des-etats-membres/programmes-de-la-presidentielle-2027-l-europe-des-nations-de-marine-le-pen/"],
    // Reconquête
    rec_22: ["Programme d'É. Zemmour 2022 (PDF)", "https://assets.nationbuilder.com/themes/61c071ce4764e8b1483d1a8c/attachments/original/1648220408/programme_eric_zemmour_presidentielle_2022.pdf"],
    rec_def: ["É. Zemmour, programme défense 2022", "https://www.ericzemmour.fr/presentation-du-programme-defense"],
    rec_hem: ["L'Hémicycle, fiche d'É. Zemmour", "https://lhemicycle.com/candidat/eric-zemmour/"],
    rec_pal: ["Mediaterranée, É. Zemmour sur la Palestine", "https://www.mediaterranee.com/0332021-zemmour-il-ny-aura-jamais-detat-palestinien.html"],
    rec_isr: ["Times of Israel, É. Zemmour à Tel-Aviv", "https://fr.timesofisrael.com/eric-zemmour-a-tel-aviv-le-combat-disrael-contre-le-hamas-est-le-notre/"],
    // Votes
    v_ukr: ["Datan, scrutin 988", "https://datan.fr/votes/legislature-17/vote_988"],
    v_50: ["NosParlementaires, votes sur l'Ukraine et la défense", "https://nosparlementaires.fr/actualites/zelensky-14-juillet-votes-deputes-soutien-ukraine"],
    v_lpm: ["NosParlementaires, vote de la LPM", "https://nosparlementaires.fr/actualites/qui-a-vote-loi-programmation-militaire"],
    v_alg: ["Datan, scrutin 3260", "https://datan.fr/votes/legislature-17/vote_3260"],
    v_dji: ["Datan, scrutin 2634", "https://datan.fr/votes/legislature-17/vote_2634"],
    v_merc: ["LCP, résolution contre l'accord UE-Mercosur", "https://lcp.fr/actualites/accord-ue-mercosur-l-assemblee-nationale-appelle-une-nouvelle-fois-a-rejeter-l-accord"],
    ps_alg: ["Public Sénat, accord franco-algérien", "https://www.publicsenat.fr/actualites/politique/denonciation-de-laccord-franco-algerien-le-socle-commun-se-fracture-sur-une-resolution-rn"]
};

const geoPartis = [
    { id: "lfi", sigle: "LFI", nom: "La France insoumise", candidat: "Jean-Luc Mélenchon", an: "LFI-NFP",
      ligne: "Non-alignement : sortir de l'OTAN, refuser les logiques de blocs, faire primer la négociation et l'ONU." },
    { id: "eco", sigle: "Écologistes", nom: "Les Écologistes", candidat: "Soutien à Jean-Luc Mélenchon", an: "Écologiste et social",
      ligne: "Fédéralisme européen et soutien militaire à l'Ukraine : une ligne éloignée de celle du candidat que le parti soutient.",
      note: "Les positions indiquées sont celles du programme propre au parti. L'accord du 30 novembre 2026 avec LFI fixe des compromis différents." },
    { id: "pcf", sigle: "PCF", nom: "Parti communiste français", candidat: "Fabien Roussel", an: "GDR",
      ligne: "Pacifisme et sécurité collective : quitter puis dissoudre l'OTAN, désarmement multilatéral, Europe des peuples associés." },
    { id: "ps", sigle: "PS · PP", nom: "Parti socialiste et Place publique", candidat: "Raphaël Glucksmann", an: "Socialistes et apparentés",
      ligne: "Europe puissance : saut fédéral, aide massive à Kiev, rapport de force avec Moscou, Pékin et Washington." },
    { id: "ren", sigle: "Renaissance", nom: "Renaissance", candidat: "Gabriel Attal", an: "Ensemble pour la République",
      ligne: "Europe souveraine : soutien durable à l'Ukraine, parapluie nucléaire étendu, protection commerciale ciblée." },
    { id: "hor", sigle: "Horizons", nom: "Horizons", candidat: "Édouard Philippe", an: "Horizons & Indépendants",
      ligne: "Puissance par l'économie et l'armée : massification militaire, préférence européenne, Ukraine appelée à rejoindre l'OTAN." },
    { id: "lr", sigle: "LR", nom: "Les Républicains", candidat: "Bruno Retailleau", an: "Droite Républicaine",
      ligne: "Europe des États : rester dans l'OTAN en l'européanisant, garder la dissuasion strictement nationale." },
    { id: "ne", sigle: "Nouvelle Énergie", nom: "Nouvelle Énergie", candidat: "David Lisnard", an: null,
      ligne: "Atlantisme libéral et réaliste : cadre atlantique, coopérations entre États, dépendances réduites." },
    { id: "rn", sigle: "RN", nom: "Rassemblement national", candidat: "Marine Le Pen", an: "Rassemblement National",
      ligne: "« Indépendance, équidistance, constance » : Europe des nations, négociations bilatérales, dissuasion non partagée.",
      note: "Aucun programme complet pour 2027 n'était publié à la date de mise à jour." },
    { id: "rec", sigle: "Reconquête", nom: "Reconquête", candidat: "Éric Zemmour", an: null,
      ligne: "Souverainisme : hors du commandement de l'OTAN, relation normalisée avec la Russie, refus du fédéralisme.",
      note: "La plupart des positions datent de la campagne de 2022 ou de 2024 et restent à confirmer pour 2027." }
];

// Trois familles par thème (a, b, c). L'ordre n'est pas un jugement.
const geoThemes = [
    { id: "ukraine", icone: "🇺🇦", nom: "Ukraine et Russie", question: "Quelle aide à l'Ukraine, et pour quelle issue ?",
      groupes: { a: "Aide maintenue ou renforcée", b: "Aide avec des limites", c: "Priorité à la négociation" },
      lecture: "C'est le clivage le plus net, et il traverse la gauche : PS, Place publique et Écologistes y sont plus proches de Renaissance, d'Horizons et des Républicains que de LFI ou du PCF.",
      mesures: [] },
    { id: "otan", icone: "🛡️", nom: "OTAN et États-Unis", question: "Quelle place pour la France dans l'Alliance atlantique ?",
      groupes: { a: "Rester dans l'OTAN", b: "Quitter le commandement intégré", c: "Sortir de l'Alliance" },
      lecture: "Quatre partis que presque tout oppose veulent quitter le commandement intégré : LFI et le PCF comme première étape vers la sortie, le RN et Reconquête en restant membres de l'Alliance.",
      mesures: [636] },
    { id: "defense", icone: "⚛️", nom: "Défense européenne et dissuasion", question: "Faut-il partager la défense, et jusqu'au nucléaire ?",
      groupes: { a: "Étendre le parapluie nucléaire", b: "Europe de la défense, sans extension annoncée", c: "Défense et dissuasion nationales" },
      lecture: "Aucun texte consulté ne propose de partager la décision d'emploi. Le désaccord porte sur la protection : l'étendre aux voisins (Attal, Glucksmann) ou la réserver à la France.",
      mesures: [554, 639, 516] },
    { id: "ue", icone: "🇪🇺", nom: "Union européenne", question: "Quel pouvoir pour l'Union, et avec qui ?",
      groupes: { a: "Vers une Europe fédérale", b: "Réformer sans saut fédéral", c: "Primauté de la décision nationale" },
      lecture: "Dans les textes consultés, aucun des dix partis ne propose de quitter l'Union. Le désaccord porte sur le dernier mot : Bruxelles, les États ensemble ou Paris.",
      mesures: [403, 541] },
    { id: "orient", icone: "🕊️", nom: "Proche-Orient", question: "Quelle ligne envers Israël et la Palestine ?",
      groupes: { a: "Sanctions et État palestinien", b: "Reconnaissance sous conditions", c: "Contre la reconnaissance" },
      lecture: "Ici, la gauche est réunie : ses quatre composantes demandent la suspension de l'accord d'association UE-Israël. La reconnaissance de la Palestine par la France, en septembre 2025, reste contestée à droite.",
      mesures: [383] },
    { id: "chine", icone: "🇨🇳", nom: "Chine et Taïwan", question: "Se protéger de Pékin ou négocier ?",
      groupes: { a: "Protection commerciale", b: "Réduire les dépendances", c: "Dialogue ou négociation directe" },
      lecture: "Le débat est surtout commercial. Sur Taïwan, nous n'avons trouvé de position précise que dans les textes des Écologistes et du PCF, et elles s'opposent.",
      mesures: [] },
    { id: "afrique", icone: "🌍", nom: "Afrique et Algérie", question: "Dénoncer l'accord franco-algérien de 1968 ?",
      groupes: { a: "Contre la dénonciation", b: "Réviser l'accord", c: "Dénoncer l'accord" },
      lecture: "L'Algérie est un sujet d'immigration autant que de diplomatie. Au-delà, les projets africains sont peu détaillés hors de la gauche.",
      mesures: [644, 646] },
    { id: "commerce", icone: "🚢", nom: "Commerce et Mercosur", question: "Que faire des accords de libre-échange ?",
      groupes: { a: "Rejet de principe ou moratoire", b: "Non à cet accord en l'état", c: "Favorable" },
      lecture: "C'est le seul quasi-consensus : aucune des neuf positions trouvées ne défend l'accord UE-Mercosur tel quel. Les raisons diffèrent, du protectionnisme assumé à la simple demande de clauses miroirs.",
      mesures: [384, 561] }
];

// geoPositions[parti][theme] = { g: groupe, t: texte, d: date, s: [clés de sources], statut }
const geoPositions = {
    lfi: {
        ukraine: { g: "c", d: "nov. 2026", s: ["lfi_paix", "te_lfi"], t: "Cessez-le-feu, retrait russe et garanties de sécurité. Toute modification de frontière devrait être validée par un vote des populations concernées. L'accord avec les Écologistes prévoit aussi la poursuite de l'aide financière et militaire." },
        otan: { g: "c", d: "nov. 2026", s: ["lfi_paix", "te_lfi", "ps_accord"], t: "Le programme veut « se retirer immédiatement du commandement intégré de l'OTAN puis, par étapes, de l'organisation elle-même ». L'accord avec les Écologistes parle d'une sortie progressive, liée aux capacités européennes et sans calendrier." },
        defense: { g: "c", d: "nov. 2026", s: ["lfi_paix", "lfi_eu"], t: "Moratoire sur l'Europe de la défense, refus de l'objectif de 5 % du PIB, statut d'observateur au traité d'interdiction des armes nucléaires (TIAN)." },
        ue: { g: "c", d: "nov. 2026", s: ["lfi_eu", "te_lfi"], t: "Rester dans l'Union et l'euro, mais désobéir aux règles jugées bloquantes et opposer un veto au libre-échange et à l'élargissement. Le mot « désobéissance » n'est pas repris dans l'accord avec les Écologistes." },
        orient: { g: "a", d: "nov. 2026", s: ["lfi_paix"], t: "Sanctions, embargo sur les armes, suspension de l'accord UE-Israël, État de Palestine sur le territoire de 1967." },
        chine: { g: "c", d: "juin 2026", s: ["aa_chine", "pp_chine"], t: "Jean-Luc Mélenchon plaide pour une coopération renforcée avec la Chine, dans une logique de non-alignement." },
        afrique: { g: "a", d: "oct. 2025, nov. 2026", s: ["v_alg", "lfi_coop"], t: "Le groupe a voté contre la dénonciation de l'accord de 1968. Le programme prévoit de réviser les accords de défense, de sortir du franc CFA et d'annuler les dettes jugées « odieuses »." },
        commerce: { g: "a", d: "nov. 2025, nov. 2026", s: ["lfi_eu", "v_merc"], t: "« Protectionnisme solidaire » et veto français aux accords de libre-échange. À l'origine de la résolution contre le Mercosur adoptée par l'Assemblée." }
    },
    eco: {
        ukraine: { g: "a", d: "2026", s: ["eco", "ps_accord"], t: "Aide militaire jusqu'aux frappes à longue portée, utilisation des avoirs russes gelés, arrêt des achats de gaz, d'uranium et d'engrais russes (p. 197)." },
        otan: { g: "a", d: "2026", s: ["eco", "fi_accord"], t: "« Nous ne pouvons pas nous priver de l'Alliance atlantique à court terme » (p. 192) : construire un pilier européen. L'accord avec LFI va plus loin et prévoit une sortie progressive." },
        defense: { g: "b", d: "2026", s: ["eco"], t: "Commandement européen et épaulement conventionnel, décision nucléaire gardée par la France sans délégation, arsenal limité au strict nécessaire et relance du désarmement (p. 193 à 195)." },
        ue: { g: "a", d: "2026", s: ["eco"], t: "« Saut fédéral européen », majorité qualifiée en politique étrangère, adhésion graduelle des Balkans occidentaux, de la Moldavie et de l'Ukraine (p. 190)." },
        orient: { g: "a", d: "2026", s: ["eco"], t: "Suspension totale de l'accord UE-Israël, embargo sur les armes, interdiction des produits des colonies, garantie de la souveraineté palestinienne (p. 202)." },
        chine: { g: "a", d: "2026", s: ["eco"], t: "Clauses de sauvegarde face aux flux commerciaux chinois (p. 78). Soutenir Taïwan « politiquement et diplomatiquement » (p. 200)." },
        afrique: { g: "a", d: "oct. 2025, 2026", s: ["v_alg", "eco"], t: "Le groupe a voté contre la dénonciation de l'accord de 1968. Transparence sur la présence militaire en Afrique, accords de défense révisés si nécessaire, garantie du franc CFA seulement si les États la demandent." },
        commerce: { g: "a", d: "2026", s: ["eco"], t: "Ne pas ratifier les accords en attente, dont le Mercosur et le CETA ; clauses miroirs et sanctions dans les futurs traités (p. 64)." }
    },
    pcf: {
        ukraine: { g: "c", d: "mai 2026", s: ["pcf_paix", "pcf_voeux"], t: "Initiative de paix : souveraineté inconditionnelle de l'Ukraine dans ses frontières reconnues, neutralité hors de l'OTAN et garanties de l'ONU et de l'OSCE (p. 38). Refus de la « coalition des volontaires »." },
        otan: { g: "c", d: "mai 2026", s: ["pcf_paix", "pcf_cn"], t: "Sortie immédiate du commandement intégré, dénonciation de l'article 5, puis sortie et dissolution de l'OTAN au profit d'une sécurité collective européenne (p. 43)." },
        defense: { g: "c", d: "mai 2026", s: ["pcf_paix"], t: "Pas de désarmement unilatéral, mais signature du TIAN, d'abord comme observateur, et refus d'européaniser la dissuasion (p. 58 et 59)." },
        ue: { g: "c", d: "mai 2026", s: ["pcf_paix"], t: "« Union de peuples souverains et associés », coopérations à géométrie choisie, remise en cause des traités européens (p. 35)." },
        orient: { g: "a", d: "2025, mai 2026", s: ["pcf_paix", "pcf_pal"], t: "Deux États sur les frontières de 1967, embargo sur les armes, sanctions, suspension de l'accord UE-Israël." },
        chine: { g: "c", d: "mai 2026", s: ["pcf_paix"], t: "Taïwan : principe d'« une seule Chine » et résolution négociée, sans emploi de la force (p. 45)." },
        afrique: { g: "a", d: "oct. 2025, mai 2026", s: ["v_alg", "pcf_paix"], t: "Le groupe GDR, où siègent les communistes, a voté contre la dénonciation de l'accord de 1968. Suppression du franc CFA avec les pays concernés (p. 50)." },
        commerce: { g: "a", d: "janv. 2026", s: ["pcf_voeux"], t: "Opposition à l'accord avec le Mercosur." }
    },
    ps: {
        ukraine: { g: "a", d: "juin 2025, déc. 2026", s: ["pp", "te_ps"], t: "Augmentation massive de l'aide, saisie d'environ 210 milliards d'euros d'avoirs russes et protection du ciel ukrainien." },
        otan: { g: "a", d: "déc. 2026", s: ["te_ps", "pp"], t: "Ne plus dépendre du parapluie américain et bâtir une architecture européenne de sécurité. Aucune sortie de l'OTAN n'est demandée." },
        defense: { g: "a", d: "déc. 2026", s: ["te_ps"], t: "« Extension du parapluie nucléaire français » proposée aux partenaires. Emprunt commun de 500 milliards d'euros, proposition de 2025 encore à confirmer." },
        ue: { g: "a", d: "déc. 2026", s: ["te_ps"], t: "« États-Unis d'Europe » : vote à la majorité qualifiée, y compris en politique étrangère, et budget commun renforcé." },
        orient: { g: "a", d: "2025", s: ["pcf_pal", "ps_pal"], t: "Reconnaissance de la Palestine. Le PS a demandé la suspension de l'accord UE-Israël dans une lettre commune avec le PCF et les Écologistes." },
        chine: { g: "a", d: "2025, 2026", s: ["pp", "te_ps"], t: "Rapport de force avec Pékin et protection de l'industrie européenne. Position sur Taïwan non documentée." },
        afrique: { g: "a", d: "juin, oct. 2025", s: ["v_alg", "pp"], t: "Le groupe socialiste a voté contre la dénonciation de l'accord de 1968. Place publique veut « un partenariat entre égaux avec l'Afrique » (p. 83)." },
        commerce: { g: "a", d: "juin 2025, déc. 2026", s: ["pp", "te_ps"], t: "« S'opposer aux traités comme le Mercosur » et protéger davantage l'industrie européenne." }
    },
    ren: {
        ukraine: { g: "a", d: "2026", s: ["ren_front", "ren_avoirs"], t: "Soutien « sans relâche » et saisie des avoirs russes gelés." },
        otan: { g: "a", d: "2026", statut: "partiel", s: ["ren_front", "te_ren"], t: "Autonomie européenne renforcée. Aucune demande de sortie de l'OTAN ou de son commandement trouvée ; le programme n'aborde pas la question directement." },
        defense: { g: "a", d: "2026", s: ["ren_nuc", "ren_front"], t: "Étendre le parapluie nucléaire pour en faire « l'assurance-vie du continent », la décision restant exclusivement française. Effort de défense porté à 3,5 % du PIB en 2035." },
        ue: { g: "a", d: "2026", s: ["ren_eue", "te_ren"], t: "« États-Unis d'Europe », en commençant par un noyau de pays volontaires." },
        orient: { g: "b", d: "mai 2024", statut: "ancien", s: ["ren_pal"], t: "La reconnaissance de la Palestine n'est « pas un tabou » mais doit être « utile au processus ». Déclaration antérieure à la reconnaissance par la France ; rien trouvé sur l'accord UE-Israël." },
        chine: { g: "a", d: "2026", s: ["ren_chine"], t: "Taxes ciblées sur les produits chinois vendus à perte : acier, voitures électriques, panneaux solaires." },
        afrique: { g: "c", d: "janv., oct. 2025", s: ["ps_alg", "v_alg"], t: "Gabriel Attal a appelé en janvier 2025 à dénoncer l'accord de 1968, mais son groupe a voté contre le texte du RN qui le demandait (30 contre, 3 abstentions). Projet africain non documenté." },
        commerce: { g: "b", d: "2026", s: ["ren_merc"], t: "Refus de l'accord avec le Mercosur en l'état et exigence de clauses miroirs." }
    },
    hor: {
        ukraine: { g: "a", d: "2026", s: ["hor_def", "hor_gc"], t: "Soutien financier et opérationnel complet : y mettre des conditions reviendrait à « annoncer à l'avance nos renoncements futurs »." },
        otan: { g: "a", d: "2026", s: ["hor_def", "hor_gc"], t: "Rester dans l'Alliance, où l'Ukraine « a vocation » à entrer. Les Européens devraient consacrer au moins 1 % de leur richesse à des équipements produits en Europe." },
        defense: { g: "b", d: "2026", statut: "partiel", s: ["hor_def", "hor_gc"], t: "« Massification » des armées, service national, 250 000 réservistes, dissuasion modernisée, préférence européenne pour les achats. Position sur l'extension du parapluie nucléaire non trouvée." },
        ue: { g: "b", d: "nov. 2026", s: ["te_hor", "hor_ent"], t: "Achever le marché unique, unir les marchés de capitaux et avancer par groupes d'États volontaires." },
        orient: { g: "b", d: "juill. 2025", s: ["hor_pal"], t: "Édouard Philippe a émis des réserves sur la reconnaissance de la Palestine par la France." },
        chine: { g: "a", d: "nov. 2026", s: ["hor_ent", "te_hor"], t: "Transferts de technologie, quotas de production et coentreprises imposés aux groupes chinois dans les secteurs stratégiques. Taïwan non documenté." },
        afrique: { g: "c", d: "2026", s: ["hor_imm", "v_alg"], t: "Dénoncer l'accord de 1968 ; le groupe a donné 17 voix pour. Projet africain non documenté." },
        commerce: { statut: "manquant", d: "2026", s: ["hor_gc"], t: "Édouard Philippe défend la réciprocité plutôt que le protectionnisme. Aucune position personnelle trouvée sur l'accord avec le Mercosur." }
    },
    lr: {
        ukraine: { g: "a", d: "nov. 2026", s: ["te_lr"], t: "Maintenir l'aide financière et militaire au même niveau, mais limiter l'accès des produits agricoles ukrainiens au marché européen." },
        otan: { g: "a", d: "juill. 2026", s: ["lr_14"], t: "Rester dans l'OTAN et l'européaniser, en développant les alliances bilatérales." },
        defense: { g: "c", d: "mars 2026", s: ["lr_nuc"], t: "La dissuasion française « ne se partage pas, ne se concerte pas, ne s'élargit pas ». La défense européenne repose d'abord sur des armées nationales qui coopèrent." },
        ue: { g: "c", d: "déc. 2026", s: ["te_lr"], t: "Europe des États : interdire d'appliquer en France les règles européennes jugées contraires à la Constitution ou hors des compétences de l'Union." },
        orient: { g: "b", d: "mai 2024", statut: "ancien", s: ["lr_pal"], t: "« Pour la reconnaissance des deux États », mais pas maintenant : ce serait offrir une victoire au Hamas." },
        chine: { g: "b", d: "mai 2026", statut: "partiel", s: ["lr_elec"], t: "Retrait progressif des équipements chinois sensibles du système électrique, sur le modèle de Huawei. Le document ne porte que sur l'énergie." },
        afrique: { g: "c", d: "oct. 2025, oct. 2026", s: ["v_alg", "ps_alg", "lr_eco"], t: "Dénoncer l'accord de 1968, demande ancienne de Bruno Retailleau, et réduire l'aide publique au développement." },
        commerce: { g: "b", d: "janv. 2026", s: ["lr_merc"], t: "Opposition ferme à l'accord avec le Mercosur, jusqu'à évoquer une censure du gouvernement s'il le soutenait." }
    },
    ne: {
        ukraine: { g: "b", d: "déc. 2026", s: ["ne_ukr", "te_ne"], t: "Livrer des armes, ne pas envoyer de soldats, accepter une paix négociée avec des concessions." },
        otan: { g: "a", d: "juin 2026", s: ["ne_dip"], t: "La sécurité du continent est « indissociable du cadre atlantique »." },
        defense: { statut: "manquant", d: "juin 2026", s: ["ne_dip"], t: "David Lisnard cite la dissuasion indépendante parmi les atouts français. Aucune position explicite trouvée sur son extension aux voisins." },
        ue: { g: "b", d: "déc. 2026", s: ["te_ne"], t: "Ni fédéralisme ni repli : un « traité de démocratisation », des coopérations entre États volontaires et le référendum en cas de blocage." },
        orient: { g: "c", d: "juill. 2025", s: ["ne_pal"], t: "La reconnaissance de l'État palestinien est un engagement qui « fourvoie la France »." },
        chine: { g: "b", d: "juin 2026", s: ["ne_dip"], t: "Partenaire, concurrent et rival systémique : sécuriser les chaînes critiques et filtrer les investissements. Évoque la pression sur Taïwan sans engagement précis." },
        afrique: { g: "b", d: "2026", s: ["ne_imm", "ne_dip"], t: "Réviser l'accord de 1968 et prendre des mesures de rétorsion (visas, transferts d'argent, aide) envers les pays non coopératifs. En Afrique, l'économie avant le militaire." },
        commerce: { g: "b", d: "déc. 2026", s: ["te_ne"], t: "Favorable au libre-échange, mais demande d'exclure l'élevage de l'accord avec le Mercosur ou d'imposer des clauses miroirs." }
    },
    rn: {
        ukraine: { g: "b", d: "nov. 2026", s: ["rn_lcp"], t: "Arrêter l'aide financière et maintenir l'équipement, la formation et l'humanitaire. L'engagement français dans le prêt européen de 90 milliards d'euros serait respecté." },
        otan: { g: "b", d: "sept. 2026", s: ["rn_cnews"], t: "Quitter le commandement intégré, mais pas tant que la guerre est aux portes de l'Europe. Rester membre de l'Alliance." },
        defense: { g: "c", d: "sept. 2026", s: ["rn_cnews"], t: "La dissuasion nucléaire n'appartient qu'à la France." },
        ue: { g: "c", d: "déc. 2026", s: ["te_rn"], t: "« Europe des nations », sans sortie de l'Union : pas d'élargissement et contribution française réduite." },
        orient: { g: "c", d: "sept. 2025, nov. 2026", s: ["rn_pal", "rn_nat"], t: "Soutient le principe de deux États, mais juge que reconnaître la Palestine maintenant revient à « donner quitus au Hamas »." },
        chine: { g: "c", d: "nov. 2026", s: ["rn_nat", "rn_orl"], t: "Négocier directement les droits de douane avec la Chine et les États-Unis, au nom de l'« équidistance ». Taïwan non documenté." },
        afrique: { g: "c", d: "oct. 2025, nov. 2026", s: ["v_alg", "rn_nat"], t: "À l'origine du texte demandant de dénoncer l'accord de 1968. Retour de l'influence française par des partenariats économiques liés à la maîtrise de l'immigration." },
        commerce: { g: "a", d: "déc. 2026", s: ["te_rn"], t: "Moratoire sur les nouveaux accords de libre-échange et opposition au Mercosur." }
    },
    rec: {
        ukraine: { g: "c", d: "2022, 2024", statut: "ancien", s: ["rec_22", "rec_hem"], t: "Cessez-le-feu négocié, refus d'envoyer des troupes, relation normalisée avec la Russie." },
        otan: { g: "b", d: "2022", statut: "ancien", s: ["rec_22"], t: "Sortir du commandement militaire intégré « tout en demeurant au sein de l'Alliance atlantique »." },
        defense: { g: "c", d: "2024", statut: "ancien", s: ["rec_hem"], t: "Refus d'une armée européenne et de tout partage de la dissuasion." },
        ue: { g: "c", d: "2022", statut: "ancien", s: ["rec_22"], t: "Supériorité des nouvelles lois nationales sur les textes internationaux antérieurs, refus de tout élargissement et de nouveaux transferts de compétences." },
        orient: { g: "c", d: "2021, oct. 2023", statut: "ancien", s: ["rec_pal", "rec_isr"], t: "« Il n'y aura jamais d'État palestinien ». Soutien à Israël, dont le combat contre le Hamas serait « le nôtre »." },
        chine: { g: "a", d: "relevé en déc. 2026", s: ["rec_hem"], t: "Relever les droits de douane sur les véhicules électriques chinois et imposer un marquage d'origine. Taïwan non documenté." },
        afrique: { g: "c", d: "2022", statut: "ancien", s: ["rec_22", "rec_def"], t: "Dénoncer l'accord de 1968. En 2022, renforcer les bases en Afrique, avant le départ des forces françaises de plusieurs pays." },
        commerce: { g: "a", d: "2022, 2026", s: ["rec_22", "rec_hem"], t: "Veto à toute négociation de libre-échange, gel et audit des accords existants, opposition au Mercosur." }
    }
};

// Votes à l'Assemblée nationale (17e législature).
// total = [pour, contre, abstention] ; sens = position majoritaire du groupe parlementaire.
const geoVotes = [
    { date: "12 mars 2025", titre: "Résolution de soutien à l'Ukraine", total: [288, 54, 132], source: "v_ukr", portee: "Sans valeur contraignante",
      sens: { lfi: "contre", eco: "pour", pcf: "contre", ps: "pour", ren: "pour", hor: "pour", lr: "pour", rn: "abstention" } },
    { date: "23 juin 2025", titre: "Traité de défense avec Djibouti", total: [65, 2, 4], source: "v_dji", portee: "Ratification, faible participation",
      sens: { lfi: "pour", eco: "abstention", pcf: "contre", ps: "pour", ren: "pour", hor: "pour", lr: "pour", rn: "pour" } },
    { date: "30 octobre 2025", titre: "Dénoncer l'accord franco-algérien de 1968", total: [185, 184, 5], source: "v_alg", portee: "Texte du RN, sans valeur contraignante",
      sens: { lfi: "contre", eco: "contre", pcf: "contre", ps: "contre", ren: "contre", hor: "pour", lr: "pour", rn: "pour" } },
    { date: "10 décembre 2025", titre: "Stratégie de défense nationale", total: [411, 88, 22], source: "v_50", portee: "Déclaration du gouvernement (art. 50-1)",
      sens: { lfi: "contre", eco: "abstention", pcf: "contre", ps: "pour", ren: "pour", hor: "pour", lr: "pour", rn: "pour" } },
    { date: "1er juillet 2026", titre: "Actualisation de la loi de programmation militaire", total: [375, 113, 2], source: "v_lpm", portee: "Loi : 36 milliards d'euros de plus",
      sens: { lfi: "contre", eco: "contre", pcf: "contre", ps: "pour", ren: "pour", hor: "pour", lr: "pour", rn: "pour" } }
];

if (typeof module !== "undefined" && module.exports) {
    module.exports = { geoMaj, geoSources, geoPartis, geoThemes, geoPositions, geoVotes };
}
