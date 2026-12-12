import hero1 from "../assets/images/hero/hero-1.png";
import hero2 from "../assets/images/hero/hero-2.png";
import hero3 from "../assets/images/hero/hero-3.png";
import hero4 from "../assets/images/hero/hero-4.png";
import hero5 from "../assets/images/hero/hero-5.png";
import hero6 from "../assets/images/hero/hero-6.png";
import hero7 from "../assets/images/hero/hero-7.png";
import hero8 from "../assets/images/hero/hero-8.png";

export type HeroSlide = {
  id: number;
  eyebrow: string;
  headline: string;
  description: string;
  ctaLabel: string;
  ctaLink: string;
  imageUrl: string;
  imageAlt: string;
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    eyebrow: "Welcome to",
    headline: "St. Lawrence Group of Schools",
    description: "Where learning begins, potential is nurtured and brighter futures are built.",
    ctaLabel: "Discover Our School",
    ctaLink: "/about",
    imageUrl: hero1,
    imageAlt: "Pupils in their school environment",
  },
  {
    id: 2,
    eyebrow: "Academic Excellence",
    headline: "Building a Strong Foundation for Academic Excellence",
    description: "Encouraging curiosity, developing knowledge and inspiring a lifelong love of learning.",
    ctaLabel: "Explore Our School",
    ctaLink: "/about",
    imageUrl: hero2,
    imageAlt: "Pupils participating in classroom learning",
  },
  {
    id: 3,
    eyebrow: "A Nurturing Environment",
    headline: "Every Child Deserves the Opportunity to Shine",
    description: "Creating an environment where children are supported, encouraged and inspired to reach their potential.",
    ctaLabel: "About Us",
    ctaLink: "/about",
    imageUrl: hero3,
    imageAlt: "Teacher interacting with pupils",
  },
  {
    id: 4,
    eyebrow: "Character Development",
    headline: "Building Character Beyond the Classroom",
    description: "Developing confidence, responsibility, discipline and positive values.",
    ctaLabel: "Learn More",
    ctaLink: "/about",
    imageUrl: hero4,
    imageAlt: "School activity or supervised group interaction",
  },
  {
    id: 5,
    eyebrow: "Learning and Discovery",
    headline: "Learning Today, Leading Tomorrow",
    description: "Encouraging creativity, critical thinking and the confidence to explore new possibilities.",
    ctaLabel: "Discover More",
    ctaLink: "/about",
    imageUrl: hero5,
    imageAlt: "Pupils participating in practical or creative learning",
  },
  {
    id: 6,
    eyebrow: "School Community",
    headline: "Growing Together, Achieving Together",
    description: "Creating meaningful educational experiences through collaboration and community.",
    ctaLabel: "Meet Our School",
    ctaLink: "/about",
    imageUrl: hero6,
    imageAlt: "Pupils and teachers participating in an approved school activity",
  },
  {
    id: 7,
    eyebrow: "A Brighter Future",
    headline: "Preparing Children for a World of Opportunities",
    description: "Providing the foundation for personal growth, knowledge and future success.",
    ctaLabel: "Explore Admission",
    ctaLink: "/admission",
    imageUrl: hero7,
    imageAlt: "Pupils participating in a school event or group activity",
  },
  {
    id: 8,
    eyebrow: "Admission Invitation",
    headline: "Your Child's Journey to a Brighter Future Starts Here",
    description: "Discover the St. Lawrence learning experience and take the first step towards admission.",
    ctaLabel: "Enquire About Admission",
    ctaLink: "/admission",
    imageUrl: hero8,
    imageAlt: "A welcoming school photograph",
  },
];