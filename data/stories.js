// Story paths. Each step highlights people on the tree and cites sources.
window.STORIES = [
  {
    id: "slur", title: "The Slur",
    blurb: "A rumour about one man’s father, and what it did to a dynasty.",
    steps: [
      { title: "A birth under a cloud",
        focus: ["chinggis", "jochi"],
        text: "Chinggis’s wife Börte had been held by the Merkids before Jochi was born, so his father could be questioned. From the start, the eldest son’s place in the family rested on a story rather than on proof.",
        src: ["biran_joci", "shm"] },
      { title: "The insult and the ruling",
        focus: ["chinggis", "jochi", "chagatai"],
        text: "In the Secret History, Chagatai calls Jochi a “Merkit bastard” in front of their father (§254), and the quarrel turns physical. Chinggis rebukes Chagatai and insists Jochi is his eldest son (§255). Michal Biran writes that Chinggis “always treated Joči as a legitimate son,” and that Jochi’s relations with Chagatai were particularly strained.",
        src: ["shm", "biran_joci"] },
      { title: "Two ways to read it",
        focus: ["jochi", "batu", "chagatai", "mongke"],
        text: "The Week 5 lecture presents the doubt about Jochi’s paternity as something that kept the Jochids from the throne and made them kingmakers. Otkirbay (2021) is more sceptical: he argues Chinggis picked his successors by capability, and that the slur story took shape later, in the 1240s–50s, as a way of arguing over Batu’s high military and political prestige. He reports, but does not himself endorse, the theory that Möngke’s side inserted the slur.",
        src: ["wk5", "otkirbay"] },
      { title: "So what",
        focus: ["jochi", "orda", "batu", "berke", "shiban", "tuqa"],
        text: "The tree is not only about blood. It is about who gets to tell the story of the blood. The doubt about Jochi did not prevent his sons from founding the Jochid ulus, which became the Golden Horde and, later, the Crimean, Kazan, Astrakhan, Siberian, Uzbek and Kazakh states.",
        src: ["wk5", "last"] }
    ]
  },
  {
    id: "kingmakers", title: "The Kingmakers",
    blurb: "The Jochids rarely took the throne, but they decided who did.",
    steps: [
      { title: "An inheritance in the west",
        focus: ["jochi", "orda", "batu"],
        text: "Jochi died in 1227, before his father. His sons Orda and Batu then held the Jochid lands, Orda in the east and Batu in the west, the side that became the Golden Horde.",
        src: ["wk5"] },
      { title: "Staying away from Güyük",
        focus: ["batu", "guyuk", "ogodei"],
        text: "Batu did not attend the 1246 qiriltai that enthroned Güyük. The Week 6 lecture reads the 1240s–50s as a contest between the Jochids and Toluids on one side and the Chagatayids and Ögödeids on the other.",
        src: ["wk6"] },
      { title: "Batu helps make Möngke",
        focus: ["batu", "mongke", "tolui"],
        text: "Batu backed Möngke, a son of Tolui, who became Great Khan in 1251. The family branch whose parentage had been questioned had helped move the throne from one house to another.",
        src: ["wk6"] },
      { title: "A Muslim khan and a family split",
        focus: ["berke", "hulegu", "tolui"],
        text: "Berke, the first Mongol prince to adopt Islam, ruled 1257–67. He clashed with Möngke’s brother Hülegü, the Mongol ruler of Iran, and allied with the Mamluks of Egypt. The lecture gives 1252 for his conversion, but a second slide lists 1267, which is the end of his reign, so this site says only the 1250s.",
        src: ["biran_joci", "wk7"] }
    ]
  },
  {
    id: "lineran", title: "When the Line Ran Out",
    blurb: "1359: the Batu house dies out, but the Chinggisid rule does not.",
    steps: [
      { title: "The high point",
        focus: ["batu", "mengu", "ozbeg", "janibeg"],
        text: "For about a century after Batu, his descendants ruled from Sarai. Week 9 ties Jochid rule of the Russian steppe to Islam, Özbeg and the trading port of Caffa. The Rus princes, as the final lecture reminds us, answered to the Horde.",
        src: ["wk9", "last"] },
      { title: "1359",
        focus: ["janibeg", "berdibeg"],
        text: "Berdibeg withdrew to Sarai and was murdered in 1359. In Iranica’s words, “Batu’s line shortly became extinct,” and the Golden Horde slid into a lengthy civil war in which rival khans competed for the throne.",
        src: ["jackson_gh"] },
      { title: "The principle outlives the tree",
        focus: ["berdibeg", "tuqa", "orda", "shiban", "toqtamish"],
        text: "Landa (2024) finds that none of the elites’ reactions to the Batuid line’s end clearly contradicted the Chinggisid principle. The people who competed for the throne were still Chinggisids, drawn from other sons of Jochi. The family tree had broken, but the rule that only Chinggisids could be khan was still the framework.",
        src: ["landa", "biran_landa"] },
      { title: "Toqtamish and Timur",
        focus: ["toqtamish", "timur", "tuqa"],
        text: "Around 1378 Toqtamish, aided by Timur, united the Golden Horde and the White Horde. He later quarrelled with his patron, and Timur’s invasions of the steppe in the mid-1390s ended the Horde’s raids into Persia and broke Toqtamish’s power.",
        src: ["jackson_gh", "wk11"] },
      { title: "The pieces and the Kazakhs",
        focus: ["hajji", "urus", "kerei", "janibek", "abulkhayr", "shibani"],
        text: "Out of the wreck came Crimea (the lecture dates its founding to 1430), Kazan, Astrakhan, the Great Horde and Siberia. Muscovy defied the Horde at the Ugra in 1480. In the Uzbek steppe, Abu’l-Khayr’s Shibanids rose, and around 1465/66 Kerei and Janibek broke away to found the Kazakh Khanate. Their link to Orda’s line through Urus Khan is the tradition’s claim, and scholars debate the exact branch.",
        src: ["wk11", "kazakh_khanate", "camb_gh"] },
      { title: "So what",
        focus: ["jochi", "batu", "berdibeg", "toqtamish", "hajji", "kerei", "janibek", "abulkhayr"],
        text: "The tree stopped branching at Sarai, but it kept growing in Crimea, Kazan, Siberia, Bukhara and on the Kazakh steppe. The lecture’s last class describes these successor states as preserving Chinggis’s legacy for more than five centuries.",
        src: ["last"] }
    ]
  },
  {
    id: "borrowed", title: "Borrowed Blood",
    blurb: "Timur could not be a Chinggisid, so he married one.",
    steps: [
      { title: "A conqueror outside the family",
        focus: ["timur", "chinggis"],
        text: "The Week 10 lecture states the rule plainly: legitimacy belongs only to descendants of Chinggis. Timur was not one. He ruled as an amir, with puppet khans from the real family at his side.",
        src: ["wk10"] },
      { title: "Becoming the son-in-law",
        focus: ["timur", "saray", "chagatai"],
        text: "By marrying the Chinggisid princess Saray Malik Khanim, Timur gained the title güregen, “royal son-in-law.” Biran and Landa note that imperial sons-in-law played a significant part among the groups competing for power in the mid-fourteenth-century crisis while nominally keeping the Chinggisid framework.",
        src: ["wk10", "biran_landa"] },
      { title: "Both bloodlines at once",
        focus: ["timur", "chagatai", "babur"],
        text: "Timur’s descendants emphasized their Timurid over their Chinggisid descent (Week 10). Babur, though, claimed both: Timur on his father’s side and Chinggis on his mother’s (Week 11). He founded the Mughal Empire, and the lecture notes “Mughal” is Persian for “Mongol.”",
        src: ["wk10", "wk11", "wk12"] },
      { title: "So what",
        focus: ["timur", "saray", "babur", "chinggis"],
        text: "Chinggisid blood could be borrowed through marriage, and in time a rival family could build its own prestige on top of it. By the 16th century the Chinggisid name was still worth claiming in India.",
        src: ["wk10", "wk12"] }
    ]
  },
  {
    id: "writers", title: "Who Wrote the Tree?",
    blurb: "Every genealogy we use was written by someone with a reason.",
    steps: [
      { title: "Trees are made later",
        focus: ["chinggis", "timur", "babur"],
        text: "The family trees historians rely on were compiled long after the events, by courts with their own interests. The Mu‘izz al-ansab was completed in 1426 under the Timurid dynasty at Shahrukh’s court, and it is valued for its record of genealogical connections and family alliances. A Timurid court recording the Chinggisids’ family is itself an example of borrowed legitimacy.",
        src: ["muizz"] },
      { title: "How this site draws doubt",
        focus: ["jochi", "tuqa", "urus", "kerei", "janibek"],
        text: "On the tree, solid lines mean direct descent as the sources record it. Dashed lines mean the descent is accepted but generations are left out of the drawing. Dotted red lines mean the tradition claims the link but scholars debate it. So the picture admits what is uncertain.",
        src: [] },
      { title: "The Kazakh case",
        focus: ["kerei", "janibek", "urus", "orda"],
        text: "Kazakh tradition keeps genealogy in memory as shezhire, the recited lineage, and the Chinggisid line is töre. The Kazakh khans’ claim to Jochid blood is part of what made their state legitimate in the 15th century, and it is also why the exact branch is argued over today.",
        src: ["kazakh_khanate"] },
      { title: "So what",
        focus: ["chinggis", "jochi", "batu", "toqtamish", "kerei", "timur", "babur"],
        text: "One man’s descendants went on to rule from Crimea to Kazakhstan to India, and each of them needed a family tree to prove it. The tree is a political tool as much as a record of who fathered whom.",
        src: ["biran_landa"] }
    ]
  }
];
