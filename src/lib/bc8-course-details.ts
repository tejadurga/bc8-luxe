export type CourseModule = {
  title: string;
  intro?: string;
  bullets: string[];
  closing?: string;
  icon:
    | "facial"
    | "threading"
    | "waxing"
    | "nails"
    | "skin"
    | "spa"
    | "basic"
    | "bridal"
    | "party"
    | "tools"
    | "finish"
    | "eye"
    | "color"
    | "hd"
    | "waterproof"
    | "airbrush";
};

export type CourseDetail = {
  heroTitle: string;
  heroText: string;
  ctaLabel: string;
  learnIntro?: string;
  modules: CourseModule[];
  whoTitle: string;
  whoIntro: string;
  whoBullets: string[];
  whyTitle: string;
  whyBullets: string[];
};

export const PHONE = "9666037224";

export const courseDetails: Record<string, CourseDetail> = {
  makeup: {
    heroTitle: "Makeup Course",
    heroText:
      "Makeup is one of the most in-demand careers in the beauty world. At BC8 Salon & Academy, we train you step by step – from basic to advanced makeup. Whether you dream of working in salons, bridal events, or starting your own studio, our course gives you everything to become a professional makeup artist.",
    ctaLabel: "Book An Appointment",
    modules: [
      {
        title: "Basic Makeup",
        icon: "basic",
        intro: "Start your journey with everyday looks:",
        bullets: [
          "Skin preparation, cleansing, and base application",
          "Simple daily wear and office-ready makeup",
          "Choosing the right foundation and shades for all skin tones",
        ],
      },
      {
        title: "Party Makeup",
        icon: "party",
        intro: "Shine bright with glamorous event looks:",
        bullets: [
          "Smokey eyes, bold lips, and glitter work",
          "Evening and festive makeup styles",
          "Long-lasting techniques for parties and celebrations",
        ],
      },
      {
        title: "Bridal Makeup",
        icon: "bridal",
        intro: "Become a bridal expert with advanced techniques:",
        bullets: [
          "HD, waterproof, and airbrush bridal looks",
          "Traditional and modern bridal makeovers",
          "Makeup that lasts all day and shines in photos/videos",
        ],
      },
      {
        title: "Eye Makeup",
        icon: "eye",
        bullets: [
          "Eye shapes and styles (smokey, glitter, cut crease)",
          "Eyeliner, kajal, and mascara application",
          "Trendy bridal and party eye looks",
        ],
      },
      {
        title: "Color Wheel Theory",
        icon: "color",
        bullets: [
          "Understanding undertones and skin tones",
          "Correcting pigmentation and dark circles",
          "Matching and blending colors professionally",
        ],
      },
      {
        title: "Brushes & Tools Theory",
        icon: "tools",
        bullets: [
          "Types of brushes and sponges",
          "Proper usage for foundation, blending, contouring, and eye makeup",
          "Cleaning and maintaining tools for hygiene",
        ],
      },
      {
        title: "HD & Drag-Proof Makeup",
        icon: "hd",
        bullets: [
          "Perfect poreless finish",
          "Best for photography and bridal events",
          "Bold, dramatic makeup for events, stage, and theatre",
          "High coverage and long-lasting application",
        ],
      },
      {
        title: "Waterproof & Smudge-Proof Makeup",
        icon: "waterproof",
        bullets: [
          "Techniques for sweat-proof and weather-proof results",
          "Essential for brides and outdoor shoots",
        ],
      },
      {
        title: "Airbrush Makeup",
        icon: "airbrush",
        bullets: [
          "Learn airbrush machine techniques",
          "Lightweight, flawless, and modern bridal makeup",
        ],
      },
    ],
    whoTitle: "Who Can Join This Course?",
    whoIntro: "This course is perfect for:",
    whoBullets: [
      "Students who want to start a career as beauticians",
      "Housewives looking to earn from home-based beauty services",
      "Salon owners who want to train staff with advanced beauty skills",
      "Working professionals who want to upgrade their beauty knowledge",
    ],
    whyTitle: "Why Choose BC8 Academy?",
    whyBullets: [
      "Certified Trainers with real salon & event experience",
      "Hands-on practical sessions with real clients and models",
      "ISO & BC8 Academy Certification to boost your career",
      "100% Job Assistance with top salons and beauty brands",
    ],
  },
  beauty: {
    heroTitle: "Beauty Course",
    heroText:
      "At BC8 Salon & Academy, our Beauty Course is designed for those who want to become skincare and beauty experts. This course covers all the essential beauty services needed in today's salon industry, from basic facials to advanced spa treatments.",
    ctaLabel: "Book An Appointment",
    learnIntro:
      "Our Beauty Course at BC8 Salon & Academy is designed to give you complete knowledge and hands-on practice in all the essential beauty services. Here's a closer look at what you'll learn:",
    modules: [
      {
        title: "Facials",
        icon: "facial",
        intro: "Facials are the foundation of beauty services. In this module, you will learn:",
        bullets: [
          "Basic Facials: Cleansing, steaming, and massage for glowing skin",
          "Advanced Facials: Skin-specific treatments for acne, pigmentation, and anti-aging",
          "Korean Facials: Trending techniques for glass-like, smooth skin",
          "Hydra Facials: Modern technology to deeply clean and hydrate the skin",
        ],
        closing:
          "With practice, you'll be able to deliver professional results that improve skin health and client satisfaction.",
      },
      {
        title: "Threading",
        icon: "threading",
        intro: "Threading is one of the most popular beauty services. In this module, you will learn:",
        bullets: [
          "Eyebrow Shaping: How to design and shape eyebrows to suit different face types",
          "Upper Lip Threading: Step-by-step techniques for smooth and painless results",
          "Facial Threading: Clean and precise methods for side locks, forehead, and chin areas",
          "Hygiene & Safety: Proper use of threads and sanitization for safe service",
        ],
      },
      {
        title: "Waxing",
        icon: "waxing",
        intro:
          "Waxing is an essential salon service that ensures smooth, long-lasting results. In this module, you will learn:",
        bullets: [
          "Arm & Leg Waxing: Correct techniques for clean and even results",
          "Underarm Waxing: Gentle methods for sensitive areas",
          "Full-Body Waxing: Professional techniques for a complete smooth finish",
          "Hygiene & Client Care: Safety practices to ensure comfort and satisfaction",
        ],
      },
      {
        title: "Manicure & Pedicure",
        icon: "nails",
        intro: "Hand and foot care are always in demand. In this module, you will learn:",
        bullets: [
          "Nail Cleaning & Shaping – Maintain healthy and neat nails",
          "Exfoliation & Massage – Relaxation techniques for hands and feet",
          "Hand Spa & Foot Spa – Advanced treatments for client wellness",
          "Hygienic Practices – Safe and professional salon methods",
        ],
      },
      {
        title: "Skin Treatments",
        icon: "skin",
        intro: "Good skin is the key to confidence. This module covers:",
        bullets: [
          "Cleansing & Exfoliation – Remove dirt and dead skin cells",
          "Steaming & Masks – Techniques for different skin types",
          "Glow Treatments – Special methods for bright, healthy skin",
          "Client Analysis – How to recommend treatments based on skin needs",
        ],
      },
      {
        title: "Body & Spa Treatments",
        icon: "spa",
        intro:
          "Spa services give clients relaxation and complete wellness. In this module, you will learn:",
        bullets: [
          "Body Polishing – Techniques for smooth, radiant skin",
          "Body Wraps – Slimming and detox treatments",
          "Massage Basics – Stress relief and relaxation methods",
          "Luxury Spa Care – Professional methods used in top salons & spas",
        ],
      },
    ],
    whoTitle: "Who Can Join This Course?",
    whoIntro: "This course is perfect for:",
    whoBullets: [
      "Students who want to start a career as beauticians",
      "Housewives looking to earn from home-based beauty services",
      "Salon owners who want to train staff with advanced beauty skills",
      "Working professionals who want to upgrade their beauty knowledge",
    ],
    whyTitle: "Why Choose Our Beauty Course?",
    whyBullets: [
      "Certified trainers with years of salon experience",
      "Hands-on practical sessions with real clients and models",
      "Latest beauty techniques including Korean and international facials",
      "ISO & BC8 Academy Certification to boost your career",
      "100% Job Assistance with top salons and beauty brands",
    ],
  },
  hairstyling: {
    heroTitle: "Hairstyling Course",
    heroText:
      "At BC8 Salon & Academy, we help you master the art of hairstyling. From traditional buns to modern trendy looks, our course trains you step by step to become a professional hairstylist. Whether it's for weddings, parties, or fashion events, our hairstyling course prepares you for real-world work in salons and bridal studios.",
    ctaLabel: "Book An Appointment",
    modules: [
      {
        title: "Basic Hairstyles",
        icon: "basic",
        intro: "Basic hairstyles are the starting point for every hairstylist. In this module, you will learn:",
        bullets: [
          "Everyday looks like straight, wavy, and casual styling",
          "Simple braids and ponytails for regular wear",
          "Techniques to create neat, quick, and polished hairstyles",
        ],
        closing:
          "By mastering these basics, you'll be ready to handle salon clients who need simple and elegant looks daily.",
      },
      {
        title: "Bridal Hairstyles",
        icon: "bridal",
        intro:
          "Bridal hairstyling is one of the most in-demand skills in the beauty industry. In this module, you will learn:",
        bullets: [
          "Traditional buns, braids, and floral arrangements for weddings",
          "Modern bridal styles with curls, waves, and accessories",
          "Long-lasting techniques to ensure hairstyles stay perfect for hours",
        ],
        closing:
          "With these skills, you can become a professional bridal stylist and start earning through bridal packages.",
      },
      {
        title: "Party & Event Styles",
        icon: "party",
        intro: "Special occasions call for glamorous looks. In this module, you will learn:",
        bullets: [
          "Trendy curls, beach waves, and bouncy blow-dries",
          "Creative ponytails, messy buns, and stylish hair-ups",
          "Using extensions and accessories to create stunning event looks",
        ],
        closing: "These skills will make you the go-to stylist for parties, functions, and fashion events.",
      },
      {
        title: "Tools & Accessories",
        icon: "tools",
        intro: "Every professional hairstylist must master salon tools. In this module, you will learn:",
        bullets: [
          "Proper use of straighteners, curlers, rollers, and crimpers",
          "How to safely handle heat tools without damaging hair",
          "Use of pins, clips, and extensions to achieve desired results",
        ],
        closing: "This knowledge helps you work faster, safer, and more creatively with your clients.",
      },
      {
        title: "Finishing & Styling Products",
        icon: "finish",
        intro: "The finishing touch makes a big difference in hairstyling. In this module, you will learn:",
        bullets: [
          "Correct use of sprays, serums, and mousses",
          "Techniques to set hairstyles for long-lasting hold",
          "Tips on creating smooth, frizz-free, and shiny finishes",
        ],
        closing:
          "By the end of this module, you'll know how to give clients salon-quality styles that last all day.",
      },
    ],
    whoTitle: "Who Can Join This Course?",
    whoIntro: "This course is ideal for:",
    whoBullets: [
      "Students who want to become professional hairstylists",
      "Makeup artists who want to add hairstyling to bridal packages",
      "Salon staff who want to upgrade their skills",
      "Anyone passionate about learning creative hairstyling",
    ],
    whyTitle: "Why Choose Our Hairstyling Course?",
    whyBullets: [
      "Certified trainers with years of salon and bridal experience",
      "Hands-on practice with live models and real tools",
      "Short-term course (30–60 days) for quick learning",
      "ISO & BC8 Academy Certification for better career opportunities",
      "100% job assistance to help you start working right after the course",
    ],
  },
  "saree-draping": {
    heroTitle: "Saree Draping Course",
    heroText: "Add the introduction for the Saree Draping course here.",
    ctaLabel: "Book An Appointment",
    learnIntro: "Add an overview of what students will learn in the Saree Draping course.",
    modules: [
      { title: "Module 1 — add title", icon: "bridal", intro: "Add a short introduction for this module.", bullets: ["Add a topic or skill covered in this module.", "Add another practical technique or learning outcome."], closing: "Add an optional closing note for this module." },
      { title: "Module 2 — add title", icon: "tools", intro: "Add a short introduction for this module.", bullets: ["Add a topic or skill covered in this module.", "Add another practical technique or learning outcome."], closing: "Add an optional closing note for this module." },
      { title: "Module 3 — add title", icon: "finish", intro: "Add a short introduction for this module.", bullets: ["Add a topic or skill covered in this module.", "Add another practical technique or learning outcome."], closing: "Add an optional closing note for this module." },
    ],
    whoTitle: "Who Can Join This Course?",
    whoIntro: "Add a short description of the ideal learners for this course.",
    whoBullets: ["Add an eligible learner group or prerequisite.", "Add another suitable learner group.", "Add any experience or entry requirement."],
    whyTitle: "Why Choose Our Saree Draping Course?",
    whyBullets: ["Add a course benefit.", "Add another course benefit.", "Add a certification, support, or career benefit."],
  },
  "flower-art": {
    heroTitle: "Flower Art Course",
    heroText: "Add the introduction for the Flower Art course here.",
    ctaLabel: "Book An Appointment",
    learnIntro: "Add an overview of what students will learn in the Flower Art course.",
    modules: [
      { title: "Module 1 — add title", icon: "bridal", intro: "Add a short introduction for this module.", bullets: ["Add a topic or skill covered in this module.", "Add another practical technique or learning outcome."], closing: "Add an optional closing note for this module." },
      { title: "Module 2 — add title", icon: "spa", intro: "Add a short introduction for this module.", bullets: ["Add a topic or skill covered in this module.", "Add another practical technique or learning outcome."], closing: "Add an optional closing note for this module." },
      { title: "Module 3 — add title", icon: "tools", intro: "Add a short introduction for this module.", bullets: ["Add a topic or skill covered in this module.", "Add another practical technique or learning outcome."], closing: "Add an optional closing note for this module." },
    ],
    whoTitle: "Who Can Join This Course?",
    whoIntro: "Add a short description of the ideal learners for this course.",
    whoBullets: ["Add an eligible learner group or prerequisite.", "Add another suitable learner group.", "Add any experience or entry requirement."],
    whyTitle: "Why Choose Our Flower Art Course?",
    whyBullets: ["Add a course benefit.", "Add another course benefit.", "Add a certification, support, or career benefit."],
  },
  "nail-extensions": {
    heroTitle: "Nail Extensions Course",
    heroText: "Add the introduction for the Nail Extensions course here.",
    ctaLabel: "Book An Appointment",
    learnIntro: "Add an overview of what students will learn in the Nail Extensions course.",
    modules: [
      { title: "Module 1 — add title", icon: "nails", intro: "Add a short introduction for this module.", bullets: ["Add a topic or skill covered in this module.", "Add another practical technique or learning outcome."], closing: "Add an optional closing note for this module." },
      { title: "Module 2 — add title", icon: "color", intro: "Add a short introduction for this module.", bullets: ["Add a topic or skill covered in this module.", "Add another practical technique or learning outcome."], closing: "Add an optional closing note for this module." },
      { title: "Module 3 — add title", icon: "tools", intro: "Add a short introduction for this module.", bullets: ["Add a topic or skill covered in this module.", "Add another practical technique or learning outcome."], closing: "Add an optional closing note for this module." },
    ],
    whoTitle: "Who Can Join This Course?",
    whoIntro: "Add a short description of the ideal learners for this course.",
    whoBullets: ["Add an eligible learner group or prerequisite.", "Add another suitable learner group.", "Add any experience or entry requirement."],
    whyTitle: "Why Choose Our Nail Extensions Course?",
    whyBullets: ["Add a course benefit.", "Add another course benefit.", "Add a certification, support, or career benefit."],
  },
  mehendi: {
    heroTitle: "Mehendi Course",
    heroText: "Add the introduction for the Mehendi course here.",
    ctaLabel: "Book An Appointment",
    learnIntro: "Add an overview of what students will learn in the Mehendi course.",
    modules: [
      { title: "Module 1 — add title", icon: "bridal", intro: "Add a short introduction for this module.", bullets: ["Add a topic or skill covered in this module.", "Add another practical technique or learning outcome."], closing: "Add an optional closing note for this module." },
      { title: "Module 2 — add title", icon: "party", intro: "Add a short introduction for this module.", bullets: ["Add a topic or skill covered in this module.", "Add another practical technique or learning outcome."], closing: "Add an optional closing note for this module." },
      { title: "Module 3 — add title", icon: "basic", intro: "Add a short introduction for this module.", bullets: ["Add a topic or skill covered in this module.", "Add another practical technique or learning outcome."], closing: "Add an optional closing note for this module." },
    ],
    whoTitle: "Who Can Join This Course?",
    whoIntro: "Add a short description of the ideal learners for this course.",
    whoBullets: ["Add an eligible learner group or prerequisite.", "Add another suitable learner group.", "Add any experience or entry requirement."],
    whyTitle: "Why Choose Our Mehendi Course?",
    whyBullets: ["Add a course benefit.", "Add another course benefit.", "Add a certification, support, or career benefit."],
  },
  "salon-management": {
    heroTitle: "Salon Management Course",
    heroText: "Add the introduction for the Salon Management course here.",
    ctaLabel: "Book An Appointment",
    learnIntro: "Add an overview of what students will learn in the Salon Management course.",
    modules: [
      { title: "Module 1 — add title", icon: "basic", intro: "Add a short introduction for this module.", bullets: ["Add a topic or skill covered in this module.", "Add another practical technique or learning outcome."], closing: "Add an optional closing note for this module." },
      { title: "Module 2 — add title", icon: "tools", intro: "Add a short introduction for this module.", bullets: ["Add a topic or skill covered in this module.", "Add another practical technique or learning outcome."], closing: "Add an optional closing note for this module." },
      { title: "Module 3 — add title", icon: "finish", intro: "Add a short introduction for this module.", bullets: ["Add a topic or skill covered in this module.", "Add another practical technique or learning outcome."], closing: "Add an optional closing note for this module." },
    ],
    whoTitle: "Who Can Join This Course?",
    whoIntro: "Add a short description of the ideal learners for this course.",
    whoBullets: ["Add an eligible learner group or prerequisite.", "Add another suitable learner group.", "Add any experience or entry requirement."],
    whyTitle: "Why Choose Our Salon Management Course?",
    whyBullets: ["Add a course benefit.", "Add another course benefit.", "Add a certification, support, or career benefit."],
  },
  "permanent-makeup": {
  "heroTitle": "Permanent Makeup (PMU) Training",
  "heroText": "Basic to advanced hands-on PMU training at BC8 Salon & Academy \u2014 eyebrows, lips and BB Glow. We also offer professional PMU services for clients.",
  "ctaLabel": "Seat Book & Appointment",
  "learnIntro": "Hands-on practice from basic to advanced.",
  "modules": [
    {
      "title": "Eyebrow Shape & Colouring (Microblading / Microshading)",
      "bullets": [
        "Perfect Brow Shape",
        "Natural & Defined Look",
        "Customized Brow Colour",
        "Long-Lasting Results",
        "Smudge-Proof & Low Maintenance",
        "Safe & Professional Procedure"
      ],
      "icon": "eye"
    },
    {
      "title": "Lip Colouring (Lip Blush)",
      "bullets": [
        "Natural & Fuller Looking Lips",
        "Even Lip Tone",
        "Long-Lasting Colour",
        "No Daily Lipstick Needed",
        "Defines Lip Shape",
        "Soft, Beautiful & Youthful Look"
      ],
      "icon": "color"
    },
    {
      "title": "BB Glow (Glow Skin Treatment)",
      "bullets": [
        "Instant Brightening",
        "Even Skin Tone",
        "Smooth & Radiant Skin",
        "Long-Lasting Glow"
      ],
      "icon": "skin"
    }
  ],
  "whoTitle": "Who Can Join",
  "whoIntro": "This course is open to:",
  "whoBullets": [
    "Beginners who want to start a PMU career",
    "Makeup artists and beauticians adding PMU services",
    "Salon owners expanding their treatments"
  ],
  "whyTitle": "Why Choose BC8 for PMU?",
  "whyBullets": [
    "Basic to advanced training",
    "Hands-on practice",
    "Safe & professional procedures",
    "Professional PMU services also available for clients"
  ]
},
  "tattoo": {
  "heroTitle": "Tattoo Training",
  "heroText": "Basic to advanced tattoo training at BC8 Salon & Academy. We also offer custom, artistic & personalized tattoo services.",
  "ctaLabel": "Seat Book & Appointment",
  "learnIntro": "Hands-on practice from basic to advanced.",
  "modules": [
    {
      "title": "Basic to Advanced Tattoo Training",
      "bullets": [
        "Hands-on Practice",
        "Custom & Creative Designs",
        "Hygienic & Safe Procedure",
        "Professional Equipment & Products"
      ],
      "icon": "tools"
    },
    {
      "title": "Tattoo Service",
      "bullets": [
        "Professional Tattoo Services",
        "Custom, Artistic & Personalized Tattoos"
      ],
      "icon": "basic"
    }
  ],
  "whoTitle": "Who Can Join",
  "whoIntro": "This course is open to:",
  "whoBullets": [
    "Beginners passionate about tattoo art",
    "Artists who want to turn designs into tattoos",
    "Anyone planning a tattoo studio career"
  ],
  "whyTitle": "Why Choose BC8 for Tattoo?",
  "whyBullets": [
    "Hands-on practice",
    "Hygienic & safe procedure",
    "Professional equipment & products",
    "Custom & creative designs"
  ]
},
  "mens-hairdressing": {
  "heroTitle": "Men's Hairdressing",
  "heroText": "Professional hands-on men's hairdressing training at BC8 Salon & Academy, plus expert men's hairdressing services.",
  "ctaLabel": "Seat Book & Appointment",
  "learnIntro": "Hands-on practice from basic to advanced.",
  "modules": [
    {
      "title": "Hair Cuts",
      "bullets": [
        "Basic to Advanced Hair Cuts",
        "Fade Cuts (Low / Mid / High)"
      ],
      "icon": "basic"
    },
    {
      "title": "Beard & Styling",
      "bullets": [
        "Beard Styling & Shaping",
        "Hair Styling (Classic to Modern)"
      ],
      "icon": "finish"
    },
    {
      "title": "Colour & Treatments",
      "bullets": [
        "Hair Colouring (Grey Coverage, Highlights)",
        "Hair Treatments (Spa, Keratin, Botox)"
      ],
      "icon": "color"
    },
    {
      "title": "Salon Management",
      "bullets": [
        "Salon Management & Client Handling"
      ],
      "icon": "tools"
    }
  ],
  "whoTitle": "Who Can Join",
  "whoIntro": "This course is open to:",
  "whoBullets": [
    "Beginners starting a barbering career",
    "Working barbers upgrading their skills",
    "Future salon owners"
  ],
  "whyTitle": "Why Choose BC8 for Men's Hairdressing?",
  "whyBullets": [
    "Professional hands-on practice",
    "Classic to modern styles",
    "Expert men's hairdressing services"
  ]
},
};
