export type Faq = {
  question: string
  answer: string
}

export type FaqGroup = {
  id: string
  title: string
  faqs: Faq[]
}

export const faqGroups: FaqGroup[] = [
  {
    id: "getting-started",
    title: "Getting started",
    faqs: [
      {
        question: "Does my child need a diagnosis?",
        answer:
          "No. Many families come to us with a worry rather than a diagnosis. If your child finds reading, spelling or math harder than they should, we can help you understand why and what support may suit them.",
      },
      {
        question: "What ages do you work with?",
        answer:
          "We work with children from age 5, and with older students and adults too. Academic support is for students in grades 3 to 12.",
      },
      {
        question: "What happens in the free consultation?",
        answer:
          "You tell us about your child, what you have noticed and what you have already tried. We explain which support may suit them and answer your questions about sessions and fees. There is no pressure, and you leave knowing your next step.",
      },
      {
        question: "How do you begin with a new student?",
        answer:
          "We start by finding out exactly where your child is. If you have a recent assessment, we review it and build on it. If not, we begin with our own reading assessment, at no extra cost.",
      },
      {
        question: "Do you work with psychoeducational assessments?",
        answer:
          "Yes, we welcome them. Your child's specialist and our director read the report before sessions begin. We are also happy to sit with you and explain the recommendations in plain language, and show how our teaching addresses each one.",
      },
    ],
  },
  {
    id: "sessions",
    title: "Sessions and learning",
    faqs: [
      {
        question: "How long is each session?",
        answer:
          "Literacy, math and academic sessions are 45 minutes. That is long enough for focused work without tiring a child who puts a lot of effort into reading. Life & Emotional Coaching sessions are 60 minutes.",
      },
      {
        question: "How many sessions a week do you recommend?",
        answer:
          "We usually recommend two sessions a week. That gives your child time to practise what they learned while keeping steady progress. We can talk about a more intensive schedule if your child needs it.",
      },
      {
        question: "Do you offer online sessions?",
        answer:
          "Yes. We are based in Mississauga, with sessions in person at select locations and online worldwide.",
      },
      {
        question: "Will my child work with the same specialist every time?",
        answer:
          "Yes. Your child has one specialist who knows what they have mastered and what comes next. We don't rotate tutors, because a steady relationship matters for progress.",
      },
    ],
  },
  {
    id: "progress",
    title: "Progress and communication",
    faqs: [
      {
        question: "How do you track progress?",
        answer:
          "We check what your child has mastered in every session and adjust the plan as we go. That way teaching always starts at the right place.",
      },
      {
        question: "Do you give parents written updates?",
        answer:
          "Yes. At the start we agree on what works for you, whether that is written reports, session notes or regular check in calls. You always know how your child is doing.",
      },
      {
        question: "How long will it take to see results?",
        answer:
          "Every child is different, and it depends on the size of the gap and how regularly sessions happen. Many families notice more confidence and less worry well before the reading skills fully catch up. We talk honestly about timelines during your consultation.",
      },
      {
        question: "Can you talk with my child's school?",
        answer:
          "Yes. We are happy to speak with teachers or resource staff and line up our teaching with what happens in class. Home, school and specialist working together gives children the best support.",
      },
    ],
  },
  {
    id: "fees",
    title: "Fees and registration",
    faqs: [
      {
        question: "How much do sessions cost?",
        answer:
          "Literacy and Dyslexia Intervention and Academic Support are $70 CAD per 45 minute session. IEP Support and University Admissions are part of Academic Support, at the same rate. Life & Emotional Coaching is $125 CAD per 60 minute session. Ask us about Structured Math in your consultation.",
      },
      {
        question: "Are there any other fees?",
        answer:
          "No. There are no registration fees, no material costs and no charge for the first assessment. You pay only for sessions.",
      },
      {
        question: "Why does this cost more than general tutoring?",
        answer:
          "Because it is specialist teaching, not homework help. Our team is trained in Orton Gillingham, Structured Word Inquiry and structured math, which takes years of training and practice to do well.",
      },
      {
        question: "How do I register my child?",
        answer:
          "Start with a free consultation. If you decide to go ahead, we send you to our student registration form to complete your child's details.",
      },
    ],
  },
]

// Flat list, used for the FAQ structured data that search engines read.
export const faqs: Faq[] = faqGroups.flatMap((g) => g.faqs)
