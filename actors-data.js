// ============================================================
// CONTENT FOR THE "KEY ACTORS" PAGE
// ============================================================

const ACTOR_SECTIONS = [
  {
    title: "1. Founding Figures",
    actors: [
      {
        name: "Jalal al-Din Rumi (1207–1273)",
        role:
          "Founding figure of the Mevlevi order. Born in Balkh, he fled the Mongol invasions to Konya, where he taught until his death. His teaching emphasizes an intimate, ecstatic experience of God — expressed, among other things, in the Sema, the dance ceremony of the “whirling dervishes”.",
        image: "images/rumi-miniatur.jpg",
        imageCaption:
          "Miniature from a Masnavi manuscript. Public domain (Wikimedia Commons).",
      },
      {
        name: "Bahā' al-Dīn Naqshband (1318–1389)",
        role:
          "Namesake founder of the Naqshbandiyya in Central Asia (present-day Uzbekistan). Established the principle of “solitude within the crowd” (khalwat dar anjuman): social engagement rather than monastic withdrawal.",
        image: "",
        imageCaption: "",
      },
      {
        name: "Mawlana Khalid al-Baghdadi (1776–1827)",
        role:
          "Founded the Khalidiyya around 1815 in Baghdad — the most politically active, still-dominant branch of the Naqshbandiyya. Sent over 100 deputies across the Ottoman Empire and made the order the most influential Sufi current in the Ottoman bureaucracy within a few decades.",
        image: "",
        imageCaption: "",
      },
    ],
  },
  {
    title: "2. The Naqshbandiyya-Khalidiyya in the Republic",
    actors: [
      {
        name: "Mehmet Zahid Kotku (1897–1980)",
        role:
          "Took over the İskenderpaşa Mosque in Istanbul in 1958 and built it into Turkey's most important Naqshbandi-Khalidi center. In 1969 he instructed his student Necmettin Erbakan to found the country's first Islamist party.",
        image: "",
        imageCaption: "",
      },
      {
        name: "Necmettin Erbakan (1926–2011)",
        role:
          "Founded the “National Order Party” on Kotku's instruction in 1969, and subsequently the Milli Görüş movement. Became Prime Minister in 1996, forced to resign in 1997 under military pressure. Still regarded as the “spiritual father” of Turkish political Islam, including for many later AKP politicians.",
        image: "images/erbakan-portraet.jpg",
        imageCaption:
          "Necmettin Erbakan. Photo: Zest, CC BY-SA 3.0 (Wikimedia Commons).",
      },
      {
        name: "Said Nursi (1876/77–1960)",
        role:
          "Scholar whose writings (Risale-i Nur) founded the Nurcu movement. After early political involvement, he deliberately withdrew from day-to-day politics in favor of individual renewal of faith. His grave was destroyed by the military in 1960 to prevent further veneration.",
        image: "images/said-nursi-portraet.jpg",
        imageCaption:
          "Said Nursi, passport photo, 1918. Public domain (Wikimedia Commons).",
      },
      {
        name: "Fethullah Gülen (1941–2024)",
        role:
          "Founded the Hizmet movement in the 1980s as a more liberal offshoot of the Nurcu tradition, with a worldwide network of schools, media, and businesses. Went into US exile in 1999. The movement cooperated with the AKP at times, but after the 2016 coup attempt was declared Erdoğan's bitterest intra-Islamist opponent (banned as “FETÖ”).",
        image: "images/guelen-portraet.jpg",
        imageCaption:
          "Fethullah Gülen, 2016. Photo: AlphaX News, CC BY 3.0 (Wikimedia Commons).",
      },
      {
        name: "Süleyman Hilmi Tunahan (1888–1959)",
        role:
          "Founded the Süleymancı movement, which focused on preserving Qur'an teaching after the ban. The movement rejects both secularism and explicitly political Islam, and mostly keeps its distance from Erbakan's parties.",
        image: "",
        imageCaption: "",
      },
      {
        name: "Abdulhakim Hüseyni (d. 1943)",
        role:
          "Founded the Menzil lodge near Adıyaman in 1938. Under his son Mehmed Reşid Erol, Menzil grew into one of the most influential Naqshbandi groups in Anatolia and has actively supported the AKP since 2002.",
        image: "",
        imageCaption: "",
      },
      {
        name: "Mahmut Ustaosmanoğlu (“Mahmut Efendi”, 1929–2022)",
        role:
          "Imam of the İsmailağa Mosque in Istanbul's Fatih district from 1954 to 1997 and founding figure of the İsmailağa community, known for its strict, secluded way of life and traditional dress (turban, robe). President Erdoğan attended his funeral in 2022.",
        image: "images/ustaosmanoglu-portraet.jpg",
        imageCaption:
          "Mahmut Ustaosmanoğlu. Photo: Gesta13, CC BY-SA 4.0 (Wikimedia Commons).",
      },
    ],
  },
  {
    title: "3. Political Leadership",
    actors: [
      {
        name: "Turgut Özal (1927–1993)",
        role:
          "A student of Kotku, Prime Minister (1983–1989) and President (1989–1993). Gave Naqshbandi networks legal access to the economy, bureaucracy, and politics on a large scale for the first time — “as comfortable in a mosque as among Western heads of state”.",
        image: "images/oezal-portraet.jpg",
        imageCaption:
          "Turgut Özal. Photo: European Communities, CC BY 4.0 (Wikimedia Commons).",
      },
      {
        name: "Recep Tayyip Erdoğan (b. 1954)",
        role:
          "Himself a student of Kotku, co-founder of the AKP (2001), in power continuously since 2002 (Prime Minister, President since 2014). Succeeded in uniting a broad coalition of very different Naqshbandi groups behind him — a success that eluded Erbakan.",
        image: "images/erdogan-portraet.jpg",
        imageCaption:
          "Recep Tayyip Erdoğan, 2017. Public domain (Wikimedia Commons).",
      },
    ],
  },
  {
    title: "4. The Mevlevi Line Today",
    actors: [
      {
        name: "Faruk Hemdem Çelebi",
        role:
          "33rd head of the Mevlevi order in direct hereditary line and 22nd direct descendant of Rumi. The Çelebi family certifies authentic, authorized websites and groups against commercial “fake orders” through the symbol of the “Mevlevi Ring”.",
        image: "",
        imageCaption: "",
      },
    ],
  },
  {
    title: "5. Groups & Movements",
    actors: [
      {
        name: "İskenderpaşa Lodge / Milli Görüş",
        role:
          "Naqshbandi center in Istanbul's Fatih district shaped by Kotku; its political arm is the Milli Görüş movement founded by Erbakan, from which an entire chain of parties emerged (National Order, National Salvation, Welfare, Virtue, and Felicity/Saadet parties, among others).",
        image: "",
        imageCaption: "",
      },
      {
        name: "İsmailağa Cemaat",
        role:
          "Naqshbandi-Khalidi community around the İsmailağa Mosque in Istanbul's Fatih district, known for traditional dress and a secluded way of life, yet by now closely tied politically to the AKP.",
        image: "",
        imageCaption: "",
      },
      {
        name: "Süleymancı",
        role:
          "Movement specializing in Qur'an teaching and student dormitories (including a large network in Germany); politically active mostly with secular-conservative rather than explicitly Islamist parties.",
        image: "",
        imageCaption: "",
      },
      {
        name: "Menzil",
        role:
          "Naqshbandi-Khalidi group from the Adıyaman region with its own business association (TÜMSİAD); a reliable AKP supporter since 2002.",
        image: "",
        imageCaption: "",
      },
      {
        name: "Hizmet / Nurcu Movement",
        role:
          "An educational and faith movement that grew out of Said Nursi's writings; its more liberal offshoot Hizmet (Fethullah Gülen) cooperated with the AKP at times, but after 2016 was banned as “FETÖ” and declared an official terrorist organization.",
        image: "",
        imageCaption: "",
      },
      {
        name: "Justice and Development Party (AKP)",
        role:
          "Founded in 2001 by former Erbakan associates, in power continuously since 2002. Unites a broad, repeatedly rebalanced coalition of very different Naqshbandi networks under a pragmatic, economically liberal course.",
        image: "",
        imageCaption: "",
      },
    ],
  },
];
