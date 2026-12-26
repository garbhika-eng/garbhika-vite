// Extra sections shown on the public pages.
//
// TO ADD CONTENT: find the page address below and add one more { ... } block to its list.
// TO REMOVE IT: delete the block. Nothing else in the code needs to change.
//
// Section types
//   text   heading, p: ['paragraph', ...]
//   cards  heading, items: [{ icon, title, text, href? }]
//   steps  heading, items: [{ title, text }]        (numbered automatically)
//   list   heading, groups: [{ title, items: [] }]  (checklists)
//   table  heading, columns: [], rows: [[], []]
//   alert  heading, items: [], note                 (warning signs)
// Every type also accepts: intro, links: [['Label', '/page/']]
//
// Icons are Material Symbols names (fonts.google.com/icons).
// Health statements here are general education. Please have a qualified clinician review
// this file before launch, and again whenever guidance changes.

const warningSigns = {
  type: 'alert',
  heading: 'Warning signs that need medical help straight away',
  intro: 'During pregnancy and for up to a year after birth, do not wait for your next appointment if you notice any of these:',
  items: [
    'Bleeding, or fluid leaking from the vagina',
    'Your baby moving less than usual, differently, or not at all',
    'A severe headache that will not go away, or changes in your vision',
    'Severe tummy pain that does not ease',
    'Sudden or extreme swelling of the face or hands',
    'Trouble breathing, chest pain or a racing heart',
    'Fever of 38°C (100.4°F) or higher',
    'Fainting, or dizziness that keeps coming back',
    'Pain, redness or swelling in a leg or arm',
    'Thoughts of harming yourself or your baby',
  ],
  note: 'Call 112 or go to the nearest hospital. This list is based on the US CDC urgent maternal warning signs and does not cover everything. If something feels wrong, get it checked.',
}

export const pageContent = {
  '/blog/': [
    { type: 'cards', heading: 'What we write about', intro: 'Six themes that come up again and again in pregnancy and the months after.', items: [
      { icon: 'restaurant', title: 'Food and nourishment', text: 'Everyday meals, cravings, nausea and the questions to take to your doctor.', href: '/services/pregnancy-nutrition/' },
      { icon: 'self_improvement', title: 'Movement', text: 'Gentle activity, prenatal yoga, breathing and knowing when to stop.', href: '/services/pregnancy-yoga/' },
      { icon: 'spa', title: 'Feelings and rest', text: 'Worry, mood, sleep and small practices that help you feel steadier.', href: '/services/mental-wellness/' },
      { icon: 'family_restroom', title: 'Family life', text: 'Partners, relatives, boundaries and asking for the help you need.', href: '/community/' },
      { icon: 'child_care', title: 'After birth', text: 'Recovery, feeding and the first weeks with a newborn.', href: '/pregnancy-journey/' },
      { icon: 'calendar_month', title: 'Planning ahead', text: 'Preconception checks, appointments and preparing for birth.', href: '/services/pregnancy-guidance/' },
    ] },
    { type: 'list', heading: 'What to read at each stage', intro: 'Not sure where to start? Pick the stage you are in.', groups: [
      { title: 'Before pregnancy', items: ['Health checks to book', 'Daily habits worth starting', 'Talking about money and time'] },
      { title: 'First trimester', items: ['Eating through nausea', 'Booking your first check-up', 'Handling early worry'] },
      { title: 'Second and third', items: ['Staying active safely', 'Scans and what they are for', 'Getting ready for birth'] },
      { title: 'After birth', items: ['Healing and rest', 'Feeding your baby', 'Watching your mood'] },
    ] },
    { type: 'steps', heading: 'How to use an article well', items: [
      { title: 'Read the summary', text: 'The first lines tell you whether it answers your question.' },
      { title: 'Note what applies', text: 'Write down the points that fit your own situation.' },
      { title: 'Check with your doctor', text: 'Ask before changing food, exercise, medicines or supplements.' },
      { title: 'Try one small change', text: 'One habit that lasts is better than five that do not.' },
    ] },
    { type: 'table', heading: 'Where to go for what you need', intro: 'Reading helps, and some questions need a person.', columns: ['You want to', 'Best place', 'What you get'], rows: [
      ['Understand a word', 'Glossary', 'A short, plain meaning'],
      ['Read about a topic', 'Blogs', 'Background and practical ideas'],
      ['Use the website', 'Knowledge base', 'Step-by-step instructions'],
      ['Ask about your own health', 'Your doctor or a consultation', 'Advice for your situation'],
    ], links: [['Open the glossary', '/glossary/'], ['Book a consultation', '/book-consultation/']] },
    { type: 'list', heading: 'Questions to take to your next appointment', groups: [
      { title: 'About food', items: ['Do I need any supplements?', 'What should I limit?', 'What weight change is expected?'] },
      { title: 'About activity', items: ['Which exercise suits me now?', 'What should I avoid?', 'When should I stop?'] },
      { title: 'About wellbeing', items: ['Is this mood change usual?', 'Who can I talk to?', 'What helps with sleep?'] },
      { title: 'About birth', items: ['What are my options?', 'When should I come in?', 'Who can be with me?'] },
    ] },
    warningSigns,
    { type: 'cards', heading: 'Go further than reading', items: [
      { icon: 'support_agent', title: 'Talk to an expert', text: 'Bring your questions to a one-to-one online session.', href: '/book-consultation/' },
      { icon: 'groups', title: 'Join the community', text: 'Hear how other mothers handle the same days.', href: '/community/' },
      { icon: 'mail', title: 'Suggest a topic', text: 'Tell us what you wish someone had written about.', href: '/contact-us/' },
    ] },
  ],
  '/glossary/': [
    { type: 'steps', heading: 'How to find a word', items: [
      { title: 'Search', text: 'Type the word, or part of it, into the box at the top.' },
      { title: 'Or pick a letter', text: 'Jump straight to any letter that has words.' },
      { title: 'Filter by group', text: 'Show only scans, labour, feeding or another group.' },
      { title: 'Open the word', text: 'See the full note and the words related to it.' },
    ] },
    { type: 'cards', heading: 'Words are grouped by moment', items: [
      { icon: 'favorite', title: 'Pregnancy basics', text: 'Dates, stages and the parts of the body that support your baby.' },
      { icon: 'stethoscope', title: 'Scans and tests', text: 'What the names on your reports and appointment slips mean.' },
      { icon: 'child_care', title: 'Labour and birth', text: 'Terms your care team may use as the day comes closer.' },
      { icon: 'restaurant', title: 'Baby and feeding', text: 'Words about newborns, milk and feeding.' },
      { icon: 'spa', title: 'After birth', text: 'Recovery, mood and the body in the weeks that follow.' },
      { icon: 'auto_awesome', title: 'Traditions and wellbeing', text: 'Practices and nutrients you will often hear about.' },
    ] },
    { type: 'table', heading: 'Short forms you may see on reports', intro: 'Laboratories and clinics often shorten words. Ask your care team if a report is unclear.', columns: ['Short form', 'Stands for'], rows: [
      ['ANC', 'Antenatal care'], ['EDD', 'Estimated date of delivery'], ['LMP', 'Last menstrual period'], ['GA', 'Gestational age'],
      ['GDM', 'Gestational diabetes mellitus'], ['GTT', 'Glucose tolerance test'], ['Hb', 'Haemoglobin'], ['FHR', 'Fetal heart rate'],
    ] },
    { type: 'list', heading: 'Words worth knowing before each visit', groups: [
      { title: 'Early visits', items: ['Gestational age', 'Folic acid', 'Rh factor'] },
      { title: 'Scan visits', items: ['Nuchal translucency', 'Anomaly scan', 'Placenta'] },
      { title: 'Later visits', items: ['Fundal height', 'Breech position', 'Pre-eclampsia'] },
      { title: 'After birth', items: ['Lochia', 'Colostrum', 'Baby blues'] },
    ] },
    { type: 'steps', heading: 'When a word worries you', items: [
      { title: 'Read the meaning', text: 'A word often sounds more alarming than it is.' },
      { title: 'Note where you saw it', text: 'Keep the report or message that used it.' },
      { title: 'Ask what it means for you', text: 'Only your care team can read it against your history.' },
    ], links: [['Book a consultation', '/book-consultation/']] },
    warningSigns,
    { type: 'cards', heading: 'Keep learning', items: [
      { icon: 'article', title: 'Read the blog', text: 'Longer articles on food, movement, feelings and family.', href: '/blog/' },
      { icon: 'explore', title: 'Follow the journey', text: 'See what each stage of pregnancy usually brings.', href: '/pregnancy-journey/' },
      { icon: 'mail', title: 'Ask for a word', text: 'Tell us which word we should add next.', href: '/contact-us/' },
    ] },
  ],
  '/knowledge-base/': [
    { type: 'steps', heading: 'Start here if you are new', items: [
      { title: 'Create an account', text: 'Sign up and confirm your email with the code.' },
      { title: 'Set up your profile', text: 'Add your stage and choose what you share.' },
      { title: 'Choose an expert', text: 'Read profiles and the services they offer.' },
      { title: 'Book a session', text: 'Pick a time or send a time request.' },
    ], links: [['Sign up', '/signup'], ['Book a consultation', '/book-consultation/']] },
    { type: 'cards', heading: 'What your dashboard holds', intro: 'Sign in to find these pages.', items: [
      { icon: 'event', title: 'Sessions', text: 'Upcoming and past sessions, meeting links and changes.' },
      { icon: 'assignment', title: 'Care plan', text: 'Tasks your experts add, ready to tick off.' },
      { icon: 'menu_book', title: 'Journal', text: 'A private daily check-in that you may choose to share.' },
      { icon: 'chat', title: 'Messages', text: 'Non-urgent questions for your experts.' },
      { icon: 'badge', title: 'Profile', text: 'Your stage, preferences and sharing choices.' },
      { icon: 'shield_person', title: 'Account & security', text: 'Password and sign-in settings.' },
    ] },
    { type: 'list', heading: 'Get ready for an online session', groups: [
      { title: 'Your device', items: ['Charged phone or computer', 'Camera and microphone allowed', 'A recent web browser'] },
      { title: 'Your space', items: ['Quiet and private', 'Good light on your face', 'Stable internet'] },
      { title: 'Your notes', items: ['Questions in order of importance', 'Week of pregnancy', 'Medicines you take'] },
      { title: 'Afterwards', items: ['Read the session notes', 'Tick off new tasks', 'Book a follow-up if needed'] },
    ] },
    { type: 'table', heading: 'Quick answers by task', columns: ['I want to', 'Where to go'], rows: [
      ['Change my password', 'Account & security in the dashboard'], ['Reschedule a session', 'Sessions in the dashboard'],
      ['Stop sharing health details', 'Profile in the dashboard'], ['Apply as an expert', 'Become an Expert page'],
      ['Report a problem', 'Contact us page'],
    ] },
    { type: 'steps', heading: 'If something is not working', items: [
      { title: 'Refresh the page', text: 'Then sign out and sign in again.' },
      { title: 'Check your connection', text: 'Try another network or browser.' },
      { title: 'Search the help articles', text: 'Use a single word, such as session or password.' },
      { title: 'Contact us', text: 'Tell us the page, what you did and what happened.' },
    ], links: [['Contact us', '/contact-us/']] },
    { type: 'list', heading: 'Keep your account safe', groups: [
      { title: 'Passwords', items: ['Use one only for Garbhika', 'Never share it in a message'] },
      { title: 'Codes', items: ['Verification codes are for you alone', 'Ask for a new code if one expires'] },
      { title: 'Devices', items: ['Sign out on shared computers', 'Keep your phone locked'] },
    ] },
    { type: 'cards', heading: 'Policies and more help', items: [
      { icon: 'lock', title: 'Privacy', text: 'How your information is handled.', href: '/privacy-policy' },
      { icon: 'description', title: 'Terms', text: 'The rules for using the website and booking.', href: '/terms-of-service' },
      { icon: 'quiz', title: 'FAQs', text: 'Common questions about services and care.', href: '/faqs/' },
    ] },
  ],
  '/': [
    {
      type: 'cards',
      heading: 'Everything you can do on Garbhika',
      intro: 'Start anywhere. Each part of the site is useful on its own, and together they cover body, mind and daily life.',
      items: [
        { icon: 'spa', title: 'Explore six services', text: 'Garbh Sanskar, prenatal yoga, nutrition, psychological support, mental wellness and pregnancy guidance.', href: '/services/' },
        { icon: 'groups', title: 'Meet the experts', text: 'Read profiles, see which services each professional offers and check available times.', href: '/experts/' },
        { icon: 'videocam', title: 'Book a video session', text: 'Pick an open slot or ask for a time that suits you, then join from your dashboard.', href: '/book-consultation/' },
        { icon: 'menu_book', title: 'Read the guides', text: 'Plain-language articles you can read at your own pace, on any device.', href: '/resources/' },
        { icon: 'diversity_3', title: 'Join the community', text: 'Share questions and everyday experiences with other mothers and families.', href: '/community/' },
        { icon: 'timeline', title: 'Follow your journey', text: 'See what often happens from planning a pregnancy to the weeks after birth.', href: '/pregnancy-journey/' },
      ],
    },
    {
      type: 'steps',
      heading: 'Your first week with us',
      intro: 'There is no rush. This is one easy way to get started.',
      items: [
        { title: 'Create your account', text: 'Sign up and confirm your email address with the code we send you.' },
        { title: 'Tell us your stage', text: 'Complete your profile, including where you are in your journey. It is needed before you book.' },
        { title: 'Choose one focus', text: 'Pick what matters most this week, such as sleep, food, movement or feelings.' },
        { title: 'Read or browse', text: 'Open a guide on that topic, or look at the experts who work with it.' },
        { title: 'Book when you are ready', text: 'Choose a session time, and write down two or three things you want to discuss.' },
        { title: 'Look back', text: 'At the end of the week, note what helped. Book again only if it is useful to you.' },
      ],
      links: [['Create an account', '/signup']],
    },
    {
      type: 'table',
      heading: 'A gentle day, from morning to night',
      intro: 'Small habits are easier to keep than big plans. Adjust these to your doctor’s advice and your own routine.',
      columns: ['Time of day', 'A small habit to try', 'Why it can help'],
      rows: [
        ['Waking up', 'Sit up slowly and sip some water before getting out of bed', 'Gives your body a moment, especially on queasy mornings'],
        ['Morning', 'Eat a proper breakfast and take supplements as advised', 'Steadies your energy for the first part of the day'],
        ['Midday', 'Take a short walk if your doctor says it is fine', 'Movement can ease stiffness and lift your mood'],
        ['Afternoon', 'Rest with your feet up for a few minutes', 'A pause can stop tiredness building up'],
        ['Evening', 'Try five minutes of slow breathing or quiet music', 'Helps your mind settle before night'],
        ['Night', 'From 28 weeks, go to sleep on your side', 'Side sleeping is advised as safer for your baby in later pregnancy'],
      ],
    },
    warningSigns,
    {
      type: 'cards',
      heading: 'Support for the whole family',
      intro: 'A pregnancy is carried by one person, but it can be supported by many.',
      items: [
        { icon: 'favorite', title: 'For partners', text: 'Come to appointments when invited, take on a regular chore and ask how today really went.' },
        { icon: 'family_restroom', title: 'For parents and grandparents', text: 'Share traditions as offers, not rules, and let medical advice come first.' },
        { icon: 'child_care', title: 'For older children', text: 'Read a picture book about babies, and give them a small job to feel included.' },
        { icon: 'handshake', title: 'For friends and colleagues', text: 'Offer something specific: a meal, a lift, or covering a task for an afternoon.' },
      ],
    },
  ],

  '/about-us/': [
    {
      type: 'cards',
      heading: 'Six kinds of support, one place',
      items: [
        { icon: 'self_improvement', title: 'Garbh Sanskar', text: 'Traditional, mindful practices such as music, reading and quiet time.', href: '/services/garbh-sanskar/' },
        { icon: 'sports_gymnastics', title: 'Pregnancy yoga', text: 'Gentle movement and breathing suited to each stage.', href: '/services/pregnancy-yoga/' },
        { icon: 'restaurant', title: 'Pregnancy nutrition', text: 'Practical food guidance built around what you already eat.', href: '/services/pregnancy-nutrition/' },
        { icon: 'psychology', title: 'Psychological support', text: 'Conversations with a qualified professional about how you feel.', href: '/services/psychological-support/' },
        { icon: 'spa', title: 'Mental wellness', text: 'Everyday practices for calm, rest and stress.', href: '/services/mental-wellness/' },
        { icon: 'explore', title: 'Pregnancy guidance', text: 'Help understanding stages, appointments and planning.', href: '/services/pregnancy-guidance/' },
      ],
    },
    {
      type: 'list',
      heading: 'What Garbhika is, and what it is not',
      intro: 'Being clear about this helps you get the right help at the right time.',
      groups: [
        { title: 'Garbhika is', items: ['A place to learn about pregnancy in plain language', 'A way to book video sessions with professionals', 'A community for sharing everyday experiences', 'A companion to your medical care'] },
        { title: 'Garbhika is not', items: ['An emergency service', 'A replacement for antenatal check-ups, scans or tests', 'A source of diagnosis or prescriptions through articles', 'A promise of any particular outcome'] },
      ],
    },
    {
      type: 'steps',
      heading: 'How an expert comes to be listed',
      intro: 'You should know who you are speaking to.',
      items: [
        { title: 'They apply', text: 'The professional shares their qualifications, registration details and experience.' },
        { title: 'They upload documents', text: 'Identity, degree and a qualification for each service they want to offer, along with their own photo.' },
        { title: 'Our team reviews', text: 'Every application is reviewed before a profile can appear to families.' },
        { title: 'They are listed', text: 'Verified experts show their services on their profile and set their own available times.' },
      ],
      links: [['Become an expert', '/join-as-expert']],
    },
    {
      type: 'cards',
      heading: 'Who Garbhika is for',
      items: [
        { icon: 'eco', title: 'Planning a pregnancy', text: 'Read about preparing your body, mind and home.' },
        { icon: 'pregnant_woman', title: 'Expecting mothers', text: 'Find support that fits your trimester and your questions.' },
        { icon: 'child_friendly', title: 'New mothers', text: 'Recovery, feeding, rest and feelings in the weeks after birth.' },
        { icon: 'favorite', title: 'Partners and families', text: 'Learn how to help in ways that are actually useful.' },
        { icon: 'work', title: 'Professionals', text: 'Apply to offer sessions in the services you are qualified for.' },
        { icon: 'help', title: 'Anyone with questions', text: 'Read the public guides, with or without an account.', href: '/resources/' },
      ],
    },
    {
      type: 'text',
      heading: 'Why pregnancy support goes beyond appointments',
      p: [
        'Antenatal visits look after your health and your baby’s health. Between those visits there are weeks of ordinary life, with questions about meals, sleep, work, worries and family opinions.',
        'That in-between space is what Garbhika is built for. You can read, ask, practise and talk it through, then take anything medical back to your doctor with clearer questions.',
      ],
    },
  ],

  '/services/': [
    {
      type: 'table',
      heading: 'The six services side by side',
      columns: ['Service', 'A good fit if you want to', 'Things you might talk about'],
      rows: [
        ['Garbh Sanskar', 'Build calm, meaningful daily rituals', 'Music, reading, reflection, family involvement'],
        ['Pregnancy yoga', 'Move gently and breathe well', 'Stiffness, posture, relaxation, breathing'],
        ['Nutrition', 'Feel confident about food', 'Meals, nausea, iron-rich foods, food safety'],
        ['Psychological support', 'Talk about how you feel', 'Worry, low mood, past experiences, relationships'],
        ['Mental wellness', 'Manage everyday stress', 'Rest, routines, mindfulness, screen habits'],
        ['Pregnancy guidance', 'Understand what comes next', 'Stages, appointments, birth and newborn planning'],
      ],
    },
    {
      type: 'cards',
      heading: 'Start with how you feel this week',
      intro: 'These are starting points, not diagnoses. Any new or severe symptom should go to your doctor first.',
      items: [
        { icon: 'restaurant', title: 'Queasy or off your food', text: 'Nutrition can help you find meals that are easier to manage.', href: '/services/pregnancy-nutrition/' },
        { icon: 'accessibility_new', title: 'Stiff back or tired legs', text: 'Ask your doctor, then explore gentle prenatal movement.', href: '/services/pregnancy-yoga/' },
        { icon: 'mood_bad', title: 'Worried or low', text: 'A psychological support session gives you space to talk.', href: '/services/psychological-support/' },
        { icon: 'bedtime', title: 'Restless or overwhelmed', text: 'Mental wellness practices can help you slow down.', href: '/services/mental-wellness/' },
        { icon: 'help', title: 'Full of questions', text: 'Pregnancy guidance helps you sort and prioritise them.', href: '/services/pregnancy-guidance/' },
        { icon: 'music_note', title: 'Wanting a quiet ritual', text: 'Garbh Sanskar offers mindful practices to share.', href: '/services/garbh-sanskar/' },
      ],
    },
    {
      type: 'steps',
      heading: 'How booking a session works',
      items: [
        { title: 'Choose a service and expert', text: 'Read the profile and check the session length and price shown.' },
        { title: 'Pick a time', text: 'Book an open slot, or send a request for a morning, afternoon or evening.' },
        { title: 'Get confirmation', text: 'Time requests are accepted by the expert, or new times are proposed to you.' },
        { title: 'Join by video', text: 'Open your dashboard at the session time and join from there.' },
        { title: 'Note your next step', text: 'Write down one or two things you want to try or ask your doctor.' },
        { title: 'Follow up', text: 'Book another session only if it helps you. There is no set number.' },
      ],
      links: [['Book a session', '/book-consultation/']],
    },
    {
      type: 'list',
      heading: 'Get ready for a video session',
      groups: [
        { title: 'Your space', items: ['A quiet spot where you can talk freely', 'Soft light in front of you, not behind you', 'Water and a comfortable seat'] },
        { title: 'Your device', items: ['A stable internet connection', 'Camera and microphone allowed in your browser', 'Battery charged or charger plugged in'] },
        { title: 'Your notes', items: ['Your due date or stage', 'Current medicines and supplements', 'Recent reports that relate to your question'] },
      ],
    },
    {
      type: 'text',
      heading: 'When a session is not the right first step',
      p: [
        'For bleeding, severe pain, reduced baby movements, fever, trouble breathing or thoughts of self-harm, do not wait for a booking. Call 112 or go to a hospital.',
        'For diagnosis, test results, medicines and decisions about delivery, speak with your doctor. Wellness sessions work best alongside that care.',
      ],
    },
  ],

  '/services/garbh-sanskar/': [
    {
      type: 'steps',
      heading: 'A 20-minute daily practice to try',
      intro: 'Shorten it or skip parts. Comfort matters more than doing it perfectly.',
      items: [
        { title: 'Settle (3 minutes)', text: 'Sit with your back supported. Breathe slowly and let your shoulders drop.' },
        { title: 'Listen (5 minutes)', text: 'Play gentle music, a raga, a lullaby or a chant that feels familiar.' },
        { title: 'Read aloud (5 minutes)', text: 'A short story, poem or verse. Your voice is the point, not the performance.' },
        { title: 'Talk to your baby (3 minutes)', text: 'Describe your day, share a hope or simply say hello.' },
        { title: 'Give thanks (2 minutes)', text: 'Write down one good moment from today, however small.' },
        { title: 'Rest (2 minutes)', text: 'Sit quietly for a moment before you get up.' },
      ],
    },
    {
      type: 'table',
      heading: 'A gentle weekly planner',
      columns: ['Day', 'Focus', 'An easy idea'],
      rows: [
        ['Monday', 'Music', 'Listen to one instrumental piece with your eyes closed'],
        ['Tuesday', 'Stories', 'Read a folk tale with a kind message'],
        ['Wednesday', 'Nature', 'Sit near plants or take a short, slow walk'],
        ['Thursday', 'Breathing', 'Practise a longer out-breath for five minutes'],
        ['Friday', 'Creativity', 'Draw, make rangoli, knit or arrange flowers'],
        ['Saturday', 'Family', 'Invite your partner or an elder to sing or share a memory'],
        ['Sunday', 'Rest', 'Do nothing on purpose, and enjoy it'],
      ],
    },
    {
      type: 'cards',
      heading: 'Ideas to choose from',
      items: [
        { icon: 'music_note', title: 'Sound', text: 'Soft instrumentals, ragas, lullabies, bhajans or chants you already love, at a comfortable volume.' },
        { icon: 'auto_stories', title: 'Reading', text: 'Stories about courage and kindness, poetry, or scripture if it is part of your life.' },
        { icon: 'palette', title: 'Making', text: 'Drawing, embroidery, gardening or cooking something for the pleasure of it.' },
        { icon: 'park', title: 'Nature', text: 'Morning light, a balcony garden, or watching the sky for a few minutes.' },
        { icon: 'record_voice_over', title: 'Connection', text: 'Talking and humming to your baby, alone or with your partner.' },
        { icon: 'edit_note', title: 'Reflection', text: 'A small notebook for hopes, worries and letters to your baby.' },
      ],
    },
    {
      type: 'text',
      heading: 'What we can and cannot promise',
      p: [
        'Babies can hear sounds in later pregnancy, and calm routines can help a mother relax and feel connected. Those are good reasons to enjoy these practices.',
        'There is no reliable evidence that any practice guarantees a baby’s intelligence, appearance or temperament, and nothing can choose a baby’s sex. Prenatal sex selection is illegal in India. Treat such claims with caution.',
      ],
    },
    {
      type: 'list',
      heading: 'Set up a calm corner',
      groups: [
        { title: 'Comfort', items: ['A chair or cushion with back support', 'Fresh air and a comfortable temperature', 'Water within reach'] },
        { title: 'Calm', items: ['Phone on silent', 'Soft lighting', 'Avoid heavy smoke from incense or candles'] },
        { title: 'Care', items: ['Do not hold your breath', 'Change position whenever you need to', 'Stop if you feel dizzy or unwell'] },
      ],
    },
  ],

  '/services/pregnancy-yoga/': [
    {
      type: 'cards',
      heading: 'Movements often used in prenatal classes',
      intro: 'Learn these with a qualified instructor, and only after your doctor says activity is safe for you.',
      items: [
        { icon: 'waves', title: 'Cat and cow', text: 'On hands and knees, gently round and relax the back in time with the breath.' },
        { icon: 'self_improvement', title: 'Seated side stretch', text: 'Sitting tall, reach one arm over to make room around the ribs.' },
        { icon: 'king_bed', title: 'Wide-knee child’s pose', text: 'Knees apart to make space, with cushions under the chest and head.' },
        { icon: 'chair', title: 'Supported squat', text: 'Holding a sturdy chair or wall, lower only as far as feels easy.' },
        { icon: 'spa', title: 'Supported butterfly', text: 'Soles together, with cushions under the knees and the back upright.' },
        { icon: 'bedtime', title: 'Side-lying rest', text: 'Lie on your side with pillows under the bump and between the knees.' },
      ],
    },
    {
      type: 'steps',
      heading: 'Pelvic floor exercises',
      intro: 'These muscles support your bladder, bowel and womb. You can practise them sitting, standing or lying on your side.',
      items: [
        { title: 'Find the muscles', text: 'Imagine stopping yourself passing wind and urine at the same time.' },
        { title: 'Squeeze and lift', text: 'Tighten gently while you keep breathing. Keep your tummy and thighs relaxed.' },
        { title: 'Hold, then let go', text: 'Hold for a few seconds, building towards ten, then release fully.' },
        { title: 'Repeat through the day', text: 'A common target is three sets of about eight squeezes a day.' },
      ],
    },
    {
      type: 'text',
      heading: 'How much movement is enough?',
      p: [
        'If your pregnancy is healthy and your doctor agrees, a common goal is about 150 minutes of moderate activity a week, for example 30 minutes on five days. Walking, swimming and prenatal yoga all count.',
        'Use the talk test: you should be able to speak in full sentences but not sing. If you were inactive before, begin with ten minutes and build up slowly.',
        'Your doctor may advise limits if you have certain heart or lung conditions, a low-lying placenta later in pregnancy, pre-eclampsia, a risk of early labour or severe anaemia.',
      ],
    },
    {
      type: 'list',
      heading: 'What to set up before class',
      groups: [
        { title: 'Props', items: ['A non-slip mat', 'Two cushions or a bolster', 'Yoga blocks or thick books', 'A sturdy chair'] },
        { title: 'Comfort', items: ['Loose, stretchy clothes', 'A cool, airy room, never hot yoga', 'Water to sip', 'A light snack beforehand if you need it'] },
        { title: 'Avoid', items: ['Lying flat on your back for long periods', 'Deep twists through the belly', 'Anything with a risk of falling', 'Pushing into pain'] },
      ],
    },
    {
      type: 'text',
      heading: 'Returning to movement after birth',
      p: [
        'Every recovery is different. Ask your doctor when to begin, especially after a caesarean birth or a difficult delivery.',
        'Short walks, breathing and pelvic floor work are usual first steps. Slow down and get advice if bleeding becomes heavier, or if you notice pain, leaking or a heavy feeling in the pelvis.',
      ],
    },
  ],

  '/services/pregnancy-nutrition/': [
    {
      type: 'table',
      heading: 'A sample day on an Indian plate',
      intro: 'This is an example, not a prescription. Your doctor or dietitian can adapt it to your health, region and taste.',
      columns: ['Meal', 'Idea', 'What it adds'],
      rows: [
        ['Early morning', 'A few soaked almonds or walnuts and a fruit', 'Healthy fats and fibre'],
        ['Breakfast', 'Vegetable poha, idli with sambar, or besan chilla with curd', 'Energy and protein'],
        ['Mid-morning', 'Seasonal fruit with roasted chana', 'Fibre, iron and protein'],
        ['Lunch', 'Roti or rice, dal, seasonal sabzi, washed salad and curd', 'A balanced plate'],
        ['Evening', 'Buttermilk with roasted makhana or cooked sprouts', 'Calcium and a light boost'],
        ['Dinner', 'Vegetable khichdi, or millet roti with pasteurised paneer and vegetables', 'Gentle on digestion'],
        ['Bedtime', 'Warm pasteurised milk, if you enjoy it', 'Calcium and comfort'],
      ],
    },
    {
      type: 'cards',
      heading: 'Smart snacks for between meals',
      items: [
        { icon: 'nutrition', title: 'Fruit and nuts', text: 'A banana, guava or apple with a small handful of nuts.' },
        { icon: 'egg', title: 'Boiled egg or paneer', text: 'Quick protein. Cook eggs until firm and choose pasteurised paneer.' },
        { icon: 'grain', title: 'Roasted chana or makhana', text: 'Crunchy, filling and easy to carry.' },
        { icon: 'soup_kitchen', title: 'Vegetable upma or chilla', text: 'A warm option when you want something savoury.' },
        { icon: 'local_drink', title: 'Curd or lassi', text: 'Cooling, with calcium. Go light on added sugar.' },
        { icon: 'restaurant', title: 'Idli or dhokla', text: 'Steamed, light and easy when you feel queasy.' },
      ],
    },
    {
      type: 'text',
      heading: 'Drinks, caffeine and supplements',
      p: [
        'Keep water nearby and sip through the day. Buttermilk, coconut water and homemade lemon water add variety.',
        'Keep caffeine to no more than 200 mg a day, about two mugs of instant coffee. Tea, cola and chocolate also count. Avoid alcohol, and ask before using herbal remedies.',
        'Folic acid (usually 400 micrograms a day) is advised from before pregnancy until 12 weeks; some people need a higher dose. Take iron, calcium and other supplements as your doctor prescribes.',
      ],
    },
    {
      type: 'list',
      heading: 'Kitchen hygiene checklist',
      intro: 'Food-borne illness can matter more during pregnancy, so a few habits are worth keeping.',
      groups: [
        { title: 'While preparing', items: ['Wash your hands often', 'Wash fruit, vegetables and herbs well', 'Keep raw meat and fish apart from ready food'] },
        { title: 'While cooking', items: ['Cook eggs, meat and fish right through', 'Boil or use pasteurised milk', 'Cook sprouts before eating'] },
        { title: 'Afterwards', items: ['Refrigerate leftovers promptly', 'Reheat until steaming hot', 'When in doubt, throw it out'] },
      ],
    },
    {
      type: 'text',
      heading: 'If you have gestational diabetes',
      p: [
        'This is a kind of high blood sugar that can appear in pregnancy. It is usually checked around 24 to 28 weeks, sometimes earlier. It is common and manageable with care.',
        'Your care team will set your plan. Regular meals, spreading rice, roti and other carbohydrates across the day, and gentle movement after meals are often part of it. Do not skip meals or cut food drastically on your own.',
      ],
    },
  ],

  '/services/psychological-support/': [
    {
      type: 'table',
      heading: 'Baby blues, depression or anxiety?',
      intro: 'Only a professional can diagnose. This helps you decide how soon to reach out.',
      columns: ['What you notice', 'When it happens', 'What to do'],
      rows: [
        ['Tearful and up and down (baby blues)', 'The first days after birth, gone within two weeks', 'Rest, support and company; tell someone if it lasts'],
        ['Low mood or loss of interest (depression)', 'During pregnancy or any time in the first year', 'Speak to your doctor or a mental health professional'],
        ['Constant worry, racing thoughts or panic (anxiety)', 'During pregnancy or after birth', 'Ask for help; effective support exists'],
        ['Confusion, seeing or hearing things, or feeling unusually high', 'Often suddenly, in the first weeks after birth', 'Emergency: call 112 or go to hospital'],
      ],
    },
    {
      type: 'alert',
      heading: 'Get help right now if',
      items: [
        'You have thoughts of harming yourself or your baby',
        'You do not feel able to keep yourself or your baby safe',
        'You feel confused, or see or hear things others do not',
        'You cannot sleep at all and your thoughts will not slow down',
      ],
      note: 'Call 112 or go to the nearest hospital, and ask someone to stay with you. Tele-MANAS, India’s free 24-hour mental health helpline, is on 14416.',
    },
    {
      type: 'steps',
      heading: 'A grounding exercise for anxious moments',
      intro: 'Look around you and take your time with each step.',
      items: [
        { title: 'Five things you can see', text: 'Name them one by one: a window, a cup, a colour.' },
        { title: 'Four things you can feel', text: 'Your feet on the floor, the fabric on your arm.' },
        { title: 'Three things you can hear', text: 'A fan, traffic, your own breathing.' },
        { title: 'Two things you can smell', text: 'Or two smells you like to remember.' },
        { title: 'One thing you can taste', text: 'A sip of water, or the taste left from your last meal.' },
        { title: 'One kind thing to tell yourself', text: 'For example: this feeling is hard, and it can pass.' },
      ],
    },
    {
      type: 'cards',
      heading: 'Words that can help you ask',
      intro: 'Starting is often the hardest part. Borrow any of these.',
      items: [
        { icon: 'chat', title: 'To your partner', text: '“I have been feeling low for a while, and I need you to listen before we fix anything.”' },
        { icon: 'stethoscope', title: 'To your doctor', text: '“My mood and sleep have changed. Can we talk about my mental health today?”' },
        { icon: 'family_restroom', title: 'To family', text: '“It would really help if you could take over cooking on some days this week.”' },
        { icon: 'support_agent', title: 'To a counsellor', text: '“I am not sure where to begin, but I know I do not want to carry this alone.”' },
      ],
    },
    {
      type: 'text',
      heading: 'After a pregnancy loss',
      p: [
        'Miscarriage and stillbirth bring real grief, and there is no correct way or timeline to feel it. Partners grieve too, often quietly.',
        'Your body needs care as well, so keep your medical follow-up. A counsellor can help when the sadness feels too heavy, when sleep or daily life stays disrupted, or before trying again. Indian law also provides leave after miscarriage for eligible employees.',
      ],
    },
  ],

  '/services/mental-wellness/': [
    {
      type: 'steps',
      heading: 'A five-minute breathing break',
      items: [
        { title: 'Get comfortable', text: 'Sit with support, or lie on your side. Rest your hands where they like.' },
        { title: 'Breathe in gently', text: 'Through your nose for a slow count of four.' },
        { title: 'Breathe out longer', text: 'For a count of six, as if cooling a cup of chai.' },
        { title: 'Keep it soft', text: 'No breath holding and no straining. Shorten the count if you need to.' },
        { title: 'Check in', text: 'After a few rounds, notice your jaw, shoulders and hands.' },
        { title: 'Return gently', text: 'Sit for a moment before standing, especially if you feel light-headed.' },
      ],
    },
    {
      type: 'table',
      heading: 'Notice your stress signals',
      intro: 'Spotting them early makes them easier to answer.',
      columns: ['Where it shows', 'You might notice', 'One small step'],
      rows: [
        ['Body', 'Tight shoulders, headaches, shallow breathing', 'Stretch gently and lengthen your out-breath'],
        ['Thoughts', 'Looping worries, expecting the worst', 'Write the worry down, then one thing you can do'],
        ['Feelings', 'Irritable, tearful or flat', 'Tell one person how today feels'],
        ['Habits', 'Scrolling late, skipping meals, avoiding people', 'Pick one routine to restore this week'],
      ],
      links: [['Psychological support', '/services/psychological-support/']],
    },
    {
      type: 'list',
      heading: 'A bedtime routine that helps you rest',
      groups: [
        { title: 'An hour before', items: ['Eat a light meal or snack', 'Dim the lights', 'Note tomorrow’s to-dos so you can let them go'] },
        { title: 'Half an hour before', items: ['Put screens away', 'Wash or shower with warm, not very hot, water', 'Listen to something calm'] },
        { title: 'In bed', items: ['From 28 weeks, go to sleep on your side', 'Use pillows under the bump and between your knees', 'If you wake on your back, just roll to your side'] },
      ],
    },
    {
      type: 'cards',
      heading: 'Journal prompts for quiet moments',
      items: [
        { icon: 'edit_note', title: 'Today', text: 'What gave me a little energy today, and what took it away?' },
        { icon: 'favorite', title: 'Body', text: 'What is my body doing that I can be grateful for?' },
        { icon: 'psychology', title: 'Worry', text: 'What is on my mind, and which part of it can I influence?' },
        { icon: 'group', title: 'Support', text: 'Who could I ask for help, and with what exactly?' },
        { icon: 'wb_sunny', title: 'Hope', text: 'What is one moment with my baby that I am looking forward to?' },
        { icon: 'bedtime', title: 'Rest', text: 'How did I sleep, and what might help me tonight?' },
      ],
    },
    {
      type: 'text',
      heading: 'Taming information overload',
      p: [
        'Searching symptoms late at night can turn a small question into a long worry. Try saving questions in a note and reading during the day.',
        'Choose a few trusted sources, mute group chats that leave you anxious, and take medical questions to your doctor. It is fine to say you do not want to hear birth stories right now.',
      ],
    },
  ],

  '/services/pregnancy-guidance/': [
    {
      type: 'list',
      heading: 'Tests and checks you may hear about',
      intro: 'Your doctor decides what you need and when. Ask what each one is for and when results arrive.',
      groups: [
        { title: 'Early pregnancy', items: ['Blood group and blood count', 'Blood pressure and weight', 'Urine tests', 'Dating or early ultrasound'] },
        { title: 'Middle months', items: ['Detailed anomaly scan, usually around 18 to 20 weeks', 'Glucose test, often around 24 to 28 weeks', 'Tetanus and diphtheria (Td) doses as scheduled'] },
        { title: 'Later months', items: ['Blood pressure and urine checks', 'Baby’s growth and position', 'Repeat blood tests if advised'] },
      ],
    },
    {
      type: 'list',
      heading: 'Hospital bag checklist',
      intro: 'Pack a few weeks early, and ask your hospital what it provides.',
      groups: [
        { title: 'Documents', items: ['Photo ID', 'Antenatal records and scan reports', 'Blood group report', 'Insurance or scheme papers', 'Important phone numbers'] },
        { title: 'For you', items: ['Loose front-opening clothes', 'Maternity pads and comfortable underwear', 'Slippers and toiletries', 'Phone charger'] },
        { title: 'For your baby', items: ['Soft clothes and a cap', 'Clean wraps or blankets', 'Nappies', 'A going-home outfit'] },
      ],
    },
    {
      type: 'cards',
      heading: 'Thinking through your birth plan',
      intro: 'A plan is a conversation starter. Births can change course, and changing your mind is allowed.',
      items: [
        { icon: 'group', title: 'Company', text: 'Who would you like with you, and does your hospital allow it?' },
        { icon: 'self_improvement', title: 'Comfort', text: 'Breathing, movement, positions, music or massage.' },
        { icon: 'medication', title: 'Pain relief', text: 'Ask which options are available and what each involves.' },
        { icon: 'child_care', title: 'First hour', text: 'Skin-to-skin contact and starting to breastfeed.' },
        { icon: 'alt_route', title: 'If things change', text: 'How would you like decisions to be explained to you?' },
        { icon: 'home', title: 'Visitors', text: 'Who may visit, and when would you like quiet?' },
      ],
    },
    {
      type: 'text',
      heading: 'Government support in India',
      p: [
        'Under the Pradhan Mantri Surakshit Matritva Abhiyan, pregnant women in the second and third trimesters can get a free antenatal check-up at designated government health facilities on the 9th of every month.',
        'Many eligible employees can take up to 26 weeks of paid maternity leave, with conditions that differ by case. Ask your employer, and ask your local health worker (ASHA or ANM) about schemes in your area.',
      ],
    },
    {
      type: 'steps',
      heading: 'The first days with your newborn',
      items: [
        { title: 'First hour', text: 'Skin-to-skin contact and, where possible, the first breastfeed. Ask for help early.' },
        { title: 'Before you leave', text: 'Ask about birth-dose vaccines (BCG, oral polio and hepatitis B) and your next visit.' },
        { title: 'First week', text: 'Keep your baby warm, keep the cord clean and dry, and attend the check-up.' },
        { title: 'Any time', text: 'Get help urgently if your baby will not feed, is very sleepy or floppy, has fast or hard breathing, a fever or feels cold, has fits, or looks yellow in the first day.' },
      ],
    },
  ],

  '/experts/': [
    {
      type: 'table',
      heading: 'Who to ask about what',
      columns: ['Your question', 'Who can help', 'Also worth knowing'],
      rows: [
        ['What should I eat if my iron is low?', 'Nutrition professional', 'Share your blood report and follow your doctor’s treatment'],
        ['My back aches when I walk', 'Your doctor first, then a prenatal yoga instructor', 'Pain with bleeding or tightening needs urgent care'],
        ['I cannot stop worrying', 'Psychologist or counsellor', 'Urgent risk: call 112 or 14416'],
        ['I want a calm daily ritual', 'Garbh Sanskar guide', 'Practices should feel comfortable, never forced'],
        ['What happens at my next stage?', 'Pregnancy guidance professional', 'Bring your due date and recent notes'],
        ['Feeding is painful or difficult', 'Your doctor or a lactation consultant', 'Ask early; do not wait for it to get worse'],
      ],
    },
    {
      type: 'steps',
      heading: 'After your first session',
      items: [
        { title: 'Notice how it felt', text: 'Did you feel heard, and did you understand the advice?' },
        { title: 'Check the plan', text: 'Is it realistic for your home, work and health?' },
        { title: 'Tell your doctor', text: 'Mention any change in food, movement or treatment you are considering.' },
        { title: 'Decide what is next', text: 'Book again, or choose a different expert. Both are fine.' },
      ],
    },
    {
      type: 'cards',
      heading: 'Questions to bring to each specialist',
      items: [
        { icon: 'restaurant', title: 'Nutrition', text: 'How can I fit this advice into the food we cook at home?' },
        { icon: 'self_improvement', title: 'Yoga', text: 'Which movements should I skip at my stage?' },
        { icon: 'psychology', title: 'Psychological support', text: 'How do sessions work, and what stays between us?' },
        { icon: 'spa', title: 'Mental wellness', text: 'What can I practise for five minutes a day?' },
        { icon: 'music_note', title: 'Garbh Sanskar', text: 'How can my family join in without pressure?' },
        { icon: 'explore', title: 'Guidance', text: 'What should I prepare before my next appointment?' },
      ],
    },
    {
      type: 'list',
      heading: 'Signs of good care, and reasons to pause',
      groups: [
        { title: 'Good signs', items: ['Asks about your health history first', 'Explains in words you understand', 'Respects your choices and culture', 'Sends you to a doctor when needed'] },
        { title: 'Reasons to pause', items: ['Promises a guaranteed result', 'Tells you to stop prescribed medicine', 'Discourages check-ups or scans', 'Pushes you to buy products'] },
      ],
    },
    {
      type: 'text',
      heading: 'It is fine to get a second opinion',
      p: [
        'You are allowed to ask questions, take time and see someone else. Good professionals expect it.',
        'Carry your reports and a short note of what you were told. If two opinions differ on a medical matter, ask your treating doctor to explain the difference.',
      ],
    },
  ],

  '/pregnancy-journey/': [
    {
      type: 'table',
      heading: 'Your antenatal visits at a glance',
      intro: 'The World Health Organization suggests at least eight contacts with a health professional. Your doctor may plan more or different timings.',
      columns: ['Visit', 'About which week', 'Things you might discuss'],
      rows: [
        ['1', 'Up to 12 weeks', 'Due date, health history, first tests, folic acid'],
        ['2', '20 weeks', 'Scan findings, movements, diet'],
        ['3', '26 weeks', 'Glucose test, blood count, blood pressure'],
        ['4', '30 weeks', 'Baby’s growth, sleep, work plans'],
        ['5', '34 weeks', 'Birth preferences, warning signs'],
        ['6', '36 weeks', 'Baby’s position, hospital bag'],
        ['7', '38 weeks', 'Signs of labour, who to call'],
        ['8', '40 weeks', 'Plan if labour has not started'],
      ],
    },
    {
      type: 'cards',
      heading: 'How your baby grows',
      intro: 'Broad milestones only. Every pregnancy has its own pace.',
      items: [
        { icon: 'eco', title: 'First trimester', text: 'The heart begins to beat and the main organs start to form.' },
        { icon: 'child_care', title: 'Second trimester', text: 'Most mothers first feel movements between 16 and 24 weeks.' },
        { icon: 'pregnant_woman', title: 'Third trimester', text: 'Your baby gains weight, responds to sounds and usually turns head-down.' },
      ],
    },
    warningSigns,
    {
      type: 'list',
      heading: 'A short checklist for each stage',
      groups: [
        { title: 'Before pregnancy', items: ['See a doctor for a check-up', 'Start folic acid', 'Review regular medicines'] },
        { title: 'First trimester', items: ['Book your first antenatal visit', 'Ask what to avoid', 'Rest when you can'] },
        { title: 'Second trimester', items: ['Attend the anomaly scan', 'Notice your baby’s movements', 'Plan leave from work'] },
        { title: 'Third trimester', items: ['Pack your hospital bag', 'Agree who to call and how to get there', 'Learn the signs of labour'] },
        { title: 'After birth', items: ['Keep your check-ups', 'Ask for feeding support', 'Accept help at home'] },
        { title: 'The first year', items: ['Keep vaccinations on schedule', 'Ask about starting solids near six months', 'Make time for your own health'] },
      ],
    },
    {
      type: 'table',
      heading: 'Check-ups after birth',
      intro: 'The World Health Organization advises at least four postnatal contacts for mother and baby.',
      columns: ['When', 'For you', 'For your baby'],
      rows: [
        ['First 24 hours', 'Bleeding, blood pressure, temperature', 'Breathing, warmth, first feed'],
        ['Day 3 (48 to 72 hours)', 'Feeding, pain, mood', 'Feeding, weight, jaundice'],
        ['Days 7 to 14', 'Wound or stitches, rest, mood', 'Cord, weight gain'],
        ['Week 6', 'Recovery, contraception, mental health', 'Growth and vaccines'],
      ],
    },
  ],

  '/community/': [
    {
      type: 'cards',
      heading: 'Kind conversation guidelines',
      intro: 'A few shared habits make any group feel safer.',
      items: [
        { icon: 'hearing', title: 'Listen first', text: 'Sometimes people want company, not solutions.' },
        { icon: 'record_voice_over', title: 'Speak for yourself', text: 'Say “this is what happened to me”, not “this is what you must do”.' },
        { icon: 'medical_services', title: 'Leave medicine to doctors', text: 'Avoid suggesting medicines, doses or skipping tests.' },
        { icon: 'volunteer_activism', title: 'Respect choices', text: 'Feeding, birth and work decisions differ from family to family.' },
        { icon: 'lock', title: 'Keep stories private', text: 'What someone shares is theirs to tell.' },
        { icon: 'schedule', title: 'Reply when you can', text: 'Nobody owes an instant answer, and it is fine to step away.' },
      ],
    },
    {
      type: 'list',
      heading: 'Conversation starters',
      groups: [
        { title: 'Getting to know each other', items: ['Which stage are you in?', 'What has surprised you so far?', 'What is one thing that made this week easier?'] },
        { title: 'Everyday life', items: ['What snacks are working for you?', 'How are you managing work and rest?', 'What helps you sleep?'] },
        { title: 'Looking ahead', items: ['What are you preparing at home?', 'What would you like to ask a new mother?', 'Who is in your support circle?'] },
      ],
    },
    {
      type: 'list',
      heading: 'Protect your privacy',
      groups: [
        { title: 'Keep to yourself', items: ['ID numbers and documents', 'Reports that show your name or hospital number', 'Your address, phone number and daily routine'] },
        { title: 'Think twice about', items: ['Photos of your baby or other children', 'Details about your partner or family', 'Screenshots of other members’ messages'] },
        { title: 'Be careful of', items: ['Anyone asking for money or verification codes', 'Sellers of “miracle” remedies', 'Pressure to move to private chats'] },
      ],
    },
    {
      type: 'text',
      heading: 'When someone seems to be struggling',
      p: [
        'You do not have to fix it. Answer kindly, say you are glad they shared, and encourage them to speak with a doctor or counsellor.',
        'If someone mentions harming themselves or their baby, or describes an urgent symptom, encourage them to call 112 right away. Tele-MANAS offers free mental health support on 14416. Look after yourself too.',
      ],
    },
    {
      type: 'steps',
      heading: 'Making the most of a group session',
      items: [
        { title: 'Before', text: 'Check the day and time in IST and find a quiet place.' },
        { title: 'During', text: 'Share as much or as little as you like. Listening counts.' },
        { title: 'After', text: 'Take a short pause, and note any question to ask your doctor.' },
      ],
    },
  ],

  '/resources/': [
    {
      type: 'table',
      heading: 'Short forms you may see on reports',
      intro: 'Ask your doctor to explain any result. Never judge a number on its own.',
      columns: ['Short form', 'What it stands for'],
      rows: [
        ['LMP', 'Last menstrual period, often used to estimate the due date'],
        ['GA', 'Gestational age: how far along the pregnancy is'],
        ['Hb', 'Haemoglobin, checked for anaemia'],
        ['BP', 'Blood pressure'],
        ['USG', 'Ultrasound scan'],
        ['NT scan', 'Nuchal translucency scan, done around 11 to 14 weeks'],
        ['OGTT', 'Oral glucose tolerance test, for gestational diabetes'],
        ['FHR', 'Fetal heart rate'],
        ['Td', 'Tetanus and adult diphtheria vaccine'],
      ],
    },
    {
      type: 'cards',
      heading: 'Reading list by topic',
      items: [
        { icon: 'restaurant', title: 'Food and nutrients', text: 'Balanced plates, sample meals and food safety.', href: '/services/pregnancy-nutrition/' },
        { icon: 'self_improvement', title: 'Movement', text: 'Prenatal yoga, pelvic floor and how much is enough.', href: '/services/pregnancy-yoga/' },
        { icon: 'psychology', title: 'Feelings', text: 'Worry, low mood, baby blues and when to get help.', href: '/services/psychological-support/' },
        { icon: 'bedtime', title: 'Rest and calm', text: 'Breathing, sleep routines and stress signals.', href: '/services/mental-wellness/' },
        { icon: 'music_note', title: 'Traditions', text: 'Garbh Sanskar practices and a weekly planner.', href: '/services/garbh-sanskar/' },
        { icon: 'timeline', title: 'Stages', text: 'Visits, milestones and checklists from start to after birth.', href: '/pregnancy-journey/' },
      ],
    },
    {
      type: 'cards',
      heading: 'Free help in India',
      items: [
        { icon: 'emergency', title: '112', text: 'The national emergency number.' },
        { icon: 'call', title: '14416', text: 'Tele-MANAS: free mental health support, day and night, in many languages.' },
        { icon: 'calendar_month', title: '9th of the month', text: 'Free antenatal check-ups at designated government facilities (PMSMA).' },
        { icon: 'local_hospital', title: 'Your health centre', text: 'ASHA and ANM workers can guide you on check-ups, supplements and schemes.' },
      ],
    },
    {
      type: 'list',
      heading: 'Before your next scan or visit',
      groups: [
        { title: 'Carry', items: ['Your earlier reports', 'A list of medicines and supplements', 'Your ID and any scheme or insurance card'] },
        { title: 'Note down', items: ['New symptoms and when they began', 'Changes in sleep, appetite or mood', 'Your three most important questions'] },
        { title: 'Ask', items: ['What did today’s result show?', 'What should make me call you?', 'When is my next visit?'] },
      ],
    },
    {
      type: 'steps',
      heading: 'How to use this library well',
      items: [
        { title: 'Pick one topic', text: 'Reading a single subject is easier to remember than skimming ten.' },
        { title: 'Check it fits you', text: 'General advice may not apply to your health or stage.' },
        { title: 'Try one change', text: 'Start small and see how it feels for a week.' },
        { title: 'Talk it over', text: 'Take anything medical to your doctor before acting on it.' },
      ],
    },
  ],

  '/success-stories/': [
    {
      type: 'steps',
      heading: 'Thinking of sharing your story?',
      intro: 'Your experience might help someone feel less alone. Share only what you are comfortable with.',
      items: [
        { title: 'Choose one moment', text: 'A worry, a change or something that helped. It need not be your whole journey.' },
        { title: 'Protect people', text: 'Leave out names, hospitals and details that others would not want shared.' },
        { title: 'Say what was true for you', text: 'Describe your experience without turning it into advice.' },
        { title: 'Send it to us', text: 'Write to us through the contact page and tell us how you would like to be credited.' },
      ],
      links: [['Contact us', '/contact-us/']],
    },
    {
      type: 'cards',
      heading: 'Prompts to reflect on your own journey',
      items: [
        { icon: 'flag', title: 'A beginning', text: 'How did you feel when you first found out?' },
        { icon: 'favorite', title: 'A helper', text: 'Who made things easier, and what did they do?' },
        { icon: 'trending_up', title: 'A change', text: 'What do you do differently now?' },
        { icon: 'psychology', title: 'A hard day', text: 'What got you through it?' },
        { icon: 'wb_sunny', title: 'A wish', text: 'What would you tell another mother at the start?' },
        { icon: 'group', title: 'Your people', text: 'Who would you like to thank, and for what?' },
      ],
    },
    {
      type: 'list',
      heading: 'Moments worth writing down',
      groups: [
        { title: 'During pregnancy', items: ['The day you found out', 'The first scan', 'The first kick you felt', 'A family celebration or godh bharai'] },
        { title: 'Around birth', items: ['Who was with you', 'The first hold', 'The name you chose and why'] },
        { title: 'Early months', items: ['A first smile', 'A night you are proud of getting through', 'Something that made you laugh'] },
      ],
    },
    {
      type: 'text',
      heading: 'A letter to your baby',
      p: [
        'Some parents like to write one letter in each trimester. Tell your baby what the world is like today, what you are cooking, which song is playing and what you hope for them.',
        'Keep it somewhere safe. There are no rules, and three lines on a busy day are enough.',
      ],
    },
    {
      type: 'text',
      heading: 'If a story worries you',
      p: [
        'Birth and pregnancy stories can be vivid. Someone else’s difficult day does not predict yours.',
        'If something you read keeps coming back to mind, pause, and talk it through with your doctor or a counsellor. They can look at your own situation.',
      ],
    },
  ],

  '/contact-us/': [
    {
      type: 'cards',
      heading: 'Choose the right place to go',
      items: [
        { icon: 'emergency', title: 'Medical emergency', text: 'Call 112 or go to a hospital. Do not use the contact form.' },
        { icon: 'call', title: 'Feeling unsafe or overwhelmed', text: 'Tele-MANAS is free and open day and night on 14416.' },
        { icon: 'event', title: 'A booked session', text: 'Check your dashboard first, then write to us with the date and time.', href: '/dashboard' },
        { icon: 'badge', title: 'Joining as an expert', text: 'See who can apply and what to have ready.', href: '/join-as-expert' },
        { icon: 'mail', title: 'Anything else', text: 'Use the form on this page and tell us how we can help.' },
        { icon: 'help', title: 'General questions', text: 'The FAQ page may already have your answer.', href: '/faqs/' },
      ],
    },
    {
      type: 'table',
      heading: 'Quick answers you can find yourself',
      columns: ['If you want to', 'Go to'],
      rows: [
        ['Reset your password', 'Forgot password, linked from the log-in page'],
        ['See experts and their times', 'The Experts page'],
        ['Read about a topic', 'The Resources page'],
        ['Meet other mothers', 'The Community page'],
        ['Understand each stage', 'The Pregnancy Journey page'],
      ],
      links: [['Experts', '/experts/'], ['Resources', '/resources/'], ['Community', '/community/']],
    },
    {
      type: 'list',
      heading: 'Keep your account safe',
      groups: [
        { title: 'Do', items: ['Use a password you do not use elsewhere', 'Log out on shared phones and computers', 'Check the web address before you sign in'] },
        { title: 'Never share', items: ['Verification codes or passwords', 'Card numbers, PINs or UPI PINs', 'Screenshots that show private reports'] },
        { title: 'Be alert', items: ['Unexpected calls asking for money', 'Links that pressure you to act fast', 'Accounts pretending to be experts'] },
      ],
    },
    {
      type: 'text',
      heading: 'For organisations and professionals',
      p: [
        'Workplaces, hospitals, community groups and educators can write to us about working together.',
        'Tell us who you are, what you have in mind, who it would serve and the best way to reach you.',
      ],
    },
    {
      type: 'steps',
      heading: 'Writing a message that is easy to act on',
      items: [
        { title: 'Say what you need', text: 'One clear sentence at the start helps most.' },
        { title: 'Add the basics', text: 'The page or service involved, and the date if something went wrong.' },
        { title: 'Leave out secrets', text: 'No passwords, codes or card details.' },
        { title: 'Check your email address', text: 'A small typo means a reply cannot reach you.' },
      ],
    },
  ],

  '/book-consultation/': [
    {
      type: 'table',
      heading: 'Open slot or time request?',
      columns: ['', 'Open slot', 'Time request'],
      rows: [
        ['Best when', 'A listed time suits you', 'Listed times do not work for you'],
        ['You choose', 'An exact day and time', 'A day and a window: morning, afternoon or evening'],
        ['What happens next', 'It is booked once you finish the booking steps', 'The expert accepts, or proposes other times'],
      ],
      intro: 'Which options you see depends on the expert. All times are in India Standard Time.',
    },
    {
      type: 'cards',
      heading: 'Questions to bring, by service',
      items: [
        { icon: 'restaurant', title: 'Nutrition', text: 'What should a typical day of meals look like for me?' },
        { icon: 'self_improvement', title: 'Yoga', text: 'What is safe for my stage and fitness level?' },
        { icon: 'psychology', title: 'Psychological support', text: 'How can I manage this worry between sessions?' },
        { icon: 'spa', title: 'Mental wellness', text: 'How do I build a routine I can keep?' },
        { icon: 'music_note', title: 'Garbh Sanskar', text: 'Where should a beginner start?' },
        { icon: 'explore', title: 'Guidance', text: 'What should I be preparing for in the next month?' },
      ],
    },
    {
      type: 'list',
      heading: 'Your first-session checklist',
      groups: [
        { title: 'About you', items: ['Due date or stage', 'Health conditions and allergies', 'Medicines and supplements'] },
        { title: 'About your question', items: ['What you hope to get from the session', 'What you have already tried', 'Recent reports that relate to it'] },
        { title: 'Practical', items: ['Quiet space and headphones', 'Camera and microphone tested', 'Pen and paper for notes'] },
      ],
    },
    {
      type: 'steps',
      heading: 'Joining your video session',
      items: [
        { title: 'Sign in early', text: 'Open your dashboard a few minutes before the start time.' },
        { title: 'Open your session', text: 'Find the booking and choose Join session.' },
        { title: 'Allow camera and microphone', text: 'Your browser will ask. You can change this in its settings.' },
        { title: 'If the call drops', text: 'Rejoin from the same booking, and check your connection.' },
      ],
    },
    {
      type: 'text',
      heading: 'Including your partner or family',
      p: [
        'Some conversations are easier together. If you would like someone to sit in, mention it in your booking notes so the expert knows.',
        'You can also choose to speak alone. Say so at the start of the session, and find a space where you feel free to talk.',
      ],
    },
  ],

  '/faqs/': [
    {
      type: 'cards',
      heading: 'Quick guides',
      items: [
        { icon: 'restaurant', title: 'Eating well', text: 'Sample meals, snacks and kitchen hygiene.', href: '/services/pregnancy-nutrition/' },
        { icon: 'self_improvement', title: 'Moving safely', text: 'Movements, pelvic floor and what to avoid.', href: '/services/pregnancy-yoga/' },
        { icon: 'psychology', title: 'Feeling low or anxious', text: 'What is common and when to get help.', href: '/services/psychological-support/' },
        { icon: 'timeline', title: 'Your visits', text: 'Check-up timings before and after birth.', href: '/pregnancy-journey/' },
        { icon: 'event_available', title: 'Booking', text: 'Open slots, time requests and video sessions.', href: '/book-consultation/' },
        { icon: 'diversity_3', title: 'Community', text: 'Guidelines, privacy and group sessions.', href: '/community/' },
      ],
    },
    {
      type: 'table',
      heading: 'Words used on this site',
      columns: ['Word', 'Meaning'],
      rows: [
        ['Service', 'One of the areas of support, such as nutrition or yoga'],
        ['Expert', 'A professional who has been verified'],
        ['Session', 'A booked video conversation or class with an expert'],
        ['Time request', 'Asking for a day and window when listed slots do not suit you'],
        ['Dashboard', 'Your signed-in space for sessions and profile'],
        ['Group session', 'A scheduled gathering with several members'],
      ],
    },
    {
      type: 'alert',
      heading: 'If something feels wrong, do not wait for an answer here',
      items: [
        'Bleeding or fluid leaking',
        'Baby moving less or differently',
        'Severe headache, vision changes or severe pain',
        'Trouble breathing or chest pain',
        'Thoughts of harming yourself or your baby',
        'Fever of 38°C (100.4°F) or higher',
      ],
      note: 'Call 112 or go to the nearest hospital.',
    },
    {
      type: 'steps',
      heading: 'Still looking for something?',
      items: [
        { title: 'Search the guides', text: 'The Resources page is organised by topic.' },
        { title: 'Check your stage', text: 'The Pregnancy Journey page explains what often comes next.' },
        { title: 'Ask the community', text: 'Others may have been in a similar place.' },
        { title: 'Write to us', text: 'Send your question through the contact page.' },
      ],
      links: [['Resources', '/resources/'], ['Contact us', '/contact-us/']],
    },
  ],

  '/join-as-expert': [
    {
      type: 'cards',
      heading: 'Why professionals join',
      items: [
        { icon: 'travel_explore', title: 'Reach expecting mothers', text: 'Your profile shows your photo, headline, background and services.' },
        { icon: 'videocam', title: 'Work by video', text: 'Run sessions online from a suitable, private space.' },
        { icon: 'schedule', title: 'Set your own hours', text: 'Add your working days and times, in India Standard Time.' },
        { icon: 'tune', title: 'Shape your sessions', text: 'Choose the session title, length and price within the limits shown in your workspace.' },
        { icon: 'event_available', title: 'Choose how to be booked', text: 'Offer instant slots, accept time requests, or both.' },
        { icon: 'forum', title: 'Lead group sessions', text: 'Propose a group session, and our team reviews it first.' },
      ],
    },
    {
      type: 'table',
      heading: 'Services and the qualification to upload',
      columns: ['Service', 'Qualification document'],
      rows: [
        ['Garbh Sanskar & Coaching', 'Garbh Sanskar or prenatal education training certificate'],
        ['Pregnancy Yoga', 'Yoga instructor qualification or certification'],
        ['Pregnancy Nutrition', 'Nutrition or dietetics qualification certificate'],
        ['Psychological Support', 'Psychology qualification and applicable professional registration'],
        ['Mental Wellness', 'Mental wellness or counselling qualification certificate'],
        ['Pregnancy Guidance', 'Maternal health or pregnancy guidance qualification'],
        ['Lactation', 'Lactation consultant qualification or certification'],
      ],
    },
    {
      type: 'table',
      heading: 'What your application status means',
      columns: ['Status', 'What to do'],
      rows: [
        ['Complete your application', 'Add the remaining details, documents and photo, then submit'],
        ['Pending admin review', 'Wait for our team; you can check back in your workspace'],
        ['More information requested', 'Read the feedback and send what is asked for'],
        ['Changes needed before resubmission', 'Fix the points noted and submit again'],
        ['Verified', 'Set up your sessions, hours and bookings'],
      ],
    },
    {
      type: 'steps',
      heading: 'After you are verified',
      items: [
        { title: 'Describe your sessions', text: 'Set a title, service type, length and price.' },
        { title: 'Add your hours', text: 'Choose working days and times.' },
        { title: 'Open bookings', text: 'Turn on instant bookings if you want them, and switch on accepting bookings.' },
        { title: 'Meet by video', text: 'Join each session from your workspace at the booked time.' },
      ],
    },
    {
      type: 'list',
      heading: 'Good practice with expecting mothers',
      groups: [
        { title: 'Always', items: ['Work within your qualification', 'Ask about medical history before advising', 'Explain options and get consent', 'Keep what you hear confidential'] },
        { title: 'Refer on', items: ['Urgent warning signs, straight away', 'Signs of depression, anxiety or risk of harm', 'Anything needing diagnosis or medicines'] },
        { title: 'Never', items: ['Advise stopping prescribed treatment', 'Promise outcomes', 'Make claims about a baby’s sex or intelligence'] },
      ],
    },
    {
      type: 'list',
      heading: 'Tips for a strong application',
      groups: [
        { title: 'Your profile', items: ['A clear, recent photo with a plain background', 'A headline that says exactly what you do', 'A short background in friendly, plain language'] },
        { title: 'Your documents', items: ['Readable scans, all corners visible', 'Names that match across documents', 'Expiry dates filled in where asked'] },
      ],
    },
  ],
}
