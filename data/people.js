// People in the tree.
//  year   = approximate date of prominence; sets the vertical position (not a birth year)
//  parent = id of the person drawn above them
//  ptype  = "descent" (direct), "gap" (a descendant, but some generations are left out),
//           "debated" (the tradition claims it, historians argue about it)
//  land   = regions (see regions.js) shown on the map, with a short label
window.BRANCHES = {
  founder: { label: "Chinggis Khan",                       color: "#e8c46a" },
  jochi:   { label: "Jochi and the Batu line",              color: "#e07a5f" },
  orda:    { label: "Orda's line and the Kazakhs",          color: "#f2a65a" },
  shiban:  { label: "Shiban's line (Uzbeks, Siberia)",      color: "#c77dff" },
  tuqa:    { label: "Tuqa-Timur's line (Crimea, Kazan...)", color: "#5fb3b3" },
  bo:      { label: "Other Jochid lines",                   color: "#d9c08c" },
  other:   { label: "Other Chinggisid branches",            color: "#8aa1b8" },
  timur:   { label: "Non-Chinggisid rulers and Timurids",   color: "#9bc77a" }
};

window.PEOPLE = [
  // ---------------- Chinggis and his sons ----------------
  { id: "chinggis", name: "Chinggis Khan", years: "c. 1162–1227", year: 1206, parent: null, branch: "founder",
    bio: "Chinggis Khan united the Mongol tribes in 1206 and built the biggest land empire in history. Before he died he gave land to his sons, and every person on this tree comes from that. Even Timur and Mamai could only rule next to his family and never as khans themselves.",
    land: { regions: ["mongol_empire"], label: "Mongol Empire, about 1227" } },

  { id: "jochi", name: "Jochi", years: "d. 1227", year: 1220, parent: "chinggis", branch: "jochi",
    bio: "Jochi was the oldest son of Chinggis and Börte. Börte was held by the Merkids before he was born, so people doubted who his father was, mostly his brother Chagatai. Chinggis still called him his eldest son and gave him the western lands. Jochi died before his father, so his sons got the land.",
    land: { regions: ["jochi_lands"], label: "Lands given to Jochi" } },

  { id: "chagatai", name: "Chagatai", years: "d. 1242", year: 1225, parent: "chinggis", branch: "other",
    bio: "Chagatai was the second son and got Central Asia. He is the one who called Jochi a \"Merkit bastard\" in front of their father. His family ruled in Central Asia for a long time, and Babur came from it through his mother.",
    land: { regions: ["chagatai_ulus"], label: "Chagatai's lands" } },

  { id: "ogodei", name: "Ögödei", years: "r. 1229–41", year: 1229, parent: "chinggis", branch: "other",
    bio: "Ögödei was the third son and became Great Khan in 1229. Under him the empire pushed west, which is when Batu took Russia. His son Güyük took over, but after that the throne went to Tolui's side of the family.",
    land: { regions: ["mongol_empire"], label: "Mongol Empire under Ögödei" } },

  { id: "tolui", name: "Tolui", years: "d. 1232", year: 1231, parent: "chinggis", branch: "other",
    bio: "Tolui was the youngest son by Börte. He ran things for a while after his father died and passed away in 1232. His sons Möngke, Hülegü and Khubilai ended up with the Great Khanate, Iran and China." },

  { id: "guyuk", name: "Güyük", years: "r. 1246–48", year: 1246, parent: "ogodei", branch: "other",
    bio: "Güyük was Ögödei's son and became Great Khan in 1246. Batu did not come to his qiriltai. Güyük died in 1248 and the throne went to Möngke." },

  { id: "mongke", name: "Möngke", years: "r. 1251–59", year: 1251, parent: "tolui", branch: "other",
    bio: "Möngke was Tolui's son and became Great Khan in 1251 with Batu's help. He sent Hülegü to Iran and Khubilai to China. Rubruck, who we read in class, visited his court at Karakorum.",
    land: { regions: ["mongol_empire"], label: "Mongol Empire under Möngke" } },

  { id: "hulegu", name: "Hülegü", years: "d. 1265", year: 1256, parent: "tolui", branch: "other",
    bio: "Hülegü was Möngke's brother and started the Ilkhanate in Iran. He took Baghdad in 1258. He and Berke did not get along, which pushed the Golden Horde toward Egypt.",
    land: { regions: ["ilkhanate"], label: "The Ilkhanate" } },

  { id: "kublai", name: "Khubilai", years: "r. 1260–94", year: 1262, parent: "tolui", branch: "other",
    bio: "Khubilai was Möngke's brother and became Great Khan in 1260. He started the Yuan dynasty in China. After him the empire worked more like separate khanates.",
    land: { regions: ["yuan"], label: "Yuan China and Mongolia" } },

  // ---------------- Sons of Jochi ----------------
  { id: "orda", name: "Orda", years: "13th c.", year: 1240, parent: "jochi", branch: "orda",
    bio: "Orda was a son of Jochi and ruled the eastern part of his lands. This side is often called the White Horde, but writers do not always agree on the colors. The Kazakhs look back to this side of the family.",
    land: { regions: ["white_horde"], label: "Orda's eastern lands" } },

  { id: "batu", name: "Batu", years: "d. 1255", year: 1243, parent: "jochi", branch: "jochi",
    bio: "Batu led the army that took Russia and went as far as Hungary. Then he settled on the Volga and made Sarai his capital. He never took the title of Great Khan, but he picked who did, and that is why he mattered so much.",
    land: { regions: ["gh_core"], label: "The Golden Horde under Batu" } },

  { id: "sartaq", name: "Sartaq", years: "r. 1256–57", year: 1254, parent: "batu", branch: "jochi",
    bio: "Sartaq was Batu's son and became khan after him, but he did not rule for long. Rubruck met him on the way to Batu's camp.",
    land: { regions: ["gh_core"], label: "The Golden Horde" } },

  { id: "berke", name: "Berke", years: "r. 1257–67", year: 1258, parent: "jochi", branch: "jochi",
    bio: "Berke was Batu's younger brother and ruled from 1257 to 1267. He was the first Mongol prince to become Muslim, in the 1250s. He did not get along with Hülegü, so he teamed up with Egypt against him.",
    land: { regions: ["gh_core", "caucasus_claim"], label: "The Golden Horde under Berke" } },

  { id: "shiban", name: "Shiban", years: "13th c.", year: 1246, parent: "jochi", branch: "shiban",
    bio: "Shiban was another son of Jochi. His family, the Shibanids, ruled the Uzbeks and also Siberia.",
    land: { regions: ["uzbek_steppe"], label: "Shibanid steppe lands" } },

  { id: "tuqa", name: "Tuqa-Timur", years: "13th c.", year: 1252, parent: "jochi", branch: "tuqa",
    bio: "Tuqa-Timur was one of Jochi's younger sons. When Batu's family died out, a lot of the khans who took over came from his line, like Toqtamish and the Girays." },

  { id: "bual", name: "Büal", years: "13th c.", year: 1256, parent: "jochi", branch: "bo",
    bio: "Büal was a son of Jochi. Nogai, the strong general, came from his family." },

  // ---------------- Batu's line ----------------
  { id: "nogai", name: "Nogai", years: "d. 1299", year: 1285, parent: "bual", ptype: "gap", branch: "bo",
    bio: "Nogai was a general in the western steppe who made and removed khans for years. Toqta finally beat him in 1299.",
    land: { regions: ["nogai_lands"], label: "Nogai's lands in the west" } },

  { id: "mengu", name: "Möngke-Temür", years: "r. 1260s–80", year: 1268, parent: "batu", ptype: "gap", branch: "jochi",
    bio: "Möngke-Temür ruled after Berke until 1280. By his time the Horde acted on its own and did not take orders from a Great Khan.",
    land: { regions: ["gh_core"], label: "The Golden Horde" } },

  { id: "tode", name: "Töde-Möngke", years: "r. 1280–87", year: 1282, parent: "batu", ptype: "gap", branch: "jochi",
    bio: "Töde-Möngke was Möngke-Temür's brother and ruled after him in the 1280s.",
    land: { regions: ["gh_core"], label: "The Golden Horde" } },

  { id: "tula", name: "Tula-Buqa", years: "r. 1287–91", year: 1289, parent: "batu", ptype: "gap", branch: "jochi",
    bio: "Tula-Buqa ruled for a few years at the end of the 1280s. Nogai had a lot to do with him getting the job.",
    land: { regions: ["gh_core"], label: "The Golden Horde" } },

  { id: "toqta", name: "Toqta", years: "r. 1291–1312", year: 1296, parent: "mengu", branch: "jochi",
    bio: "Toqta was Möngke-Temür's son. He beat Nogai in 1299 and took the khan's power back. After him the Horde got strong again.",
    land: { regions: ["gh_core"], label: "The Golden Horde under Toqta" } },

  { id: "ozbeg", name: "Özbeg", years: "r. 1313–41", year: 1320, parent: "mengu", ptype: "gap", branch: "jochi",
    bio: "Özbeg was Toqta's nephew and ruled when the Horde was at its strongest. He is known for bringing Islam to the center of the Horde, and for the trade that came through Caffa.",
    land: { regions: ["gh_peak"], label: "The Golden Horde at its height" } },

  { id: "janibeg", name: "Janibeg", years: "r. 1342–57", year: 1343, parent: "ozbeg", branch: "jochi",
    bio: "Janibeg was Özbeg's son and kept the Horde strong. He held Tabriz for a short time in 1357. He is not the same person as the Kazakh Janibek.",
    land: { regions: ["gh_peak"], label: "The Golden Horde at its height" } },

  { id: "berdibeg", name: "Berdibeg", years: "r. 1357–59", year: 1358, parent: "janibeg", branch: "jochi",
    bio: "Berdibeg was Janibeg's son and was murdered in 1359. He was the last khan of Batu's line. After him the Horde fell into years of fighting.",
    land: { regions: ["gh_peak"], label: "The Golden Horde" } },

  // ---------------- Generals who could not be khan ----------------
  { id: "mamai", name: "Mamai", years: "d. c. 1380", year: 1366, parent: null, branch: "timur",
    bio: "Mamai was a general and not a Chinggisid, so he could not be khan. He ran the western Horde through puppet khans and lost to Moscow at Kulikovo in 1380. Toqtamish beat him the next year.",
    land: { regions: ["mamai_lands"], label: "Western Horde under Mamai" } },

  { id: "edigu", name: "Edigu", years: "d. 1419", year: 1400, parent: null, branch: "timur",
    bio: "Edigu was another general who was not a Chinggisid. He ran the Horde from behind puppet khans in the early 1400s, and his family later led the Nogai Horde.",
    land: { regions: ["nogai_horde"], label: "The Nogai steppe" } },

  // ---------------- Tuqa-Timur's line ----------------
  { id: "toqtamish", name: "Toqtamish", years: "c. 1378–95; d. 1406", year: 1380, parent: "tuqa", ptype: "gap", branch: "tuqa",
    bio: "Toqtamish came from Tuqa-Timur's line and put the two halves of the Horde back together around 1378 with Timur's help. He beat Mamai and burned Moscow in 1382. Then he fought Timur, lost, and never got his power back.",
    land: { regions: ["gh_peak", "white_horde"], label: "The reunited Horde under Toqtamish" } },

  { id: "hajji", name: "Hajji Giray", years: "Crimea, c. 1430", year: 1430, parent: "tuqa", ptype: "gap", branch: "tuqa",
    bio: "Hajji Giray started the Crimean Khanate around 1430. His family ruled Crimea for more than 350 years, until Russia took it in 1783. He came from Tuqa-Timur's line, like Toqtamish.",
    land: { regions: ["crimea"], label: "The Crimean Khanate" } },

  { id: "mengli", name: "Mengli Giray", years: "d. 1515", year: 1478, parent: "hajji", branch: "tuqa",
    bio: "Mengli Giray was Hajji Giray's son and ruled Crimea for a long time. He worked with Moscow against the Great Horde. In 1475 Crimea became an Ottoman vassal.",
    land: { regions: ["crimea"], label: "The Crimean Khanate" } },

  { id: "devlet", name: "Devlet I Giray", years: "r. 1551–77", year: 1551, parent: "hajji", ptype: "gap", branch: "tuqa",
    bio: "Devlet I Giray ruled Crimea in the 1500s. In 1571 his army burned most of Moscow.",
    land: { regions: ["crimea"], label: "The Crimean Khanate" } },

  { id: "ulugh", name: "Ulugh Muhammad", years: "Kazan, c. 1438", year: 1438, parent: "tuqa", ptype: "gap", branch: "tuqa",
    bio: "Ulugh Muhammad lost the fight for the big throne and built a new state around Kazan. He is known as the founder of the Kazan Khanate.",
    land: { regions: ["kazan"], label: "The Kazan Khanate" } },

  { id: "qasim", name: "Qasim", years: "Kasimov, 15th c.", year: 1452, parent: "ulugh", branch: "tuqa",
    bio: "Qasim was Ulugh Muhammad's son. He became khan of a small state under Moscow's protection, which is named for him, the Kasimov Khanate.",
    land: { regions: ["kasimov"], label: "The Kasimov Khanate" } },

  { id: "kuchuk", name: "Küchük Muhammad", years: "d. 1459", year: 1440, parent: "tuqa", ptype: "gap", branch: "tuqa",
    bio: "Küchük Muhammad ruled the Great Horde in the middle of the 1400s. This was the piece around Sarai that was left of the old Golden Horde.",
    land: { regions: ["great_horde"], label: "The Great Horde" } },

  { id: "akhmat", name: "Akhmat", years: "d. 1481", year: 1480, parent: "kuchuk", branch: "tuqa",
    bio: "Akhmat was Küchük Muhammad's son and the last strong khan of the Great Horde. In 1480 he faced Ivan III at the Ugra River and went home without a real fight. He died the next year.",
    land: { regions: ["great_horde"], label: "The Great Horde" } },

  // ---------------- Orda's line and the Kazakhs ----------------
  { id: "urus", name: "Urus Khan", years: "later 14th c.", year: 1372, parent: "orda", ptype: "gap", branch: "orda",
    bio: "Urus Khan ruled the eastern side of the Horde in the later 1300s. A lot of people think the Kazakh khans come from his family, but historians still argue about which branch.",
    land: { regions: ["white_horde"], label: "The eastern Horde" } },

  { id: "kerei", name: "Kerei", years: "c. 1465", year: 1465, parent: "urus", ptype: "debated", branch: "orda",
    bio: "Kerei and Janibek left Abu'l-Khayr's state around 1465 with their people and started the Kazakh Khanate. Kazakhs see them as the first khans. Historians argue about which part of the family they came from.",
    land: { regions: ["kazakh_early"], label: "Where the Kazakh Khanate began" } },

  { id: "janibek", name: "Janibek", years: "c. 1465", year: 1467, parent: "urus", ptype: "debated", branch: "orda",
    bio: "Janibek started the Kazakh Khanate together with Kerei. Later Kazakh khans trace their line to him. He is not the same person as Janibeg of the Golden Horde.",
    land: { regions: ["kazakh_early"], label: "Where the Kazakh Khanate began" } },

  { id: "burunduk", name: "Burunduk", years: "r. c. 1480–1511", year: 1490, parent: "janibek", branch: "orda",
    bio: "Burunduk was Janibek's son and ruled the Kazakhs at the end of the 1400s and the start of the 1500s.",
    land: { regions: ["kazakh_early"], label: "The Kazakh Khanate" } },

  { id: "kasym", name: "Kasym Khan", years: "r. c. 1511–18", year: 1511, parent: "janibek", branch: "orda",
    bio: "Kasym was Janibek's son. He brought the Kazakh clans together and made the khanate bigger. Kazakhs remember his time as a good one.",
    land: { regions: ["kazakh_kasym"], label: "The Kazakh Khanate under Kasym" } },

  { id: "haqnazar", name: "Haqnazar", years: "r. to c. 1580", year: 1550, parent: "kasym", branch: "orda",
    bio: "Haqnazar was Kasym's son and ruled the Kazakhs in the later 1500s.",
    land: { regions: ["kazakh_kasym"], label: "The Kazakh Khanate" } },

  { id: "esim", name: "Esim Khan", years: "r. 1598–1628", year: 1598, parent: "kasym", ptype: "gap", branch: "orda",
    bio: "Esim Khan ruled the Kazakhs in the early 1600s and tried to keep the khanate together against its neighbors.",
    land: { regions: ["kazakh_kasym"], label: "The Kazakh Khanate" } },

  { id: "jangir", name: "Jangir Khan", years: "r. 1628–52", year: 1640, parent: "esim", branch: "orda",
    bio: "Jangir Khan ruled in the middle of the 1600s. In 1643 he beat a much bigger Dzungar army at Orbulak with only a small force, and Kazakhs still tell the story.",
    land: { regions: ["kazakh_kasym"], label: "The Kazakh Khanate" } },

  { id: "tauke", name: "Tauke Khan", years: "r. c. 1680–1718", year: 1700, parent: "jangir", branch: "orda",
    bio: "Tauke Khan is known for the Jeti Zhargy, the Seven Charters, a set of laws that helped hold the three zhuzes together while the Dzungars were pushing in.",
    land: { regions: ["kazakh_later"], label: "Kazakh lands in the 1700s" } },

  { id: "abulkhair", name: "Abulkhair Khan", years: "1693–1748", year: 1731, parent: "janibek", ptype: "gap", branch: "orda",
    bio: "Abulkhair Khan led the Younger Zhuz. In 1731 he asked Russia for protection against the Dzungars, which was a first step toward Russian rule.",
    land: { regions: ["younger_zhuz"], label: "The Younger Zhuz" } },

  { id: "abylai", name: "Abylai Khan", years: "1711–81", year: 1771, parent: "janibek", ptype: "gap", branch: "orda",
    bio: "Abylai had to deal with the Dzungars, the Qing and Russia all at the same time. He was named khan in 1771 and tried to keep the Kazakhs independent by playing them against each other.",
    land: { regions: ["kazakh_later"], label: "Kazakh lands in the 1700s" } },

  { id: "kenesary", name: "Kenesary Kasymuly", years: "c. 1802–47", year: 1840, parent: "abylai", ptype: "gap", branch: "orda",
    bio: "Kenesary was Abylai's grandson and fought Russia from 1837 to 1847. He was named khan and is remembered as the last Kazakh khan. He shows the Chinggisid name still mattered about 600 years later.",
    land: { regions: ["kenesary_lands"], label: "Where Kenesary fought" } },

  // ---------------- Shiban's line ----------------
  { id: "abulkhayr", name: "Abu'l-Khayr", years: "r. 1428–68", year: 1428, parent: "shiban", ptype: "gap", branch: "shiban",
    bio: "Abu'l-Khayr was khan from 1428 to 1468 and built a big Uzbek state in the steppe. The Kazakhs split away from him, but his grandson Shibani Khan went on to take Samarkand.",
    land: { regions: ["uzbek_steppe"], label: "Abu'l-Khayr's Uzbek steppe" } },

  { id: "shibani", name: "Shibani Khan", years: "d. 1510", year: 1500, parent: "abulkhayr", ptype: "gap", branch: "shiban",
    bio: "Shibani Khan took Samarkand and Bukhara from the Timurids around 1500 and started the Uzbek state in Central Asia. He beat Babur, which is part of why Babur went to India. He died fighting the Safavids in 1510.",
    land: { regions: ["transoxiana"], label: "Shibanid Central Asia" } },

  { id: "ubaydullah", name: "Ubaydullah Khan", years: "d. 1540", year: 1520, parent: "shibani", ptype: "gap", branch: "shiban",
    bio: "Ubaydullah was Shibani Khan's nephew and ruled Bukhara in the first half of the 1500s.",
    land: { regions: ["transoxiana"], label: "Shibanid Central Asia" } },

  { id: "abdullah2", name: "Abdullah Khan II", years: "d. 1598", year: 1590, parent: "abulkhayr", ptype: "gap", branch: "shiban",
    bio: "Abdullah Khan II was the strongest Shibanid ruler of Bukhara. After he died in 1598 the Shibanid line ended there.",
    land: { regions: ["transoxiana"], label: "Shibanid Central Asia" } },

  { id: "kuchum", name: "Kuchum", years: "Siberia, 16th c.", year: 1565, parent: "shiban", ptype: "gap", branch: "shiban",
    bio: "Kuchum ruled the Siberian Khanate until the Cossacks beat him in the early 1580s. That was one of the first steps of Russia into Siberia.",
    land: { regions: ["siberia"], label: "The Siberian Khanate" } },

  // ---------------- Timur and the Timurids ----------------
  { id: "timur", name: "Timur", years: "1336–1405", year: 1380, parent: null, branch: "timur",
    bio: "Timur could not be khan because he was not a Chinggisid, so he ruled as an amir with puppet khans from the family. He married a Chinggisid princess and took the title güregen, the royal son-in-law. His empire reached from India to Anatolia.",
    land: { regions: ["timur_empire"], label: "Timur's empire" } },

  { id: "saray", name: "Saray Malik Khanim", years: "14th c.", year: 1390, parent: "chagatai", ptype: "gap", branch: "other",
    bio: "Saray Malik Khanim was a Chinggisid princess and Timur's wife. Because of her, Timur could call himself güregen. She is also known as Bibi Khanum." },

  { id: "shahrukh", name: "Shah Rukh", years: "r. 1409–47", year: 1409, parent: "timur", branch: "timur",
    bio: "Shah Rukh was Timur's son and ruled from Herat. His court wrote the Mu'izz al-ansab in 1426, a family tree that put the Timurids next to the Chinggisids.",
    land: { regions: ["timurid_core"], label: "The Timurid heartland" } },

  { id: "ulughbeg", name: "Ulugh Beg", years: "r. 1447–49", year: 1440, parent: "shahrukh", branch: "timur",
    bio: "Ulugh Beg was Shah Rukh's son and ruled in Samarkand. He is best known for his observatory.",
    land: { regions: ["transoxiana"], label: "Samarkand and Central Asia" } },

  { id: "babur", name: "Babur", years: "1483–1530", year: 1526, parent: "timur", ptype: "gap", branch: "timur",
    bio: "Babur came from Timur on his father's side and from Chinggis on his mother's side. He lost Samarkand to Shibani Khan, moved to Kabul, and took northern India in 1526. That started the Mughal Empire.",
    land: { regions: ["mughal_babur"], label: "Babur's lands in 1526" } },

  { id: "akbar", name: "Akbar", years: "r. 1556–1605", year: 1556, parent: "babur", ptype: "gap", branch: "timur",
    bio: "Akbar was Babur's grandson. The Mughal Empire became the biggest power in northern India under him. The word Mughal is Persian for Mongol.",
    land: { regions: ["mughal_akbar"], label: "The Mughal Empire" } }
];

// Extra relationships drawn as curves (not descent).
//   type: "marriage" | "alliance" | "conflict" | "mother"
window.EXTRA_LINKS = [
  { from: "chagatai",  to: "jochi",     type: "conflict", label: "the \"Merkit bastard\" insult" },
  { from: "batu",      to: "guyuk",     type: "conflict", label: "boycott of the 1246 qiriltai" },
  { from: "batu",      to: "mongke",    type: "alliance", label: "Batu backs Möngke" },
  { from: "berke",     to: "hulegu",    type: "conflict", label: "Berke and Hülegü" },
  { from: "toqta",     to: "nogai",     type: "conflict", label: "Toqta beats Nogai" },
  { from: "berdibeg",  to: "mamai",     type: "marriage", label: "son-in-law (güregen)" },
  { from: "toqtamish", to: "mamai",     type: "conflict", label: "Toqtamish beats Mamai" },
  { from: "timur",     to: "saray",     type: "marriage", label: "güregen" },
  { from: "timur",     to: "toqtamish", type: "conflict", label: "friend, then enemy" },
  { from: "chagatai",  to: "babur",     type: "mother",   label: "Babur's mother's side" }
];
