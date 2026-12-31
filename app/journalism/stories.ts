export const topics = {
  reporting: "Reporting and Features",
  civics: "Civics and Politics",
  technology: "Technology and Digital Culture",
  audio: "Audio and Broadcast",
  culture: "Music and Culture",
};

export type Topic = keyof typeof topics;

export type Story = {
  title: string;
  video?: { poster: string; captions: string };
  topicLabel?: string;
  outlet: string;
  date: string;
  role: string;
  description: string;
  href: string;
  action?: string;
  photo?: { file: string; alt: string; credit: string; width: number; height: number };
};

const examiner = "International Examiner";

export const archives = [
  { outlet: "Seattle Weekly", href: "https://www.seattleweekly.com/author/user-shawn-porterseattleweekly-com/" },
  { outlet: examiner, href: "https://iexaminer.org/author/shawn-porter/" },
  { outlet: "Pure EVil MMA", href: "https://pureevilmma.wordpress.com/author/shawnsporter/" },
  { outlet: "Reverse Citizens United", href: "https://reversecitizensunited.wordpress.com/" },
];

export const stories: Record<Topic, Story[]> = {
  reporting: [
    {
      title: "Local healthcare podcast bridges systemic gaps in patient care for ANHPIAs",
      outlet: examiner, date: "April 4, 2024", role: "Reporting and interviews",
      description: "I interviewed Tessa Chu and Dr. Raj Sundar about what clinicians miss when they overlook a patient’s cultural background, and why the two started Healthcare for Humans.",
      href: "https://iexaminer.org/local-healthcare-podcast-bridges-systemic-gaps-in-patient-care-for-anhpias/",
      photo: { file: "healthcare.webp", alt: "Tessa Chu and Dr. Raj Sundar", credit: "Tessa Chu and Dr. Raj Sundar · Courtesy image", width: 1280, height: 720 },
    },
    {
      title: "Cheryl Chow Court: 50 new low income apartments become homes",
      outlet: examiner, date: "May 6, 2015", role: "Reporting and photography",
      description: "At the opening of a housing complex in Ballard, one resident described what it meant to finally have a key to his own front door.",
      href: "https://iexaminer.org/cheryl-chow-court-50-new-low-income-apartments-become-homes/",
      photo: { file: "cheryl-chow.webp", alt: "Seattle Deputy Mayor Hyeok Kim speaks at the opening of Cheryl Chow Court", credit: "Photo by Shawn Porter", width: 1140, height: 760 },
    },
    {
      title: "Mukilteo jiu-jitsu gym grows confidence through bullyproofing program",
      outlet: "Mukilteo Beacon", date: "May 5, 2015", role: "Field reporting",
      description: "Inside a class where children practice responding to bullying without hurting the other person.",
      href: "https://www.mukilteobeacon.com/stories/mukilteo-jiu-jitsu-gym-grows-confidence-through-bullyproofing-program,33170",
      action: "Read preview · Full story for subscribers",
    },
    {
      title: "Sears shuttle driver driven by jazz",
      outlet: "The Ebbtide", date: "2011 · Vol. 47, Issue 5", role: "Contributing writer",
      description: "I profiled Junior, the Shoreline Community College shuttle driver whose love of jazz took him around the world as a guitarist and singer.",
      href: "https://web.archive.org/web/20120203000630/http://shoreline.edu/ebbtide/1112/4705/fea1.html",
      action: "Read archived feature",
    },
  ],
  civics: [
    {
      title: "Two Paths and a Pitfall in the Citizens United Fight",
      outlet: "Seattle Weekly", date: "March 10, 2015", role: "Political reporting",
      description: "I spoke with Washington lawmakers and organizers about two ways to amend the Constitution and the risks of calling a convention to change campaign finance rules.",
      href: "https://www.seattleweekly.com/2015/03/10/late-last-month-campaign-finance-reform-activists-got-some-good-news-when-a-bill/",
    },
    {
      topicLabel: "Walking While Black at Cal Anderson Park",
      title: "As the Walking While Black demonstration winds down Saturday afternoon, protesters disperse",
      outlet: "Seattle Weekly", date: "Feb. 9, 2015", role: "Field reporting",
      description: "At Cal Anderson Park, demonstrators called for police accountability after the arrest of William Wingate, a veteran who used a golf club as a cane.",
      href: "https://www.seattleweekly.com/2015/02/09/as-the-walking-while-black-demonstration-winds-down-saturday-afternoon-protesters-disperse/",
    },
    {
      title: "DACA forum reaches out to Seattle Tongan community",
      outlet: examiner, date: "July 19, 2015", role: "Reporting and photography",
      description: "I covered a community forum where organizers explained how undocumented immigrants in Seattle’s Tongan community could apply for deferred action.",
      href: "https://iexaminer.org/daca-forum-reaches-out-to-seattle-tongan-community/",
    },
    {
      title: "John W. Ennis on his newly released Documentary: “Pay 2 Play”",
      outlet: "Reverse Citizens United", date: "Sept. 10, 2014", role: "Independent writer and interviewer",
      description: "After an early Seattle screening, I asked director John W. Ennis how audiences responded to his documentary about money in politics and how he planned to reach more viewers.",
      href: "https://reversecitizensunited.wordpress.com/2014/09/10/john-w-ennis-on-his-newly-released-documentary-pay-2-play/",
      action: "Read interview",
    },
  ],
  technology: [
    {
      title: "Stellar Lumens Jumps 7.3% Following IBM World Wire Announcement",
      outlet: "CryptoSlate", date: "March 20, 2019", role: "Blockchain reporting",
      description: "I tracked the market response to IBM’s announcement and explained how its payment network used Stellar to move money across borders.",
      href: "https://cryptoslate.com/stellar-lumens-jumps-7-3-following-ibm-world-wire-announcement/",
    },
    {
      topicLabel: "Legislative Explorer: Following a bill through Congress",
      title: "Last month, two University of Washington political geeks were honored by Communication",
      outlet: "Seattle Weekly", date: "Feb. 3, 2015", role: "Interview",
      description: "I asked University of Washington professor John Wilkerson how his team used data visualization to show where bills stall and how parts of one bill become law through another.",
      href: "https://www.seattleweekly.com/2015/02/03/last-month-two-university-of-washington-political-geeks-were-honored-by-communication/",
    },
    {
      title: "AI Based Metal Music Creation: DADABOTS",
      outlet: "Web3 Metal", date: "Aug. 25, 2023", role: "Independent video interview · Host",
      description: "I interviewed CJ Carr and Zack Zukowski about how they use neural networks to generate metal and what happens when a machine learns from recorded sound.",
      href: "https://www.youtube.com/watch?v=uKJQrLsXjmQ", action: "Watch interview",
    },
    {
      title: "The Evolution of Fan Communities: What Does the Future Hold?",
      outlet: "TuningIn.xyz", date: "April 2024", role: "Recurring freelance contributor",
      description: "I explained how a band’s loyalty program lets fans earn points by attending shows, streaming music and scanning tags on merchandise.",
      href: "https://peakd.com/hive-193816/@shawnsporter/the-evolution-of-fan-communities-what-does-the-future-hold-or-tuninginxyz-blog", action: "Read republication on PeakD",
    },
  ],
  audio: [
    {
      title: "2017 API Mayoral Candidates Forum",
      outlet: "Seattle · Nagomi Tea House", date: "June 22, 2017", role: "Videographer and editor",
      description: "Seattle mayoral candidates Jenny Durkan and Tiniell Cato answer the same question: How would they make housing more affordable for renters and people buying their first home?",
      href: "/assets/journalism/forum.mp4", action: "Watch excerpt · 0:52",
      video: { poster: "/assets/journalism/forum.webp", captions: "/assets/journalism/forum.vtt" },
    },
    {
      title: "GEN Monthly: Civil Rights in the 21st Century",
      outlet: "Global Engagement Network", date: "Feb. 26, 2017", role: "Producer, guest booker and cohost",
      description: "I booked guests for GEN Monthly and produced and cohosted several episodes. In this discussion, we asked panelists what civil rights meant to them and how they measured progress.",
      href: "https://www.youtube.com/watch?v=yOVZLZW5FEA", action: "Watch panel",
    },
    {
      title: "Dr. Frantz Whitfield on the 2016 presidential election",
      outlet: "Bernie2016 TV", date: "2016", role: "Producer and host",
      description: "I produced and hosted recurring broadcasts for Bernie2016 TV. In this episode, the Real News Room team and I interviewed Iowa pastor and civil rights advocate Dr. Frantz Whitfield about his support for Bernie Sanders. I shared the audio on Shawn S Portercast in 2018.",
      href: "https://open.spotify.com/episode/4RvVBwcP67jzGzuKrjQUsk", action: "Listen to the interview",
    },
  ],
  culture: [
    {
      title: "12 of the Greatest Moments from the Entire Career of Metallica",
      outlet: "Metal Shout", date: "June 10, 2025", role: "Music feature writer",
      description: "A retrospective on the records, concerts and creative choices that took Metallica from thrash metal clubs to stadiums.",
      href: "https://metalshout.com/greatest-moments-from-the-entire-career-of-metallica/",
    },
    {
      title: "The Acacia Strain’s Dichotomy of Sound: The Road to Step into the Light and Failure will Follow",
      outlet: "PeakD", date: "Feb. 28, 2024", role: "Independent music critic",
      description: "I traced the roots of the band’s two 2023 albums, from the speed of deathcore on Step into the Light to the slower pull of doom metal on Failure Will Follow.",
      href: "https://peakd.com/hive-164411/@shawnsporter/the-acacia-strains-dichotomy-of-sound-the-road-to-step-into-the-light-and-failure-will-follow", action: "Read essay",
    },
    {
      title: "World of Mixed Martial Arts 5: Game Review",
      outlet: "Pure EVil MMA", date: "May 8, 2020", role: "Game review",
      description: "I tested the fight simulator and built a fighter from scratch to see how matchmaking, personality and finances shape the experience of running an MMA promotion.",
      href: "https://pureevilmma.wordpress.com/2020/05/08/world-of-mixed-martial-arts-5-game-review/", action: "Read review",
    },
  ],
};
