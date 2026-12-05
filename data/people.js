// People in the tree.
//  year   = approximate date of prominence; sets the vertical position (NOT a birth year)
//  parent = id of the person drawn above them
//  ptype  = "descent"  (direct, as far as the sources go)
//           "gap"      (descendant, but generations are left out of this drawing)
//           "debated"  (descent claimed in the tradition, disputed by scholars)
//  branch = colour group
// People with src: [] still need a source added by the author before submission.
window.BRANCHES = {
  founder:  { label: "Chinggis Khan",                          color: "#e8c46a" },
  jochi:    { label: "Jochi and the Batu line",                 color: "#e07a5f" },
  orda:     { label: "Orda’s line (and the Kazakhs)",           color: "#f2a65a" },
  shiban:   { label: "Shiban’s line (Uzbeks, Siberia)",         color: "#c77dff" },
  tuqa:     { label: "Tuqa-Timur’s line",                       color: "#5fb3b3" },
  bo:       { label: "Other Jochid lines",                      color: "#d9c08c" },
  other:    { label: "Other Chinggisid branches",               color: "#8aa1b8" },
  timur:    { label: "Non-Chinggisid rulers and Timurids",      color: "#9bc77a" }
};

window.PEOPLE = [
  { id: "chinggis", name: "Chinggis Khan", years: "c. 1162–1227", year: 1206, parent: null, branch: "founder",
    role: "Founder of the Mongol Empire; proclaimed Chinggis Khan in 1206.",
    note: "He united the Mongol tribes, conquered across Eurasia, and then shared the conquered lands among his sons and their families. Every person on this tree is here because of him, or, in the case of Timur and Mamai, because they had to deal with his descendants’ monopoly on the title of khan.",
    so: "In the lecture’s words, legitimacy belonged only to descendants of Chinggis. That one rule is what the rest of this tree is arguing about.",
    src: ["wk10"] },

  { id: "jochi", name: "Jochi", years: "d. 1227", year: 1220, parent: "chinggis", branch: "jochi",
    role: "Eldest son of Chinggis Khan; held the western steppe lands.",
    note: "Jochi was the eldest son of Chinggis and Börte. Börte had been held by the Merkids before his birth, so his paternity was questioned for the rest of his life, above all by his brother Chagatai. Chinggis treated him as his eldest son anyway and granted him lands that included parts of Siberia, Khwarazm and the Qipchaq steppe. Jochi died before his father, and his sons inherited his lands.",
    so: "Whether or not the rumour was true, it did not stop his line from founding Chinggisid states that lasted for centuries in the west.",
    flag: "Sources disagree on why the doubt mattered. See the story “The Questionable Kid.”",
    src: ["otkirbay", "wk5", "camb_gh"] },

  { id: "chagatai", name: "Chagatai", years: "d. 1242", year: 1225, parent: "chinggis", branch: "other",
    role: "Second son of Chinggis Khan; ruler of Central Asia.",
    note: "Chagatai received the Central Asian lands that became the Chagatayid khanate. He is the brother who most openly challenged Jochi’s place in the family, and his line is the one Babur later claimed through his mother.",
    so: "The Chagatayids and the Jochids sat on opposite sides of the lecture’s 13th-century alliances (Week 6).",
    src: ["wk6", "wk11"] },

  { id: "ogodei", name: "Ögödei", years: "r. 1229–41", year: 1229, parent: "chinggis", branch: "other",
    role: "Third son; second Great Khan.",
    note: "Ögödei was chosen to succeed his father and was enthroned in 1229. Under him the empire pushed west, including Batu’s campaigns into the Rus lands, and the capital at Karakorum took shape. His son Güyük inherited the throne, and the Ögödeid house later lost out to the Toluids with the Jochids’ help.",
    src: ["wk6"] },

  { id: "tolui", name: "Tolui", years: "d. 1232", year: 1231, parent: "chinggis", branch: "other",
    role: "Youngest son of Chinggis by Börte; father of Möngke, Hülegü and Khubilai.",
    note: "Tolui served as regent after his father’s death and died in 1232. His sons went on to hold the Great Khanate (Möngke), the Ilkhanate in Iran (Hülegü) and the Yuan dynasty in China (Khubilai).",
    src: ["wk6"] },

  { id: "guyuk", name: "Güyük", years: "r. 1246–48", year: 1246, parent: "ogodei", branch: "other",
    role: "Great Khan, son of Ögödei.",
    note: "Güyük was enthroned at the 1246 qiriltai, which Batu did not attend. His reign was short and ended in 1248, and the throne passed to the Toluid line.",
    src: ["wk6"] },

  { id: "mongke", name: "Möngke", years: "r. 1251–59", year: 1251, parent: "tolui", branch: "other",
    role: "Great Khan, son of Tolui.",
    note: "Möngke came to the throne in 1251 with Batu’s backing, moving the Great Khanate from the Ögödeids to the Toluids. He sent his brother Hülegü west toward Iran and Khubilai south. William of Rubruck, whose account we read in class, reached his court at Karakorum.",
    so: "A line whose paternity was in doubt helped decide who got the throne.",
    src: ["wk6"] },

  { id: "hulegu", name: "Hülegü", years: "d. 1265", year: 1256, parent: "tolui", branch: "other",
    role: "Founder of the Ilkhanate in Iran; brother of Möngke.",
    note: "Hülegü led the Mongol conquest of Iran and Iraq, including Baghdad in 1258, and founded the Ilkhanate. His rivalry with Berke, the Muslim khan of the Golden Horde, pushed the Horde toward an alliance with the Mamluks of Egypt.",
    src: ["wk7"] },

  { id: "kublai", name: "Khubilai", years: "r. 1260–94", year: 1262, parent: "tolui", branch: "other",
    role: "Great Khan and founder of the Yuan dynasty in China.",
    note: "Khubilai took the throne after Möngke’s death and fought a succession war with his brother. From his reign on, the Mongol world works more as separate khanates than as one empire.",
    src: [] },

  { id: "orda", name: "Orda", years: "13th c.", year: 1240, parent: "jochi", branch: "orda",
    role: "Son of Jochi; held the eastern part of the Jochid lands.",
    note: "Orda ruled the eastern wing of the Jochid ulus while his brother Batu ruled the west. Lecture slides call his wing the “White Horde.” Colour names for the two wings are used inconsistently in the literature, so this site labels branches by person.",
    flag: "Horde-colour labels vary between lecture and other sources.",
    src: ["wk5", "camb_gh"] },

  { id: "batu", name: "Batu", years: "d. 1255", year: 1243, parent: "jochi", branch: "jochi",
    role: "Son of Jochi; ruler of the western lands (the Golden Horde).",
    note: "Batu led the western campaigns of the 1230s–40s that took the Rus principalities and reached Hungary, then settled on the lower Volga and made Sarai the center of his ulus. He skipped Güyük’s 1246 qiriltai and backed Möngke. He had huge prestige but did not make himself Great Khan; he helped decide who was.",
    so: "Batu’s prestige is the thread Otkirbay uses to explain why the rumour about Jochi gets repeated.",
    src: ["wk5", "wk6", "otkirbay"] },

  { id: "sartaq", name: "Sartaq", years: "r. 1256–57", year: 1254, parent: "batu", branch: "jochi",
    role: "Son of Batu; khan for a very short time after his father.",
    note: "Sartaq ruled only briefly. Rubruck’s journey took him to Sartaq’s camp on his way to Batu, which is how the Batu family shows up in the reading.",
    flag: "Check the exact reign dates before relying on them.",
    src: [] },

  { id: "berke", name: "Berke", years: "r. 1257–67", year: 1258, parent: "jochi", branch: "jochi",
    role: "Son of Jochi; khan of the Golden Horde; the first Mongol prince to adopt Islam.",
    note: "Berke is the Jochid who moved the Horde toward Islam and toward Egypt. He quarrelled with Hülegü’s Ilkhanate and allied with the Mamluks. The Week 7 slides date his conversion to 1252, while another slide lists 1267, which is the end of his reign, so this site says the 1250s.",
    flag: "Conversion date differs between slides (1252 vs 1267).",
    src: ["wk7"] },

  { id: "shiban", name: "Shiban", years: "13th c.", year: 1246, parent: "jochi", branch: "shiban",
    role: "Son of Jochi; ancestor of the Shibanids and the Uzbeks.",
    note: "The Week 11 slide calls him Jochi’s fifth son. His descendants ruled in the Uzbek steppe, in Transoxiana under Shibani Khan, and in Siberia.",
    src: ["wk11"] },

  { id: "tuqa", name: "Tuqa-Timur", years: "13th c.", year: 1252, parent: "jochi", branch: "tuqa",
    role: "Younger son of Jochi; ancestor of Toqtamish, the Crimean Girays and other later khans.",
    note: "When the Batu house died out, the khans who took over were mostly drawn from Tuqa-Timur’s line. That is why his name matters more in the 14th and 15th centuries than in his own lifetime.",
    flag: "Check the exact generations in Cambridge History ch. 4 (the lines here are drawn as “generations omitted”).",
    src: ["camb_gh", "landa"] },

  { id: "bo", name: "Nogai", years: "d. 1299", year: 1285, parent: "jochi", ptype: "gap", branch: "bo",
    role: "Powerful Jochid commander in the western steppe.",
    note: "Nogai raised and removed khans in the later 13th century, which made him a kingmaker inside the Horde. Khan Toqta defeated him in 1299, restoring the khan’s authority.",
    flag: "Check his exact descent from Jochi’s sons.",
    src: [] },

  // ---- Batu's line ----
  { id: "mengu", name: "Möngke-Temür", years: "r. 1260s–80", year: 1268, parent: "batu", ptype: "gap", branch: "jochi",
    role: "Batuid khan after Berke.",
    note: "Under Möngke-Temür the Horde acted as an independent state. Generations between Batu and him are left out of this drawing.",
    src: ["camb_gh"] },

  { id: "toqta", name: "Toqta", years: "r. 1291–1312", year: 1296, parent: "mengu", ptype: "gap", branch: "jochi",
    role: "Batuid khan who broke Nogai’s power.",
    note: "Toqta’s reign is the Batuid house reclaiming control from a kingmaker. After him the Horde enters its high point under Özbeg.",
    src: [] },

  { id: "ozbeg", name: "Özbeg", years: "r. 1313–41", year: 1320, parent: "mengu", ptype: "gap", branch: "jochi",
    role: "Batuid khan; the Golden Horde at its height.",
    note: "Özbeg ruled from Sarai when the Horde was at its strongest, and his reign is tied to Islam at the Horde’s court. Week 9 links Jochid rule of the Russian steppe to Islam, Özbeg and the trading port of Caffa.",
    src: ["wk9"] },

  { id: "janibeg", name: "Janibeg", years: "r. 1342–57", year: 1343, parent: "ozbeg", branch: "jochi",
    role: "Batuid khan, son of Özbeg.",
    note: "Janibeg continued his father’s strong rule and pushed south toward Azerbaijan. He is not to be confused with Janibek, the Kazakh co-founder.",
    src: ["camb_gh"] },

  { id: "berdibeg", name: "Berdibeg", years: "r. 1357–59", year: 1358, parent: "janibeg", branch: "jochi",
    role: "Last Batuid khan; murdered in 1359.",
    note: "After Berdibeg was murdered in 1359, the Batu line died out and the Horde split among rival claimants. Landa calls the years that follow, from 1359 to about 1380, the Time of Troubles.",
    so: "This is the break in the tree. The family line stops, but the rule that only Chinggisids could be khan does not.",
    src: ["landa"] },

  // ---- Non-Chinggisid power-holders ----
  { id: "mamai", name: "Mamai", years: "d. c. 1380", year: 1372, parent: null, branch: "timur",
    role: "Non-Chinggisid general who ran the western Horde through puppet khans.",
    note: "Mamai could not be khan himself, so he ruled in the 1360s–70s through Chinggisid figureheads and reportedly married into the Batu family to claim the title güregen. He lost to Moscow’s Dmitri at Kulikovo (1380) and then to Toqtamish.",
    so: "Mamai is Timur’s mirror image in the west: both ran empires without being able to be khan.",
    flag: "Check the marriage and the güregen title in a scholarly source.",
    src: ["biran_landa"] },

  // ---- Tuqa-Timur's line ----
  { id: "toqtamish", name: "Toqtamish", years: "c. 1378–95; d. 1406", year: 1380, parent: "tuqa", ptype: "gap", branch: "tuqa",
    role: "Chinggisid khan who reunited the Golden Horde and White Horde.",
    note: "Toqtamish reunited both wings around 1378–80 with Timur’s help, beat Mamai in 1381 and sacked Moscow in 1382. He then fell out with Timur, and Timur’s invasions of the steppe in the 1390s ended his power.",
    so: "He had to rebuild legitimacy through a different branch of Jochi’s sons after the Batu house died out.",
    src: ["landa", "wk11"] },

  { id: "hajji", name: "Hajji Giray", years: "Crimea, c. 1430", year: 1430, parent: "tuqa", ptype: "gap", branch: "tuqa",
    role: "Founder of the Crimean Khanate (lecture date: 1430).",
    note: "The Giray dynasty ruled Crimea for more than three centuries, until Russia annexed the peninsula in 1783. For much of that time the Crimean khans were among the most important rulers on the steppe.",
    flag: "Founding date varies between sources.",
    src: ["wk11", "last"] },

  { id: "ulugh", name: "Ulugh Muhammad", years: "Kazan, c. 1438", year: 1438, parent: "tuqa", ptype: "gap", branch: "tuqa",
    role: "Jochid khan traditionally credited with founding the Khanate of Kazan.",
    note: "After losing his claim to the Horde’s old throne, Ulugh Muhammad built a new base on the middle Volga. Kazan became one of the successor khanates that Moscow later absorbed.",
    flag: "Founding date and descent should be checked.",
    src: ["wk11"] },

  { id: "akhmat", name: "Akhmat", years: "d. 1481", year: 1480, parent: "tuqa", ptype: "gap", branch: "tuqa",
    role: "Khan of the Great Horde, the remnant around Sarai.",
    note: "Akhmat faced Ivan III’s Muscovy at the Ugra River in 1480. The two armies did not fight a major battle, Akhmat withdrew, and the Horde’s hold over Moscow ended. He died the following year.",
    src: ["wk11", "last"] },

  // ---- Orda's line ----
  { id: "urus", name: "Urus Khan", years: "later 14th c.", year: 1372, parent: "orda", ptype: "gap", branch: "orda",
    role: "Khan of the eastern wing; figure the Kazakh tradition looks back to.",
    note: "Urus Khan ruled the eastern wing in the later 14th century. Kazakh tradition and many scholars trace the Kazakh khans to his line, though scholars debate through which branch.",
    flag: "Which branch Kerei and Janibek descend from is debated.",
    src: ["kazakh_khanate"] },

  { id: "kerei", name: "Kerei", years: "Kazakh Khanate, c. 1465", year: 1465, parent: "urus", ptype: "debated", branch: "orda",
    role: "Co-founder of the Kazakh Khanate.",
    note: "Kerei and Janibek broke away from the Uzbek khan Abu’l-Khayr’s state around 1465/66 and led their followers east, creating the Kazakh Khanate. In the Kazakh tradition the Chinggisid line is called töre.",
    flag: "Date given as 1465 or 1466; descent line debated.",
    src: ["kazakh_khanate", "wk11"] },

  { id: "janibek", name: "Janibek", years: "Kazakh Khanate, c. 1465", year: 1467, parent: "urus", ptype: "debated", branch: "orda",
    role: "Co-founder of the Kazakh Khanate.",
    note: "Janibek shared the founding of the Kazakh Khanate with Kerei. Later Kazakh khans trace their line to him. He is not to be confused with Janibeg of the Golden Horde.",
    flag: "Date given as 1465 or 1466; descent line debated.",
    src: ["kazakh_khanate"] },

  { id: "kasym", name: "Kasym Khan", years: "r. c. 1511–18", year: 1511, parent: "janibek", branch: "orda",
    role: "Kazakh khan, son of Janibek.",
    note: "Kasym is remembered as the khan who united the Kazakh clans and expanded the khanate’s territory. His reign is a high point in later Kazakh memory.",
    flag: "Add exact dates from the Kazakh Khanate entry.",
    src: ["kazakh_khanate"] },

  { id: "tauke", name: "Tauke Khan", years: "r. c. 1680–1718", year: 1700, parent: "janibek", ptype: "gap", branch: "orda",
    role: "Kazakh khan remembered for law and unity.",
    note: "Tauke is credited with the legal code called the Jeti Zhargy (“Seven Charters”) and with trying to hold the three zhuzes together under pressure from the Dzungars.",
    flag: "Check dates and the branch within Janibek’s line.",
    src: [] },

  { id: "abylai", name: "Abylai Khan", years: "1711–81", year: 1771, parent: "janibek", ptype: "gap", branch: "orda",
    role: "Middle Zhuz leader proclaimed khan in 1771.",
    note: "Abylai balanced between the Dzungars, the Qing and Russia and became the most prominent Kazakh leader of the 18th century.",
    flag: "Check the branch within Janibek’s line.",
    src: [] },

  { id: "kenesary", name: "Kenesary Kasymuly", years: "c. 1802–47", year: 1840, parent: "abylai", ptype: "gap", branch: "orda",
    role: "Grandson of Abylai; led the revolt against Russian expansion.",
    note: "Kenesary led a long revolt in the 1830s–40s against Russian rule and was proclaimed khan. He is often called the last Kazakh khan.",
    so: "The Chinggisid claim that began in the 13th century was still organizing resistance 600 years later.",
    src: [] },

  // ---- Shiban's line ----
  { id: "abulkhayr", name: "Abu’l-Khayr", years: "r. 1428–68", year: 1428, parent: "shiban", ptype: "gap", branch: "shiban",
    role: "Shibanid khan of the Uzbeks.",
    note: "Abu’l-Khayr built a large steppe state in the Uzbek lands. The Kazakh khans broke away from it, and his grandson Shibani Khan took Central Asia’s cities. The Week 11 slides link him to Shibani Khan and to “Jochi’s fifth son.”",
    src: ["wk11"] },

  { id: "shibani", name: "Shibani Khan", years: "d. 1510", year: 1500, parent: "abulkhayr", ptype: "gap", branch: "shiban",
    role: "Shibanid leader who took Central Asia’s cities from the Timurids.",
    note: "Shibani took Samarkand and Bukhara from the Timurids around 1500 and set up the Shibanid Uzbek state. He was a rival of Babur, who lost Samarkand to him, and he died fighting the Safavids at Merv in 1510.",
    src: ["wk11"] },

  { id: "kuchum", name: "Kuchum", years: "Siberia, 16th c.", year: 1570, parent: "shiban", ptype: "gap", branch: "shiban",
    role: "Shibanid khan of Siberia.",
    note: "Kuchum ruled the Khanate of Siberia until Cossacks led by Yermak defeated him in the early 1580s, an early step in Russia’s move into Siberia.",
    flag: "Check descent and dates.",
    src: [] },

  // ---- Timur and the Timurids ----
  { id: "timur", name: "Timur", years: "1336–1405", year: 1380, parent: null, branch: "timur",
    role: "Conqueror from Transoxiana; not a Chinggisid.",
    note: "Timur (Tamerlane) built an empire from Samarkand that reached from the Indian frontier to Anatolia and the Russian steppe. He ruled as amir with puppet khans and took the title güregen (royal son-in-law) by marrying a Chinggisid princess.",
    so: "Even the man who broke the Golden Horde could not drop the Chinggisid principle. He worked around it.",
    src: ["wk10", "biran_landa"] },

  { id: "saray", name: "Saray Malik Khanim", years: "14th c.", year: 1378, parent: "chagatai", ptype: "gap", branch: "other",
    role: "Chinggisid princess married to Timur.",
    note: "Her blood is what let Timur style himself güregen. She is also known as Bibi Khanum, and the great mosque in Samarkand is named for her.",
    src: ["wk10"] },

  { id: "shahrukh", name: "Shah Rukh", years: "r. 1409–47", year: 1409, parent: "timur", branch: "timur",
    role: "Timur’s son; Timurid ruler at Herat.",
    note: "Shah Rukh’s court produced the Mu‘izz al-ansab (1426), a genealogy that set the Timurids beside the Chinggisids.",
    so: "A Timurid court writing the Chinggisid tree is the clearest example of a tree used for politics.",
    src: ["muizz"] },

  { id: "babur", name: "Babur", years: "1483–1530", year: 1526, parent: "timur", ptype: "gap", branch: "timur",
    role: "Founder of the Mughal Empire; descended from both Timur and Chinggis.",
    note: "Babur tried to hold Samarkand, lost it to Shibani Khan, and turned to Kabul and then India, founding the Mughal Empire in 1526. Week 12–13 slides note that “Mughal” is the Persian form of “Mongol.”",
    so: "A Chinggisid claim carried into India more than three centuries after Chinggis.",
    src: ["wk11", "wk12"] },

  { id: "akbar", name: "Akbar", years: "r. 1556–1605", year: 1556, parent: "babur", ptype: "gap", branch: "timur",
    role: "Babur’s grandson; Mughal emperor.",
    note: "Under Akbar the Mughal state grew into the dominant power of northern India. The Mughal court kept the memory of both its Timurid and Chinggisid ancestors.",
    src: ["wk12"] }
];

// Extra relationships drawn as curves (not descent).
//   type: "marriage" | "alliance" | "conflict" | "mother"
window.EXTRA_LINKS = [
  { from: "chagatai",  to: "jochi",     type: "conflict", label: "the “Merkit bastard” insult", src: ["otkirbay"] },
  { from: "batu",      to: "guyuk",     type: "conflict", label: "boycott of 1246 qiriltai", src: ["wk6"] },
  { from: "batu",      to: "mongke",    type: "alliance", label: "Batu backs Möngke", src: ["wk6"] },
  { from: "berke",     to: "hulegu",    type: "conflict", label: "Berke–Hülegü rift", src: ["wk7"] },
  { from: "toqta",     to: "bo",        type: "conflict", label: "Toqta defeats Nogai", src: [] },
  { from: "berdibeg",  to: "mamai",     type: "marriage", label: "son-in-law (güregen)", src: [] },
  { from: "toqtamish", to: "mamai",     type: "conflict", label: "Toqtamish beats Mamai (1381)", src: [] },
  { from: "timur",     to: "saray",     type: "marriage", label: "güregen", src: ["wk10"] },
  { from: "timur",     to: "toqtamish", type: "conflict", label: "patron, then enemy", src: ["landa", "wk11"] },
  { from: "chagatai",  to: "babur",     type: "mother",   label: "Babur’s mother’s side", src: ["wk11"] }
];

// Short "why he is remembered" lines for the stronger Jochid rulers.
window.LEGACY = {
  batu: "Batu is the reason the Golden Horde exists. He took Russia and went as far as Hungary, then he stayed on the Volga instead of going back to Mongolia. He could have gone for the title of Great Khan, but he picked who got it instead, and nobody could ignore him.",
  berke: "Berke is the first Mongol prince to become Muslim. That put the Horde on the side of Egypt against his cousin Hülegü in Iran, and it made Islam a much bigger part of the Horde’s future.",
  mengu: "Möngke-Temür is the one who kept the Horde going as its own state after Berke. By his time the Horde was acting on its own and not taking orders from a Great Khan.",
  toqta: "Toqta took the khan’s power back from Nogai, who had been choosing khans for years. After him the Horde was strong again.",
  ozbeg: "Özbeg ruled when the Horde was at its strongest. Week 9 connects him with Islam and with the trade through Caffa, which is why he is remembered as one of the best Horde khans.",
  janibeg: "Janibeg kept the Horde strong and even held Tabriz for a short time in 1357. After he died, the Batu line fell apart very fast.",
  toqtamish: "Toqtamish is the one who put the Horde back together after the mess that started in 1359. He beat Mamai and burned Moscow in 1382, and then he lost everything by fighting Timur, the man who helped him.",
  hajji: "Hajji Giray started a dynasty that lasted more than 350 years. The Girays ruled Crimea until Russia took it in 1783, which makes them one of the longest lasting Chinggisid families.",
  ulugh: "Ulugh Muhammad lost the fight for the big throne but built a new state in Kazan. A loser in the old Horde ended up as the founder of a new khanate.",
  abulkhayr: "Abu’l-Khayr built a big Uzbek state in the steppe. The Kazakhs split away from him, but his grandson Shibani Khan used his name to take Samarkand.",
  shibani: "Shibani Khan took Samarkand and Bukhara from the Timurids and started the Uzbek state in Central Asia. He also beat Babur, which is part of why Babur ended up going to India.",
  kasym: "Kasym is remembered as the khan who got the Kazakhs together and made the khanate bigger. Kazakhs still talk about his time as a good one.",
  tauke: "Tauke is known for the Jeti Zhargy, the Seven Charters. It is the law that helped hold the three zhuzes together when the Dzungars were pushing on them.",
  abylai: "Abylai had to deal with the Dzungars, the Qing and Russia at the same time. He tried to keep the Kazakhs independent by playing them against each other.",
  kenesary: "Kenesary fought Russia for around ten years and is the last khan most Kazakhs remember. He shows that the Chinggisid name still meant something about 600 years later."
};
