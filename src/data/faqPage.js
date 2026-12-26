// The single FAQ set for /faqs/. Plain data so the SEO build script can import it too.
// Answers may contain [label](/path) links.
export const FAQ_GROUPS = [
  {
    "id": "about",
    "title": "About Garbhika",
    "items": [
      [
        "What is Garbhika?",
        "Garbhika is a pregnancy wellness and support platform providing access to [services](/services/), educational resources and community support across different aspects of the [pregnancy journey](/pregnancy-journey/)."
      ],
      [
        "What services does Garbhika offer?",
        "Garbhika currently provides services including [Garbh Sanskar](/services/garbh-sanskar/), [pregnancy yoga](/services/pregnancy-yoga/), [pregnancy nutrition](/services/pregnancy-nutrition/), [psychological support](/services/psychological-support/), [mental wellness](/services/mental-wellness/) and [pregnancy guidance](/services/pregnancy-guidance/)."
      ],
      [
        "What is Garbh Sanskar?",
        "Garbh Sanskar refers to traditional prenatal practices associated with creating a positive and mindful pregnancy environment."
      ],
      [
        "Is prenatal yoga safe during pregnancy?",
        "The suitability of yoga during pregnancy varies by individual and stage of pregnancy. Speak with your healthcare provider and work with a qualified prenatal yoga professional when appropriate."
      ],
      [
        "What should I eat during pregnancy?",
        "Nutritional needs vary during pregnancy. A balanced diet generally includes a variety of nutrient-rich foods, but individual dietary requirements should be discussed with an appropriately qualified professional."
      ],
      [
        "How can I manage stress during pregnancy?",
        "Healthy approaches may include appropriate physical activity, rest, relaxation, mindfulness, social support and professional counselling where needed."
      ],
      [
        "Does Garbhika provide psychological support?",
        "Garbhika provides access to psychological support and counselling resources through appropriately qualified professionals."
      ],
      [
        "Can first-time mothers use Garbhika?",
        "Yes. Garbhika provides educational resources and support relevant to first-time mothers as well as those who have experienced pregnancy before."
      ],
      [
        "Does Garbhika replace medical care?",
        "No. Garbhika's services and educational resources are intended to complement appropriate medical care, not replace diagnosis, treatment or advice from your healthcare provider."
      ],
      [
        "How can I get started?",
        "Explore our [Services](/services/), [Pregnancy Journey](/pregnancy-journey/) or [book a consultation](/book-consultation/)."
      ]
    ]
  },
  {
    "id": "services",
    "title": "Choosing and combining services",
    "intro": "Not sure where to begin? These answers explain how the services differ and how people often use them together.",
    "items": [
      [
        "What is the difference between Psychological Support and Mental Wellness?",
        "Psychological Support involves conversations with appropriately qualified professionals about emotional concerns such as anxiety, stress or adjustment. Mental Wellness focuses on daily practices, like mindfulness, relaxation, rest routines and social connection, that help you feel steadier. Many people use both."
      ],
      [
        "How do I know which service to choose first?",
        "Start with the question that is most on your mind. If you are not sure, Pregnancy Guidance is a good starting point, and a practitioner can suggest where to go next."
      ],
      [
        "Can I use more than one service at the same time?",
        "Yes. Many people combine, for example, nutrition guidance with prenatal yoga or counselling. Choose a pace that does not add pressure to your schedule."
      ]
    ]
  },
  {
    "id": "practices",
    "title": "Traditions, movement and food",
    "intro": "Quick answers about Garbh Sanskar, prenatal yoga and eating well during pregnancy.",
    "items": [
      [
        "Is Garbh Sanskar a religious practice?",
        "It has roots in Indian cultural and Ayurvedic traditions, and some families practise it with prayers and chanting. Others focus on music, meditation, reading and quiet time. You can shape it to your own beliefs."
      ],
      [
        "When can I start prenatal yoga?",
        "Many people begin in the first or second trimester or continue an existing practice, but timing depends on your health and your doctor’s advice. Check with them first."
      ],
      [
        "Which foods are commonly limited during pregnancy?",
        "Commonly advised precautions include avoiding alcohol and tobacco, limiting caffeine, avoiding raw or undercooked meat, fish and eggs, choosing pasteurised dairy and avoiding high-mercury fish. Confirm with your doctor for your own situation."
      ]
    ]
  },
  {
    "id": "health",
    "title": "Health, feelings and when to get help",
    "intro": "Pregnancy brings physical and emotional changes. These answers explain what is common and when to reach out.",
    "items": [
      [
        "When should I contact my doctor instead of waiting?",
        "Contact them promptly for bleeding, fluid leaking, severe pain, severe headache or vision changes, persistent vomiting, fever, reduced baby movements, or if you ever feel unsafe or have thoughts of harming yourself. In an emergency, call 112 in India."
      ],
      [
        "Are mood swings normal in pregnancy?",
        "They are very common. If low mood or anxiety is strong or lasts more than a couple of weeks, or affects sleep and daily life, talk to a healthcare professional."
      ]
    ],
    "note": "If you think you or your baby may be in danger, call your local emergency number (112 in India) or go to the nearest hospital."
  },
  {
    "id": "family",
    "title": "Partners, family and life after birth",
    "intro": "Pregnancy is shared by the people around you, and support continues after the baby arrives.",
    "items": [
      [
        "What can my partner do to help?",
        "Listening, helping with practical tasks, attending appointments, learning about each stage and protecting time for your rest can all make a difference."
      ],
      [
        "What happens after the baby arrives?",
        "The postpartum period involves physical recovery, feeding, sleep changes and emotional adjustment. The pregnancy journey and resources sections include information about this stage, and many services continue to be relevant."
      ]
    ]
  },
  {
    "id": "using",
    "title": "Using the website",
    "items": [
      [
        "Where should I begin?",
        "Browse services by the question you want to discuss. If you’re undecided, start with the service overview or pregnancy journey."
      ],
      [
        "Can I compare the available services?",
        "Yes. Visit the services page to see the main topics and open the service descriptions that interest you. [Explore services](/services/)."
      ],
      [
        "Where can I learn about an expert?",
        "The expert directory profiles show the available information about their services and qualifications. [Meet the experts](/experts/)."
      ],
      [
        "Where do I check available times?",
        "Review what the expert profile and booking page show. Confirm booking details before proceeding."
      ],
      [
        "What if my email address is not verified yet?",
        "Confirm your email address and use the resend option if the verification page offers it. Contact Garbhika if you still need help."
      ],
      [
        "Can I browse topics before joining?",
        "Start with the public resources and community pages. Follow the participation instructions shown for the feature you want to use."
      ],
      [
        "Where can I read about privacy and medical scope?",
        "See our [Privacy Policy](/privacy-policy) and [Terms of Service](/terms-of-service) for the current policies. Speak with your healthcare team for medical advice."
      ],
      [
        "I still have a question. What should I do?",
        "Tell our team which page or issue you need help with. [Contact us](/contact-us/)."
      ]
    ]
  }
]

export const GENERAL_FAQ = FAQ_GROUPS[0].items

export const plainAnswer = a => a.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')

export const faqPageSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_GROUPS.flatMap(g => g.items).map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: plainAnswer(a) } })),
})
