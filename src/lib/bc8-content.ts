import pmuImage from "@/assets/course-pmu.jpg";
import tattooImage from "@/assets/course-tattoo.jpg";
import mensHairImage from "@/assets/course-mens-hairdressing.jpg";
import beautyImage from "@/assets/course-beauty.jpg";
import flowerArtImage from "@/assets/course-flower-art.jpg";
import hairstylingImage from "@/assets/course-hairstyling.jpg";
import makeupImage from "@/assets/course-makeup.jpg";
import mehendiImage from "@/assets/course-mehendi.jpg";
import nailExtensionsImage from "@/assets/course-nail-extensions.jpg";
import salonManagementImage from "@/assets/course-salon-management.jpg";
import sareeDrapingImage from "@/assets/course-saree-draping.jpg";

export const courses = [
  {
    slug: "makeup",
    name: "Makeup",
    teaser: "Makeup is one of the most in-demand careers in the beauty world. At BC8 Salon & Academy, we...",
    description: "Learn step by step from basic to advanced makeup. We teach you how to do daily looks, party makeup, and full bridal makeovers. You will practice with HD, waterproof, and airbrush makeup. By the end of the course, you will be ready to work as a professional makeup artist.",
    image: makeupImage,
  },
  {
    slug: "hairstyling",
    name: "Hairstyling",
    teaser: "Explore bridal and occasion hairstyles, hair preparation, curling, straightening and creative styling techniques.",
    description: "Learn foundational hairstyling, bridal and party hairdos, curling and straightening, creative hairstyles, hair preparation and styling-product knowledge. Ask BC8 Salon & Academy about current schedules and course details.",
    image: hairstylingImage,
  },
  {
    slug: "saree-draping",
    name: "Saree Draping",
    teaser: "Learn traditional, bridal and modern saree draping, pleating, pinning and pre-pleating techniques.",
    description: "Explore traditional, bridal and modern saree draping, with pleating, pinning and pre-pleating concepts for weddings, cultural events and special occasions. Contact BC8 to confirm course availability and details.",
    image: sareeDrapingImage,
  },
  {
    slug: "flower-art",
    name: "Flower Art",
    teaser: "Explore artificial flower making, wedding decoration, creative floral arrangements and decorative craft.",
    description: "Learn about artificial flower making, wedding and event decoration, creative floral arrangements, colour coordination and floral craft. Contact BC8 for details about materials, practical arrangements and upcoming batches.",
    image: flowerArtImage,
  },
  {
    slug: "nail-extensions",
    name: "Nail Extensions",
    teaser: "Nail art and nail extensions are one of the fastest-growing services in the beauty industry. At BC8...",
    description: "Get trained in nail art, gel nails, acrylic nails, and nail extensions. We teach you the latest nail trends with tools, tips, and techniques. You will learn both simple and advanced designs to start your own nail art service.",
    image: nailExtensionsImage,
  },
  {
    slug: "mehendi",
    name: "Mehendi",
    teaser: "Develop henna-art skills across bridal, Arabic, traditional Indian and modern mehendi designs.",
    description: "Explore basic application, floral and decorative motifs, bridal mehendi, Arabic patterns, traditional Indian designs and contemporary artwork for weddings and celebrations.",
    image: mehendiImage,
  },
  {
    slug: "beauty",
    name: "Beauty",
    teaser: "At BC8 Salon & Academy, our Beauty Course is designed for those who want to become skincare and...",
    description: "The beauty course trains you in facials, threading, waxing, manicures, pedicures, and spa treatments. We also cover Korean facials and hydra facials. With this training, you can become a skincare and beauty expert.",
    image: beautyImage,
  },
  {
    slug: "salon-management",
    name: "Salon Management",
    teaser: "Explore salon operations, customer relationships, staff coordination, business planning and marketing fundamentals.",
    description: "Learn about salon workflows, appointments, customer service, staff coordination, business administration, marketing, hygiene and professional standards. Contact BC8 to confirm the current syllabus and training schedule.",
    image: salonManagementImage,
  },
  {
    slug: "permanent-makeup",
    name: "Permanent Makeup (PMU)",
    teaser: "Basic to advanced hands-on PMU training — eyebrow microblading & microshading, lip colouring and BB Glow...",
    description: "Learn permanent makeup from basic to advanced with hands-on practice: eyebrow shape & colouring (microblading / microshading), lip colouring (lip blush) and BB Glow skin treatment.",
    image: pmuImage,
  },
  {
    slug: "tattoo",
    name: "Tattoo",
    teaser: "Explore tattoo drawing, design, equipment knowledge, line work, shading, styles and hygiene awareness.",
    description: "The tattoo course outline introduces drawing and design, equipment knowledge, line work, shading, different tattoo styles and hygiene principles. Ask BC8 about practical arrangements and current batches.",
    image: tattooImage,
  },
  {
    slug: "mens-hairdressing",
    name: "Men's Hairdressing",
    teaser: "Basic to advanced hair cuts, fade cuts, beard styling, hair colouring and treatments with hands-on practice...",
    description: "Professional hands-on training in basic to advanced hair cuts, fade cuts (low / mid / high), beard styling & shaping, hair colouring, hair treatments and salon client handling.",
    image: mensHairImage,
  },
] as const;

export type Course = (typeof courses)[number];
