// Visual concept pieces paired with assets/images/*.webp and the showreel.
const projects = [
  {
    id: "last-light",
    title: "Last Light",
    format: "AI-hybrid film",
    categories: ["hybrid"],
    alt: "An astronaut looking up through a visor lit by an eclipse",
    detailImage: "eclipse",
    detailAlt: "A lone astronaut on a volcanic ridge facing an eclipse",
    idea: "An astronaut has one last chance to send a message home before the sun disappears. The entire story rests on a face, a breath and a few seconds of light.",
    film: "Shoot the performance through a practical visor, then build the volcanic landscape and the eclipse around its reflections.",
    digital: "Open a vertical teaser on the astronaut’s eye. Save the wide landscape for the full film and compare how long viewers stay for the reveal."
  },
  {
    id: "river-at-dawn",
    title: "River at Dawn",
    format: "Documentary",
    categories: ["documentary"],
    alt: "A fisherman casting a wide net from a wooden boat on the Ganges at dawn",
    detailImage: "river-detail",
    detailAlt: "Hands drawing a fishing net out of the river at sunrise",
    idea: "Before the city wakes up, a fisherman rows out onto the Ganges. One morning on the water tells the story of a craft passed down through a family.",
    film: "Follow the hands that mend the net and the rhythm of the first cast. Let the fisherman’s account and the sounds of the river carry the edit.",
    digital: "Build a YouTube release around the full story, with short subtitled portraits and a photo essay for social channels."
  },
  {
    id: "liquid-gold",
    title: "Liquid Gold",
    format: "Brand campaign",
    categories: ["campaign", "short"],
    alt: "A golden fragrance bottle surrounded by glowing droplets of water",
    detailImage: "gold-detail",
    detailAlt: "Golden light and bubbles refracting inside a glass perfume bottle",
    idea: "How do you convey a scent on a screen? A fragrance launch uses the warmth of amber light, the weight of glass and the sound of one falling drop.",
    film: "Film the bottle with a moving light and a high-speed macro lens. Cut from abstract reflections to a clear product reveal.",
    digital: "Pair a short product film with a fragrance landing page. Compare product-first and mood-first ads using purchases and add-to-cart events."
  },
  {
    id: "night-shift",
    title: "Night Shift",
    format: "Short video",
    categories: ["short"],
    alt: "A motorcyclist in a red jacket riding through neon light at night",
    detailImage: "tunnel",
    detailAlt: "Red and blue light trails behind a motorcyclist in a tunnel",
    idea: "A rider crosses the city between the last train and the first light of day. Reflections in a helmet link a series of streets in a continuous loop.",
    film: "Match the motion of passing lights across close-ups of the visor, the bike and the road. End the cut on the same light that opens it.",
    digital: "Release a vertical loop for Reels and Shorts. Test a close-up against a wide opener and use replays and completion rates to choose the next edit."
  },
  {
    id: "other-worlds",
    title: "Other Worlds",
    format: "AI-hybrid short",
    categories: ["hybrid", "short"],
    alt: "A dancer in cobalt fabric suspended above a salt flat beneath a pink moon",
    idea: "A dancer takes a single leap. Every sweep of blue fabric draws a new horizon across the salt flats until a second moon appears.",
    film: "Choreograph a real performance in the studio. Carry the fabric’s movement into AI-assisted skies and reflective landscapes.",
    digital: "Pair the finished short with a rehearsal comparison. Show each stage in a carousel and invite viewers to watch the complete performance."
  },
  {
    id: "first-stride",
    title: "First Stride",
    format: "Digital campaign",
    categories: ["campaign"],
    alt: "A runner in a yellow jacket vaulting over the camera in a city",
    idea: "A sportswear launch follows the hardest part of a morning run, the decision to leave the house. A single footfall takes the runner from the doorstep into the city.",
    film: "Frame the shoe from pavement level. Cut the same stride across several locations and produce short variations for different screen sizes.",
    digital: "Connect social video and search ads to the product page. Track visits, size selections and orders to see which story brings runners to checkout."
  }
];

// RatnAgam Talkies productions, docudramas, micro-dramas, commercials, music video and books.
// Kept strictly separate from DigiRitual client work and web builds.
const releasedProjects = [
  // Films, Documentaries, Web Series & Music Video
  {
    id: "woh-khaas",
    title: "Woh Khaas",
    category: "cinema",
    meta: "2021 · Short Film · Agam Anand (Producer, Director & Actor)",
    posterImage: "assets/images/gold-detail.webp",
    posterKicker: "9M+ VIEWS · 6 OTT PLATFORMS",
    description: "India’s first dual-audio short film: a businessman takes a day away from his office and meets a stranger, turning a small act of rebellion into an unlikely romance. Screenplay and lead role opposite Shambhavi Singh.",
    tags: ["9M+ views", "6 OTT platforms", "Paus Premieres UK", "Meihodo Award US"],
    links: [
      { label: "Watch Woh Khaas", url: "https://linktr.ee/wohkhaas" }
    ]
  },
  {
    id: "populess",
    title: "Populess",
    category: "cinema",
    meta: "July 2021 · Television · Agam Anand (Writer & Producer)",
    posterImage: "assets/images/on-set.webp",
    posterKicker: "MTV PREMIERE · JULY 2021",
    description: "Short film written and produced by Agam Anand, premiering nationally on MTV in July 2021.",
    tags: ["MTV Premiere", "Writer & Producer"],
    links: []
  },
  {
    id: "in-pursuit-of-happy-being",
    title: "In Pursuit of Happy Being",
    category: "cinema",
    meta: "English Documentary · Director",
    previewImage: "assets/previews/projects/in-pursuit-of-happy-being.jpg",
    embedUrl: "https://www.youtube.com/embed/7He7YGRfomQ?autoplay=1",
    description: "Documentary film celebrating a decade of Trinity Global School in Patna, capturing the people, culture, and stories shaping ten years on campus.",
    tags: ["Documentary", "Patna", "YouTube"],
    links: [
      { label: "Watch Documentary", url: "https://youtu.be/7He7YGRfomQ?si=fcYlh2eIpgrhC6K4" }
    ]
  },
  {
    id: "a-day-turns-daark",
    title: "Web Series — Production & Direction",
    category: "cinema",
    meta: "Web Series · Production Manager & Assistant Director",
    previewImage: "assets/previews/projects/a-day-turns-daark.jpg",
    description: "Hindi drama series (A Day Turns Daark — Episode 1) on Pocket Films following Nitin, whose medical ambitions and life are reshaped after a tragic mistake.",
    tags: ["Pocket Films", "Web Series"],
    links: [
      { label: "Watch Episode 1", url: "https://youtu.be/2TqATymp0Y4?si=COhQvmG2CBRhWzn1" }
    ]
  },
  {
    id: "bolo-naa-recreation",
    title: "Bolo Naa Recreation (12th Fail Cover)",
    category: "cinema",
    meta: "Music Video · Agam Anand & Catherine Blen",
    previewImage: "assets/previews/projects/bolo-naa.jpg",
    embedUrl: "https://www.youtube.com/embed/ItloJRFPaUA?autoplay=1",
    description: "Music video recreation of Bolo Naa from 12th Fail featuring Agam Anand and Catherine Blen, produced for digital streaming.",
    tags: ["Music Video", "YouTube"],
    links: [
      { label: "Watch Music Video", url: "https://youtu.be/ItloJRFPaUA" }
    ]
  },
  {
    id: "selected-productions",
    title: "Selected Productions Archive",
    category: "cinema",
    meta: "RatnAgam Talkies · Showcase Drive Folder",
    previewImage: "assets/previews/projects/selected-productions.webp",
    description: "Master Google Drive showcase housing RatnAgam Talkies’ AGAM AI Cinematic Film alongside dedicated Advertisement, AI Micro-Drama, Motion Graphics, and UGC Advertisement reels.",
    tags: ["Production Reel", "Drive Archive"],
    links: [
      { label: "Open Production Folder", url: "https://drive.google.com/drive/folders/1c0AgJgZNzBxtfk0mLlA7Zd3onWraXxyq?usp=sharing" }
    ]
  },

  // Non-Fiction Docudramas (Jatin Baranwal & Guru App)
  {
    id: "docudrama-guru-app",
    title: "DocuDrama — Guru App",
    category: "docudrama",
    meta: "Non-Fiction Series · Guru App Showcase Folder",
    previewImage: "assets/previews/projects/docudrama-guru-app.webp",
    description: "Collection of 9 vertical non-fiction docudrama episodes created for Guru App covering real-world finance, true crime, and historical stories.",
    tags: ["Guru App", "9 Docudramas", "Drive Folder"],
    links: [
      { label: "Open Guru App Folder", url: "https://drive.google.com/drive/folders/1d0ugwv5eDn9Th0SDcU92rlrN1CTJGCbE?usp=sharing" }
    ]
  },
  {
    id: "antwerp-diamond-heist",
    title: "Antwerp Diamond Heist",
    category: "docudrama",
    meta: "Non-Fiction Docudrama · Jatin Baranwal",
    previewImage: "assets/previews/projects/antwerp-diamond-heist.jpg",
    description: "15-episode vertical docudrama series recreating the 2003 Antwerp Diamond Center heist with dramatized storytelling and narrative pacing.",
    tags: ["15 Episodes", "Jatin Baranwal", "True Crime"],
    links: [
      { label: "Open Episodes Folder", url: "https://drive.google.com/drive/folders/1RjQk0NAkVsAQk7R9UhZPEVjai8RDmWYv?usp=sharing" }
    ]
  },
  {
    id: "cash-van-robbery",
    title: "Cash Van Robbery",
    category: "docudrama",
    meta: "Non-Fiction Docudrama · Jatin Baranwal",
    previewImage: "assets/previews/projects/cash-van-robbery.webp",
    description: "16-episode true-crime docudrama series structured for mobile vertical viewing.",
    tags: ["16 Episodes", "Jatin Baranwal", "Crime Docudrama"],
    links: [
      { label: "Open Episodes Folder", url: "https://drive.google.com/drive/folders/1ABsRSmztQqs4aOo1gx3KOGseMKGH1M-4?usp=sharing" }
    ]
  },
  {
    id: "bihar-cauliflower",
    title: "Bihar Cauliflower",
    category: "docudrama",
    meta: "Non-Fiction Docudrama · Jatin Baranwal",
    previewImage: "assets/previews/projects/bihar-cauliflower.webp",
    description: "15-episode regional investigative docudrama series directed for mobile-first audiences.",
    tags: ["15 Episodes", "Jatin Baranwal", "Regional Story"],
    links: [
      { label: "Open Episodes Folder", url: "https://drive.google.com/drive/folders/1Q0OKm0GSXrQOwOadMZHr71RFdeB_iU2b?usp=sharing" }
    ]
  },
  {
    id: "captain-tushar",
    title: "Captain Tushar",
    category: "docudrama",
    meta: "Non-Fiction Docudrama · Jatin Baranwal",
    previewImage: "assets/previews/projects/captain-tushar.webp",
    description: "15-episode biographical docudrama chronicling courage, leadership, and real events.",
    tags: ["15 Episodes", "Jatin Baranwal", "Biographical"],
    links: [
      { label: "Open Episodes Folder", url: "https://drive.google.com/drive/folders/1sTwkgjLcuYPE81c9jgC_MwJT6nfmINrG?usp=sharing" }
    ]
  },
  {
    id: "riyaz-naikoo",
    title: "Riyaz Naikoo",
    category: "docudrama",
    meta: "Non-Fiction Docudrama · Jatin Baranwal",
    previewImage: "assets/previews/projects/riyaz-naikoo.webp",
    description: "15-episode docudrama series presenting a serialized narrative reconstruction.",
    tags: ["15 Episodes", "Jatin Baranwal", "Docudrama"],
    links: [
      { label: "Open Episodes Folder", url: "https://drive.google.com/drive/folders/1k4edFW_SSCRMUh7oOejckQkgpnD-bWoq?usp=sharing" }
    ]
  },

  // Fictional & AI Micro-Dramas + Kuku FM Audio Fiction
  {
    id: "blacksmith",
    title: "Blacksmith",
    category: "micro",
    meta: "Fictional Micro-Drama · Jatin Baranwal",
    previewImage: "assets/previews/projects/blacksmith.webp",
    embedUrl: "https://drive.google.com/file/d/1-COmP_FKQUt9iSkEoBWQ__sPOFGYGbWd/preview",
    description: "Vertical AI fictional micro-drama set in a moonlit village crafted for mobile narrative streaming.",
    tags: ["Fictional Micro-Drama", "Jatin Baranwal"],
    links: [
      { label: "Open Video", url: "https://drive.google.com/file/d/1-COmP_FKQUt9iSkEoBWQ__sPOFGYGbWd/view?usp=sharing" }
    ]
  },
  {
    id: "dominic",
    title: "Dominic",
    category: "micro",
    meta: "Fictional Micro-Drama · Jatin Baranwal",
    previewImage: "assets/previews/projects/dominic.webp",
    embedUrl: "https://drive.google.com/file/d/17_UFv2R_kfwm-cYu1Hn2ok0VnWAWO2dj/preview",
    description: "Character-driven vertical fictional micro-drama directed by Jatin Baranwal.",
    tags: ["Fictional Micro-Drama", "Jatin Baranwal"],
    links: [
      { label: "Open Video", url: "https://drive.google.com/file/d/17_UFv2R_kfwm-cYu1Hn2ok0VnWAWO2dj/view?usp=sharing" }
    ]
  },
  {
    id: "the-queen-ant-gaze",
    title: "The Queen Ant Gaze",
    category: "micro",
    meta: "Fictional Micro-Drama · Jatin Baranwal",
    previewImage: "assets/previews/projects/the-queen-ant-gaze.webp",
    embedUrl: "https://drive.google.com/file/d/11SHI-aXjc05pomJKuwifUfFWLGGgTRn8/preview",
    description: "AI-assisted speculative fiction micro-drama (Powerless Against the Ant Queen's Gaze).",
    tags: ["AI Fiction", "Jatin Baranwal"],
    links: [
      { label: "Open Video", url: "https://drive.google.com/file/d/11SHI-aXjc05pomJKuwifUfFWLGGgTRn8/view?usp=sharing" }
    ]
  },
  {
    id: "the-reckoning",
    title: "The Reckoning",
    category: "micro",
    meta: "Fictional Micro-Drama · Jatin Baranwal",
    posterImage: "assets/images/eclipse.webp",
    posterKicker: "FICTIONAL MICRO-DRAMA · JATIN BARANWAL",
    embedUrl: "https://drive.google.com/file/d/1Y1NZgyaeWbpP2fLwmCW6t2Hw-WIpdY-3/preview",
    description: "Dramatic vertical short-form fiction produced by Jatin Baranwal for RatnAgam Talkies.",
    tags: ["Fictional Micro-Drama", "Jatin Baranwal"],
    links: [
      { label: "Open Video", url: "https://drive.google.com/file/d/1Y1NZgyaeWbpP2fLwmCW6t2Hw-WIpdY-3/view?usp=sharing" }
    ]
  },
  {
    id: "micro-drama-folder",
    title: "AI Micro-Drama Showcase",
    category: "micro",
    meta: "RatnAgam Talkies · Micro-Drama Drive Folder",
    previewImage: "assets/previews/projects/micro-drama-folder.webp",
    description: "Curated Drive archive of RatnAgam Talkies’ AI and live-action micro-dramas including Veerappan, Kaal Bhairav, Blacksmith, Dominic, and The Queen Ant Gaze.",
    tags: ["8 Productions", "Drive Folder"],
    links: [
      { label: "Open Micro-Drama Folder", url: "https://drive.google.com/drive/folders/1VWEQpgvzfXQc3R_c2uYOickT0DVYHbXm" }
    ]
  },
  {
    id: "duniya-ki-sabse-badi-heist",
    title: "Duniya Ki Sabse Badi Heist",
    category: "micro",
    meta: "Kuku FM / Kuku TV · Agam Anand",
    previewImage: "assets/previews/projects/duniya-ki-sabse-badi-heist.webp",
    description: "Hindi vertical micro-drama in 2-minute episodes dramatizing the 2003 Antwerp Diamond Heist in Belgium.",
    tags: ["Kuku TV", "2-Min Episodes", "Hindi"],
    links: [
      { label: "Watch on Kuku TV", url: "https://links.kukufm.com/2sYzUh" }
    ]
  },
  {
    id: "raaton-raat-atm-saaf",
    title: "Raaton-Raat ATM Saaf",
    category: "micro",
    meta: "Kuku FM / Kuku TV · Agam Anand",
    previewImage: "assets/previews/projects/raaton-raat-atm-saaf.webp",
    description: "True-crime vertical series on Kuku TV depicting the Hyderabad ATM heist.",
    tags: ["Kuku TV", "Crime Series"],
    links: [
      { label: "Watch on Kuku TV", url: "https://links.kukufm.com/CDC3Lc" }
    ]
  },
  {
    id: "gangster-manya-surve",
    title: "Gangster Manya Surve: Pen Se Pistol Tak",
    category: "micro",
    meta: "Kuku FM / Kuku TV · Agam Anand",
    previewImage: "assets/previews/projects/gangster-manya-surve.webp",
    description: "Serialized crime micro-drama streaming on Kuku TV.",
    tags: ["Kuku TV", "Crime Series"],
    links: [
      { label: "Watch on Kuku TV", url: "https://links.kukufm.com/2fSAUw" }
    ]
  },
  {
    id: "sivlinga-jalarpana",
    title: "Shivlinga Jalarpana Ke Sahi Niyam",
    category: "micro",
    meta: "Kuku FM / Kuku TV · Agam Anand",
    previewImage: "assets/previews/projects/sivlinga-jalarpana.webp",
    description: "Mythology micro-series streaming across episodes on Kuku TV.",
    tags: ["Kuku TV", "Mythology"],
    links: [
      { label: "Watch on Kuku TV", url: "https://links.kukufm.com/gqqYad" }
    ]
  },
  {
    id: "ye-loot-kaise-possible-hui",
    title: "Ye Loot Kaise Possible Hui?",
    category: "micro",
    meta: "Kuku FM / Kuku TV · Agam Anand",
    previewImage: "assets/previews/projects/ye-loot-kaise-possible-hui.webp",
    description: "Hindi vertical micro-drama in 2-minute episodes based on the Chennai bank locker heist.",
    tags: ["Kuku TV", "2-Min Episodes", "Hindi"],
    links: [
      { label: "Watch on Kuku TV", url: "https://links.kukufm.com/LUpkT5" }
    ]
  },
  {
    id: "vettaikaara-veerappan",
    title: "Vettaikaara Veerappan",
    category: "micro",
    meta: "Kuku FM / Kuku TV · Agam Anand",
    previewImage: "assets/previews/projects/vettaikaara-veerappan.webp",
    description: "Tamil vertical micro-drama series in 2-minute episodes streaming on Kuku TV.",
    tags: ["Kuku TV", "2-Min Episodes", "Tamil"],
    links: [
      { label: "Watch on Kuku TV", url: "https://links.kukufm.com/zRqSeU" }
    ]
  },
  {
    id: "kukufm-audio-series",
    title: "Luke’s Redemption & The Dark Moon",
    category: "micro",
    meta: "Kuku FM · Audio Fiction (700+ Episodes)",
    posterImage: "assets/images/river-detail.webp",
    posterKicker: "700+ AUDIO EPISODES WRITTEN",
    description: "Over 700 serialized audio episodes written for Kuku FM, including 425+ episodes of Luke’s Redemption and the opening 10 world-building episodes of The Dark Moon.",
    tags: ["700+ Episodes", "Audio Drama"],
    links: []
  },

  // Commercials, PSAs, AI UGC Advertisements & Motion Graphics
  {
    id: "vanix-e-charger",
    title: "Advertisement Film — Vanix E-Charger",
    category: "commercial",
    meta: "Commercial · EV Brand Film",
    previewImage: "assets/previews/projects/vanix-e-charger.webp",
    embedUrl: "https://drive.google.com/file/d/1P-CHpZqXn6S2bBci90MhtSezzxni-uX6/preview",
    description: "Commercial advertisement film highlighting electric mobility and clean EV charging infrastructure.",
    tags: ["Ad Film", "EV & Tech"],
    links: [
      { label: "Open Video", url: "https://drive.google.com/file/d/1P-CHpZqXn6S2bBci90MhtSezzxni-uX6/view?usp=sharing" }
    ]
  },
  {
    id: "road-safety-psa",
    title: "Road Safety PSA",
    category: "commercial",
    meta: "Public Service Ad · Director & Writer",
    previewImage: "assets/previews/projects/road-safety-psa.jpg",
    embedUrl: "https://www.youtube.com/embed/G2yQgIZuvcg?autoplay=1",
    description: "Public service message written and directed by Agam Anand under RatnAgam Talkies promoting responsible driving and road safety.",
    tags: ["Public Service", "YouTube Shorts"],
    links: [
      { label: "Watch PSA", url: "https://youtube.com/shorts/G2yQgIZuvcg?si=irMJzTO3C27RpdFT" }
    ]
  },
  {
    id: "huda-beauty-ai",
    title: "Huda Beauty — AI Commercial",
    category: "commercial",
    meta: "Commercial · AI Advertising",
    previewImage: "assets/previews/projects/huda-beauty-ai.webp",
    embedUrl: "https://drive.google.com/file/d/1EsgpfquX5gfAW64Krb_R6LPv--zGWB46/preview",
    description: "AI-assisted beauty commercial showcasing stylized macro product framing and campaign-ready pacing.",
    tags: ["AI Commercial", "Beauty"],
    links: [
      { label: "Open Video", url: "https://drive.google.com/file/d/1EsgpfquX5gfAW64Krb_R6LPv--zGWB46/view?usp=drivesdk" }
    ]
  },
  {
    id: "gucci-ad",
    title: "Gucci — Brand Commercial",
    category: "commercial",
    meta: "Commercial · Brand Direction",
    previewImage: "assets/previews/projects/gucci-ad.jpg",
    embedUrl: "https://drive.google.com/file/d/1waSe76WRLwU7V_qxXO_P14GzwWD0SQgd/preview",
    description: "Luxury fashion commercial piece directed for high-contrast editorial impact across social and digital placements.",
    tags: ["Brand Commercial", "Fashion"],
    links: [
      { label: "Open Video", url: "https://drive.google.com/file/d/1waSe76WRLwU7V_qxXO_P14GzwWD0SQgd/view?usp=drivesdk" }
    ]
  },
  {
    id: "orka-headphones",
    title: "Orka Headphones — Commercial",
    category: "commercial",
    meta: "Commercial · Product Film",
    previewImage: "assets/previews/projects/orka-headphones.webp",
    embedUrl: "https://drive.google.com/file/d/1L_U_mRk1ZTYZXcpGELFndjDsUdcwzC20/preview",
    description: "Consumer-tech product spot built around rhythmic motion, lighting reflections, and clean product reveals.",
    tags: ["1080p Commercial", "Audio Tech"],
    links: [
      { label: "Open Video", url: "https://drive.google.com/file/d/1L_U_mRk1ZTYZXcpGELFndjDsUdcwzC20/view?usp=drivesdk" }
    ]
  },
  {
    id: "adobe-ad",
    title: "Adobe — Brand Commercial",
    category: "commercial",
    meta: "Commercial · Creative Direction",
    previewImage: "assets/previews/projects/adobe-ad.webp",
    embedUrl: "https://drive.google.com/file/d/1SyuWAEydyPxGBOzQy4JL-GFbONRGnDUF/preview",
    description: "Commercial spot blending live-action and AI-assisted visual storytelling for creative software audiences.",
    tags: ["Brand Film", "Creative Tech"],
    links: [
      { label: "Open Video", url: "https://drive.google.com/file/d/1SyuWAEydyPxGBOzQy4JL-GFbONRGnDUF/view?usp=drivesdk" }
    ]
  },
  {
    id: "liberty-tax",
    title: "Liberty Tax — AI UGC Advertisement",
    category: "commercial",
    meta: "AI UGC Advertisement · Finance",
    previewImage: "assets/previews/projects/liberty-tax.webp",
    embedUrl: "https://drive.google.com/file/d/1U3hu8mALOis661pvkyv6MFxPGUo2zsFf/preview",
    description: "AI UGC-style performance ad film built for direct-response tax and financial service campaigns.",
    tags: ["AI UGC", "Performance Ad"],
    links: [
      { label: "Open Video", url: "https://drive.google.com/file/d/1U3hu8mALOis661pvkyv6MFxPGUo2zsFf/view?usp=sharing" }
    ]
  },
  {
    id: "bm-electrical",
    title: "B&M Electrical — AI UGC Advertisement",
    category: "commercial",
    meta: "AI UGC Advertisement · Services",
    previewImage: "assets/previews/projects/bm-electrical.webp",
    embedUrl: "https://drive.google.com/file/d/1kGsf7Akr4k1FxqLRFKuLKRsb9552aq-U/preview",
    description: "AI UGC commercial designed for local electrical services lead generation.",
    tags: ["AI UGC", "Lead Gen Ad"],
    links: [
      { label: "Open Video", url: "https://drive.google.com/file/d/1kGsf7Akr4k1FxqLRFKuLKRsb9552aq-U/view?usp=sharing" }
    ]
  },
  {
    id: "lumara-viso",
    title: "Lumara Viso FaceMask — AI UGC Ad",
    category: "commercial",
    meta: "AI UGC Advertisement · Skincare",
    previewImage: "assets/previews/projects/lumara-viso.webp",
    embedUrl: "https://drive.google.com/file/d/1ikTS0QbJH7fx022dWLZ8rD98u3X1AF7p/preview",
    description: "D2C skincare UGC-format AI advertisement highlighting product benefits and creator-style hooks.",
    tags: ["AI UGC", "Skincare D2C"],
    links: [
      { label: "Open Video", url: "https://drive.google.com/file/d/1ikTS0QbJH7fx022dWLZ8rD98u3X1AF7p/view?usp=sharing" }
    ]
  },
  {
    id: "apexum-rx-serum",
    title: "Apexum RX Serum — AI UGC Ad",
    category: "commercial",
    meta: "AI UGC Advertisement · Serum Launch",
    previewImage: "assets/previews/projects/apexum-rx-serum.webp",
    embedUrl: "https://drive.google.com/file/d/1YxsenY2c7frO8zOmeUF7ISc6T2LE4EqN/preview",
    description: "AI UGC product advertisement engineered for social feeds and conversion testing.",
    tags: ["AI UGC", "Product Ad"],
    links: [
      { label: "Open Video", url: "https://drive.google.com/file/d/1YxsenY2c7frO8zOmeUF7ISc6T2LE4EqN/view?usp=sharing" }
    ]
  },
  {
    id: "advertisement-folder",
    title: "Advertisement Films Showcase",
    category: "commercial",
    meta: "RatnAgam Talkies · Commercials Drive Folder",
    previewImage: "assets/previews/projects/advertisement-folder.webp",
    description: "Complete Google Drive showcase of brand commercials, festive ad films, promotional government spots, and traffic management ads.",
    tags: ["6 Commercials", "Drive Folder"],
    links: [
      { label: "Open Advertisement Folder", url: "https://drive.google.com/drive/folders/1bUbeorrkSoqK04qHkOXs28hl0OgTz8Bn" }
    ]
  },
  {
    id: "motion-graphics-folder",
    title: "Motion Graphics Showcase",
    category: "commercial",
    meta: "RatnAgam Talkies · Motion Graphics Folder",
    previewImage: "assets/previews/projects/motion-graphics-folder.webp",
    description: "Animated motion graphics commercials, instructional reels, and 1080p explainer productions including Digikhet and Apexum RX.",
    tags: ["Motion Graphics", "Drive Folder"],
    links: [
      { label: "Open Motion Graphics Folder", url: "https://drive.google.com/drive/folders/1AKR1bSMIi2HlZK2Fjqpqn_WIfZ9FtZqU" }
    ]
  },
  {
    id: "ugc-advertisement-folder",
    title: "UGC Advertisement Showcase",
    category: "commercial",
    meta: "RatnAgam Talkies · UGC Ads Drive Folder",
    previewImage: "assets/previews/projects/ugc-advertisement-folder.webp",
    description: "Library of AI and creator-led UGC ad creatives across skincare, jewellery, electrical services, and horizontal/vertical social cuts.",
    tags: ["5 UGC Ads", "Drive Folder"],
    links: [
      { label: "Open UGC Ads Folder", url: "https://drive.google.com/drive/folders/1XQFMzG0ZMtAl1aa9nKSB-YrOyS0ANo0E" }
    ]
  },

  // Books (Agam Anand)
  {
    id: "a-non-entity",
    title: "A Non-Entity",
    category: "books",
    meta: "2015 · Debut Novella · Agam Anand",
    previewImage: "assets/previews/projects/a-non-entity.webp",
    description: "Widely recognised as Bihar’s first contemporary English novella. Rajat Verma looks back over twelve years of his life through cricket and cinema to find what matters.",
    tags: ["Debut Novella", "Literary Fiction"],
    links: [
      { label: "View on Amazon", url: "https://www.amazon.in/Non-Entity-Contemporary-English-Fiction-ebook/dp/B0172Q0ODW?dplnkId=9943a249-5727-4d1a-b330-ac120497583a&nodl=1" }
    ]
  },
  {
    id: "the-colossal-illusion",
    title: "The Colossal Illusion",
    category: "books",
    meta: "2019 · Novel · Agam Anand",
    previewImage: "assets/previews/projects/the-colossal-illusion.webp",
    description: "An Amazon India Top 100 bestseller within 24 hours. Earned three nominations, won Best Romantic Novel at the US TCK Reader’s Choice Awards, and named 2019 Author of the Year at NE8x Lit Fest.",
    tags: ["Amazon Top 100", "TCK Award Winner", "NE8x Author of the Year"],
    links: [
      { label: "View on Amazon", url: "https://www.amazon.in/Colossal-Illusion-Agam-Anand-ebook/dp/1643248235?dplnkId=6ea339b0-1a6f-439c-aaa0-524564ad15aa&nodl=1&th=1&psc=1" },
      { label: "View on Flipkart", url: "https://www.flipkart.com/the-colossal-illusion/p/itmf85kqn4hcqzvx" }
    ]
  }
];

// Client portfolio strictly belonging to DigiRitual Pvt. Ltd. (zero RatnAgam links).
const clientWork = [
  {
    name: "Kuiklo",
    sector: "Quick Commerce",
    category: "commerce",
    logo: "assets/previews/logos/kuiklo.webp",
    campaign: {
      title: "Kuiklo Game On",
      artwork: [
        { src: "assets/previews/clients/kuiklo-game-ride.jpg", alt: "Kuiklo delivery rider on a motorcycle" },
        { src: "assets/previews/clients/kuiklo-game-guests.jpg", alt: "Groceries at the door for unexpected guests" },
        { src: "assets/previews/clients/kuiklo-game-break.jpg", alt: "Kuiklo rider taking an ice cream break" }
      ]
    },
    extraLink: { label: "Game On campaign folder", url: "https://drive.google.com/drive/folders/1Nx6XK1zF6t3P8gGofjoeSnVPCTIFEfFY" },
    services: "Meta & Google Ads, data-driven campaigns, website maintenance, SEO, and 10-minute grocery e-commerce store management.",
    websiteUrl: "https://kuiklo.com/",
    socials: [
      { label: "Instagram", url: "https://www.instagram.com/kuiklo__/" },
      { label: "Facebook", url: "https://www.facebook.com/Kuiklo-61577571444407" },
      { label: "X", url: "https://x.com/kuiklo" }
    ]
  },
  {
    name: "Chhabra Sports",
    sector: "Sports Retail",
    category: "commerce",
    logo: "assets/previews/logos/chhabra-sports.webp",
    services: "E-commerce store management, Google & social media ads, website maintenance, and SEO.",
    websiteUrl: "https://chhabrasports.com/",
    socials: [
      { label: "Instagram", url: "https://www.instagram.com/chhabrasportsagencies" }
    ]
  },
  {
    name: "Trinity Global School",
    sector: "Education",
    category: "education",
    logo: "assets/previews/logos/trinity-global-school.webp",
    previewImage: "assets/previews/clients/trinity-global-school.webp",
    services: "Website design & maintenance, digital marketing, and social media management.",
    websiteUrl: "https://www.trinityglobalschool.com/",
    socials: [
      { label: "Instagram", url: "https://www.instagram.com/tgs_patna" },
      { label: "Facebook", url: "https://www.facebook.com/trinityglobalschool" },
      { label: "YouTube", url: "https://www.youtube.com/@tgspatna" },
      { label: "X", url: "https://x.com/TGSpatna" }
    ]
  },
  {
    name: "SwasthaRaho",
    sector: "Wellness",
    category: "healthcare",
    logo: "assets/previews/logos/swastharaho.webp",
    previewImage: "assets/previews/clients/swastharaho.webp",
    services: "Website design & maintenance, logo design, SEO optimization, and Meta lead generation campaigns.",
    websiteUrl: "https://swastharaho.com/",
    socials: [
      { label: "YouTube", url: "https://www.youtube.com/@swastharaho" }
    ]
  },
  {
    name: "TGS Adarsh Vidyalaya",
    sector: "Education",
    category: "education",
    logo: "assets/previews/logos/tgs-adarsh-vidyalaya.webp",
    previewImage: "assets/previews/clients/tgs-adarsh-vidyalaya.webp",
    services: "Website design with online admission & gallery modules, social media posts, Google & Meta ads, and maintenance.",
    websiteUrl: "https://www.tgsadarshvidyalaya.com/",
    socials: [
      { label: "YouTube", url: "https://www.youtube.com/@TGSAdarshVidyalaya" }
    ]
  },
  {
    name: "Chandigarh Eye Care",
    sector: "Healthcare",
    category: "healthcare",
    logo: "assets/previews/logos/chandigarh-eye-care.webp",
    previewImage: "assets/previews/clients/chandigarh-eye-care.webp",
    services: "Website development, digital marketing, and Google & Meta patient-acquisition campaigns.",
    websiteUrl: "https://chandigarheyecare.com/"
  },
  {
    name: "Gifts & Wraps",
    sector: "Online Gifts",
    category: "commerce",
    logo: "assets/previews/logos/gifts-and-wraps.webp",
    services: "E-commerce portal setup, digital advertising, and social media management.",
    websiteUrl: "https://giftsandwraps.in/",
    socials: [
      { label: "Instagram", url: "https://www.instagram.com/giftsandwraps26/" },
      { label: "Facebook", url: "https://www.facebook.com/profile.php?id=61592352167932" }
    ]
  },
  {
    name: "Sufia Healthcare",
    sector: "Healthcare",
    category: "healthcare",
    logo: "assets/previews/logos/sufia-healthcare.webp",
    previewImage: "assets/previews/clients/sufia-healthcare.webp",
    services: "Hospital website development, brand marketing, and digital awareness campaigns.",
    websiteUrl: "https://sufiahealthcare.com/"
  },
  {
    name: "Brite Stationers",
    sector: "Retail",
    category: "commerce",
    logo: "assets/previews/logos/brite-stationers.webp",
    services: "Brand marketing and digital retail campaigns across storefronts and web catalog.",
    websiteUrl: "https://britestationers.com/",
    socials: [
      { label: "Instagram", url: "https://www.instagram.com/brite_stationers/" },
      { label: "Facebook", url: "https://www.facebook.com/bspatna/" }
    ]
  },
  {
    name: "The House Of Giftz",
    sector: "Gifts & Retail",
    category: "commerce",
    logo: "assets/previews/logos/the-house-of-giftz.webp",
    services: "Brand marketing and seasonal digital gifting campaigns."
  },
  {
    name: "AS Health Care",
    sector: "Healthcare Consulting",
    category: "healthcare",
    logo: "assets/previews/logos/as-health-care.webp",
    services: "Google Search SEO and healthcare consulting website development."
  },
  {
    name: "Tvayi",
    sector: "Lifestyle Jewellery",
    category: "commerce",
    logo: "assets/previews/logos/tvayi.webp",
    previewImage: "assets/previews/clients/tvayi.webp",
    services: "Digital marketing, performance campaigns, and social media management for demi-fine jewellery.",
    websiteUrl: "https://www.tvayi.com/",
    socials: [
      { label: "Instagram", url: "https://www.instagram.com/tvayi.in" },
      { label: "YouTube", url: "https://www.youtube.com/@Tvayi_Official" },
      { label: "Linktree", url: "https://linktr.ee/TvayiJewellary" }
    ]
  }
];

// Websites and UI builds strictly showcased on digiritual.com/website_design.
const webBuilds = [
  {
    id: "tgs-premium-layout",
    title: "Trinity Global School Portal",
    category: "School & Coaching",
    sectorGroup: "education",
    isLive: true,
    image: "assets/previews/websites/tgs-premium-layout.webp",
    description: "Classic educational website with academic course showcase, admissions details, and inquiry forms.",
    url: "https://www.trinityglobalschool.com/"
  },
  {
    id: "tgs-av-premium-layout",
    title: "TGS Adarsh Vidyalaya Portal",
    category: "School & Coaching",
    sectorGroup: "education",
    isLive: true,
    image: "assets/previews/websites/tgs-av-premium-layout.webp",
    description: "Video-focused school website featuring campus highlights, online admissions, and photo gallery.",
    url: "https://www.tgsadarshvidyalaya.com/"
  },
  {
    id: "swasth-raho-premium-layout",
    title: "SwasthaRaho Wellness Platform",
    category: "Hospital & Clinic",
    sectorGroup: "healthcare",
    isLive: true,
    image: "assets/previews/websites/swasth-raho-premium-layout.webp",
    description: "Built for dieticians and wellness coaches with appointment booking, diet plans, and consultation flows.",
    url: "https://swastharaho.com/"
  },
  {
    id: "digital-platform-premium-layout",
    title: "DigiRitual Agency Platform",
    category: "Corporate & Agency",
    sectorGroup: "corporate",
    isLive: true,
    image: "assets/previews/websites/digital-platform-premium-layout.webp",
    description: "Performance marketing and managed IT agency portal showcasing services, process, and lead capture.",
    url: "https://www.digiritual.com/"
  },
  {
    id: "eduleb-digital-portal",
    title: "Eduleb Digital Portal",
    category: "School & Coaching",
    sectorGroup: "education",
    isLive: false,
    image: "assets/previews/websites/eduleb-digital-portal.webp",
    description: "Modern education layout optimized for coaching centers, digital academies, and private tutors.",
    url: "https://digiritual.com/template-bank/eduleb/"
  },
  {
    id: "edustage-academy-layout",
    title: "EduStage Academy Layout",
    category: "School & Coaching",
    sectorGroup: "education",
    isLive: false,
    image: "assets/previews/websites/edustage-academy-layout.webp",
    description: "Interactive academy design with quick registration forms, event alerts, and student notice panels.",
    url: "https://digiritual.com/template-bank/edustage-master/"
  },
  {
    id: "gradschool-pro-template",
    title: "GradSchool Pro Template",
    category: "School & Coaching",
    sectorGroup: "education",
    isLive: false,
    image: "assets/previews/websites/gradschool-pro-template.webp",
    description: "Dynamic landing page architecture built for secondary schools and specialized training institutes.",
    url: "https://digiritual.com/template-bank/grad-school-1_0_0/"
  },
  {
    id: "scholar-university-layout",
    title: "Scholar University Layout",
    category: "School & Coaching",
    sectorGroup: "education",
    isLive: false,
    image: "assets/previews/websites/scholar-university-layout.webp",
    description: "Structured web experience for higher-education campuses, technical labs, and public schools.",
    url: "https://digiritual.com/template-bank/scholar-1_0_0/"
  },
  {
    id: "courses-master-hub",
    title: "Courses Master Hub",
    category: "School & Coaching",
    sectorGroup: "education",
    isLive: false,
    image: "assets/previews/websites/courses-master-hub.webp",
    description: "Course catalog layout tailored for skill academies and online certification training centers.",
    url: "https://www.digiritual.com/website_design"
  },
  {
    id: "healthcenter-care-hub",
    title: "HealthCenter Care Hub",
    category: "Hospital & Clinic",
    sectorGroup: "healthcare",
    isLive: false,
    image: "assets/previews/websites/healthcenter-care-hub.webp",
    description: "Multi-specialty clinic web layout designed for healthcare centers, private labs, and doctors.",
    url: "https://digiritual.com/template-bank/health-center-master/"
  },
  {
    id: "medicio-clinical-dashboard",
    title: "MediCio Clinical Dashboard",
    category: "Hospital & Clinic",
    sectorGroup: "healthcare",
    isLive: false,
    image: "assets/previews/websites/medicio-clinical-dashboard.webp",
    description: "Clean medical web interface for checkup centers, dental specialists, and patient consultations.",
    url: "https://digiritual.com/template-bank/MediCio-1_0_0/"
  },
  {
    id: "medilab-pathology-care",
    title: "MediLab Pathology & Care",
    category: "Hospital & Clinic",
    sectorGroup: "healthcare",
    isLive: false,
    image: "assets/previews/websites/medilab-pathology-care.webp",
    description: "Diagnostic and hospital interface built for pathology labs, general hospitals, and nursing care.",
    url: "https://digiritual.com/template-bank/MediLab-1_0_0/"
  },
  {
    id: "foodmart-grocery-store",
    title: "FoodMart Grocery Store",
    category: "E-Commerce",
    sectorGroup: "commerce",
    isLive: false,
    image: "assets/previews/websites/foodmart-grocery-store.webp",
    description: "E-commerce storefront architecture for digital supermarkets, organic counters, and grocery delivery.",
    url: "https://digiritual.com/template-bank/FoodMart-1_0_0/"
  },
  {
    id: "shionhouse-fashion-apparel",
    title: "ShionHouse Fashion Apparel",
    category: "E-Commerce",
    sectorGroup: "commerce",
    isLive: false,
    image: "assets/previews/websites/shionhouse-fashion-apparel.webp",
    description: "Minimalist online store catalog built for clothing brands, footwear retailers, and boutiques.",
    url: "https://digiritual.com/template-bank/shionhouse-1_0_0/"
  },
  {
    id: "salon-spa-styling-studio",
    title: "Salon-Spa Styling Studio",
    category: "Salon & Spa",
    sectorGroup: "commerce",
    isLive: false,
    image: "assets/previews/websites/salon-spa-styling-studio.webp",
    description: "Dark editorial service booking website for hair salons, grooming studios, and spa centers.",
    url: "https://digiritual.com/template-bank/barberz-master/"
  },
  {
    id: "gymlife-premium-arena",
    title: "GymLife Premium Arena",
    category: "Gym & Fitness",
    sectorGroup: "commerce",
    isLive: false,
    image: "assets/previews/websites/gymlife-premium-arena.webp",
    description: "High-energy fitness portal with class schedules, calorie charts, and personal trainer profiles.",
    url: "https://digiritual.com/template-bank/gymlife-1_0_0/"
  },
  {
    id: "manup-crossfit-studio",
    title: "ManUp CrossFit Studio",
    category: "Gym & Fitness",
    sectorGroup: "commerce",
    isLive: false,
    image: "assets/previews/websites/manup-crossfit-studio.webp",
    description: "Bold athletic design built for CrossFit boxes, strength gyms, and corporate health clubs.",
    url: "https://digiritual.com/template-bank/manup-master/"
  },
  {
    id: "allfood-multi-cuisine",
    title: "AllFood Multi-Cuisine",
    category: "Restaurant & Cafe",
    sectorGroup: "hospitality",
    isLive: false,
    image: "assets/previews/websites/allfood-multi-cuisine.webp",
    description: "Multi-cuisine hospitality website for restaurants, catering services, and delivery kitchens.",
    url: "https://digiritual.com/template-bank/allfood-master/"
  },
  {
    id: "the-royal-feast-kitchen",
    title: "The Royal Feast Kitchen",
    category: "Restaurant & Cafe",
    sectorGroup: "hospitality",
    isLive: false,
    image: "assets/previews/websites/the-royal-feast-kitchen.webp",
    description: "Menu and table-reservation website tailored for signature dining rooms and chef specials.",
    url: "https://digiritual.com/template-bank/restaurant-1_0_0/"
  },
  {
    id: "yummyred-fast-food-corner",
    title: "YummyRed Fast Food Corner",
    category: "Restaurant & Cafe",
    sectorGroup: "hospitality",
    isLive: false,
    image: "assets/previews/websites/yummyred-fast-food-corner.webp",
    description: "Vibrant quick-service food storefront built for pizzerias, bakeries, and modern cafes.",
    url: "https://digiritual.com/template-bank/yummy-red-1_0_0/"
  },
  {
    id: "marco-premium-restro",
    title: "Marco Premium Restro",
    category: "Restaurant & Cafe",
    sectorGroup: "hospitality",
    isLive: false,
    image: "assets/previews/websites/marco-premium-restro.webp",
    description: "Fine-dining digital showcase crafted for continental restaurants, lounges, and boutique hotels.",
    url: "https://digiritual.com/template-bank/marco-master/"
  },
  {
    id: "homebuilder-constructions",
    title: "HomeBuilder Constructions",
    category: "Real Estate",
    sectorGroup: "corporate",
    isLive: false,
    image: "assets/previews/websites/homebuilder-constructions.webp",
    description: "Corporate project showcase for real estate developers, architects, and infrastructure builders.",
    url: "https://digiritual.com/template-bank/homebuilder-master/"
  },
  {
    id: "elegance-property-listing",
    title: "Elegance Property Listing",
    category: "Real Estate",
    sectorGroup: "corporate",
    isLive: false,
    image: "assets/previews/websites/elegance-property-listing.webp",
    description: "Property catalog UI supporting filtered search across residential flats, plots, and rentals.",
    url: "https://www.digiritual.com/website_design"
  },
  {
    id: "apex-corporate-hub",
    title: "Apex Corporate Hub",
    category: "Corporate / Agency",
    sectorGroup: "corporate",
    isLive: false,
    image: "assets/previews/websites/apex-corporate-hub.webp",
    description: "Scalable business website framework suited for consulting practices, financial firms, and IT teams.",
    url: "https://digiritual.com/template-bank/apex-1_0_0/"
  },
  {
    id: "stayhome-community-portal",
    title: "StayHome Community Portal",
    category: "NGO & Community",
    sectorGroup: "corporate",
    isLive: false,
    image: "assets/previews/websites/stayhome-community-portal.webp",
    description: "Community and NGO portal structured for fundraising initiatives and remote learning programs.",
    url: "https://www.digiritual.com/website_design"
  },
  {
    id: "tailnews-content-platform",
    title: "TailNews Content Platform",
    category: "Blog & Media",
    sectorGroup: "corporate",
    isLive: false,
    image: "assets/previews/websites/tailnews-content-platform.webp",
    description: "Fast editorial publishing layout designed for digital news portals, magazines, and blogs.",
    url: "https://digiritual.com/template-bank/tailnews-1_0_0/"
  }
];
