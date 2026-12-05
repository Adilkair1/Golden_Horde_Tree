// People in the tree.
//  year   = approximate date of prominence; sets the vertical position (NOT a birth year)
//  parent = id of the person drawn above them
//  ptype  = "descent"  (direct, as far as the sources go)
//           "gap"      (descendant, but generations are left out of this drawing)
//           "debated"  (descent claimed in the tradition, disputed by scholars)
//  branch = colour group
window.BRANCHES = {
  founder:  { label: "Chinggis Khan",                   color: "#e8c46a" },
  jochi:    { label: "Jochi and the Batu line",          color: "#e07a5f" },
  orda:     { label: "Orda’s line",                      color: "#f2a65a" },
  shiban:   { label: "Shiban’s line (Uzbeks)",           color: "#c77dff" },
  tuqa:     { label: "Tuqa-Timur’s line",                color: "#5fb3b3" },
  other:    { label: "Other Chinggisid branches",        color: "#8aa1b8" },
  timur:    { label: "Timur and the Timurids",           color: "#9bc77a" }
};

window.PEOPLE = [
  { id: "chinggis", name: "Chinggis Khan", years: "c. 1162–1227", year: 1206, parent: null, branch: "founder",
    role: "Founder of the Mongol Empire (proclaimed 1206).",
    note: "Everyone on this tree is here because of him, or, in Timur’s case, because he married into his family.",
    so: "In the lecture’s words, legitimacy belonged only to descendants of Chinggis. That one rule is what the rest of this tree is arguing about.",
    src: ["wk10"] },

  { id: "jochi", name: "Jochi", years: "d. 1227", year: 1220, parent: "chinggis", branch: "jochi",
    role: "Eldest son of Chinggis Khan; held the western steppe lands.",
    note: "Born after his mother Börte had been held by the Merkids, so his paternity was questioned. Chinggis nevertheless treated him as his eldest son. He died in 1227, before Chinggis, so his sons inherited his lands.",
    so: "Whether or not the slur was true, it did not stop his line from founding Chinggisid states that lasted for centuries in the west.",
    flag: "Sources disagree on why the doubt mattered. See the story “The Slur.”",
    src: ["biran_joci", "shm", "otkirbay", "wk5"] },

  { id: "chagatai", name: "Chagatai", years: "d. 1242", year: 1225, parent: "chinggis", branch: "other",
    role: "Second son of Chinggis Khan; ruler of Central Asia.",
    note: "In the Secret History he is the one who calls Jochi a “Merkit bastard.” Biran describes the two brothers’ relations as particularly strained.",
    so: "The Chagatayids and the Jochids sat on opposite sides of the lecture’s 13th-century alliances (Week 6).",
    src: ["shm", "biran_joci", "wk6"] },

  { id: "ogodei", name: "Ögödei", years: "r. 1229–41", year: 1229, parent: "chinggis", branch: "other",
    role: "Third son; second Great Khan.",
    note: "Chosen as successor to Chinggis. His line is the one the Jochids and Toluids later lined up against.",
    src: ["wk6"] },

  { id: "tolui", name: "Tolui", years: "d. 1232", year: 1231, parent: "chinggis", branch: "other",
    role: "Youngest son of Chinggis by Börte; father of Möngke and Hülegü.",
    note: "His sons’ branch was backed by Batu and the Jochids in the 1250s.",
    src: ["wk6"] },

  { id: "guyuk", name: "Güyük", years: "r. 1246–48", year: 1246, parent: "ogodei", branch: "other",
    role: "Great Khan, son of Ögödei.",
    note: "Enthroned at the 1246 qiriltai, which Batu did not attend.",
    src: ["wk6"] },

  { id: "mongke", name: "Möngke", years: "r. 1251–59", year: 1251, parent: "tolui", branch: "other",
    role: "Great Khan, son of Tolui.",
    note: "Came to the throne with Batu’s backing, moving the Great Khanate from the Ögödeids to the Toluids.",
    so: "A line whose paternity was in doubt helped decide who got the throne.",
    src: ["wk6"] },

  { id: "hulegu", name: "Hülegü", years: "d. 1265", year: 1256, parent: "tolui", branch: "other",
    role: "Founder of the Ilkhanate in Iran; brother of Möngke.",
    note: "Berke’s rival. The Berke–Hülegü quarrel pushed the Golden Horde toward the Mamluks of Egypt.",
    src: ["wk7", "jackson_gh"] },

  { id: "orda", name: "Orda", years: "13th c.", year: 1240, parent: "jochi", branch: "orda",
    role: "Son of Jochi; held the eastern part of the Jochid lands.",
    note: "Lecture slides call the eastern wing the “White Horde.” Colour names for the wings are used inconsistently in the literature, so this site labels branches by person.",
    flag: "Horde-colour labels vary between lecture, Iranica and other sources.",
    src: ["wk5", "jackson_gh"] },

  { id: "batu", name: "Batu", years: "d. 1255", year: 1243, parent: "jochi", branch: "jochi",
    role: "Son of Jochi; ruler of the western lands (the Golden Horde).",
    note: "Skipped Güyük’s 1246 qiriltai and backed Möngke. He is the reason the Jochids acted as kingmakers rather than kings.",
    so: "Batu’s prestige is the thread Otkirbay uses to explain why the slur about Jochi gets repeated.",
    src: ["wk5", "wk6", "otkirbay"] },

  { id: "berke", name: "Berke", years: "r. 1257–67", year: 1258, parent: "jochi", branch: "jochi",
    role: "Son of Jochi; khan of the Golden Horde; the first Mongol prince to adopt Islam.",
    note: "The Week 7 slides date his conversion to 1252, while another slide lists 1267, which is the end of his reign. This site says the 1250s. He quarrelled with Hülegü and allied with the Mamluks.",
    flag: "Conversion date differs between slides (1252 vs 1267).",
    src: ["biran_joci", "wk7"] },

  { id: "shiban", name: "Shiban", years: "13th c.", year: 1246, parent: "jochi", branch: "shiban",
    role: "Son of Jochi; ancestor of the Shibanids and the Uzbeks.",
    note: "The Week 11 slide calls him Jochi’s fifth son.",
    src: ["biran_joci", "wk11"] },

  { id: "tuqa", name: "Tuqa-Timur", years: "13th c.", year: 1252, parent: "jochi", branch: "tuqa",
    role: "Younger son of Jochi; ancestor of Toqtamish and, in the usual account, the Crimean Girays.",
    note: "His line is how the Jochid claim jumps from the Batu house to later khans.",
    flag: "Descent of Toqtamish and the Girays from Tuqa-Timur is standard in the secondary literature but should be checked in Jackson/Favereau for exact generations.",
    src: ["jackson_gh", "camb_gh"] },

  // ---- Batu's line ----
  { id: "mengu", name: "Möngke-Temür", years: "r. 1260s–80", year: 1268, parent: "batu", ptype: "gap", branch: "jochi",
    role: "Batuid khan after Berke.",
    note: "Generations between Batu and him are left out of this drawing.",
    src: ["jackson_gh"] },

  { id: "ozbeg", name: "Özbeg", years: "r. 1313–41", year: 1320, parent: "mengu", ptype: "gap", branch: "jochi",
    role: "Batuid khan; the Golden Horde at its height.",
    note: "Week 9 ties Jochid rule on the Russian steppe to Islam, Özbeg and the trading port of Caffa.",
    src: ["wk9"] },

  { id: "janibeg", name: "Janibeg", years: "r. 1342–57", year: 1343, parent: "ozbeg", branch: "jochi",
    role: "Batuid khan, son of Özbeg.",
    note: "Not to be confused with Janibek, the Kazakh co-founder.",
    src: ["jackson_gh"] },

  { id: "berdibeg", name: "Berdibeg", years: "r. 1357–59", year: 1358, parent: "janibeg", branch: "jochi",
    role: "Last Batuid khan; murdered in 1359.",
    note: "Iranica: after he was murdered, “Batu’s line shortly became extinct,” and the Horde slid into a long civil war.",
    so: "This is the break in the tree. The family line stops, but the rule that only Chinggisids could be khan does not.",
    src: ["jackson_gh", "landa"] },

  // ---- Tuqa-Timur's line ----
  { id: "toqtamish", name: "Toqtamish", years: "c. 1378–95; d. 1406", year: 1380, parent: "tuqa", ptype: "gap", branch: "tuqa",
    role: "Chinggisid khan who reunited the Golden Horde and White Horde.",
    note: "Reunited both wings around 1378 with Timur’s help, then fell out with Timur and was crushed by his invasions of the steppe in the mid-1390s.",
    so: "He had to rebuild legitimacy through a different branch of Jochi’s sons after the Batu house died out.",
    src: ["jackson_gh", "landa", "wk11"] },

  { id: "hajji", name: "Hajji Giray", years: "Crimea, c. 1430", year: 1430, parent: "tuqa", ptype: "gap", branch: "tuqa",
    role: "Founder of the Crimean Khanate (lecture date: 1430).",
    note: "The Crimean khans kept a Chinggisid state running until Russia annexed Crimea in 1783.",
    flag: "Founding date varies between sources.",
    src: ["wk11", "last"] },

  // ---- Orda's line ----
  { id: "urus", name: "Urus Khan", years: "later 14th c.", year: 1372, parent: "orda", ptype: "gap", branch: "orda",
    role: "Khan of the eastern wing; figure the Kazakh tradition looks back to.",
    flag: "Which branch Kerei and Janibek descend from is debated.",
    src: ["kazakh_khanate"] },

  { id: "kerei", name: "Kerei", years: "Kazakh Khanate, c. 1465", year: 1465, parent: "urus", ptype: "debated", branch: "orda",
    role: "Co-founder of the Kazakh Khanate.",
    note: "Kerei and Janibek broke away from the Uzbek khan Abu’l-Khayr’s state around 1465/66. In the Kazakh tradition the Chinggisid line is called töre.",
    flag: "Date given as 1465 or 1466; descent line debated.",
    src: ["kazakh_khanate", "wk11"] },

  { id: "janibek", name: "Janibek", years: "Kazakh Khanate, c. 1465", year: 1467, parent: "urus", ptype: "debated", branch: "orda",
    role: "Co-founder of the Kazakh Khanate.",
    note: "Not to be confused with Janibeg of the Golden Horde.",
    flag: "Date given as 1465 or 1466; descent line debated.",
    src: ["kazakh_khanate"] },

  // ---- Shiban's line ----
  { id: "abulkhayr", name: "Abu’l-Khayr", years: "r. 1428–68", year: 1428, parent: "shiban", ptype: "gap", branch: "shiban",
    role: "Shibanid khan of the Uzbeks.",
    note: "The Week 11 slides link him to Shibani Khan and to “Jochi’s fifth son.”",
    src: ["wk11"] },

  { id: "shibani", name: "Shibani Khan", years: "d. 1510", year: 1500, parent: "abulkhayr", ptype: "gap", branch: "shiban",
    role: "Shibanid leader who took Central Asia’s cities from the Timurids.",
    note: "Where the Shibanid line meets the Timurid world in Transoxiana.",
    src: ["wk11"] },

  // ---- Timur and the Timurids ----
  { id: "timur", name: "Timur", years: "1336–1405", year: 1380, parent: null, branch: "timur",
    role: "Conqueror from Transoxiana; not a Chinggisid.",
    note: "Ruled as amir with puppet khans and took the title güregen (royal son-in-law) by marrying a Chinggisid princess.",
    so: "Even the man who broke the Golden Horde could not drop the Chinggisid principle. He worked around it.",
    src: ["wk10", "biran_landa"] },

  { id: "saray", name: "Saray Malik Khanim", years: "14th c.", year: 1378, parent: "chagatai", ptype: "gap", branch: "other",
    role: "Chinggisid princess married to Timur.",
    note: "Her blood is what let Timur style himself güregen.",
    src: ["wk10"] },

  { id: "babur", name: "Babur", years: "1483–1530", year: 1526, parent: "timur", ptype: "gap", branch: "timur",
    role: "Founder of the Mughal Empire; descended from both Timur and Chinggis.",
    note: "Week 12–13 slides note that “Mughal” is the Persian form of “Mongol.”",
    so: "A Chinggisid claim carried into India more than three centuries after Chinggis.",
    src: ["wk11", "wk12"] }
];

// Extra relationships drawn as curves (not descent).
//   type: "marriage" | "alliance" | "conflict" | "mother"
window.EXTRA_LINKS = [
  { from: "chagatai", to: "jochi",     type: "conflict", label: "the “Merkit bastard” slur", src: ["shm"] },
  { from: "batu",     to: "guyuk",     type: "conflict", label: "boycott of 1246 qiriltai", src: ["wk6"] },
  { from: "batu",     to: "mongke",    type: "alliance", label: "Batu backs Möngke", src: ["wk6"] },
  { from: "berke",    to: "hulegu",    type: "conflict", label: "Berke–Hülegü rift", src: ["wk7"] },
  { from: "timur",    to: "saray",     type: "marriage", label: "güregen", src: ["wk10"] },
  { from: "timur",    to: "toqtamish", type: "conflict", label: "patron, then enemy", src: ["jackson_gh"] },
  { from: "chagatai", to: "babur",     type: "mother",   label: "Babur’s mother’s side", src: ["wk11"] }
];
