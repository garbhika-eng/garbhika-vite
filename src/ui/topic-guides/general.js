// In-depth educational copy for the main (non-service) public pages.

const URGENT =
  "If you think you or your baby may be in danger, call your local emergency number (112 in India) or go to the nearest hospital.";

export const generalGuides = {
  "/": {
    eyebrow: "Pregnancy wellness, explained",
    title: "A closer look at supported pregnancy care",
    intro:
      "Garbhika brings together practical guidance, traditional wisdom and wellbeing support in one place. Here is a short tour of the ideas behind the website, and how you can use it at whichever stage of pregnancy you are in.",
    sections: [
      {
        id: "what",
        h: "What does ‘pregnancy wellness’ mean?",
        p: [
          "Pregnancy wellness looks at the whole experience of pregnancy, not only the medical side. It includes how you eat, move, rest and feel, the relationships and routines around you, and how prepared you feel for birth and life with a newborn.",
          "It works alongside clinical care. Your doctor or midwife looks after tests, scans, diagnosis and treatment. Wellness support helps with the everyday questions in between: what to eat when nausea strikes, what gentle movement feels right, how to ease worry, or simply how to find reliable information.",
        ],
      },
      {
        id: "body-mind",
        h: "Looking after body, mind and daily life",
        list: {
          t: "Three areas of support",
          items: [
            "Body: nutrition, prenatal yoga and gentle movement, rest and recovery",
            "Mind: psychological support, mental wellness practices, mindfulness and relaxation",
            "Daily life: routines, family conversations, planning for leave, birth and the early weeks with a baby",
          ],
        },
        p: [
          "These areas influence each other. A poor night’s sleep can affect mood, and a worried mind can affect appetite. Looking at the bigger picture can make it easier to find what is actually helping.",
        ],
      },
      {
        id: "tradition",
        h: "Where tradition and modern knowledge meet",
        p: [
          "Many families grow up with pregnancy customs, from special foods to songs, prayers and rituals of rest. Garbhika respects these traditions, and offers Garbh Sanskar guidance for those who want to explore them mindfully.",
          "At the same time, modern antenatal care and research offer important safety information. The aim is not to choose between tradition and science, but to help you combine what is meaningful with what is well supported, always guided by your healthcare team.",
        ],
      },
      {
        id: "stage",
        h: "Different stages, different questions",
        p: [
          "The questions you have early in pregnancy are rarely the ones you will have later. Early on, many people ask about nausea, tiredness and who to tell. Later, the focus often moves to movement, sleep, birth preparation and what to expect afterwards. The pregnancy journey section walks through each stage, from preparing for pregnancy to postpartum recovery, so you can find information that is relevant to where you are right now.",
        ],
      },
      {
        id: "start",
        h: "Ways to start",
        list: {
          t: "Pick whichever feels easiest",
          items: [
            "Browse the services to see which topic matches your current question",
            "Read the resource library at your own pace, one stage at a time",
            "Meet the experts and look for a profile that fits your needs",
            "Join the community to hear from other expecting mothers",
            "Book a consultation when you would like to talk things through",
          ],
        },
      },
    ],
    faqs: [
      [
        "Is Garbhika only for first-time mothers?",
        "No. Garbhika is designed for anyone who is preparing for pregnancy, currently pregnant or recovering after birth, whether it is a first or a later pregnancy.",
      ],
      [
        "Do I need to be in a certain trimester to use the services?",
        "No. You can explore services at any stage, including before pregnancy and after birth. Practitioners tailor their guidance to the stage you are in.",
      ],
      [
        "Can my partner or family use the website too?",
        "Yes. Partners and family members can read the guides, learn how to support you and join conversations about the topics you want help with.",
      ],
    ],
    note: {
      t: "Care note",
      text: "Garbhika’s guidance is complementary to medical care and does not replace advice from your doctor or midwife.",
    },
  },

  "/about-us/": {
    eyebrow: "How we think",
    title: "Our approach to pregnancy wellness",
    intro:
      "Garbhika exists because pregnancy involves far more than appointments. People often need practical, kind and trustworthy support in the spaces between them. These are the principles that shape how we describe and offer that support.",
    sections: [
      {
        id: "whole",
        h: "Seeing the whole person",
        p: [
          "Pregnancy affects your body, emotions, relationships and routines all at once. We try to look at all of these together, which is why Garbhika covers nutrition, movement, emotional wellbeing, traditional practices and general guidance under one roof.",
        ],
      },
      {
        id: "balance",
        h: "Respecting tradition, valuing evidence",
        p: [
          "Practices such as Garbh Sanskar matter deeply to many families. We present them as supportive, mindful practices and are careful not to overstate what they can do. Where health or safety is involved, we encourage people to follow guidance from their healthcare team.",
        ],
      },
      {
        id: "complement",
        h: "Complementary to clinical care",
        p: [
          "Garbhika does not provide emergency care and does not replace your doctor or midwife. Our guides and practitioners support understanding, preparation and wellbeing. For diagnosis, treatment, test results or urgent symptoms, your healthcare team comes first.",
        ],
      },
      {
        id: "individual",
        h: "Every pregnancy is individual",
        p: [
          "There is no single ‘right’ way to be pregnant. Health, culture, family, work, finances and personal preferences all shape what makes sense for you. Good guidance listens first, and offers options rather than rules.",
        ],
      },
      {
        id: "people",
        h: "Including partners and families",
        p: [
          "Pregnancy is shared by the people around you. We include information for partners, parents and other support people, because understanding what is happening makes it easier to help in practical, caring ways.",
        ],
      },
      {
        id: "experts",
        h: "Qualified people, clearly described",
        p: [
          "Our expert directory shows each professional’s listed services and qualifications so you can see who might be a good fit. Experts apply, provide their professional details and documents, and are reviewed before joining. If something matters to you and you cannot see it on a profile, you are always welcome to ask before booking.",
        ],
      },
      {
        id: "journey",
        h: "Support that follows your journey",
        p: [
          "Garbhika is organised around the stages of pregnancy: preparation, the three trimesters, birth preparation and postpartum recovery. This lets you find help that matches where you are now and plan ahead for what may come next.",
        ],
      },
    ],
  },

  "/services/": {
    eyebrow: "How the services fit together",
    title: "Choosing and combining services",
    intro:
      "Garbhika offers six areas of support. Some people use just one. Others combine several as their needs change through pregnancy. This guide helps you see how they relate to one another.",
    sections: [
      {
        id: "question",
        h: "Start from your question",
        list: {
          t: "Match what is on your mind to a service",
          items: [
            "“I want a calmer, more mindful pregnancy.” Explore Garbh Sanskar & Coaching",
            "“How can I stay active safely?” Explore Pregnancy Yoga",
            "“What should I be eating?” Explore Pregnancy Nutrition",
            "“I feel anxious, low or overwhelmed.” Explore Psychological Support",
            "“I would like practical ways to relax and manage stress.” Explore Mental Wellness",
            "“I do not know where to start.” Explore Pregnancy Guidance",
          ],
        },
      },
      {
        id: "overlap",
        h: "How the services overlap",
        p: [
          "Psychological Support and Mental Wellness are related but different. Psychological Support offers conversations with qualified professionals about emotional concerns. Mental Wellness focuses on everyday practices, such as relaxation, mindfulness and rest, that help you feel steadier.",
          "Garbh Sanskar and Pregnancy Yoga both use breathing, calm and awareness, but Garbh Sanskar draws on traditional practices such as music, meditation and reflection, while Pregnancy Yoga centres on movement and body awareness. Pregnancy Nutrition connects with almost everything else, as food affects energy, mood and sleep.",
        ],
      },
      {
        id: "week",
        h: "What a combined week might look like",
        p: [
          "Everyone’s mix is different, but here is an idea of how services can sit side by side without taking over your schedule:",
        ],
        list: {
          t: "An example",
          items: [
            "A short Garbh Sanskar or mindfulness practice on most mornings",
            "A weekly prenatal yoga class or home practice, if your doctor says it is suitable",
            "A nutrition conversation to plan meals for the next few weeks",
            "A counselling session when you want to talk something through",
            "A guidance conversation before a key appointment or decision",
          ],
        },
      },
      {
        id: "stage",
        h: "Changing needs by stage",
        p: [
          "Early pregnancy often brings questions about nausea, tiredness and emotional changes, so nutrition and wellness support can be especially useful. In the middle months many people look for gentle movement and connection. Later on, birth preparation, sleep and emotional readiness often come to the fore, and after birth, recovery and feeding support matter most.",
        ],
      },
      {
        id: "prepare",
        h: "Getting ready for your first session",
        list: {
          t: "A little preparation helps",
          items: [
            "Write down two or three things you would most like to discuss",
            "Note your stage of pregnancy or expected due date, if you know it",
            "Bring any advice or restrictions from your healthcare team",
            "Think about your schedule and whether online or in-person works better",
          ],
        },
      },
    ],
    note: {
      t: "Care note",
      text: "All services are complementary to clinical care. They do not diagnose or treat medical conditions.",
    },
  },

  "/experts/": {
    eyebrow: "Finding the right professional",
    title: "Who does what: a guide to the experts",
    intro:
      "Different professionals support different parts of pregnancy. Knowing what each one typically does makes it easier to choose the right person for your question.",
    sections: [
      {
        id: "roles",
        h: "Common types of experts and what they help with",
        list: {
          t: "Roles at a glance",
          items: [
            "Pregnancy coaches and guides: help you organise questions, understand stages and plan ahead",
            "Prenatal yoga instructors: teach adapted movement, breathing and relaxation",
            "Nutritionists and dietitians: help with meal planning, food preferences and eating challenges",
            "Counsellors and psychologists: offer confidential conversations about emotions, stress and adjustment",
            "Garbh Sanskar practitioners: guide traditional practices such as music, meditation and reflection",
          ],
        },
      },
      {
        id: "scope",
        h: "Understanding scope of practice",
        p: [
          "Each professional works within a defined scope. A yoga instructor does not diagnose back pain. A nutritionist does not prescribe medicine. A counsellor does not treat physical symptoms. Doctors, obstetricians and midwives remain responsible for your medical care, including prenatal tests, medicines and any complications.",
          "A good practitioner will be open about what is within and outside their scope and will suggest you speak to your healthcare team when appropriate.",
        ],
      },
      {
        id: "profile",
        h: "Reading a profile",
        list: {
          t: "Things worth checking",
          items: [
            "Listed qualifications, training and years of experience",
            "The services offered and the stages of pregnancy they work with",
            "Languages spoken, so you can talk comfortably",
            "Availability, format (online or in person) and session length",
            "Anything specific that matters to you, such as cultural background or approach",
          ],
        },
      },
      {
        id: "questions",
        h: "Questions to ask before booking",
        list: {
          t: "Consider asking",
          items: [
            "How do you work with people at my stage of pregnancy?",
            "What does a first session look like?",
            "How do you adapt your approach to health conditions or doctor’s advice?",
            "How is my information kept private?",
            "What happens if I need to reschedule?",
          ],
        },
      },
    ],
  },

  "/pregnancy-journey/": {
    layout: "timeline",
    eyebrow: "Stage-by-stage guide",
    title: "What to expect, and how to look after yourself, at every stage",
    intro:
      "This guide goes into more detail on each stage of the pregnancy journey. Every pregnancy is different, so treat the information as a general starting point and follow the advice of your healthcare team for your own situation.",
    sections: [
      {
        id: "stage-preparation",
        chip: "Before pregnancy",
        h: "Preparing for pregnancy",
        p: [
          "Preparation, often called preconception care, is a chance to get your body, routines and mind ready before you conceive. It is helpful for anyone planning a pregnancy, whether it is your first or a later one. It is also a good time for partners to think about their own health.",
        ],
        list: {
          t: "Things people commonly consider",
          items: [
            "Booking a preconception check-up to review your health history, medicines and vaccinations",
            "Asking about folic acid and any other supplements before you start trying",
            "Getting long-term conditions such as thyroid issues, diabetes or high blood pressure reviewed",
            "Moving towards a balanced diet and regular, comfortable physical activity",
            "Stopping smoking and alcohol, and asking for help if this is difficult",
            "Learning about your cycle and when you are most likely to conceive",
            "Thinking about finances, work, leave and the support you can count on",
            "Taking time to talk with your partner about hopes, worries and expectations",
          ],
        },
      },
      {
        id: "stage-first",
        chip: "Weeks 1–13",
        h: "First trimester (about weeks 1 to 13)",
        p: [
          "The first trimester is a period of rapid change inside the body, even if little is visible on the outside. By the end of it, your baby’s major organs have begun to form.",
          "Common experiences include tiredness, nausea or vomiting, breast tenderness, frequent urination, food aversions, mood swings and emotional sensitivity. Not everyone has all of these, and having few symptoms is also normal.",
        ],
        list: {
          t: "What often helps",
          items: [
            "Booking your first antenatal appointment and asking what tests to expect",
            "Eating small, frequent meals and sipping fluids if you feel nauseous",
            "Resting when you can, as tiredness is a normal part of this stage",
            "Discussing supplements, medicines and any long-term conditions with your doctor",
            "Choosing a few trusted people to share the news with, when you are ready",
            "Starting gentle breathing or relaxation if it helps you feel calmer",
          ],
        },
        note: {
          t: "Seek prompt advice",
          text: "Contact your doctor if you have vaginal bleeding, severe abdominal pain, fever, or vomiting so often that you cannot keep fluids down.",
        },
      },
      {
        id: "stage-second",
        chip: "Weeks 14–27",
        h: "Second trimester (about weeks 14 to 27)",
        p: [
          "Many people find energy and appetite improve in the second trimester. The bump becomes more visible, and most mothers begin to feel their baby move, commonly somewhere between about 16 and 25 weeks. From around the middle of pregnancy, babies also start to respond to sound.",
          "Aches in the back or lower abdomen, leg cramps, heartburn, skin changes and nasal congestion are common. Scans and screening tests are often scheduled in this trimester, such as a detailed anatomy scan and a blood sugar test, though timing varies with your doctor’s plan.",
        ],
        list: {
          t: "Ideas for this stage",
          items: [
            "Keep up balanced meals with enough protein, iron and calcium",
            "Explore gentle, pregnancy-appropriate movement if your doctor agrees",
            "Practise pelvic floor awareness and relaxed breathing",
            "Begin thinking about leave from work, childcare and household help",
            "Enjoy connecting with your baby through music, talking or journaling",
            "Look into antenatal classes and where you would like to give birth",
          ],
        },
      },
      {
        id: "stage-third",
        chip: "Weeks 28–40",
        h: "Third trimester (about weeks 28 to 40)",
        p: [
          "In the final stretch your baby grows quickly and your body prepares for birth. You may feel breathless, notice swelling in the feet and ankles, find sleep harder, need the toilet more often, and have practice tightenings known as Braxton Hicks contractions.",
          "Many doctors encourage mothers to become familiar with their baby’s usual pattern of movement and to report any noticeable decrease promptly. Your healthcare team can explain what is right for you.",
        ],
        list: {
          t: "What to focus on",
          items: [
            "Rest, side-lying sleep with pillow support, and short, frequent meals",
            "Attending all scheduled check-ups and tests",
            "Learning the signs of labour and who to call",
            "Packing a hospital bag and arranging transport",
            "Preparing your partner, family and workplace for the weeks ahead",
            "Setting aside time for calm, such as breathing practice or quiet reflection",
          ],
        },
        note: {
          t: "Seek prompt advice",
          text: "Contact your healthcare team urgently for reduced baby movements, severe headache, vision changes, sudden swelling of the face or hands, bleeding, fluid leaking, or regular painful contractions before 37 weeks.",
        },
      },
      {
        id: "stage-birth",
        chip: "Getting ready for labour",
        h: "Preparing for birth",
        p: [
          "Birth preparation is partly practical and partly emotional. Learning how labour usually unfolds, what choices might be available to you and how to ask for support can help you feel calmer on the day.",
          "A birth plan is best seen as a list of preferences rather than a script. Labour can be unpredictable, and flexibility is valuable. Talk it through with your doctor or midwife so you understand what is possible at your chosen hospital or birth centre.",
        ],
        list: {
          t: "Common signs that labour may be starting",
          items: [
            "Contractions that become regular, stronger and closer together",
            "A show, which is a mucus-like discharge that may be streaked with blood",
            "Waters breaking, either as a gush or a trickle",
            "Persistent lower back pain that comes and goes",
          ],
        },
        p2: [
          "Ask your healthcare team exactly when you should call or come in. Instructions can differ based on your health and how far you live from the hospital. Many mothers also find it useful to talk about pain-relief options, positions, birth companions, skin-to-skin contact, feeding and what happens if a caesarean birth is needed.",
        ],
      },
      {
        id: "stage-postpartum",
        chip: "After birth",
        h: "Postpartum recovery and the fourth trimester",
        p: [
          "The weeks after birth are sometimes called the fourth trimester. Your body recovers from pregnancy and birth while you adjust to a new person in your life and to broken sleep. Recovery is rarely a straight line, and being gentle with yourself matters.",
          "You may notice bleeding for several weeks, cramps as your womb shrinks, soreness from stitches or a caesarean wound, breast changes as milk comes in, tiredness and swings in mood. Rest, nourishing food, fluids, help with household tasks and feeding support can make a big difference.",
        ],
        list: {
          t: "Contact your healthcare team promptly if you have",
          items: [
            "Very heavy bleeding, such as soaking a pad in an hour, or passing large clots",
            "Fever, chills, or foul-smelling discharge",
            "Severe headache, blurred vision or high blood pressure readings",
            "Pain, swelling or redness in one leg, or chest pain or breathlessness",
            "A wound that is red, swollen, leaking or increasingly painful",
            "Persistent low mood, intense anxiety, or thoughts of harming yourself or your baby",
          ],
        },
        p2: [
          "Many families follow traditional postpartum customs such as a period of rest, massage and special foods, and these can offer valuable support and care. If any custom involves extreme heat, restricted fluids or delaying medical care, please talk to your healthcare provider.",
        ],
        note: { t: "Emergency", text: URGENT },
      },
    ],
  },

  "/community/": {
    eyebrow: "Peer support",
    title: "Getting the most from a pregnancy community",
    intro:
      "Talking to others who are going through something similar can ease isolation and spark practical ideas. This short guide explains what peer support can and cannot offer, and how to take part in a way that feels comfortable.",
    sections: [
      {
        id: "why",
        h: "Why peer support helps",
        p: [
          "Hearing “me too” can be a relief, especially when you are dealing with symptoms or feelings that seem hard to explain. Other mothers can share practical tips, recommend resources and remind you that you are not alone. Many people also find that supporting someone else boosts their own confidence.",
        ],
      },
      {
        id: "offers",
        h: "What a community can offer",
        list: {
          t: "Examples",
          items: [
            "Shared experiences about symptoms, routines and daily life",
            "Ideas for food, movement and relaxation that have worked for others",
            "A sense of belonging when friends and family are far away",
            "Encouragement before and after appointments",
            "A reminder that there is a wide range of ‘normal’",
          ],
        },
      },
      {
        id: "limits",
        h: "What it cannot replace",
        p: [
          "Peer experiences are personal. What worked for one person may not suit you, and no group member can diagnose, interpret symptoms or advise on medicines. If something worries you, take it to your doctor or midwife, not to the group.",
        ],
      },
      {
        id: "etiquette",
        h: "Taking part comfortably",
        list: {
          t: "Gentle guidelines",
          items: [
            "Share only what you feel comfortable sharing, and avoid posting personal contact or medical details",
            "Listen with kindness, even when your experience is different",
            "Avoid comparing bodies, birth plans or feeding choices",
            "Treat other people’s stories as private",
            "Take a break whenever it starts to feel overwhelming",
          ],
        },
      },
      {
        id: "partners",
        h: "For partners and support people",
        p: [
          "Partners can benefit from hearing how others are coping too. Learning what helped other families, such as sharing night-time tasks or attending scans together, can spark new ideas for your own household.",
        ],
      },
    ],
  },

  "/resources/": {
    eyebrow: "Reading guide",
    title: "Using pregnancy information well",
    intro:
      "There is a lot of pregnancy information online, and not all of it is reliable. This page helps you read critically, understand common terms and separate popular myths from what is generally recommended.",
    sections: [
      {
        id: "check",
        h: "How to check a source",
        list: {
          t: "Questions worth asking",
          items: [
            "Who wrote this, and what are their qualifications?",
            "When was it published or updated? Guidance can change over time",
            "Does it refer to recognised health organisations or research?",
            "Is it trying to sell something, or promising guaranteed results?",
            "Does it say that individual advice from your doctor still comes first?",
          ],
        },
      },
      {
        id: "myths",
        h: "Common myths and what is generally said",
        list: {
          t: "Myth and reality",
          items: [
            "‘You need to eat for two.’ Energy needs rise only modestly in later pregnancy, so quality and variety matter more than quantity",
            "‘All exercise is dangerous in pregnancy.’ For many people with healthy pregnancies, suitable activity is encouraged, but this should be confirmed with your doctor",
            "‘Heartburn means the baby will have lots of hair.’ This is a popular belief, and not a reliable medical rule",
            "‘Cravings tell you the baby’s sex.’ There is no evidence for this, and any claim to predict or influence a baby’s sex should be treated with caution",
            "‘Feeling sad means you will be a bad mother.’ Emotional ups and downs are common, and support is available",
          ],
        },
      },
      {
        id: "glossary",
        h: "A short glossary of common terms",
        glossary: [
          ["Antenatal", "Care during pregnancy, before birth. Also called prenatal."],
          ["Postnatal / postpartum", "The period after birth."],
          ["Trimester", "One of three roughly three-month stages of pregnancy."],
          ["Estimated due date (EDD)", "The approximate date your baby is expected, usually calculated from your last period or an early scan."],
          ["Anomaly or anatomy scan", "A detailed ultrasound, usually in the second trimester, that checks the baby’s development."],
          ["Haemoglobin", "A protein in red blood cells that carries oxygen. Low levels are called anaemia."],
          ["Gestational diabetes", "High blood sugar that first appears during pregnancy and is managed with care from your healthcare team."],
          ["Braxton Hicks contractions", "Irregular practice tightenings of the womb that are often painless and do not lead to labour."],
          ["Pre-eclampsia", "A pregnancy condition marked by high blood pressure that needs medical monitoring."],
          ["Engagement", "When the baby’s head moves down into the pelvis, often in the final weeks."],
          ["Colostrum", "The first, nutrient-rich milk produced by the breasts."],
          ["Lochia", "Vaginal bleeding and discharge that continues for several weeks after birth."],
          ["Doula", "A trained companion who offers non-medical support during pregnancy, birth and the early weeks after."],
          ["Fourth trimester", "The first three months after birth, a time of recovery and adjustment."],
        ],
      },
      {
        id: "read",
        h: "Reading by stage",
        p: [
          "You do not have to read everything. Start with the stage you are in now, note the questions that matter to you, and come back to other stages when they become relevant. Reading something with a partner or friend can make it easier to talk about your wishes, worries and plans.",
        ],
      },
      {
        id: "notes",
        h: "Turning reading into questions for your doctor",
        p: [
          "After reading a guide, write down what surprised you or what you do not understand, and take that list to your next appointment. Doctors and midwives are usually glad when you come prepared, and clear questions help you get clear answers.",
        ],
      },
    ],
    faqs: [
      [
        "Are the resources here a substitute for medical advice?",
        "No. They are educational and general. For advice about your own health or pregnancy, please speak with your doctor or midwife.",
      ],
      [
        "How often should I check for updated information?",
        "Guidance can change over time, so check the date of what you read, and ask your healthcare team if recommendations seem different from what you remember.",
      ],
    ],
  },

  "/success-stories/": {
    eyebrow: "Reading stories",
    title: "Why other people’s stories can help, and how to read them",
    intro:
      "Hearing how other mothers experienced pregnancy and early motherhood can offer comfort and ideas. Here is how to get the most from reading them.",
    sections: [
      {
        id: "value",
        h: "What stories can offer",
        p: [
          "A story told in someone’s own words can put a name to a feeling you did not know how to describe, reassure you that you are not the only one, or give you a question to take to a practitioner. Some stories simply remind you that pregnancy is a long journey with different kinds of days.",
        ],
      },
      {
        id: "different",
        h: "Remember: every journey is different",
        p: [
          "What helped one person may not help you, and outcomes differ between pregnancies. Treat stories as inspiration, not as a prediction or a medical guide. If a story raises a health concern, speak to your doctor rather than comparing yourself to someone else’s experience.",
        ],
      },
      {
        id: "reflect",
        h: "Questions to reflect on while reading",
        list: {
          t: "Try asking yourself",
          items: [
            "Which part of this resonates with me?",
            "Is there a small step in this story that I could try?",
            "Is there something I want to ask my doctor, a practitioner or my partner?",
            "What support would make my own journey feel easier?",
          ],
        },
      },
    ],
  },

  "/faqs/": {
    eyebrow: "More answers",
    title: "More questions about pregnancy wellness",
    intro:
      "These additional questions explore the ideas behind Garbhika’s services and how to approach common pregnancy topics. They are general information, so please speak to your healthcare provider about your own situation.",
    sections: [
      {
        id: "faq-services",
        h: "Choosing and combining services",
        p: ["Not sure where to begin? These answers explain how the services differ and how people often use them together."],
        faqs: [
          [
            "What is the difference between Psychological Support and Mental Wellness?",
            "Psychological Support involves conversations with appropriately qualified professionals about emotional concerns such as anxiety, stress or adjustment. Mental Wellness focuses on daily practices, like mindfulness, relaxation, rest routines and social connection, that help you feel steadier. Many people use both.",
          ],
          [
            "How do I know which service to choose first?",
            "Start with the question that is most on your mind. If you are not sure, Pregnancy Guidance is a good starting point, and a practitioner can suggest where to go next.",
          ],
          [
            "Can I use more than one service at the same time?",
            "Yes. Many people combine, for example, nutrition guidance with prenatal yoga or counselling. Choose a pace that does not add pressure to your schedule.",
          ],
        ],
      },
      {
        id: "faq-practices",
        h: "Traditions, movement and food",
        p: ["Quick answers about Garbh Sanskar, prenatal yoga and eating well during pregnancy."],
        faqs: [
          [
            "Is Garbh Sanskar a religious practice?",
            "It has roots in Indian cultural and Ayurvedic traditions, and some families practise it with prayers and chanting. Others focus on music, meditation, reading and quiet time. You can shape it to your own beliefs.",
          ],
          [
            "When can I start prenatal yoga?",
            "Many people begin in the first or second trimester or continue an existing practice, but timing depends on your health and your doctor’s advice. Check with them first.",
          ],
          [
            "Which foods are commonly limited during pregnancy?",
            "Commonly advised precautions include avoiding alcohol and tobacco, limiting caffeine, avoiding raw or undercooked meat, fish and eggs, choosing pasteurised dairy and avoiding high-mercury fish. Confirm with your doctor for your own situation.",
          ],
        ],
      },
      {
        id: "faq-health",
        h: "Health, feelings and when to get help",
        p: ["Pregnancy brings physical and emotional changes. These answers explain what is common and when to reach out."],
        faqs: [
          [
            "When should I contact my doctor instead of waiting?",
            "Contact them promptly for bleeding, fluid leaking, severe pain, severe headache or vision changes, persistent vomiting, fever, reduced baby movements, or if you ever feel unsafe or have thoughts of harming yourself. In an emergency, call 112 in India.",
          ],
          [
            "Are mood swings normal in pregnancy?",
            "They are very common. If low mood or anxiety is strong or lasts more than a couple of weeks, or affects sleep and daily life, talk to a healthcare professional.",
          ],
        ],
        note: { t: "Emergency", text: URGENT },
      },
      {
        id: "faq-family",
        h: "Partners, family and life after birth",
        p: ["Pregnancy is shared by the people around you, and support continues after the baby arrives."],
        faqs: [
          [
            "What can my partner do to help?",
            "Listening, helping with practical tasks, attending appointments, learning about each stage and protecting time for your rest can all make a difference.",
          ],
          [
            "What happens after the baby arrives?",
            "The postpartum period involves physical recovery, feeding, sleep changes and emotional adjustment. The pregnancy journey and resources sections include information about this stage, and many services continue to be relevant.",
          ],
        ],
      },
    ],
  },

  "/contact-us/": {
    eyebrow: "Before you write",
    title: "Helping us help you",
    intro:
      "A clear message helps our team respond more quickly and accurately. These pointers may make it easier to tell us what you need.",
    sections: [
      {
        id: "tips",
        h: "A good message usually includes",
        list: {
          t: "Helpful details",
          items: [
            "What you would like help with (a service, booking, account or partnership question)",
            "The page or feature you were using when the question came up",
            "Your stage of pregnancy, if relevant to the service you are asking about",
            "A booking reference, if you have one",
            "How you would prefer to be contacted",
          ],
        },
      },
      {
        id: "private",
        h: "Keeping sensitive details private",
        p: [
          "Please do not include passwords, verification codes or payment card details in a message. If you need to discuss personal health details, it is usually better to do this directly with a practitioner in a consultation or with your own healthcare team.",
        ],
      },
      {
        id: "urgent",
        h: "If your question is urgent or medical",
        p: [
          "Our contact form is not monitored as an emergency service. For urgent health concerns during pregnancy or after birth, contact your doctor, midwife or hospital. " + URGENT,
        ],
      },
    ],
  },

  "/book-consultation/": {
    eyebrow: "Preparing for your session",
    title: "Getting the most from a consultation",
    intro:
      "A little preparation can help your session feel focused and useful. Here is a simple way to think about before, during and after.",
    sections: [
      {
        id: "before",
        h: "Before your session",
        list: {
          t: "Things you can do",
          items: [
            "Decide on one to three questions you most want to cover",
            "Note your stage of pregnancy or due date, and any recent symptoms that are relevant",
            "Gather any advice, restrictions or test information your doctor has given you",
            "Choose a quiet, comfortable space and test your internet connection if it is an online session",
            "Check the time and timezone shown on the booking form",
          ],
        },
      },
      {
        id: "during",
        h: "During your session",
        p: [
          "Be as open as you feel comfortable being. You can say if you are unsure, if something worries you or if you would prefer to do things differently. Ask for plain language if a term is unclear, and take notes or ask for a recap at the end.",
        ],
      },
      {
        id: "after",
        h: "After your session",
        p: [
          "Pick one or two small steps to try, rather than everything at once. If the practitioner suggested checking something with your doctor, make a note to do so. You can return to the same expert or explore other services as your needs change.",
        ],
      },
      {
        id: "scope",
        h: "What a consultation is not",
        p: [
          "Consultations offer education and support. They are not an emergency service and do not replace medical appointments, diagnosis or treatment. " + URGENT,
        ],
      },
    ],
  },
}
