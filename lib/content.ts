export const cite = (n: number, ref: string) => `<a class="cite" data-ref="${ref}">[${n}]</a>`;

type Vec3 = [number, number, number];
export type Cam = { theta: number; phi: number; r: number; t: Vec3 };

export interface Zone {
  id: number;
  name: string;
  window: string;
  note?: string;
  booking: string;
  /** Set only for areas the 3D figure can turn toward. */
  cam?: Cam;
  anchor?: Vec3;
  normal?: Vec3;
  intro: string;
  assess: string;
  warning: string;
  /** [name, weeks from, weeks to, label] */
  problems: [string, number, number, string][];
  treat: [string, string][];
  ready: string;
  evidence: string;
  /** When set, the panel links out instead of listing problems. */
  page?: string;
}

export interface Treatment {
  id: string;
  name: string;
  short: string;
  zone: string;
  img: string;
  alt: string;
  /** Focal point when the photo is cropped (CSS object-position); centre when left out */
  pos?: string;
  /** Short summary for a treatment card (Dr. Ali's card wording for DTR and sports massage). Not shown at
      the moment: Home's treatment cards were removed on 2026-12-02. Kept for when a summary card returns. */
  line: string;
  /** Short motto for that card */
  cardTag?: string;
  /** Subtitle under the name on the Treatments page */
  tagline?: string;
  lead: string;
  /** Paragraphs after the lead on the Treatments page */
  body?: string[];
  /** "The treatment aims to" list */
  aims?: string[];
  /** Paragraphs after the aims list */
  after?: string[];
  /** Closing line after the description */
  closing?: string;
  /** Appointment type pre-selected in the booking drawer. */
  book?: string;
  tags: [string, string][];
  /** "What happens" steps; empty to leave the list out */
  steps: string[];
  /** Empty to leave the research box out */
  research: string;
  /** "Before you book" note; empty when there is nothing extra to warn about */
  caution: string;
  cta: string;
}

export const ZONES: Record<string, Zone> = {
  neck: {
    id: 1, name: 'Neck & spine', window: '2–8 weeks', booking: 'Neck & spine',
    cam: { theta: 2.55, phi: 1.36, r: 1.15, t: [0, 1.47, 0] }, anchor: [0.035, 1.49, 0.03], normal: [0.4, 0, 1],
    intro: 'Your shoulders feel permanently tight after another day at work. Desk posture, lifting and contact load the same few segments, and most neck pain settles once the cause is found and the right muscles are strengthened.',
    assess: 'Neck and upper-back movement, deep neck-flexor strength, and whether headaches follow posture or something that needs a doctor.',
    warning: 'Neck pain with fever, new arm weakness, or bladder changes needs a medical check before treatment.',
    problems: [['Postural neck strain', 2, 6, '2–6 wk'], ['Whiplash', 6, 12, '6–12 wk'], ['Cervical disc irritation', 6, 12, '6–12 wk'], ['Tension headaches', 2, 6, '2–6 wk'], ['Stiff upper back', 2, 4, '2–4 wk']],
    treat: [['Assessment and exercise', 'Deep neck flexors, shoulder-blade strength and regular mobility. This is the plan we start with.'], ['Hands-on release, if you want it', 'Upper trapezius, neck extensors and the base of the skull, when dedicated manual time fits the assessment.']],
    ready: 'Full, pain-free rotation and a headache-free working day.',
    evidence: `Specific strengthening helps chronic neck pain, so we lead with exercise.${cite(19, 'gross2015')}`
  },
  shoulder: {
    id: 2, name: 'Shoulder & rotator cuff', window: '6–12 weeks', booking: 'Shoulder',
    cam: { theta: 0.8, phi: 1.3, r: 1.3, t: [0.11, 1.35, 0] }, anchor: [0.2, 1.36, 0.01], normal: [1, 0.3, 0.4],
    intro: 'You can still train, but one movement quietly catches. Bowling, serving, pressing and swimming all ask the cuff to control a very mobile joint at speed.',
    assess: 'Overhead range, cuff strength against the other side, and how the shoulder blade moves.',
    warning: 'A shoulder that has dislocated, or pain after a fall that you cannot lift through, needs a medical opinion first.',
    problems: [['Rotator cuff tendinopathy', 6, 12, '6–12 wk'], ['Impingement-type pain', 6, 12, '6–12 wk'], ['Bowler’s and thrower’s shoulder', 6, 12, '6–12 wk'], ['AC joint sprain', 2, 8, '2–8 wk'], ['Instability after dislocation', 13, 26, '3–6 mo']],
    treat: [['Assessment and loading', 'Cuff and shoulder-blade strength, built up to overhead. This is the main treatment.'], ['Hands-on work, if it fits', 'Sports massage or IASTM for the posterior cuff and chest, and dry needling only after screening and consent.']],
    ready: 'Pain-free overhead strength within 90% of the other side.',
    evidence: `Exercise is effective for rotator cuff tendinopathy.${cite(16, 'littlewood2012')}`
  },
  back: {
    id: 3, name: 'Lower back & core', window: '2–12 weeks', booking: 'Lower back',
    cam: { theta: 3.55, phi: 1.42, r: 1.45, t: [0, 1.02, 0] }, anchor: [0, 1.07, -0.07], normal: [0, 0, -1],
    intro: 'It eases with rest, then returns when you sit, drive, lift or stand too long. That is usually a loading problem, not a damage problem. The aim is a back that tolerates lifting and rotation again.',
    assess: 'How you bend, sit and lift, whether symptoms travel into the leg, and the signs that need a doctor before exercise.',
    warning: 'Numbness around the groin, or new bladder or bowel changes, means an emergency department, not a clinic visit.',
    problems: [['Lower back strain', 2, 6, '2–6 wk'], ['Disc-related pain', 6, 12, '6–12 wk'], ['Sciatica', 6, 12, '6–12 wk'], ['SI joint pain', 4, 8, '4–8 wk'], ['Lifting and rotation injuries', 2, 8, '2–8 wk']],
    treat: [['Assessment, explanation and loading', 'Staying active, then graded core and hip strength back to lifting. This is first-line care.'], ['Hands-on comfort, if you choose it', 'Deep tissue release, or dry cupping or Hijama, to ease guarded muscle alongside the exercise.']],
    ready: 'Pain-free hinge and rotation under load.',
    evidence: `Exercise therapy reduces chronic low back pain.${cite(17, 'hayden2021')} Education and staying active are first-line care.${cite(18, 'foster2018')}`
  },
  knee: {
    id: 4, name: 'Knee & Achilles', window: '6–12 weeks', note: 'ACL reconstruction: 9 to 12 months', booking: 'Knee & Achilles',
    cam: { theta: 0.55, phi: 1.46, r: 1.75, t: [0.05, 0.4, 0] }, anchor: [0.082, 0.45, 0.06], normal: [0, 0, 1],
    intro: 'Stairs, squats or standing up have become something you think twice about. Running, jumping and change of direction put the highest loads through these tendons and ligaments.',
    assess: 'Swelling, how stairs and squats feel, strength side to side, and whether a tendon, the kneecap or a ligament is the likely driver.',
    warning: 'A knee that gave way in a twist, or a leg you cannot take weight on after a fall, needs imaging before loading.',
    problems: [['Runner’s knee', 6, 12, '6–12 wk'], ['Patellar tendinopathy', 12, 16, '12+ wk'], ['ACL reconstruction rehab', 36, 52, '9–12 mo'], ['Achilles tendinopathy', 12, 16, '12+ wk'], ['Calf strain', 2, 8, '2–8 wk']],
    treat: [['Assessment and progressive loading', 'Tendon and quadriceps strength, progressed by tests. This is the treatment with the strongest evidence.'], ['Hands-on work, if it fits', 'Sports massage or IASTM for the calf and thigh, and dry needling only after screening and consent.']],
    ready: 'Single-leg hop within 90% of the other side.',
    evidence: `Loading programmes work for Achilles and patellar tendon pain.${cite(14, 'malliaras2013')}`
  },
  hip: {
    id: 5, name: 'Hip & groin', window: '2–12 weeks', booking: 'Hip & groin',
    cam: { theta: 0.7, phi: 1.42, r: 1.25, t: [0.05, 0.86, 0.02] }, anchor: [0.1, 0.84, 0.1], normal: [0.6, 0.1, 1],
    intro: 'A groin that grabs when you sprint, kick or change direction, or a hip that pinches at the bottom of a squat.',
    assess: 'Hip and pelvis movement, groin and glute strength, and whether the pain behaves like tendon, muscle or joint.',
    warning: 'Sudden groin pain with a pop, or a hip you cannot walk on, needs a medical check before treatment.',
    problems: [['Adductor strain', 2, 8, '2–8 wk'], ['Hip flexor strain', 2, 6, '2–6 wk'], ['Athletic groin pain', 6, 12, '6–12 wk'], ['Pinching at the front of the hip', 6, 12, '6–12 wk']],
    treat: [['Assessment and graded loading', 'Groin and glute strength, progressed back to sprinting and kicking. This is where we start.'], ['Hands-on release, if you want it', 'Soft-tissue work around the hip and groin for comfort, alongside the loading plan.']],
    ready: 'Change of direction and a squat that match the other side, without a flare.',
    evidence: 'Groin and hip pain in sport is usually a loading problem.'
  },
  ankle: {
    id: 6, name: 'Ankle & foot', window: '2–12 weeks', booking: 'Ankle & foot',
    cam: { theta: 0.45, phi: 1.28, r: 0.95, t: [0.05, 0.07, 0.07] }, anchor: [0.08, 0.05, 0.1], normal: [0.3, 0, 1],
    intro: 'A rolled ankle that still feels unsteady, or a foot that complains the longer you are on it. Achilles pain is also listed under Knee & Achilles.',
    assess: 'Swelling, how you walk, single-leg balance, and calf strength. After a fall, whether you can take weight.',
    warning: 'If you cannot bear weight after a fall, or the ankle looks out of shape, get an X-ray before physiotherapy.',
    problems: [['Ankle sprain', 2, 8, '2–8 wk'], ['Ankle that keeps rolling', 6, 12, '6–12 wk'], ['Heel and foot pain', 6, 12, '6–12 wk']],
    treat: [['Assessment and supported loading', 'Early movement, balance and calf strength. Prolonged rest is rarely the plan.'], ['Hands-on work, if it fits', 'Calf and foot soft-tissue treatment for comfort while the loading progresses.']],
    ready: 'Walking and hopping without a flare, and balance that matches the other side.',
    evidence: 'Most sprains do better with early supported movement than with weeks of rest.'
  },
  hand: {
    id: 7, name: 'Hand & wrist', window: '2–12 weeks', booking: 'Hand & wrist',
    cam: { theta: 1.05, phi: 1.38, r: 0.9, t: [0.26, 0.83, 0.12] }, anchor: [0.28, 0.85, 0.14], normal: [1, 0, 0.2],
    intro: 'A wrist that hurts when you push up, a grip that has faded, or a thumb that complains through the day.',
    assess: 'Grip, wrist movement, and which tendon or joint is irritable. After a fall, whether the shape and the movement are normal.',
    warning: 'A hand or wrist that looks deformed, or that you cannot move after a fall, needs an X-ray first.',
    problems: [['Wrist sprain', 2, 6, '2–6 wk'], ['Grip-related tendon pain', 6, 12, '6–12 wk'], ['Thumb pain with use', 4, 12, '4–12 wk']],
    treat: [['Assessment and graded use', 'Movement and grip, rebuilt in steps you can tolerate. This is the starting plan.'], ['Hands-on work, if it fits', 'Soft-tissue treatment around the wrist and forearm for comfort, with the exercise.']],
    ready: 'Grip and daily tasks without a pain flare.',
    evidence: 'Most sprains and irritable tendons settle with graded use.'
  },
  return: {
    id: 8, name: 'Return to sport', window: 'Tests, not a date', booking: 'Somewhere else',
    page: '#/recovery',
    cam: { theta: 0.4, phi: 1.5, r: 3.5, t: [0, 0.85, 0] },
    // The stages and the return tests themselves live on the Recovery page; this panel points there
    intro: 'Getting back to training, including after an operation.',
    assess: 'Strength against the other side, hop or balance tests where they apply, and whether full training is symptom-free.',
    warning: 'After a reconstruction or a fracture, the surgeon’s restrictions come first. We do not clear you for sport from this page.',
    problems: [],
    treat: [],
    ready: '',
    evidence: ''
  }
};
export const ZONE_KEYS = ['neck', 'shoulder', 'back', 'knee'];
export const MAP_KEYS = ['neck', 'shoulder', 'back', 'knee', 'hip', 'ankle', 'hand', 'return'];
export const ZONE_BY_ID = ['', 'neck', 'shoulder', 'back', 'knee'];

export const TREATMENTS: Treatment[] = [
  /* Deep tissue release and sports massage: wording supplied by Dr. Ali on 2026-12-02 (card text and page
     text), used as sent. They are separate services; keep them in separate entries. */
  { id: 'dtr', name: 'Deep Tissue Release (DTR)', short: 'Deep tissue', zone: 'back', img: 'shoulder-massage.jpg', alt: 'A clinician’s hands working on a shoulder',
    line: 'An advanced hands-on intervention targeting muscular tension, fascial restrictions and movement dysfunction to improve circulation, restore mobility and facilitate recovery.',
    cardTag: 'Beyond massage. Clinically driven. Anatomically precise.',
    tagline: 'Beyond massage. A clinically directed approach to restoring muscular and fascial function.',
    lead: 'Deep Tissue Release is a specialised hands-on intervention designed to address muscular tension, fascial restrictions, protective guarding and compromised tissue mobility.',
    body: [
      'Our approach combines advanced anatomical understanding, detailed physical assessment and precise manual techniques to identify and address dysfunctional tissues at varying depths.',
      'Rather than applying pressure indiscriminately, we assess how individual tissues respond, working progressively with the body’s physiological and protective mechanisms.'
    ],
    aims: [
      'Reduce persistent muscular tension and stiffness.',
      'Improve muscular and fascial mobility.',
      'Promote local circulation and tissue relaxation.',
      'Reduce pain and movement restrictions.',
      'Facilitate neuromuscular function.',
      'Prepare the body for more effective movement and rehabilitation.'
    ],
    after: [
      'At APSI, Deep Tissue Release is delivered by trained physiotherapists, integrating clinical reasoning, anatomical precision and tactile expertise into every intervention.',
      'The objective is not simply to release tension, but to create favourable physiological conditions for the body to recover, move and function better.'
    ],
    book: 'Advanced hands-on rehabilitation',
    tags: [['Session', '30 to 60 min'], ['Good for', 'persistent tension, stiffness']],
    steps: ['We find the tight, sensitive areas by feel and by testing how you move.', 'Firm, slow pressure along and across the muscle, worked progressively to the depth each tissue needs.', 'We retest the movement straight away, then give you two or three exercises to keep the range.'],
    caution: 'Firm pressure can leave you sore for a day or two.',
    research: '',
    cta: 'Book deep tissue release' },
  // Keeps the old "massage" id so earlier links to #/treatments/massage still land here
  { id: 'massage', name: 'Sports massage', short: 'Sports massage', zone: 'knee', img: 'sports-massage.jpg', alt: 'Hands kneading a calf muscle',
    line: 'A dynamic, moderate-pressure manual therapy focused on relieving muscular fatigue, easing physical tension and supporting recovery. Ideal for routine muscular maintenance and managing the physical demands of sport, exercise and everyday life.',
    cardTag: 'Recover. Maintain. Perform.',
    lead: 'A dynamic, moderate-pressure manual therapy focused on relieving muscular fatigue, reducing physical tension and supporting the body’s natural recovery processes.',
    body: [
      'Designed for both active individuals and those experiencing everyday muscular stress, sports massage plays an important role in routine physical maintenance, promoting circulation, maintaining tissue mobility and managing accumulated muscular tension.',
      'Unlike Deep Tissue Release, sports massage focuses on muscular conditioning and recovery rather than intensive, targeted release of deeper tissue restrictions.',
      'It is an excellent addition to a regular physical maintenance routine, helping the body remain mobile, relaxed and better prepared for the demands of daily life, exercise and sporting performance.'
    ],
    closing: 'Recover efficiently. Maintain mobility. Sustain performance.',
    book: 'Advanced hands-on rehabilitation',
    tags: [['Session', '30 to 60 min'], ['Good for', 'muscle fatigue, routine maintenance']],
    steps: [],
    caution: '',
    research: `Small improvements in flexibility and post-exercise soreness, but it doesn’t make you stronger or faster.${cite(1, 'davis2020')} Of the common recovery methods, massage was the most effective for soreness and fatigue.${cite(2, 'dupuy2018')}`,
    cta: 'Book sports massage' },
  { id: 'iastm', name: 'IASTM', short: 'IASTM', zone: 'knee', img: 'iastm-tool.jpg', alt: 'A therapist using a hand-held scraping tool along the foot', pos: '50% 30%',
    line: 'Instrument-assisted soft tissue mobilisation: a contoured steel tool, used with a clinical reason.',
    lead: 'IASTM (instrument-assisted soft tissue mobilisation) is a contoured steel tool for edges the hands reach less easily. It is a tool we choose with a reason. It does not break adhesions or rebuild tissue by itself.',
    tags: [['Used', 'inside a hands-on session'], ['Paired with', 'exercise']],
    steps: ['We find the tight, sensitive areas by feel and by testing how you move.', 'The tool works along and across the tissue, only where it adds something the hands do not.', 'We retest the movement straight away, then give you two or three exercises to keep the range.'],
    caution: 'Firm pressure can leave you sore for a day or two.',
    research: `It may give short-term gains in joint range of motion; evidence for longer-term effects on pain and function is limited and mixed.${cite(3, 'cheatham2016')}`,
    cta: 'Ask about IASTM' },
  { id: 'needling', name: 'Dry needling', short: 'Dry needling', zone: 'shoulder', img: 'needles.jpg', alt: 'Fine needles in skin', line: 'An optional add-on, after screening and your consent.',
    lead: 'Fine, sterile, single-use needles placed into tight bands of muscle that refer pain. It is an optional adjunct once we have assessed you and you have agreed to it, not the plan itself, and not something we use to promise a reset.',
    tags: [['Session', '15 to 30 min'], ['Feels like', 'a twitch, then an ache'], ['Not for', 'needle phobia, some medicines']],
    steps: ['Screening and consent first: medical history, blood thinners, pregnancy, needle anxiety, and what soreness or bruising can feel like.', 'If you go ahead, needles go into the tight band. You may feel a local twitch.', 'The treated muscle is moved and loaded in the same session. The exercise plan still does the lasting work.'],
    caution: 'Soreness or a bruise can follow.',
    research: `Reduces pain in the short term compared with sham, though evidence quality is low.${cite(4, 'gattie2017')} For neck pain it added nothing over sham,${cite(6, 'gattie2021')} so we don’t use it there by default.`,
    cta: 'Ask about dry needling' },
  { id: 'cupping', name: 'Cupping, Hijama & dry', short: 'Cupping', zone: 'back', img: 'cupping-glass.jpg', alt: 'Glass cupping on a back', line: 'Dry suction, or Hijama. They are different procedures.',
    lead: 'Dry cupping is suction only: cups lift the skin and the tissue under it to ease tight, guarded muscle. Hijama is a separate procedure, with small, superficial skin incisions between two rounds of suction, made with sterile, single-use equipment. Both use cleaned glass or silicone cups, and we explain the marks, the hygiene and the limits of the evidence before either one.',
    tags: [['Session', '10 to 20 min'], ['Marks', 'round, for 3 to 10 days'], ['Difference', 'dry has no incision; Hijama does']],
    steps: ['We agree which procedure you are having, then screen and clean the skin.', 'Dry cups are left still or glided over oiled skin. Hijama adds superficial incisions between two rounds of suction, and only with your consent.', 'The muscle is moved and stretched afterwards.'],
    caution: 'This is for short-term comfort, not a cure.',
    research: `Most trials report short-term relief, but many are small and at high risk of bias.${cite(7, 'cao2012')}`,
    cta: 'Book cupping' },
  { id: 'rehab', name: 'Injury rehabilitation', short: 'Rehab', zone: 'knee', img: 'dumbbells.jpg', alt: 'Rehab with dumbbells', line: 'Feeling better is a start. Trusting your body again is the goal.',
    lead: 'The part of care with the strongest evidence: progressive loading that rebuilds mobility, strength, coordination and how much load the tissue can take. Your plan moves when you pass a test, not when a date arrives, from the first session through to training.',
    book: 'Physiotherapy consultation',
    tags: [['Plan', 'written and tracked'], ['Homework', '15 to 25 min a day'], ['Ends with', 'return-to-sport tests']],
    steps: ['Baseline tests: strength, range, hop or balance, compared side to side.', 'A plan in three stages (settle, rebuild, return), each with an exit test.', 'Load is increased in steps you can track, and retested every few weeks.'],
    caution: '',
    research: `Exercise and progressive loading are first-line care for back, neck, shoulder and tendon pain. The studies for each area are listed on the body map.`,
    cta: 'Start a rehab plan' }
];

export interface Review {
  /** First name and initial only */
  name: string;
  /** What the patient came in with, in a few words */
  topic: string;
  text: string;
}

/* Google reviews of Dr. Ali Musa Butt from patients he treated in the UK (screenshots supplied by the
   clinic on 2026-12-02: 48 different reviews, all five stars; six more on 2026-12-03). Quoted word for word;
   the longer ones stop at a paragraph break. The site doesn't print the number of reviews (the client asked for no count). */
export const REVIEWS: Review[] = [
  { name: 'Jamal N.', topic: 'Shoulder pain', text: 'I came in with ongoing shoulder pain that wasn’t improving, and the assessment with Dr Ali was far more detailed than anything I’d experienced before. He quickly pinpointed what was actually causing the issue and explained it in a way that made complete sense. The treatment was very focused and the rehab plan felt properly tailored rather than the usual generic exercises. After a few sessions my shoulder was moving much better and the pain had reduced significantly. You can tell you’re being treated by someone who really understands complex MSK problems. Would definitely recommend.' },
  { name: 'Ruben S.', topic: 'Thigh injury before a marathon', text: 'Right-thigh injury 10 days before the Manchester Marathon — Dr. Ali and the team got me running again. I completed the race and almost hit sub-4h. Professional, friendly, and highly recommended. Thank you 🙏' },
  { name: 'JB A.', topic: 'Back pain after pregnancy', text: 'After having my baby I was struggling with constant back pain and tightness that I just assumed was part of postpartum recovery. I decided to come to Dr Ali and honestly the difference has been INCREDIBLE. The treatment focused on releasing the deep tension that had built up during pregnancy and after birth, and I felt relief almost immediately.' },
  { name: 'Anthony B.', topic: 'Shoulder pain', text: 'I’ve had shoulder pain for several months and decided to see Ali for physiotherapy. As a doctor, I was very impressed by his professionalism, knowledge, and reassuring approach. After just a few sessions my shoulder feels much better, and I haven’t needed any painkillers since. I would highly recommend Ali to anyone looking for effective physiotherapy.' },
  { name: 'Kianda H.', topic: 'Calves, Achilles and feet', text: 'I have had a few sessions with Dr Ali. My main issue has been very tight calves, Achilles tendonitis and plantar fasciitis in both legs/feet. After my session last week, the following morning was the first time in around 2/3 years that I was able to walk pain free. He explains everything clearly and the reasons why he prescribes certain instructions he may give you. He is very knowledgeable and I would definitely recommend you give him a try!' },
  { name: 'Sarah W.', topic: 'Rugby, quad and knee', text: 'I play rugby and have been seeing Ali for a few weeks for deep tissue work on a tight quad which was causing me to suffer knee pain and limiting my ability to play and train. I cannot recommend him highly enough. In a matter of a few weeks I have gone from being worried that I wouldn’t play or train pain free again, to getting more out of the quad and knee than I had for some time prior. Ali is super friendly and approachable, and very knowledgable. This will definitely be part of my rugby prep/recovery regime going forwards.' },
  { name: 'Mahdi A.', topic: 'Calf strain, football', text: 'I’ve came with a muscle strain in my calves and I took 16 sessions with Dr. Ali Mousa, and it went very very good, I wasn’t able to play football for more than 15 mins before I visit him and now after finishing the sessions my muscles feels perfect and I finally can play football properly without feeling anything in my calves. Dr. Ali Mousa the GOAT' },
  { name: 'Carol S.', topic: 'Thought it was arthritis', text: 'Fabulous practice. I have been seeing Ali for the last few weeks for, what I thought, was arthritis. Turns out that I needed muscle release and stretching. Ali is extremely knowledgeable, patient and kind. Aswell as being firm with his treatment as was needed. Would 100% recommend and I will continue to return for maintenance.' },
  { name: 'Gareth S.', topic: 'Neck and shoulder', text: 'Ali was very friendly, professional and thorough. Sorted my neck and shoulder problems out quite quickly with a noticeable improvement after initial diagnosis and treatment.' },
  // Six more, supplied by the clinic on 2026-12-03 (same rules: word for word, all five stars)
  { name: 'Ben J.', topic: 'ACL rehab, football', text: 'After around 18 months of neglecting the recovery of my ACL reconstruction and medial meniscus repair, I thought it was time to properly treat it and get back to playing football. After just one session at Advanced Physio and Sports Injury Ltd, I realised there was far more that could be done than I’d ever experienced or expected. The reasoning behind everything stood out for me.Every technique they used and everything they recommended had a clear explanation. I left understanding not only what had been done, but why my knee had reached the condition it was in and what needed to happen to improve it.' },
  { name: 'Zara B.', topic: 'Chest pain and posture', text: 'After receiving little to no help from the GP/NHS physio, Ali identified (and fixed!) the cause of my intermittent chest pains that I\'d been struggling with for more than 18 months in just a few sessions. Now I am pain free and have better posture. He is extremely knowledgeable, professional and friendly. Absolutely worth the investment. Thank you Ali!' },
  { name: 'Andrew L.', topic: 'Lower back pain', text: 'I crawled into advanced physio & sports injury with chronic lower back pain and after treatment I walked out. The session was attentive and informative and I was given follow up advice and exercises to alleviate the problem. Highly recommended.' },
  { name: 'Paul B.', topic: 'Back and neck', text: 'I had an excellent experience at Advanced Physio & Sports Injury. I booked in for a deep tissue massage on my back and neck, and it was one of the best treatments I\'ve had. The therapist, Ali, was professional, knowledgeable, and took the time to understand where I was experiencing tightness and discomfort before starting. The massage was thorough and targeted exactly the areas that needed attention, releasing a lot of tension while still making me feel comfortable throughout.' },
  { name: 'Lynda E.', topic: 'Shoulder, back and neck', text: 'I went with 2 issues and the therapist, Ali, examined me and explained everything so clearly. He is a great guy with fantastic knowledge that he shares, and helps you understand what the issue is, how it’s happened and how he will fix it.' },
  { name: 'Ronny B.', topic: 'Boxing recovery', text: 'I am a 15 year old amateur boxer and this physiotherapy and the deep tissue release that I get really helps my body get the best recovery possible and ready for my upcoming sessions 👊🙌' }
];

export const ACRO: Record<string, [string, string, string][]> = {
  peace: [['P', 'Protect', 'Unload or limit movement for 1 to 3 days. Keep rest short.'], ['E', 'Elevate', 'Raise the limb above the heart to help fluid drain.'], ['A', 'Avoid anti-inflammatories', 'Inflammation is part of repair. Avoid long icing too.'], ['C', 'Compress', 'Bandaging or taping limits swelling.'], ['E', 'Educate', 'Understand the injury and skip passive treatments that promise too much.']],
  love: [['L', 'Load', 'Return to normal activity as soon as symptoms allow. Let pain guide you.'], ['O', 'Optimism', 'Confidence is linked to better outcomes; fear to worse ones.'], ['V', 'Vascularisation', 'Pain-free cardio a few days in boosts blood flow to the tissue.'], ['E', 'Exercise', 'Restore mobility, strength and balance with an active approach.']]
};

/* Camera stops, and where the figure sits on screen on the two 3D pages: [laptop x, laptop y, upright
   phone x, upright phone y], as a share of the screen (y < 0 raises the figure). Upright phones also step
   the camera back (fit in Stage.to) so the figure fills the top half, above the text. */
export const STOPS: Record<string, Cam> = {
  full: { theta: 0.42, phi: 1.5, r: 4.3, t: [0, 0.9, 0] },
  // Face & scalp page: the head model, then face only, then scalp only
  head: { theta: 0.55, phi: 1.44, r: 0.98, t: [0, 1.6, 0.09] },
  face: { theta: 0.42, phi: 1.52, r: 0.74, t: [0, 1.578, 0.115] },
  scalp: { theta: 1.5, phi: 1.12, r: 0.9, t: [0, 1.625, 0.085] }
};
/** Muscle and vessel callouts on the head model, per view: [name, side] */
export const HEAD_LABELS: Record<string, [string, string][]> = {
  both: [['Frontalis', 'L'], ['Temporalis', 'L'], ['Orbicularis oculi', 'L'], ['Zygomaticus major', 'L'], ['Masseter', 'L'], ['Orbicularis oris', 'M']],
  face: [['Procerus', 'L'], ['Orbicularis oculi', 'L'], ['Nasalis', 'L'], ['Zygomaticus major', 'L'], ['Masseter', 'L'], ['Orbicularis oris', 'M'], ['Depressor anguli oris', 'L'], ['Mentalis', 'R'], ['Facial artery', 'L'], ['Facial vein', 'R']],
  scalp: [['Frontalis', 'L'], ['Galea aponeurotica (scalp)', 'M'], ['Temporalis', 'L'], ['Occipitalis', 'L'], ['Superficial temporal artery', 'L'], ['Superficial temporal vein', 'L'], ['Supraorbital artery', 'L']]
};
export const VIEWS: Record<string, [number, number, number, number]> = {
  home: [0.2, 0, 0, -0.14], 'body-map': [-0.02, 0, 0, 0.06], aesthetic: [0.19, 0.02, 0, -0.14]
};
