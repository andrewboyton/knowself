/**
 * Defence & Security section of knowself.co.uk (Organisations → Defence & Security).
 * Research compiled 16 December 2026 from parliamentary reports, MOD official statistics,
 * service investigations and peer-reviewed research. Wording is ours (paraphrased).
 *
 * Review flags (for Drew):
 *  - "Where to get help" numbers were checked on 16 Dec 2026; the block needs clinical/safeguarding sign-off.
 *  - No individuals are named. Figures on sexual offences and mental health are reported neutrally.
 *  - How-Self-helps copy describes Self Disclosure and organisation sharing, which the brief puts in Phase 2.
 */
import type { Finding, IndustryPageData, Theme } from "./industry";

export const DEFENCE_THEMES: Theme[] = [
  { id: "abuse", name: "Sexual harassment and abuse", icon: "disclosure" },
  { id: "bullying", name: "Bullying and discrimination", icon: "speak" },
  { id: "mental", name: "Mental health", icon: "health" },
  { id: "transition", name: "Leaving the forces", icon: "service" },
  { id: "families", name: "Families and veterans", icon: "community" },
];

const S = {
  hcdc: { label: "House of Commons Defence Committee: Women in the Armed Forces, from Recruitment to Civilian Life (2021)", url: "https://committees.parliament.uk/publications/6959/documents/72771/default" },
  hcdcNews: { label: "Yahoo News: Two-thirds of women in UK military report bullying and sexual abuse (2021)", url: "https://uk.news.yahoo.com/two-thirds-women-uk-military-230135527.html" },
  hcdcReporting: { label: "Jurist: UK parliamentary report on women in the military (2021)", url: "https://www.jurist.org/news/2021/07/uk-parliamentary-report-finds-sexual-harassment-discrimination-bullying-of-women-in-military" },
  scoaf: { label: "Service Complaints Ombudsman for the Armed Forces: Annual Report 2024", url: "https://www.scoaf.org.uk/news/scoaf-publishes-its-annual-report-2024" },
  sbshs: { label: "MOD: Armed Forces Sexualised Behaviours and Sexual Harassment Survey (2025)", url: "https://www.gov.uk/government/statistics/armed-forces-sexualised-behaviours-and-sexual-harassment-survey/armed-forces-sexualised-behaviours-and-sexual-harassment-survey" },
  soldier: { label: "Soldier magazine: Army survey on sexual harassment (2025)", url: "https://soldier.army.mod.uk/issues/dec-25/update/sexual-harassment-survey" },
  army2021: { label: "MOD: Army Sexual Harassment Survey 2021", url: "https://www.gov.uk/government/publications/army-sexual-harassment-survey-2021" },
  rusi: { label: "RUSI: The experience of women in the UK's Armed Forces (2021)", url: "https://rusi.org/explore-our-research/publications/commentary/indictment-experience-women-uk-armed-forces" },
  subs: { label: "GOV.UK: Royal Navy investigation into misconduct in the Submarine Service (2024)", url: "https://www.gov.uk/government/publications/report-of-the-royal-navy-non-statutory-investigation-into-allegations-of-misconduct-and-inappropriate-behaviour-within-the-submarine-service" },
  subsNews: { label: "ITV News: investigation finds misogyny and bullying in the submarine service (2024)", url: "https://itv.com/news/2024-10-04/intolerable-investigation-finds-misogyny-and-bullying-in-submarine-service" },
  redArrows: { label: "Royal Air Force: statement on the Red Arrows inquiry (2023)", url: "https://www.raf.mod.uk/news/articles/statement-from-the-chief-of-the-air-staff-about-the-royal-air-force-aerobatic-team/" },
  redArrowsNews: { label: "ITV News: Red Arrows report (2023)", url: "https://itv.com/news/2023-11-01/bullying-and-sexual-harassment-normalised-on-red-arrows-display-team" },
  mh2425: { label: "MOD: UK Armed Forces Mental Health annual report 2024/25", url: "https://assets.publishing.service.gov.uk/media/68665b38dd1a7e01559e6d18/UK_armed_forces_mental_health_2024-25_annual_report.pdf" },
  mh2324: { label: "MOD: UK Armed Forces Mental Health annual report 2023/24", url: "https://assets.publishing.service.gov.uk/media/668bf5a7d9d35187868f464f/UK_armed_forces_mental_health_202324_annual_report.pdf" },
  kcl4: { label: "King's College London: PTSD and common mental disorders rising in personnel and veterans (2024)", url: "https://www.kcl.ac.uk/news/ptsd-on-the-rise" },
  kcl3: { label: "King's College London: increase in probable PTSD among British military veterans (2018)", url: "https://www.kcl.ac.uk/archive/news/ioppn/records/2018/october/increase-in-probable-ptsd-among-british-military-veterans" },
  euronews: { label: "Euronews: PTSD rates rising for UK veterans (2024)", url: "https://www.euronews.com/2024/09/09/ptsd-rates-are-rising-for-uk-veterans-of-iraq-and-afghanistan-wars" },
  prepared: { label: "GOV.UK: Preparedness to leave the UK armed forces, Veterans' Survey 2022", url: "https://www.gov.uk/government/publications/preparedness-to-leave-the-uk-armed-forces-veterans-survey-2022-uk/preparedness-to-leave-the-uk-armed-forces-veterans-survey-2022-uk" },
  deskguide: { label: "Office for Veterans' Affairs: 10 things to know about a veteran", url: "https://Www.gov.uk/government/publications/10-things-to-know-about-a-veteran/10-things-to-know-about-a-veteran-deskguide-html" },
  lios: { label: "GOV.UK: Living in our Shoes, understanding the needs of UK Armed Forces families (2020)", url: "https://www.gov.uk/government/publications/living-in-our-shoes-understanding-the-needs-of-uk-armed-forces-families" },
  liosRevisited: { label: "Forces in Mind Trust: Living in Our Shoes Revisited, Phase One (2026)", url: "https://www.fim-trust.org/about/lios/phase-one-report-january-2026/" },
  domesticAbuse: { label: "GOV.UK: Armed forces domestic abuse, a handbook for civilian support services (2022)", url: "https://www.gov.uk/government/publications/armed-forces-domestic-abuse-a-handbook-for-civilian-support-services/armed-forces-domestic-abuse-a-handbook-for-civilian-support-services" },
  veteransStrategy: { label: "GOV.UK: Veterans' Strategy", url: "https://www.gov.uk/government/publications/veterans-strategy/veterans-strategy" },
};

const COMMON = {
  abuse: (service: string, female: string, male: string): Finding => ({
    theme: "abuse",
    text: `In the MOD's 2025 survey of sexualised behaviour and sexual harassment, ${female} of female and ${male} of male ${service} regulars had experienced sexualised behaviour at work in the previous 12 months. Across the Armed Forces, fewer than half of women (48%) and fewer than one in five men (18%) told anyone. Among women who stayed silent, the most common reasons were not thinking anything would be done, and worrying about being seen as causing trouble.`,
    sources: [S.sbshs],
  }),
  mental: (extra: string, extraSources: { label: string; url: string }[] = []): Finding => ({
    theme: "mental",
    text: `In 2024/25, 1 in 8 UK Armed Forces personnel were seen in military healthcare for a mental health reason, and 1 in 52 needed specialist mental health services. Adjustment disorder and depression are the most common conditions seen. A 20-year King's College London study found rates of common mental disorders (28%) and probable PTSD (9%) among serving and ex-serving personnel have risen over time. ${extra}`.trim(),
    sources: [S.mh2425, S.mh2324, S.kcl4, ...extraSources],
  }),
  transition: (extra = ""): Finding => ({
    theme: "transition",
    text: `In the first UK-wide Veterans' Survey, fewer than half of veterans (43%) said they felt prepared for life after service and more than a third (35%) felt unprepared. Those who felt unprepared were over five times more likely to say mental health services, family counselling or alcohol support would have helped. Leaving can happen very quickly, and many veterans have to find a new purpose and identity. ${extra}`.trim(),
    sources: [S.prepared, S.deskguide],
  }),
  families: (extra: string): Finding => ({
    theme: "families",
    text: `The MOD-commissioned Living in our Shoes review (2020) found that moves, deployments and separations put real strain on service families, and are among the reasons people leave. A five-year follow-up in 2026 found good progress but continuing challenges around mobility and deployment. Defence recognises that domestic abuse affects the Armed Forces community as it does wider society. There are around 1.85 million veterans in England and Wales. ${extra}`.trim(),
    sources: [S.lios, S.liosRevisited, S.domesticAbuse, S.deskguide],
  }),
};

const HELPS = {
  abuse:
    "Self Disclosure lets people record what happened, when and where, in their own words, and choose if and when to share it, outside the chain of command. A dated record kept at the time makes it easier to speak up later. Self is not a replacement for the Service Police or emergency services.",
  bullying:
    "Self Reflection keeps a private timeline of everyday experiences, so patterns of bullying or exclusion become clear. Self Health shows how they are affecting wellbeing, and Self Disclosure gives a safe route to raise them.",
  mental:
    "Self Health shows how mood, sleep and stress change over time, helping people notice problems early. Self Community connects them with others who understand service life, and Self Service helps them find qualified specialists.",
  transition:
    "The Return app and applets on our roadmap such as My Career and My Purpose help people build a life and identity beyond the forces. Self Community connects service leavers with veterans who have made the move.",
  families:
    "Partners and family members can use Self too, to capture how deployments, moves and separations are affecting them, connect with other service families and find support. Self Disclosure gives family members a safe way to raise concerns, including about domestic abuse.",
};

const helps = (overrides: Partial<Record<keyof typeof HELPS, string>> = {}) =>
  (Object.keys(HELPS) as (keyof typeof HELPS)[]).map((theme) => ({ theme, text: overrides[theme] ?? HELPS[theme] }));

export const DEFENCE_PAGES: IndustryPageData[] = [
  {
    slug: "army",
    name: "Army",
    strap: "The UK's largest service, from basic training to veteran.",
    intro:
      "The British Army asks a great deal of soldiers and their families: training, deployments, frequent moves and, eventually, the move back into civilian life. Recent surveys and reviews show where soldiers need more support to speak up and stay well.",
    findings: [
      {
        ...COMMON.abuse("Army", "69%", "30%"),
        text:
          COMMON.abuse("Army", "69%", "30%").text +
          " The survey also found Army personnel were the least likely of the three services to recognise a range of behaviours as sexual harassment.",
        sources: [S.sbshs, S.soldier, S.army2021],
      },
      {
        theme: "bullying",
        text: "The Defence Committee's 2021 inquiry heard from 4,106 serving and former servicewomen: 62% had witnessed or experienced bullying, harassment or discrimination, and six in ten did not report it. In 2024, bullying, harassment and discrimination made up 21% of all service complaints, and the Service Complaints Ombudsman found the system was still not efficient, effective or fair.",
        sources: [S.hcdcNews, S.hcdcReporting, S.scoaf],
      },
      COMMON.mental(
        "Among ex-serving personnel who deployed to Iraq or Afghanistan in a combat role, 17% reported symptoms of probable PTSD, compared with 6% of those in support roles.",
        [S.kcl3],
      ),
      COMMON.transition(),
      COMMON.families("For soldiers' families, moving between postings can mean changing schools, jobs and support networks again and again."),
    ],
    selfHelps: helps(),
    forOrganisations:
      "Units, commands and Army welfare teams can use EnSuite to understand culture and wellbeing through anonymous, combined insight, alongside existing complaints and safeguarding routes.",
  },
  {
    slug: "royal-navy",
    name: "Royal Navy",
    strap: "Long deployments at sea, and families waiting at home.",
    intro:
      "Life in the Royal Navy and Royal Marines can mean months away at sea or overseas, living and working in confined spaces. That makes it harder to step away from problems, and harder for families left at home.",
    findings: [
      {
        theme: "abuse",
        text: "A Royal Navy investigation published in 2024 confirmed that misogyny, bullying and other unacceptable behaviours had taken place in the Submarine Service, including lewd comments, sexual gestures and at least one report of rape. Action up to and including discharge was taken against several people.",
        sources: [S.subs, S.subsNews],
      },
      {
        ...COMMON.abuse("Royal Navy", "69%", "38%"),
        theme: "bullying",
        text:
          "In the MOD's 2025 survey, 69% of female and 38% of male Royal Navy regulars had experienced sexualised behaviour at work in the previous 12 months. Across the Armed Forces, bullying, harassment and discrimination made up 21% of all service complaints in 2024, and the Service Complaints Ombudsman found the system was still not efficient, effective or fair.",
        sources: [S.sbshs, S.scoaf],
      },
      COMMON.mental("Long deployments, isolation and confined living can make it harder to recognise problems and seek help."),
      COMMON.transition(),
      COMMON.families("For naval families, long separations during deployments at sea are a defining part of service life."),
    ],
    selfHelps: helps({
      abuse:
        "Self Disclosure lets sailors and marines record what happened, when and where, in their own words, even while deployed, and choose if and when to share it, outside the chain of command. Self is not a replacement for the Service Police or emergency services.",
    }),
    forOrganisations:
      "Ships, submarines, establishments and naval welfare teams can use EnSuite to understand culture and wellbeing through anonymous, combined insight, alongside existing complaints and safeguarding routes.",
  },
  {
    slug: "royal-air-force",
    name: "Royal Air Force",
    strap: "High standards, high pressure and small, close teams.",
    intro:
      "The Royal Air Force depends on small, highly skilled teams working under pressure. Close teams can be a great strength, but they can also make it hard to challenge behaviour or speak up.",
    findings: [
      {
        theme: "abuse",
        text: "An RAF inquiry published in 2023 found that sexual harassment, bullying and an alcohol-focused culture had been widespread and normalised in the Red Arrows display team, made worse by a bystander culture in which people did not challenge what was happening. In the MOD's 2025 survey, 63% of female and 38% of male RAF regulars had experienced sexualised behaviour at work in the previous 12 months.",
        sources: [S.redArrows, S.redArrowsNews, S.sbshs],
      },
      {
        theme: "bullying",
        text: "The Red Arrows inquiry found people did not want to damage colleagues' careers by speaking up. Across the Armed Forces, bullying, harassment and discrimination made up 21% of all service complaints in 2024, and the Service Complaints Ombudsman found the system was still not efficient, effective or fair.",
        sources: [S.redArrowsNews, S.scoaf],
      },
      COMMON.mental(""),
      COMMON.transition(),
      COMMON.families("RAF families also face regular moves between stations and periods of separation during deployments."),
    ],
    selfHelps: helps({
      bullying:
        "Self Reflection keeps a private timeline of everyday experiences, so patterns of bullying or exclusion become clear. Self Disclosure gives a safe route to speak up without having to challenge a close-knit team head-on.",
    }),
    forOrganisations:
      "Stations, squadrons and RAF welfare teams can use EnSuite to understand culture and wellbeing through anonymous, combined insight, alongside existing complaints and safeguarding routes.",
  },
];

export const DEFENCE_HUB = {
  strap: "Looking after those who serve.",
  intro:
    "Serving in the Armed Forces asks a great deal of people and their families. Parliamentary and service reviews have found sexual harassment and bullying that too often goes unreported, rising rates of mental health problems among those who have served, and a move into civilian life that many feel unprepared for. Self gives serving personnel, veterans and families a private way to notice what is happening to them and to speak up early, and gives Defence the insight to act.",
  learnedTitle: "What recent reviews have found",
  common: [
    {
      theme: "abuse",
      text: "In the MOD's 2025 survey, 67% of female and 34% of male regulars had experienced sexualised behaviour at work in the previous 12 months, but only 48% of women and 18% of men told anyone.",
      sources: [S.sbshs],
    },
    {
      theme: "bullying",
      text: "62% of the 4,106 women who gave evidence to Parliament's 2021 inquiry had witnessed or experienced bullying, harassment or discrimination. The inquiry called for complaints to be handled independently of the chain of command.",
      sources: [S.hcdcNews, S.hcdc],
    },
    {
      theme: "mental",
      text: "Rates of probable PTSD and common mental disorders among serving and ex-serving personnel have risen over 20 years of research.",
      sources: [S.kcl4, S.euronews],
    },
    {
      theme: "transition",
      text: "More than a third of veterans felt unprepared for life after service.",
      sources: [S.prepared],
    },
  ] as Finding[],
  note: "Most people who serve go on to thrive in civilian life. The aim is to make sure those who need support get it early.",
  noteSources: [S.veteransStrategy],
};
