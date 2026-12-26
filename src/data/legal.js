// The policy pages. Privacy and Terms carry the wording already on the site. The Refund Policy
// stays unpublished (not linked, not in the sitemap, noindex) until the owner approves its text.
// To publish it: add the approved sections, set published: true and updated, then add the route to
// src/data/seo.js, vercel.json and the footer.
export const LEGAL_EMAIL = 'hello@garbhika.com'

export const LEGAL_DOCS = {
  privacy: {
    path: '/privacy-policy', label: 'Privacy Policy', title: 'Privacy Policy', published: true, updated: 'August 2026',
    intro: 'Garbhika ("we," "our," "us") respects your privacy. This policy explains what information we collect when you use our website and services, how we use it, and the choices you have.',
    sections: [
      { h: 'Information We Collect', p: 'We collect information you provide directly — such as your name, email address, and messages sent through our contact and booking forms — along with basic usage data to help us improve the site.' },
      { h: 'How We Use Information', p: 'We use your information to respond to inquiries, schedule sessions with experts, send you requested updates, and improve the Garbhika experience. We do not sell your personal information.' },
      { h: 'Medical Disclaimer', p: 'Garbhika is complementary to clinical care and does not replace medical advice. Any health information shared through the platform is for support purposes only.' },
      { h: 'Contact Us', p: 'Questions about this policy can be sent to', mail: true },
    ],
  },
  terms: {
    path: '/terms-of-service', label: 'Terms of Service', title: 'Terms of Service', published: true, updated: 'August 2026',
    intro: '',
    sections: [
      { h: 'Acceptance of Terms', p: 'By accessing or using Garbhika, you agree to be bound by these Terms of Service. If you do not agree, please do not use our services.' },
      { h: 'Not a Medical Provider', p: 'Garbhika provides holistic wellness coaching, community, and complementary support. We are not a substitute for licensed medical care. Always consult a qualified healthcare provider for medical decisions.' },
      { h: 'Bookings & Memberships', p: 'Sessions booked through Garbhika are subject to expert availability. Membership plans renew automatically unless cancelled prior to the renewal date.' },
      { h: 'Changes to These Terms', p: 'We may update these terms from time to time. Continued use of Garbhika after changes constitutes acceptance of the revised terms.' },
    ],
  },
  refund: {
    path: '/refund-policy', label: 'Refund Policy', title: 'Refund Policy', published: false, updated: null,
    intro: 'This policy is being finalised and has not been published yet.',
    sections: [
      { h: 'Questions about a booking or payment', p: 'The terms shown when you book continue to apply. For help with a cancellation, rescheduling or refund, include your booking reference and write to', mail: true },
    ],
  },
}

export const policyAnchor = index => `policy-${index + 1}`
