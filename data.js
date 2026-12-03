// ============================================================
// TIMELINE CONTENT
// ============================================================
// Each event is an object with the following fields:
//
//   date        – display date
//   sortDate    – "YYYY-MM-DD" (sorting only)
//   category    – "naqshbandiyya" | "mevlevi" | "staat"
//   tier        – "talk" (spoken point in the presentation, full depth)
//              or "explore" (self-exploration only, more compact)
//   title       – event heading
//   summary     – short description (shown immediately)
//   background  – context / causes / interpretation
//   image, imageCaption – as before, optional
// ============================================================

const CATEGORIES = {
  naqshbandiyya: { label: "Naqshbandiyya", color: "#9b6dd6" },
  mevlevi: { label: "Mevlevi", color: "#e0a458" },
  staat: { label: "State", color: "#3d8ca8" },
};

const EVENTS = [
  // --- Background ---
  {
    date: "13th–19th century (background)",
    sortDate: "1215-01-01",
    category: "staat",
    tier: "explore",
    title: "Two Old Orders With Very Different Characters",
    summary:
      "The Mevlevi trace back to Jalal al-Din Rumi (1207–1273) in Konya and were closely tied to the Ottoman court until 1922. The Naqshbandiyya emerges in 14th-century Central Asia; its most politically active branch, the Khalidiyya, is founded only around 1815 by Mawlana Khalid in Baghdad.",
    background:
      "For centuries, the Mevlevi were a courtly, outward-facing order closely bound to the sultans. The Naqshbandiyya-Khalidiyya, by contrast, followed from the start the principle of “solitude within the crowd” (khalwat dar anjuman): withdrawing from society is a flaw, not a virtue — going into politics, business, or administration ranks spiritually higher than sitting alone in prayer. This difference explains why the two orders responded so differently to the 1925 ban.",
    image: "images/rumi-miniatur.jpg",
    imageCaption:
      "Miniature from a Masnavi manuscript. Public domain (Wikimedia Commons).",
  },
  {
    date: "c. 1815",
    sortDate: "1815-01-01",
    category: "naqshbandiyya",
    tier: "explore",
    title: "Mawlana Khalid Founds the Khalidiyya in Baghdad",
    summary:
      "Abu al-Bahaa Diyaa al-Din Khalid founds the Khalidiyya — the most politically influential branch of the Naqshbandiyya — in Baghdad, and sends over 100 deputies (khalifas) across the Ottoman Empire.",
    background:
      "The Khalidiyya explicitly positions itself as a counterweight to Wahhabism and as loyal to the Ottoman sultan, the “last bastion of Islam”.",
    image: "images/naqshbandi-tekke.jpg",
    imageCaption:
      "A Naqshbandi tekke (lodge) in Olovo, Bosnia, illustrative. Photo: Apokar, CC BY-SA 4.0 (Wikimedia Commons).",
  },
  {
    date: "1820s–1830s",
    sortDate: "1828-01-01",
    category: "naqshbandiyya",
    tier: "explore",
    title: "The Khalidiyya Conquers the Ottoman Bureaucracy",
    summary:
      "After the Janissary corps is abolished in 1826, the Khalidiyya becomes the dominant Sufi current in the empire; followers occupy high offices up to Şeyhülislam.",
    background:
      "Sultan Mahmud II briefly expels Khalidi followers in 1828 out of suspicion, but recalls them in the early 1830s — an early example of the recurring pattern of state suspicion followed by pragmatic rapprochement that continues into the present.",
    image: "images/ottoman-provinces-1812.png",
    imageCaption:
      "Ottoman provinces, 1812. Map: Mustafa Sonka, CC BY-SA 4.0 (Wikimedia Commons).",
  },
  // --- 1925: The rupture ---
  {
    date: "30 November 1925",
    sortDate: "1925-11-30",
    category: "staat",
    tier: "talk",
    title: "The Tekke Law: Banning All Sufi Orders",
    summary:
      "The Grand National Assembly passes Law No. 677: all tekkes, zawiyas, and shrines are closed, religious titles abolished. Around 800 Sufi lodges are affected — including those of the Naqshbandiyya and the Mevlevi.",
    background:
      "The law is part of Kemalist secularization policy and coincides with the suppression of the Kurdish-Naqshbandi Sheikh Said rebellion, which authorities used as a pretext. For both orders it means the abrupt end of their public, legal existence — but how they respond to it differs fundamentally, as the following stations show.",
    image: "images/ataturk-1925.jpg",
    imageCaption:
      "Mustafa Kemal Atatürk, 1925. Public domain (Wikimedia Commons).",
  },
  {
    date: "1880–1925",
    sortDate: "1925-02-01",
    category: "naqshbandiyya",
    tier: "explore",
    title: "Kurdish Khalidiyya Networks and the Sheikh Said Rebellion",
    summary:
      "Kurdish Khalidi lines (including around Sheikh Seyyid Tāhā, an ancestor of the Barzani family) increasingly merge with Kurdish nationalism. In 1925, the Khalidi sheikh Said Piran leads a rebellion against the young Republic.",
    background:
      "The suppression of this rebellion gives the government a pretext to close all Sufi lodges nationwide that same year — an example of how religious and ethnic-political mobilization can intertwine.",
    image: "images/map-southeastern-anatolia.svg",
    imageCaption:
      "Southeastern Anatolia Region. Map: The Emirr, CC BY 3.0 (Wikimedia Commons).",
  },
  // --- Underground vs. museum ---
  {
    date: "1925–1950s",
    sortDate: "1935-01-01",
    category: "naqshbandiyya",
    tier: "talk",
    title: "Underground: The Naqshbandiyya as an “Abeyance Structure”",
    summary:
      "Rather than disappearing, the Naqshbandiyya shifts into informal space: small networks, illegal Qur'an courses, family teacher-student chains — especially in eastern Anatolia, where the state barely has a presence.",
    background:
      "Sociologically this can be described as an ‘abeyance structure’ (after Verta Taylor): the movement keeps its networks, goals, and collective identity alive without being publicly visible. It is precisely out of these informal structures that a new religious elite later emerges — once the multi-party system begins in 1950 — and takes the leap into party politics.",
    image: "images/nazik-golu-bitlis.jpg",
    imageCaption:
      "Nazik Lake, Bitlis Province, illustrative of the rural eastern Anatolia where these networks persisted. Photo: Iskan21, CC BY-SA 4.0 (Wikimedia Commons).",
  },
  {
    date: "1926–1927",
    sortDate: "1927-03-02",
    category: "mevlevi",
    tier: "talk",
    title: "Museum Instead of Destruction: The Mevlevi Lodge in Konya",
    summary:
      "Unlike many other convents, the Mevlevi headquarters in Konya is not destroyed but converted into a museum by decree on 6 April 1926, opening to visitors on 2 March 1927.",
    background:
      "This difference is telling: the Mevlevi order — historically closely tied to Ottoman court culture and oriented toward public visibility — is domesticated by the new state as cultural heritage, rather than driven underground like the Naqshbandiyya. The building remains visible, and only its religious function is formally suspended; from the 1950s onward, parts of the complex are gradually requalified as places of worship again, paving the way for the Sema's public return in 1953.",
    image: "images/mevlana-museum.jpg",
    imageCaption:
      "Courtyard of the Mevlana Museum, Konya. Photo: Dosseman, CC BY-SA 4.0 (Wikimedia Commons).",
  },
  {
    date: "1938",
    sortDate: "1938-01-01",
    category: "naqshbandiyya",
    tier: "explore",
    title: "The Menzil Order Is Founded",
    summary:
      "Abdulhakim Hüseyni founds the Menzil lodge near Adıyaman — a Naqshbandi-Khalidi line that reaches Turkey via Syria rather than through the main Turkish transmission lines.",
    background:
      "Under his son Mehmed Reşid Erol, Menzil grows into one of the most influential groups in Anatolia and actively supports the AKP from 2002 onward.",
    image: "images/map-adiyaman.png",
    imageCaption:
      "Adıyaman Province, Turkey. Map: Tschubby/GrandEscogriffe, CC BY-SA 3.0 (Wikimedia Commons).",
  },
  {
    date: "1949",
    sortDate: "1949-01-01",
    category: "naqshbandiyya",
    tier: "explore",
    title: "Süleymancı: Qur'an Teaching Becomes Legal Again",
    summary:
      "The Süleymancı movement, founded by Süleyman Hilmi Tunahan, begins building a nationwide network of Qur'an schools and student dormitories after religious education is partially legalized.",
    background:
      "To this day the movement runs tens of thousands of study places (including in Germany) and counts as one of Turkey's largest Islamic movements — though politically it mostly keeps its distance from Erbakan and later the AKP.",
    image: "",
    imageCaption: "",
  },
  // --- 1950s: the Sema returns ---
  {
    date: "1953 / 1954",
    sortDate: "1954-01-01",
    category: "mevlevi",
    tier: "talk",
    title: "The Sema Returns to Public Life",
    summary:
      "In 1953 the democratic government allows a public Sema ceremony for the first time — officially framed as a “cultural”, not religious, event. In 1954 the museum in Konya is renamed the “Mevlana Museum”.",
    background:
      "The Mevlevi organizers themselves frame the event as a private “cultural” performance rather than worship, to fit the still-restrictive legal framework — yet contemporary observers such as the orientalist Hellmut Ritter note that the religious character remains unmistakable to anyone watching. This blurring of “culture” and “religion” becomes the Mevlevi order's long-term survival strategy: using the new openness of the multi-party system under Adnan Menderes to revive practice in a permitted, culturally marketable form — a pattern that continues to this day.",
    image: "images/sema-zeremonie.jpg",
    imageCaption:
      "Whirling dervishes during the Sema, illustrative. Photo: Quinn Dombrowski, CC BY-SA 2.0 (Wikimedia Commons/Flickr).",
  },
  {
    date: "1960",
    sortDate: "1960-01-01",
    category: "naqshbandiyya",
    tier: "explore",
    title: "The Military Destroys Said Nursi's Grave",
    summary:
      "To stop continued veneration and mobilization around the already-deceased scholar Said Nursi, the military destroys his grave in Van and moves his remains to an unknown location.",
    background:
      "Unlike many Naqshbandis, Nursi had — after early political involvement — deliberately withdrawn from day-to-day politics in favor of individual renewal of faith. His writings (Risale-i Nur) form the basis of the later Nurcu and Gülen movements.",
    image: "images/map-van.svg",
    imageCaption:
      "Van Province, Turkey. Map: TUBS, CC BY-SA 3.0 (Wikimedia Commons).",
  },
  {
    date: "1961",
    sortDate: "1961-01-01",
    category: "staat",
    tier: "explore",
    title: "New Constitution Opens Space for Religious Education",
    summary:
      "The 1961 constitution allows the founding of theology faculties and İmam Hatip schools — partly as a response to fear of Soviet influence.",
    background:
      "Cold War anti-communism makes religious rhetoric state-acceptable again for the first time — an early forerunner of the much broader policy after 1980.",
    image: "images/tbmm-building.jpg",
    imageCaption:
      "Grand National Assembly building, Ankara. Photo: Makril, CC BY-SA 3.0 (Wikimedia Commons).",
  },
  // --- 1958–1969: Kotku and the first party ---
  {
    date: "1958",
    sortDate: "1958-01-01",
    category: "naqshbandiyya",
    tier: "talk",
    title: "Kotku Takes Over the İskenderpaşa Mosque",
    summary:
      "Sheikh Mehmet Zahid Kotku becomes the official imam of the İskenderpaşa Mosque in Istanbul's Fatih district and builds it into Turkey's most important Naqshbandi-Khalidi center.",
    background:
      "Kotku is no reclusive preacher: he actively calls on followers to occupy the bureaucracy, the economy, and politics, rejects Western cultural values, yet champions modern science and technology. His lodge becomes the training ground for a whole generation of Islamist politicians — true to the principle of “solitude within the crowd”.",
    image: "images/iskenderpasa-moschee.jpg",
    imageCaption:
      "İskenderpaşa Mosque, Istanbul. Photo: Dosseman, CC BY-SA 4.0 (Wikimedia Commons).",
  },
  {
    date: "1965–1977",
    sortDate: "1970-01-01",
    category: "naqshbandiyya",
    tier: "explore",
    title: "Süleymancı in Parliament",
    summary:
      "Süleymancı leader Kemal Kaçar enters parliament in 1965, 1969, and 1977 with Süleyman Demirel's Justice Party (AP).",
    background:
      "Unlike the Milli Görüş movement, the Süleymancı movement usually finds its political home with secular-conservative rather than explicitly Islamist parties.",
    image: "",
    imageCaption: "",
  },
  {
    date: "1969",
    sortDate: "1969-06-01",
    category: "naqshbandiyya",
    tier: "talk",
    title: "Kotku Orders the First Islamist Party",
    summary:
      "Kotku gives his student Necmettin Erbakan his blessing to found the “National Order Party” (Milli Nizam Partisi) — Turkey's first Islamist party, launched directly out of a Sufi lodge.",
    background:
      "Kotku reportedly told Erbakan: “After the deposition of Sultan Abdülhamid II, the country's governance has been taken over by masons, who are imitating the West. They are a minority. They cannot represent our nation. It is a historical duty to give the governance of the country to the real representatives of our nation by establishing a political party. Join this already belated endeavor.” (quoted in Eligür 2010, p. 66). From this party and the Milli Görüş movement it founded come both Erbakan's own later parties and — through his former students — the AKP.",
    image: "images/erbakan-portraet.jpg",
    imageCaption:
      "Necmettin Erbakan. Photo: Zest, CC BY-SA 3.0 (Wikimedia Commons).",
  },
  {
    date: "1976",
    sortDate: "1976-01-01",
    category: "naqshbandiyya",
    tier: "explore",
    title: "Milli Görüş Expands into Europe",
    summary:
      "Erbakan's movement begins systematically building branches among Turkish migrant workers in Western Europe.",
    background:
      "These structures persist to this day and make Milli Görüş one of the most important religious-political networks of the Turkish diaspora — its largest European branch, IGMG, is headquartered in Cologne, Germany.",
    image: "images/map-germany-europe.svg",
    imageCaption:
      "Germany in Europe. Map: TUBS, CC BY-SA 3.0 (Wikimedia Commons).",
  },
  // --- 1980: coup and synthesis ---
  {
    date: "12 September 1980",
    sortDate: "1980-09-12",
    category: "staat",
    tier: "talk",
    title: "Military Coup and the “Turkish-Islamic Synthesis”",
    summary:
      "The military stages a coup and turns the fusion of Turkish nationalism and Islam into official state ideology — to fight leftist movements. Kotku dies the same year.",
    background:
      "The military sees conservative Islam as a bulwark against communism and deliberately promotes religious education. This strategy — “Islamization from above” — would prove to be a consequential miscalculation: it strengthens precisely the Naqshbandi networks that would take over the state itself two decades later.",
    image: "images/kenan-evren-portraet.png",
    imageCaption:
      "Kenan Evren, coup leader, illustrative. Photo: Reagan Library, CC BY 3.0 (Wikimedia Commons).",
  },
  {
    date: "1982–1984",
    sortDate: "1984-01-01",
    category: "staat",
    tier: "explore",
    title: "The “Turkish-Islamic Synthesis” Becomes State Doctrine",
    summary:
      "According to the think tank Aydınlar Ocağı (Intellectuals' Hearth), the new 1982 constitution adopts about 80% of its draft. In 1984, Kafesoğlu's influential book Türk-İslam Sentezi is published posthumously.",
    background:
      "The military deliberately promotes this synthesis to weaken leftist currents — unintentionally creating the ideological resonance chamber in which Islamist parties later thrive.",
    image: "",
    imageCaption: "",
  },
  {
    date: "1983–1989",
    sortDate: "1985-01-01",
    category: "naqshbandiyya",
    tier: "talk",
    title: "Özal and ANAP: The Naqshbandiyya Goes Mainstream",
    summary:
      "Kotku's student Turgut Özal becomes Prime Minister, later President. Many Naqshbandis flow into his Motherland Party (ANAP) — religious networks, technocratic knowledge, and party politics merge openly for the first time.",
    background:
      "Özal is seen as a bridge-builder between secular and Islamic Turkey — “as comfortable in a mosque as among Western heads of state”. Under him, Naqshbandi networks gain legal access to the economy, bureaucracy, and political representation on a large scale for the first time.",
    image: "images/oezal-portraet.jpg",
    imageCaption:
      "Turgut Özal. Photo: European Communities, CC BY 4.0 (Wikimedia Commons).",
  },
  {
    date: "1999",
    sortDate: "1999-01-01",
    category: "naqshbandiyya",
    tier: "explore",
    title: "Gülen Goes Into Exile in the US",
    summary:
      "Under growing pressure over alleged infiltration of the state apparatus, Fethullah Gülen leaves Turkey — he remains in the US until his death in 2024.",
    background:
      "From there, the Hizmet movement builds a global network of schools, media, and businesses (including via the TUSKON business association).",
    image: "images/guelen-portraet.jpg",
    imageCaption:
      "Fethullah Gülen, 2016. Photo: AlphaX News, CC BY 3.0 (Wikimedia Commons).",
  },
  {
    date: "2000",
    sortDate: "2000-01-01",
    category: "naqshbandiyya",
    tier: "explore",
    title: "Kemal Kaçar's Death Splits the Süleymancı",
    summary:
      "After Kaçar's death, one part of the movement (under his grandson) supports the AKP, while the larger part under his brother sticks with parties distant from Erbakan — even the nationalist MHP in 2011.",
    background:
      "The split illustrates just how little homogeneity actually exists among Turkey's Naqshbandi networks.",
    image: "",
    imageCaption: "",
  },
  // --- 1997: setback ---
  {
    date: "28 June 1997",
    sortDate: "1997-06-28",
    category: "naqshbandiyya",
    tier: "talk",
    title: "The “Post-Modern Coup” Against Erbakan",
    summary:
      "After his Welfare Party's 1995 election victory and his appointment as Prime Minister in 1996, the National Security Council forces Erbakan to resign in 1997 through resolutions against “Islamic fundamentalism”.",
    background:
      "The ‘February 28 process’ shows that the military now sees the very synthesis of nationalism and Islam it had promoted in the 1980s as having spun out of control. The setback, however, does not end the rise of Islamist politics — only Erbakan's personal dominance over it; a new, more pragmatic generation soon forms from within his own ranks.",
    image: "images/erbakan-portraet.jpg",
    imageCaption:
      "Necmettin Erbakan. Photo: Zest, CC BY-SA 3.0 (Wikimedia Commons).",
  },
  // --- 2002: AKP ---
  {
    date: "2001–2002",
    sortDate: "2002-11-03",
    category: "naqshbandiyya",
    tier: "talk",
    title: "The AKP: Erbakan's Students Become a Governing Party",
    summary:
      "Former Erbakan associates — including Recep Tayyip Erdoğan, himself a Kotku student — found the AKP in 2001 and win the parliamentary election outright in 2002.",
    background:
      "The AKP succeeds where Erbakan failed: uniting a broad coalition of very different Naqshbandi groups (İskenderpaşa/Milli Görüş, Menzil, parts of the Süleymancı, and others) under a more pragmatic, economically liberal course. In hindsight, the 1980s ‘Turkish-Islamic Synthesis’ and the military's own education policy turn out to have been the unintended seedbed for exactly this development.",
    image: "images/erdogan-portraet.jpg",
    imageCaption:
      "Recep Tayyip Erdoğan, 2017. Public domain (Wikimedia Commons).",
  },
  {
    date: "2005",
    sortDate: "2005-01-01",
    category: "mevlevi",
    tier: "explore",
    title: "UNESCO Masterpiece Proclamation",
    summary:
      "The Sema is proclaimed one of 43 worldwide “Masterpieces of the Oral and Intangible Heritage of Humanity” — a precursor to its inscription on the Representative List in 2008.",
    background: "",
    image: "images/sema-zeremonie.jpg",
    imageCaption:
      "Whirling dervishes during the Sema, illustrative. Photo: Quinn Dombrowski, CC BY-SA 2.0 (Wikimedia Commons/Flickr).",
  },
  // --- 2008: UNESCO ---
  {
    date: "November 2008",
    sortDate: "2008-11-04",
    category: "mevlevi",
    tier: "talk",
    title: "UNESCO Honors the Sema Ceremony",
    summary:
      "Having already been proclaimed a “Masterpiece of the Oral and Intangible Heritage of Humanity” in 2005, the Sema is formally inscribed on UNESCO's Representative List of the Intangible Cultural Heritage in 2008.",
    background:
      "International recognition turns a once-banned religious practice into an officially state-promoted cultural asset of Turkey — and a building block of the “neo-Ottomanism” through which Turkey has reactivated its Ottoman heritage geopolitically and culturally since the 2000s.",
    image: "images/sema-zeremonie.jpg",
    imageCaption:
      "Whirling dervishes during the Sema, illustrative. Photo: Quinn Dombrowski, CC BY-SA 2.0 (Wikimedia Commons/Flickr).",
  },
  {
    date: "2015",
    sortDate: "2015-06-07",
    category: "naqshbandiyya",
    tier: "explore",
    title: "Menzil Businessman Becomes AKP MP",
    summary:
      "Hasan Sırat, president of the Menzil-linked business association TÜMSİAD (15,000 members), enters parliament for the AKP.",
    background:
      "Illustrates the pattern of economic-political interlocking through which Naqshbandi networks continue to shape government policy today.",
    image: "",
    imageCaption: "",
  },
  // --- 2016: break with Gülen ---
  {
    date: "15 July 2016",
    sortDate: "2016-07-15",
    category: "naqshbandiyya",
    tier: "talk",
    title: "Coup Attempt and the Break With the Gülen Movement",
    summary:
      "A failed military coup is blamed by the government on the Gülen movement (Hizmet, officially “FETÖ”) — a Naqshbandi-adjacent network that had previously cooperated closely with the AKP.",
    background:
      "The rupture shows: the Naqshbandiyya was never a single, unified bloc. Within a few decades, a former AKP ally becomes its bitterest intra-Islamist opponent — a pattern that continues to this day (the estrangement of Milli Görüş, the 2018/2024 split-off of the New Welfare Party).",
    image: "images/coup-attempt-2016.jpg",
    imageCaption:
      "Tanks during the 2016 coup attempt. Photo: Pivox, CC BY-SA 4.0 (Wikimedia Commons).",
  },
  {
    date: "2018 / 2024",
    sortDate: "2024-03-01",
    category: "naqshbandiyya",
    tier: "explore",
    title: "Fatih Erbakan and the New Welfare Party",
    summary:
      "Necmettin Erbakan's son Fatih founds the “New Welfare Party” (Yeniden Refah) in 2018. Over disputes such as relations with Israel and family law, the party leaves its electoral alliance with the AKP in 2024.",
    background:
      "Another example of the ongoing fragmentation of the Naqshbandi-aligned party landscape despite decades of AKP dominance.",
    image: "",
    imageCaption: "",
  },
  {
    date: "10 July 2020",
    sortDate: "2020-07-10",
    category: "staat",
    tier: "explore",
    title: "Hagia Sophia Becomes a Mosque Again",
    summary:
      "After roughly 86 years as a museum, Erdoğan reopens Hagia Sophia for Islamic prayer — a symbolic step meant to win back disappointed conservative voters.",
    background: "",
    image: "images/hagia-sophia.jpg",
    imageCaption:
      "Hagia Sophia, Istanbul. Photo: Alvesgaspar, CC BY-SA 4.0 (Wikimedia Commons).",
  },
  {
    date: "2022 / 2024",
    sortDate: "2022-01-01",
    category: "naqshbandiyya",
    tier: "explore",
    title: "Leadership Change at the İsmailağa Community",
    summary:
      "Mahmut Ustaosmanoğlu, long-time head of the İsmailağa community, dies in 2022; his successor Hasan Kılıç Efendi dies as early as 2024. Erdoğan attends both funerals.",
    background:
      "The president's demonstrative presence underscores how important ties to conservative Naqshbandi communities remain for the AKP, even decades after its founding.",
    image: "images/map-istanbul.svg",
    imageCaption:
      "Istanbul Province, Turkey. Map: TUBS, CC BY-SA 3.0 (Wikimedia Commons).",
  },
  // --- Present: Mevlevi between authenticity and market ---
  {
    date: "Present day",
    sortDate: "2024-06-01",
    category: "mevlevi",
    tier: "talk",
    title: "Between Authenticity and the Tourism Market",
    summary:
      "Because numerous commercial operators sell Sema shows without Qur'anic recitation as tourist spectacles, the Çelebi family — Rumi's direct descendants — has created a digital seal, the “Mevlevi Ring”, to certify genuine, authorized websites.",
    background:
      "Today's 33rd head of the order in direct hereditary line, Faruk Hemdem Çelebi, faces a balancing act: protecting the Sema as a religious practice from dilution without losing the touristic visibility from which the order benefits economically and culturally. Online campaigns such as the magazine Semazen publicly call out “fake orders”, but scholars (Sultanova & Rancier) have documented that touristic Sema performances are often simplified for international audiences — for instance by dropping the Qur'anic recitation — and the order's imagery has spread far beyond its control into a wider souvenir market of Sema-themed sweets, clothing, and jewelry.",
    image: "images/sema-souvenirs.jpg",
    imageCaption: "Whirling-dervish figurines among tourist souvenirs, Turkey.",
  },
];
