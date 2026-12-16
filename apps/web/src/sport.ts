/**
 * Sport section of knowself.co.uk (Organisations → Sport).
 * Research compiled 16 December 2026 from UK independent reviews, governing-body reports,
 * player-association surveys and peer-reviewed studies. Every figure has a source below.
 * Wording is ours (paraphrased); no source text is reproduced.
 *
 * Review flags (for Drew):
 *  - "Where to get help" numbers were checked on 16 Dec 2026; the block needs clinical/safeguarding sign-off.
 *  - How-Self-helps copy describes Self Disclosure and organisation sharing, which the brief puts in Phase 2.
 */

export type ThemeId = "eating" | "abuse" | "body" | "mental" | "gambling" | "career";

export const THEMES: { id: ThemeId; name: string; icon: string }[] = [
  { id: "eating", name: "Eating and fuelling", icon: "health" },
  { id: "abuse", name: "Sexual abuse and safeguarding", icon: "disclosure" },
  { id: "body", name: "Body image and weighing", icon: "reflection" },
  { id: "mental", name: "Mental health and culture", icon: "community" },
  { id: "gambling", name: "Gambling", icon: "share" },
  { id: "career", name: "End of career", icon: "service" },
];

export type Source = { label: string; url: string };
export type Finding = { theme: ThemeId; text: string; sources: Source[] };

export type SportPage = {
  slug: "football" | "swimming" | "gymnastics" | "cycling";
  name: string;
  strap: string;
  intro: string;
  findings: Finding[];
  selfHelps: { theme: ThemeId; text: string }[];
  forOrganisations: string;
  extraHelp?: { name: string; detail: string }[];
  ambassadors?: Ambassadors;
};

export type Ambassador = { name: string; title: string; description: string; photo?: string };
export type Ambassadors = {
  intro: string;
  chair: Ambassador;
  members: Ambassador[];
  /** Hidden on the live site while set. Remove once real, consenting ambassadors are filled in. */
  pending?: string;
};

const slot = (n: number): Ambassador => ({
  name: `Ambassador ${n}`,
  title: "Title and club or organisation",
  description: "A short description of their background in football and why they support Self.",
});

const S = {
  sheldonITV: { label: "ITV News: Sheldon Review findings (2021)", url: "https://itv.com/news/2021-03-17/fa-should-have-done-more-to-keep-children-safe-from-sexual-abuse-review-finds" },
  sheldonFA: { label: "The FA: Sheldon Review", url: "https://www.thefa.com/about-football-association/sheldon-review" },
  wslEd: { label: "The42: study of women footballers in England's top two tiers (2022)", url: "https://www.the42.ie/article.php?id=5787425" },
  fifpro: { label: "FIFPRO: disordered eating in football (2024)", url: "https://fifpro.org/en/articles/2024/07/why-its-time-to-talk-about-disordered-eating-in-football" },
  ljmu: { label: "Liverpool John Moores University: carbohydrate fear and body image in elite women's football (2022)", url: "https://researchonline.ljmu.ac.uk/17248/" },
  pfaInjury: { label: "Express & Star: PFA survey on fear of injury (2024)", url: "https://www.expressandstar.com/sport/football/2024/10/10/study-finds-injury-fear-has-mental-health-impact-on-footballers/" },
  pfaBullying: { label: "Sky Sports: PFA wellbeing data on bullying (2022)", url: "https://www.skysports.com/football/news/11095/12716768/pfa-survey-reveals-serious-issues-in-football-with-bullying-reported-by-almost-10-per-cent-of-male-footballers" },
  ppfGambling: { label: "Professional Cricketers' Association: PPF research on problem gambling among professional sportsmen (2014)", url: "https://www.thepca.co.uk/?p=7930" },
  bristolGrassroots: { label: "University of Bristol: gambling problems among grassroots footballers (2025)", url: "https://www.bristol.ac.uk/news/2025/december/grassroots-football-and-gambling.html" },
  faBettingRules: { label: "Walker Morris: the FA's betting rules (Rule E8)", url: "https://walkermorris.co.uk/?p=26372" },
  plShirtBan: { label: "Yahoo Sport: Premier League ban on front-of-shirt gambling sponsors from 2026-27", url: "https://uk.sports.yahoo.com/news/premier-league-clubs-ban-gambling-112115133.html" },
  bristolAds: { label: "Front Office Sports: gambling advertising after the shirt ban (2026)", url: "https://frontofficesports.com/article/english-soccer-still-inundated-by-gambling-ads-despite-jersey-ban/" },
  ppf: { label: "State of Mind Sport: Professional Players Federation past-player survey", url: "https://stateofmindsport.org/?p=12768" },
  pfaSsas: { label: "PFA: Survivor Support Advocate Service", url: "https://www.thepfa.com/news/2021/3/17/sheldon-report-statement" },
  swimListening: { label: "Swim England: Heart of Aquatics Listening Research report (2024)", url: "https://swimswam.com/wp-content/uploads/2024/03/Swim-England-Listening-Report.pdf" },
  swimListeningNews: { label: "Enable Law: summary of the Swim England listening report (2024)", url: "https://www.enablelaw.com/news-and-insights/swim-england-apologises-for-culture-of-fear-and-abuse/" },
  sportEnglandSwim: { label: "Sport England: statement on the Heart of Aquatics report (2024)", url: "https://sportengland.org/news-and-inspiration/statement-heart-aquatics-report" },
  swimWeighing: { label: "Swim England: weighing aquatic athletes policy", url: "https://swimming.org/swimengland/weighing-aquatic-athletes-policy" },
  swimNspcc: { label: "Inside Sport: Swim England appoints NSPCC to review historical cases (2025)", url: "https://insidersport.com/2025/10/27/swim-england-announces-review-into-safeguarding/" },
  swimRixon: { label: "Leigh Day: abuse in swimming clubs (2025)", url: "https://www.leighday.co.uk/news/news/2025-news/abuse-in-swimming-clubs-exposed-in-new-bbc-documentary-the-dark-side-of-swimming-clubs" },
  swimPanorama: { label: "Bolt Burdon Kemp: BBC Panorama, The Dark Side of Swimming Clubs (2025)", url: "https://www.boltburdonkemp.co.uk/our-insights/posts/abuse-in-swimming-clubs-bringing-a-claim/" },
  whyte: { label: "UK Sport: The Whyte Review, final report (2022)", url: "https://www.uksport.gov.uk/-/media/files/resources/the-whyte-review--final-report-of-anne-whyte-qc.ashx" },
  whyteSexual: { label: "Yahoo Sport: what the Whyte Review found (2022)", url: "https://uk.sports.yahoo.com/news/seven-old-gymnast-forced-painful-174220071.html" },
  whyteWeighing: { label: "Limerick Leader / PA: welfare failings at British Gymnastics (2022)", url: "https://www.limerickleader.ie/news/sport/838473/report-lays-bare-welfare-failings-at-heart-of-british-gymnastics.html" },
  whyteInterim: { label: "Yahoo: Whyte Review interim report (2021)", url: "https://www.yahoo.com/now/review-abuse-allegations-british-gymnastics-120210965.html" },
  bgWeighing: { label: "The Conversation: British Gymnastics' rules on weighing (2023)", url: "https://theconversation.com/british-gymnastics-new-rules-on-weighing-athletes-a-sticking-plaster-solution-219418" },
  beatWhyte: { label: "Beat: response to the Whyte Review (2022)", url: "https://beateatingdisorders.org.uk/news/the-whyte-review-findings-into-mistreatment-within-gymnastics-are-extremely-shocking-says-beat" },
  cyclingReview: { label: "UK Sport: Independent Review into the Climate and Culture of the World Class Programme in British Cycling (2017)", url: "https://www.uksport.gov.uk/~/media/files/resources/cycling-independent-review-panel-report.pdf?la=en" },
  cyclingSexism: { label: "Cyclingnews: sexism allegations and the British Cycling review", url: "https://www.cyclingnews.com/news/sexism-allegations-at-british-cycling-lead-to-sweeping-changes" },
  cyclingActionPlan: { label: "road.cc: British Cycling action plan (2017)", url: "https://road.cc/?p=52095" },
  cyclingEdReview: { label: "Cycling Weekly: eating disorders in cycling (2022 scoping review)", url: "https://cyclingweekly.com/fitness/cyclists-have-swallowed-the-idea-that-lighter-is-faster-lets-talk-about-eating-disorders" },
  cyclingRedsUci: { label: "Cyclingnews: how the peloton is dealing with RED-S", url: "https://cyclingnews.com/pro-cycling/racing/making-race-weight-does-not-have-to-mean-riders-are-compromising-on-their-health-how-the-worldtour-peloton-is-finally-dealing-with-red-s/" },
  cyclingRichards: { label: "Red Bull: Evie Richards on RED-S", url: "https://www.redbull.com/gb-en/evie-richards-interview-red-s" },
  retiredReview: { label: "Manchester Metropolitan University: mental health in former elite athletes (review)", url: "https://e-space.mmu.ac.uk/637775/1/PMC11667483.pdf" },
  retiredFactors: { label: "Frontiers in Psychology: athletic retirement, sleep and mental health (2024)", url: "https://www.frontiersin.org/articles/10.3389/fpsyg.2024.1350925/full" },
  dutyOfCare: { label: "GOV.UK: Duty of Care in Sport review, Baroness Grey-Thompson (2017)", url: "https://www.gov.uk/government/publications/duty-of-care-in-sport-review" },
  bbcStateOfSport: { label: "International Journal of Sport and Exercise Psychology, citing BBC Sport's survey of 800 former athletes", url: "https://informahealthcare.com/doi/full/10.1080/1612197X.2022.2152853" },
};

export const SPORT_HUB = {
  title: "Sport",
  strap: "Healthy athletes, healthy clubs.",
  intro:
    "Sport changes lives. But independent reviews across UK sport have found the same patterns again and again: a culture of fear, too much focus on weight and body shape, harm that went unreported, and athletes left alone when their careers end. Self gives athletes a safe, private way to notice what is happening to them and to speak up early, and gives clubs and governing bodies the insight to act before harm becomes a crisis.",
  common: [
    {
      theme: "mental" as ThemeId,
      text: "Gymnastics, swimming and cycling have each had independent reviews that described a \"culture of fear\", where athletes, parents and staff felt unable to raise concerns.",
      sources: [S.whyte, S.swimListening, S.cyclingReview],
    },
    {
      theme: "body" as ThemeId,
      text: "Weighing and comments about body shape are linked to disordered eating in several sports. British Gymnastics and Swim England have both brought in policies on weighing athletes.",
      sources: [S.bgWeighing, S.swimWeighing],
    },
    {
      theme: "abuse" as ThemeId,
      text: "Reviews in football, gymnastics and swimming found harm that went unreported or unchallenged for years, with people afraid of what would happen if they spoke up.",
      sources: [S.sheldonITV, S.whyte, S.swimListeningNews],
    },
    {
      theme: "career" as ThemeId,
      text: "In a UK survey of around 800 former professional players, more than half said they had worried about their mental and emotional wellbeing since retiring, and only around 4 in 10 of them sought help.",
      sources: [S.ppf],
    },
  ],
  duty: "The UK's Duty of Care in Sport review named leaving the sport, safeguarding and mental welfare among the areas where sport must look after people better.",
  dutySource: S.dutyOfCare,
};

export const SPORTS: SportPage[] = [
  {
    slug: "football",
    name: "Football",
    strap: "From academy to retirement, in the women's and men's game, on and off the pitch.",
    intro:
      "Football is the UK's biggest sport, with millions of players from grassroots and academies to the professional game. Its reach means that when harm happens, it affects a great many people.",
    findings: [
      {
        theme: "abuse",
        text: "The independent Sheldon Review, commissioned by the FA and published in 2021, looked at non-recent child sexual abuse in football between 1970 and 2005. It identified at least 240 suspects and 692 survivors, and said the true number is likely to be higher because most abuse was never reported. It found the FA did not do enough to keep children safe between 1995 and 2000.",
        sources: [S.sheldonITV, S.sheldonFA],
      },
      {
        theme: "eating",
        text: "The first study of mental health among women footballers in England's top two tiers found that 36% of the 115 players surveyed showed symptoms of an eating disorder. A FIFPRO study found that one in five women's players experienced disordered eating over a 12-month period.",
        sources: [S.wslEd, S.fifpro],
      },
      {
        theme: "body",
        text: "Research with elite women players in England describes \"carbohydrate fear\", skinfold targets and worries about weight gain affecting how players see their bodies. Players have spoken publicly about fearing being put in a \"fat club\" if they missed body-fat targets.",
        sources: [S.ljmu, S.wslEd],
      },
      {
        theme: "mental",
        text: "In a 2024 PFA survey of more than 1,000 members, 68% said fear of injury had a major impact on their wellbeing. Almost 10% of Premier League and EFL players surveyed by the PFA said they had been bullied during their careers.",
        sources: [S.pfaInjury, S.pfaBullying],
      },
      {
        theme: "gambling",
        text: "Research for the Professional Players Federation found that 6.1% of professional footballers and cricketers would be classed as problem gamblers, compared with 1.9% of young men in the general population. Rates were highest among lower-paid players, and only a quarter had received any education on safer gambling. The risk reaches the grassroots game too: a 2025 University of Bristol study found 13% of adult grassroots footballers met the threshold for problem gambling, five times the general population rate, and 22% of the 11 to 15-year-old players surveyed had gambled in the past month. FA rules ban players from betting on any football, anywhere in the world, and several professional players have been sanctioned in recent years, in some cases where a gambling addiction was recognised. Premier League clubs removed gambling sponsors from the front of their shirts from the 2026-27 season, but gambling brands remain highly visible around the game.",
        sources: [S.ppfGambling, S.bristolGrassroots, S.faBettingRules, S.plShirtBan, S.bristolAds],
      },
      {
        theme: "career",
        text: "In a Professional Players Federation survey of around 800 former footballers, rugby players and cricketers, 54% had worried about their mental and emotional wellbeing since retiring, only around 4 in 10 of those sought help, and 52% had financial difficulties in the five years after they stopped playing.",
        sources: [S.ppf],
      },
    ],
    selfHelps: [
      { theme: "abuse", text: "Self Disclosure lets a player, parent or member of staff record what happened, when and where, in their own words, and choose if and when to share it with their club, the FA or another organisation. Keeping a dated record early makes it easier to speak up later." },
      { theme: "eating", text: "Self Reflection captures how training, food and comments made you feel in a few taps. Self has no calorie counting and no weight tracking." },
      { theme: "body", text: "Self Health shows patterns over time, for example how mood dips around certain sessions or conversations, so players can see what is affecting them and talk about it." },
      { theme: "mental", text: "Self Community connects players with others who understand, with Self ambassadors keeping conversations safe. Self Service helps players find qualified specialists." },
      { theme: "gambling", text: "Self Reflection and Self Health help players notice their own patterns, such as betting more after a defeat, a dropped place or an injury, before habits become harmful. Self Service connects players with specialist gambling support, and Self Community offers support from people who understand the pressures of the game, from the academy to the dressing room." },
      { theme: "career", text: "Self supports life after football: the Return app for coming back after time away, and applets on our roadmap such as My Career, My Purpose and My Loss for building an identity beyond the game." },
    ],
    ambassadors: {
      intro: "Our football ambassadors bring lived experience of the game, from the academy to the boardroom. They help keep Self Community safe and make sure Self works for players.",
      chair: {
        name: "Chair Ambassador",
        title: "Title and club or organisation",
        description: "A short description of their background in football, and their role leading the ambassador group.",
      },
      members: [1, 2, 3, 4, 5, 6, 7, 8].map(slot),
      pending: "Placeholder profiles: add each ambassador's name, title, description and photo, with their agreement to be listed.",
    },
    extraHelp: [{ name: "National Gambling Helpline", detail: "0808 8020 133, free, 24 hours a day (GamCare)." }],
    forOrganisations:
      "Clubs, academies, leagues and player associations can use EnSuite to understand their culture through anonymous, combined insight from the people inside it, and to give players a safe route to speak up that is independent of the coaching team.",
  },
  {
    slug: "swimming",
    name: "Swimming",
    strap: "Long hours, early starts and young athletes.",
    intro:
      "Swimmers often train for many hours a week from a young age, in environments where coaches and clubs hold a lot of influence over their lives. That makes speaking up hard.",
    findings: [
      {
        theme: "mental",
        text: "Swim England's independent listening research, published in 2024, heard from more than 1,000 swimmers, coaches, parents and volunteers and more than 3,500 survey responses. It described a culture of fear in some clubs, with bullying and aggressive coaching often going unchallenged and swimmers afraid to speak up. Sport England said the report detailed abuse, racism, bullying and poor culture in the sport.",
        sources: [S.swimListening, S.swimListeningNews, S.sportEnglandSwim],
      },
      {
        theme: "body",
        text: "Swimmers, including Olympians, have described fat-shaming and a focus on weight that led to disordered eating. In 2025 BBC Panorama heard from 12 former swimmers about bullying, a toxic training environment and a controlling food culture at one club, and reported that a 2012 investigation's recommendations had not been acted on by the governing body.",
        sources: [S.swimPanorama, S.swimListeningNews],
      },
      {
        theme: "eating",
        text: "Swim England has turned its guidance on weighing athletes into formal policy, recognising the harm that weighing can do to young swimmers.",
        sources: [S.swimWeighing],
      },
      {
        theme: "abuse",
        text: "Swimming has a history of coaches convicted of sexually abusing children, including a former coach convicted in 2022 on 25 charges. In 2025 Swim England appointed the NSPCC to review historical safeguarding cases it handled between 2003 and 2022.",
        sources: [S.swimRixon, S.swimNspcc],
      },
      {
        theme: "career",
        text: "Research on former elite athletes finds anxiety and depression are the most common mental health conditions after retirement. Athletes who retire unexpectedly or whose identity is built around their sport are most at risk.",
        sources: [S.retiredReview, S.retiredFactors],
      },
    ],
    selfHelps: [
      { theme: "mental", text: "Self Reflection gives swimmers a private place to capture how sessions, coaches and competitions make them feel, so worries can be noticed early instead of building up in silence." },
      { theme: "body", text: "Self Health shows patterns over time, helping swimmers and their families see when training or comments are affecting wellbeing." },
      { theme: "eating", text: "Self has no calorie counting and no weight tracking. Self Service helps swimmers find qualified specialists, such as eating disorder and sports nutrition professionals." },
      { theme: "abuse", text: "Self Disclosure lets swimmers and parents record concerns as they happen and choose if and when to share them with their club or governing body, independent of the coaching team." },
      { theme: "career", text: "Self Community and applets on our roadmap such as My Purpose help swimmers build a life and identity beyond the pool." },
    ],
    forOrganisations:
      "Clubs and governing bodies can use EnSuite to hear from swimmers and parents safely, see warning signs across a club or region, and show that welfare and culture are improving.",
  },
  {
    slug: "gymnastics",
    name: "Gymnastics",
    strap: "Young athletes, intense training and a focus on how bodies look.",
    intro:
      "Gymnasts often begin serious training as young children, in a sport judged partly on appearance. The Whyte Review showed how this can go badly wrong.",
    findings: [
      {
        theme: "mental",
        text: "The Whyte Review, commissioned by Sport England and UK Sport and published in 2022, received more than 400 submissions. More than half described emotional abuse and more than 40% described physical abuse. It found these issues were systemic and that the governing body had failed to put gymnasts' welfare first.",
        sources: [S.whyte, S.whyteSexual],
      },
      {
        theme: "body",
        text: "The review found British Gymnastics knew that repeated weighing was poor practice, and that gymnasts, especially girls and young women, were at risk of eating disorders from excessive weighing and dietary restriction. In 2023 British Gymnastics banned coaches from weighing gymnasts.",
        sources: [S.whyteWeighing, S.bgWeighing],
      },
      {
        theme: "eating",
        text: "Gymnasts told the review about food and water being restricted, and about disordered eating and eating disorders that followed. Beat, the UK's eating disorder charity, called the findings extremely shocking.",
        sources: [S.whyteSexual, S.beatWhyte],
      },
      {
        theme: "abuse",
        text: "There were 30 submissions about sexual abuse, including grooming, sexual assault and sexualised comments. The review found these were not systemic in the way physical and emotional abuse were, but they show why every gymnast needs a safe way to speak up.",
        sources: [S.whyteSexual],
      },
      {
        theme: "career",
        text: "The review's interim report noted that, in a significant number of cases, people were still affected by their experiences in gymnastics many years later. Gymnastics careers often end in the teens or early twenties.",
        sources: [S.whyteInterim],
      },
    ],
    selfHelps: [
      { theme: "mental", text: "Self Reflection gives gymnasts, and parents of younger gymnasts, a private place to capture how training and coaching make them feel, so patterns can be noticed early." },
      { theme: "body", text: "Self has no weight tracking and no calorie counting. Self Health shows how mood and wellbeing change over time, without focusing on the body." },
      { theme: "eating", text: "Self Service helps gymnasts and families find qualified specialists, including eating disorder support." },
      { theme: "abuse", text: "Self Disclosure lets gymnasts and parents record concerns in their own words and choose if and when to share them with the club or governing body, outside the coaching relationship." },
      { theme: "career", text: "Self Community and applets on our roadmap such as My Loss and My Purpose support the move out of the sport, often at a young age." },
    ],
    forOrganisations:
      "Clubs and governing bodies can use EnSuite to hear from gymnasts and parents safely, spot warning signs early, and show progress on culture and welfare.",
  },
  {
    slug: "cycling",
    name: "Cycling",
    strap: "A sport where lighter is often seen as faster.",
    intro:
      "Cycling rewards power to weight, which puts pressure on riders' bodies and eating, from club riders to the World Class Programme.",
    findings: [
      {
        theme: "mental",
        text: "The 2017 independent review into the climate and culture of British Cycling's World Class Programme found failings in governance, leadership and communication with athletes, and staff described a \"culture of fear\".",
        sources: [S.cyclingReview],
      },
      {
        theme: "abuse",
        text: "The review was set up after riders raised allegations of sexism and discrimination. It shows how hard it can be to speak up inside a high-performance programme.",
        sources: [S.cyclingSexism],
      },
      {
        theme: "eating",
        text: "A 2022 scoping review found that 24% of female and 9% of male competitive cyclists were at risk of disordered eating or eating disorders. The sport's world governing body first formally addressed RED-S (Relative Energy Deficiency in Sport) in 2025.",
        sources: [S.cyclingEdReview, S.cyclingRedsUci],
      },
      {
        theme: "body",
        text: "British riders have spoken about how a focus on weight in training environments led them to under-fuel and overtrain, and about years of recovery from RED-S.",
        sources: [S.cyclingRichards],
      },
      {
        theme: "career",
        text: "British Cycling's action plan after the 2017 review committed to better support for riders leaving the World Class Programme. Research shows involuntary retirement and a strong athletic identity make the move out of sport harder.",
        sources: [S.cyclingActionPlan, S.retiredFactors],
      },
    ],
    selfHelps: [
      { theme: "eating", text: "Self has no calorie counting and no weight tracking. Self Service helps riders find qualified specialists, including RED-S and eating disorder support." },
      { theme: "body", text: "Self Health shows how mood, energy and wellbeing change over time, so riders can notice when something is wrong early." },
      { theme: "mental", text: "Self Reflection gives riders a private place to capture how training, racing and team life make them feel. Self Community connects them with others who understand." },
      { theme: "abuse", text: "Self Disclosure lets riders and staff record concerns, including sexism and discrimination, and choose if and when to share them with their team or governing body." },
      { theme: "career", text: "The Return app and applets on our roadmap such as My Career and My Purpose support riders as they move on from racing." },
    ],
    forOrganisations:
      "Teams, clubs and governing bodies can use EnSuite to understand the culture of their programmes through anonymous, combined insight, and to give riders an independent route to speak up.",
  },
];

/** Signposting: needs clinical/safeguarding sign-off. Numbers checked 16 Dec 2026. */
export const HELP_NOW = {
  title: "Where to get help now",
  intro: "Self is not an emergency or reporting service. If you or someone else needs help now:",
  items: [
    { name: "Emergency", detail: "If someone is in immediate danger, call 999." },
    { name: "NSPCC Helpline", detail: "0808 800 5000, for adults worried about a child, including in sport." },
    { name: "Beat (eating disorders)", detail: "0808 801 0677 (England)." },
    { name: "Samaritans", detail: "116 123, free, any time." },
  ],
};
