import type { BlogPost } from './blog-posts'

const D = '2026-12-16'
const CAMP = {
  butter: '/media/kong-uk-care-by-stage-renew-tattoo-butter.webp',
  foam: '/media/kong-uk-care-by-stage-glow-foam-cleanser.webp',
  glow: '/media/kong-uk-glow-london-studio-campaign.webp',
  renew: '/media/kong-uk-renew-manchester-studio-campaign.webp',
  defend: '/media/kong-uk-defend-suncream-outdoor-campaign.webp',
  numb: '/media/kong-uk-numb-collection-campaign.webp',
  expert: '/media/kong-uk-expert-collection-campaign.webp',
  studio: '/media/kong-uk-glow-collection-campaign.webp',
}

export const UK_POSTS: BlogPost[] = [
  {
    slug: 'how-much-does-a-tattoo-cost-uk',
    title: 'How Much Does a Tattoo Cost in the UK?',
    seoTitle: 'How Much Does a Tattoo Cost in the UK? (2026 Price Guide)',
    description: 'What affects the price of a tattoo in the UK: size, detail, colour, placement, artist and city. Typical minimum charges, hourly and day rates, and how to get a fair quote.',
    category: 'Tattoo basics',
    date: D,
    readMinutes: 6,
    image: CAMP.studio,
    imageAlt: 'KONG Tattoo Care products on a tattoo studio worktop',
    intro: 'There is no single UK price for a tattoo. A small simple design can cost less than a restaurant meal, while a detailed back piece can run to several thousand pounds across multiple sessions. This guide explains what drives the price so you can judge a quote fairly. The figures below are typical ranges only. Every studio sets its own prices, so always ask for a quote.',
    sections: [
      {
        h2: 'How UK tattoo studios charge',
        p: ['Most studios use one of three methods, and many combine them.'],
        list: [
          'Minimum charge: a set fee that covers the artist’s set-up, needles, ink and hygiene costs. Small tattoos are usually priced at the minimum. Commonly this falls somewhere around £50 to £100, and can be higher at popular studios.',
          'Hourly rate: common for larger or custom work. Rates often range from roughly £80 to £200 an hour depending on the artist, their experience and the city.',
          'Day rate or fixed price: for big pieces, many artists quote a price for a full day, or a fixed price for the whole design after a consultation.',
        ],
      },
      {
        h2: 'What affects the price',
        list: [
          'Size: bigger designs take longer and use more ink and materials.',
          'Detail: fine line work, realism, portraits and shading take much more time than bold simple outlines.',
          'Colour: colour work, especially packing in solid colour, usually takes longer than black and grey.',
          'Placement: ribs, hands, feet, necks and other tricky areas can take longer because the skin moves, stretches or is more sensitive.',
          'The artist: highly sought-after artists charge more, and some have waiting lists of months.',
          'Location: studios in central London often charge more than studios elsewhere in the UK.',
          'Custom or ready-made: a bespoke design takes drawing time. Flash designs, which are ready-drawn, are often cheaper.',
        ],
      },
      {
        h2: 'Is a cheap tattoo a bad idea?',
        p: [
          'A low price is not a problem on its own, but a very low price should make you ask why. Check that the studio is registered with its local council, uses single-use needles and cartridges, and follows proper hygiene. Poor work can be expensive to fix or cover up later, and an infection can cause lasting skin damage.',
        ],
      },
      {
        h2: 'Do not forget the aftercare and the tip',
        p: [
          'Budget a little for aftercare products so your tattoo heals well, and for a tip if you are happy with the work. Tipping is a personal choice and is not expected everywhere, but many clients tip their artist when they are pleased.',
        ],
      },
      {
        h2: 'How to get a fair quote',
        list: [
          'Send the studio your idea, the size in centimetres and the body placement.',
          'Ask whether the price is fixed, hourly or a day rate, and whether touch-ups are included.',
          'Ask how big the deposit is and whether it is refundable if you need to reschedule.',
          'Compare two or three quotes from artists whose healed work you like, not just the cheapest.',
        ],
      },
    ],
    faq: [
      { q: 'How much is a small tattoo in the UK?', a: 'A small simple tattoo is usually charged at the studio’s minimum price, commonly somewhere between about £50 and £100. It can be more at busy or well-known studios.' },
      { q: 'Do tattoo artists charge a deposit?', a: 'Most do. A deposit secures your date and covers drawing time. Ask whether it comes off the final price and what happens if you rearrange.' },
      { q: 'Why are tattoos more expensive in London?', a: 'Rent and running costs are higher in central London, and many in-demand artists work there, so prices are often above those in other UK cities.' },
      { q: 'Should I haggle over a tattoo price?', a: 'Not usually. It is better to adjust the design or size to fit your budget than to push an artist to work for less.' },
    ],
    products: [
      { handle: 'tattoo-butter-150g', label: 'Tattoo Butter 150g' },
      { handle: 'foam-cleanser', label: 'Foam Cleanser' },
      { handle: 'tattoo-balm-10g', label: 'Tattoo Balm 10g' },
    ],
  },
  {
    slug: 'first-tattoo-guide-uk',
    title: 'Getting Your First Tattoo in the UK: A Beginner’s Guide',
    seoTitle: 'First Tattoo Guide UK: What to Know Before You Get Inked',
    description: 'Everything to know before your first tattoo in the UK: choosing a design and artist, the consultation, what happens on the day, how to look after it and what to expect.',
    category: 'Tattoo basics',
    date: D,
    readMinutes: 7,
    image: CAMP.glow,
    imageAlt: 'KONG Glow Foam Cleanser and Tattoo Balm on a dark tattoo studio worktop',
    intro: 'Your first tattoo is exciting and a little nerve-racking. Knowing what the process involves takes most of the worry out of it. This guide walks through the steps, from picking a design to looking after it afterwards.',
    sections: [
      {
        h2: '1. Decide on the design and the placement',
        p: [
          'Collect reference images you like, and think about size and position. Placement affects pain, healing and how the tattoo looks over time. For a first tattoo, many people pick an area that is easier to heal, such as the outer upper arm or the thigh.',
          'Take your time. A tattoo is permanent, and waiting a few weeks to be sure is usually a good idea.',
        ],
      },
      {
        h2: '2. Choose a registered, hygienic studio',
        p: ['Look at healed photos of an artist’s work, not only fresh ones. Visit the studio if you can. It should be clean, the artist should wear gloves, and needles and cartridges should come out of sealed single-use packaging.'],
      },
      {
        h2: '3. Book a consultation and pay the deposit',
        p: ['The artist will talk through your design, size, price and timing. Most studios take a deposit to secure your appointment. You must be 18 or over to be tattooed in the UK, and you will usually need photo ID.'],
      },
      {
        h2: '4. Get ready for the day',
        list: [
          'Eat a proper meal beforehand and drink water.',
          'Avoid alcohol for 24 hours before, and ask your artist about medication.',
          'Wear loose clothes that give easy access to the area.',
          'Bring headphones, a snack and a drink for longer sessions.',
          'Moisturise the area in the days before so the skin is in good condition.',
        ],
      },
      {
        h2: '5. What happens on the day',
        p: ['The artist will prepare and shave the area, apply the stencil, and ask you to check the placement before starting. The tattoo itself feels different for everyone. Many people describe it as a scratching or burning sensation. Tell your artist if you need a break.'],
      },
      {
        h2: '6. Look after it afterwards',
        p: ['Follow your artist’s aftercare instructions. In general you will wash the tattoo gently, pat it dry, and apply a thin layer of suitable moisturiser or aftercare balm as advised. Avoid picking, soaking and strong sun while it heals.'],
      },
    ],
    faq: [
      { q: 'Does a first tattoo hurt a lot?', a: 'It depends on the placement and on you. Fleshy areas such as the outer arm and thigh tend to feel milder than bony or thin-skinned areas like the ribs, ankles and feet.' },
      { q: 'How old do you have to be to get a tattoo in the UK?', a: 'You must be 18 or over. It is illegal to tattoo someone under 18 in the UK, even with parental consent.' },
      { q: 'How long does a first tattoo take to heal?', a: 'The surface usually heals in around two to four weeks, although the deeper layers of skin take longer to settle fully.' },
      { q: 'Can I take someone with me?', a: 'Many studios allow a friend to come with you, but policies vary, so ask when you book.' },
    ],
    products: [
      { handle: 'foam-cleanser', label: 'Foam Cleanser' },
      { handle: 'tattoo-balm-10g', label: 'Tattoo Balm 10g' },
      { handle: 'tattoo-butter-150g', label: 'Tattoo Butter 150g' },
    ],
  },
  {
    slug: 'tattoo-pain-chart-uk',
    title: 'Tattoo Pain Chart: Which Areas Hurt Most and Least?',
    seoTitle: 'Tattoo Pain Chart: Most and Least Painful Places to Get Inked',
    description: 'A plain-English tattoo pain guide: which body areas tend to hurt most and least, why, and what you can do to make a tattoo more comfortable.',
    category: 'Tattoo basics',
    date: D,
    readMinutes: 5,
    image: CAMP.numb,
    imageAlt: 'KONG Numb collection products',
    intro: 'Everyone feels tattoo pain differently, but some areas are reliably more sensitive than others. Here is a general guide to what most people report, and how to make your session easier.',
    sections: [
      {
        h2: 'Why some areas hurt more',
        p: ['Pain depends mostly on how many nerve endings sit near the surface, how thin the skin is, and how close it is to bone. Areas with thin skin over bone and lots of nerve endings usually feel sharper than padded areas.'],
      },
      {
        h2: 'Areas that usually hurt less',
        list: ['Outer upper arm', 'Outer thigh', 'Calf', 'Upper back (away from the spine)', 'Forearm (outer side)'],
      },
      {
        h2: 'Areas that are often more painful',
        list: ['Ribs and sides', 'Spine and sternum (breastbone)', 'Inner arm, elbow ditch and armpit area', 'Ankles, feet and toes', 'Hands, fingers and wrists', 'Neck, head and face', 'Inner thigh and groin'],
      },
      {
        h2: 'How to make it more comfortable',
        list: [
          'Get a full night’s sleep and eat beforehand.',
          'Stay hydrated and avoid alcohol the day before.',
          'Breathe slowly and steadily, and keep still.',
          'Take breaks. Good artists will stop when you ask.',
          'Choose a shorter session for sensitive areas.',
          'Talk to your artist before using any numbing product. Many studios have a view on whether and when to use one.',
        ],
      },
      {
        h2: 'What about numbing products?',
        p: [
          'Some people use a numbing cream or spray designed for tattooing. Always check with your artist first, because they know how the product will behave on your skin and with their technique. Read the label and follow it exactly.',
        ],
      },
    ],
    faq: [
      { q: 'What is the most painful place to get a tattoo?', a: 'Most people say the ribs, spine, feet, ankles, hands and areas of thin skin over bone hurt the most, although it varies from person to person.' },
      { q: 'What is the least painful place to get a tattoo?', a: 'Fleshy areas such as the outer upper arm and outer thigh are generally considered easier.' },
      { q: 'Does tattoo pain get worse as the session goes on?', a: 'It can. The skin becomes more sensitive over a long session, so breaks and shorter sessions help.' },
      { q: 'Is it normal to feel faint?', a: 'It can happen, especially if you have not eaten. Tell your artist straight away and have a sugary snack and drink.' },
    ],
    products: [
      { handle: 'rapid-cream-15g', label: 'Rapid Cream 15g' },
      { handle: 'numb-instant-spray', label: 'Numb Instant Spray' },
      { handle: 'tattoo-balm-10g', label: 'Tattoo Balm 10g' },
    ],
  },
  {
    slug: 'how-to-choose-a-tattoo-artist-uk',
    title: 'How to Choose a Tattoo Artist and Studio in the UK',
    seoTitle: 'How to Choose a Tattoo Artist in the UK: 10 Things to Check',
    description: 'How to pick a good tattoo artist and a safe studio in the UK: portfolios, council registration, hygiene, consultations, reviews and red flags to avoid.',
    category: 'Tattoo basics',
    date: D,
    readMinutes: 6,
    image: CAMP.expert,
    imageAlt: 'KONG Expert collection on a studio shelf',
    intro: 'A good artist makes the difference between a tattoo you love for life and one you wish you had never had. Use this checklist to find a skilled artist and a safe studio.',
    sections: [
      {
        h2: 'Check their style and their healed work',
        p: ['Every artist has a style, whether fine line, traditional, realism, blackwork, Japanese or something else. Pick someone who does your style every day. Look at healed photos, because fresh tattoos always look their best.'],
      },
      {
        h2: 'Check the studio is registered',
        p: ['In the UK, tattooists and studios are generally required to be registered or licensed with their local council, and the rules differ slightly between England, Wales, Scotland and Northern Ireland. Ask to see the certificate, or ask the council. A legitimate studio will be happy to show you.'],
      },
      {
        h2: 'Look for good hygiene',
        list: [
          'The studio is clean and the work area is wiped down between clients.',
          'Gloves are worn and changed during the session.',
          'Needles and cartridges come in sealed single-use packaging and are opened in front of you.',
          'Ink is poured into single-use caps.',
          'Equipment is covered in barrier film or protective wraps.',
        ],
      },
      {
        h2: 'Have a proper consultation',
        p: ['A good artist asks about your skin, medical history, allergies and expectations. They should be honest about what will and will not work, including whether a design is too small or too detailed to age well.'],
      },
      {
        h2: 'Red flags to avoid',
        list: [
          'Pressure to book or pay immediately.',
          'Willing to tattoo anyone under 18.',
          'No clear price or deposit policy.',
          'No ID checks.',
          'A dirty or cramped working space.',
          'Refusing to show healed work or registration.',
        ],
      },
      {
        h2: 'Ask about aftercare',
        p: ['A good artist gives you clear written or verbal aftercare advice and is happy to answer questions after the session, including offering a touch-up if the tattoo heals unevenly.'],
      },
    ],
    faq: [
      { q: 'Do I need to book a tattoo artist far in advance?', a: 'For popular artists it can be several weeks or months. Walk-in studios may be able to fit you in sooner.' },
      { q: 'Should I choose a studio near me or travel?', a: 'Travel is worth it for an artist who suits your style, but remember you may need a touch-up and good aftercare access, so consider that.' },
      { q: 'Can I ask to see the licence?', a: 'Yes. A reputable studio will show you its council registration.' },
      { q: 'What if I am unhappy with the design on the day?', a: 'Say so before the needle touches your skin. A good artist will adjust the stencil or pause the session.' },
    ],
    products: [
      { handle: 'tattoo-balm-10g', label: 'Tattoo Balm 10g' },
      { handle: 'foam-cleanser', label: 'Foam Cleanser' },
      { handle: 'tattoo-butter-150g', label: 'Tattoo Butter 150g' },
    ],
  },
  {
    slug: 'tattoo-laws-uk',
    title: 'UK Tattoo Laws: Age Limits, Licensing and Your Rights',
    seoTitle: 'UK Tattoo Laws: Age, Licensing and What to Expect',
    description: 'A plain-English guide to UK tattoo laws: the minimum age, council registration of tattooists, hygiene rules and what a reputable studio should do.',
    category: 'Tattoo basics',
    date: D,
    readMinutes: 5,
    image: CAMP.glow,
    imageAlt: 'A clean tattoo studio worktop with KONG aftercare',
    intro: 'Tattooing is regulated in the UK to protect your health and keep underage people from being tattooed. This is a general overview, not legal advice. Rules can differ between the UK nations and change over time, so check with your local council for the latest position.',
    sections: [
      {
        h2: 'The minimum age is 18',
        p: ['It is against the law in the UK to tattoo someone under 18. Under the Tattooing of Minors Act 1969, this applies even if a parent or guardian agrees. A responsible studio will ask for photo ID and refuse to tattoo anyone who cannot prove their age.'],
      },
      {
        h2: 'Tattooists and studios must be registered or licensed',
        p: ['Councils regulate tattooing in their area. In England and Wales, tattooists and their premises have generally had to be registered with the local council, and licensing for what are called special procedures has been developing in Wales. Scotland and Northern Ireland have their own licensing arrangements. Ask the studio to show their certificate or check with the council.'],
      },
      {
        h2: 'Health and hygiene standards',
        p: ['Registered studios are inspected for cleanliness and infection control. This includes using single-use needles and cartridges, sterilising reusable equipment, and keeping the premises clean. You can also expect to be asked about health conditions and allergies before you are tattooed.'],
      },
      {
        h2: 'Your rights as a customer',
        list: [
          'You can ask to see registration and hygiene information.',
          'You should receive clear aftercare advice.',
          'You can change your mind before the tattoo starts.',
          'You can complain to the studio first, and to the local council’s environmental health team if you have concerns about hygiene.',
        ],
      },
      {
        h2: 'Home and unlicensed tattooing',
        p: ['Being tattooed in a private home or by an unregistered person carries greater risks, including infection and poor results. Councils can take action against unregistered tattooing.'],
      },
    ],
    faq: [
      { q: 'Can I get a tattoo at 16 with parental consent?', a: 'No. Tattooing anyone under 18 is illegal in the UK, even with parental consent.' },
      { q: 'How do I check a studio is licensed?', a: 'Ask to see its registration certificate, or contact the local council’s environmental health team.' },
      { q: 'Are tattoo inks regulated?', a: 'Yes. There are restrictions on certain substances in tattoo inks. Ask your artist which inks they use and that they come from reputable suppliers.' },
      { q: 'What should I do if I think I have an infection?', a: 'See a doctor or pharmacist promptly. Signs include spreading redness, heat, swelling, pus, a bad smell or fever.' },
    ],
    products: [
      { handle: 'foam-cleanser', label: 'Foam Cleanser' },
      { handle: 'tattoo-balm-10g', label: 'Tattoo Balm 10g' },
    ],
  },
  {
    slug: 'tattoo-healing-stages-week-by-week',
    title: 'Tattoo Healing Stages: What to Expect Week by Week',
    seoTitle: 'Tattoo Healing Stages Week by Week (Day-by-Day Timeline)',
    description: 'The stages of tattoo healing from day one to six weeks: redness, scabbing, peeling, itching and the cloudy “milky” phase, plus what is normal and what is not.',
    category: 'Aftercare',
    date: D,
    readMinutes: 6,
    image: CAMP.butter,
    imageAlt: 'KONG Tattoo Butter for healing tattoos',
    intro: 'Most people worry at some point during healing that something is wrong. Knowing the usual timeline makes it easier to tell normal healing from a problem. Healing varies from person to person and by placement, so treat this as a general guide.',
    sections: [
      {
        h2: 'Days 1 to 3: the fresh wound',
        p: ['The tattoo is red, tender and slightly swollen, and may weep clear fluid or ink. Wash gently, keep it clean and follow your artist’s aftercare advice.'],
      },
      {
        h2: 'Days 4 to 7: flaking and tightness',
        p: ['The tattoo starts to dry and flake. It can feel tight and itchy. Do not pick or scratch. Moisturise lightly if your artist says so.'],
      },
      {
        h2: 'Weeks 2 and 3: peeling and the cloudy look',
        p: ['Flakes and light scabs fall away. The tattoo can look dull or cloudy, sometimes called the “milky” phase. This is normal, because a thin layer of new skin has formed over the ink.'],
      },
      {
        h2: 'Weeks 3 to 6: settling in',
        p: ['The colours and lines come back to life as the skin settles. The surface is usually healed by around four to six weeks, though deeper layers keep settling for months.'],
      },
      {
        h2: 'What is normal and what is not',
        list: [
          'Normal: mild redness, tenderness, light peeling, itching, a shiny or cloudy look.',
          'See a doctor if: redness spreads, the area is hot and very swollen, you see pus, you have a fever, or the pain gets worse after a few days.',
        ],
      },
      {
        h2: 'Tips for the best result',
        list: ['Follow your artist’s advice first.', 'Keep it clean and lightly moisturised.', 'Avoid soaking in baths, pools and the sea.', 'Keep it out of the sun and use SPF once it has healed.'],
      },
    ],
    faq: [
      { q: 'How long does a tattoo take to heal?', a: 'The surface usually heals in two to four weeks, and the skin settles fully over a few months.' },
      { q: 'Why does my tattoo look faded or cloudy?', a: 'A thin layer of new skin forms over the ink while it heals, which can look dull for a few weeks. It usually clears.' },
      { q: 'Is itching normal?', a: 'Yes. Itching is common as the skin heals. Do not scratch. Gently patting or lightly moisturising can help.' },
      { q: 'Should I peel the scabs off?', a: 'No. Let them fall off naturally, otherwise you risk pulling out ink and scarring.' },
    ],
    products: [
      { handle: 'tattoo-butter-150g', label: 'Tattoo Butter 150g' },
      { handle: 'foam-cleanser', label: 'Foam Cleanser' },
      { handle: 'tattoo-balm-10g', label: 'Tattoo Balm 10g' },
    ],
  },
  {
    slug: 'swimming-gym-sun-new-tattoo',
    title: 'Swimming, Gym and Sun: What to Avoid With a New Tattoo',
    seoTitle: 'Can You Swim, Go to the Gym or Sunbathe With a New Tattoo?',
    description: 'How long to wait before swimming, exercising, sunbathing or soaking a new tattoo, plus sleep, clothing and alcohol tips for the healing period.',
    category: 'Aftercare',
    date: D,
    readMinutes: 5,
    image: CAMP.defend,
    imageAlt: 'KONG Defend suncream outdoors',
    intro: 'Daily life does not stop while your tattoo heals. Here is how to handle swimming, workouts, sun and sleep in the first weeks. Your own artist’s advice always comes first.',
    sections: [
      {
        h2: 'Swimming and soaking',
        p: ['Avoid swimming pools, the sea, hot tubs, saunas and long baths until the tattoo has fully healed, which is commonly around two to four weeks. Pools contain chemicals and the sea contains bacteria, both of which can irritate the skin or cause infection. Showers are fine if you keep them short and pat the area dry.'],
      },
      {
        h2: 'Gym and exercise',
        p: ['Light exercise is usually fine after the first couple of days, but avoid movements that stretch or rub the tattoo, and wipe away sweat gently. Skip contact sports and shared gym equipment that touches the area. Wash the tattoo after your workout.'],
      },
      {
        h2: 'Sun and sunbeds',
        p: ['Keep a healing tattoo out of direct sun and never use sunbeds. Once it has healed, use a suitable SPF to stop the colours fading.'],
      },
      {
        h2: 'Clothes and sleep',
        list: ['Wear loose, clean, breathable clothes over the area.', 'Sleep on clean sheets and avoid lying on the tattoo if you can.', 'Avoid tight straps and waistbands that rub.'],
      },
      {
        h2: 'Alcohol, pets and picking',
        list: ['Go easy on alcohol, as it can affect healing.', 'Keep pets and their fur away from the area.', 'Do not pick, scratch or peel.'],
      },
    ],
    faq: [
      { q: 'When can I swim after a tattoo?', a: 'Most artists advise waiting until the tattoo is fully healed, usually two to four weeks, but follow your artist’s advice.' },
      { q: 'Can I go to the gym after getting a tattoo?', a: 'Light exercise is usually fine after a couple of days if the tattoo is not rubbed or stretched, but ask your artist.' },
      { q: 'Can I put suncream on a new tattoo?', a: 'Not on an unhealed tattoo. Wait until it has healed, then apply a suitable SPF.' },
      { q: 'What about holidays?', a: 'Avoid getting a tattoo just before a beach holiday, because you will not be able to swim or sunbathe while it heals.' },
    ],
    products: [
      { handle: 'hydrating-suncream-spf30', label: 'Hydrating Suncream SPF30' },
      { handle: 'tattoo-sealant-spray', label: 'Tattoo Sealant Spray' },
      { handle: 'tattoo-butter-150g', label: 'Tattoo Butter 150g' },
    ],
  },
  {
    slug: 'how-to-prepare-for-a-tattoo-appointment',
    title: 'How to Prepare for a Tattoo Appointment: A Simple Checklist',
    seoTitle: 'How to Prepare for a Tattoo Appointment: Checklist and Tips',
    description: 'A practical checklist for the day before and the day of your tattoo appointment: what to eat, wear, bring and avoid, plus how to prepare your skin.',
    category: 'Tattoo basics',
    date: D,
    readMinutes: 4,
    image: CAMP.renew,
    imageAlt: 'KONG Renew products in a Manchester tattoo studio',
    intro: 'A little preparation makes a tattoo session smoother and more comfortable, and helps the tattoo heal better. Use this checklist.',
    sections: [
      {
        h2: 'The week before',
        list: ['Moisturise the area daily so your skin is in good condition.', 'Avoid sunburn and tanning on the area.', 'Do not shave it yourself. The artist will do it if needed.', 'Confirm your appointment, the design and the price.'],
      },
      {
        h2: 'The day before',
        list: ['Get a good night’s sleep.', 'Avoid alcohol.', 'Drink plenty of water.', 'Check any medication with your artist or pharmacist.'],
      },
      {
        h2: 'The day itself',
        list: ['Eat a proper meal before you go.', 'Wear loose, comfortable clothes you do not mind marking.', 'Bring photo ID, the deposit confirmation and your reference images.', 'Bring a charger, headphones and something to snack on.', 'Arrive on time but not too early.'],
      },
      {
        h2: 'Get your aftercare ready',
        p: ['Have a gentle cleanser and a suitable aftercare product at home before you go, so you are ready as soon as you get back.'],
      },
    ],
    faq: [
      { q: 'Should I eat before a tattoo?', a: 'Yes. A proper meal helps keep your blood sugar steady and lowers the chance of feeling faint.' },
      { q: 'Can I drink alcohol before a tattoo?', a: 'It is best to avoid alcohol for 24 hours before, as it can thin the blood and affect healing.' },
      { q: 'What should I wear?', a: 'Wear loose clothing that gives the artist easy access to the area.' },
      { q: 'Do I need to shave the area?', a: 'No. Your artist will shave it with a clean razor if needed.' },
    ],
    products: [
      { handle: 'foam-cleanser', label: 'Foam Cleanser' },
      { handle: 'tattoo-butter-150g', label: 'Tattoo Butter 150g' },
    ],
  },
  {
    slug: 'tattoo-touch-ups-and-fading',
    title: 'Tattoo Touch-Ups and Fading: How to Keep Ink Looking Fresh',
    seoTitle: 'Tattoo Fading and Touch-Ups: How to Keep Your Tattoo Looking Fresh',
    description: 'Why tattoos fade, when a touch-up is worth it, and the daily habits that keep tattoo colours and lines sharp for years.',
    category: 'Aftercare',
    date: D,
    readMinutes: 5,
    image: CAMP.defend,
    imageAlt: 'KONG Defend suncream for tattoo protection',
    intro: 'Every tattoo softens a little over the years, but good habits keep ink looking sharp for much longer. Here is why tattoos fade and what you can do about it.',
    sections: [
      {
        h2: 'Why tattoos fade',
        list: ['Sun exposure is the biggest cause.', 'Skin renews itself and the ink settles over time.', 'Placement matters. Hands, feet and areas that rub fade faster.', 'Dry skin dulls the look of a tattoo.', 'Ageing and weight changes can alter the shape.'],
      },
      {
        h2: 'Protect it from the sun',
        p: ['Apply a broad-spectrum SPF to healed tattoos whenever they are exposed. This is the single best thing you can do to keep colours bright.'],
      },
      {
        h2: 'Keep the skin moisturised',
        p: ['Healthy, hydrated skin shows ink at its best. A regular moisturiser keeps tattoos looking richer and smoother.'],
      },
      {
        h2: 'When to get a touch-up',
        p: ['If a tattoo heals patchy, or if lines and colours have softened after a few years, a touch-up can refresh it. Many artists offer a free touch-up within a set period after the first session. Ask about the policy when you book.'],
      },
    ],
    faq: [
      { q: 'How often do tattoos need touching up?', a: 'Many never do, but some need a touch-up after healing or after several years, especially in high-friction areas.' },
      { q: 'Do touch-ups cost extra?', a: 'Policies differ. Some artists include a free touch-up within a set time. Ask before you book.' },
      { q: 'Does moisturising stop fading?', a: 'It does not stop ageing, but hydrated skin makes tattoos look brighter and smoother.' },
      { q: 'Which colours fade fastest?', a: 'Light colours such as yellow, white and pastel shades tend to soften faster than black and dark tones.' },
    ],
    products: [
      { handle: 'hydrating-suncream-spf30', label: 'Hydrating Suncream SPF30' },
      { handle: 'tattoo-butter-150g', label: 'Tattoo Butter 150g' },
    ],
  },
]
