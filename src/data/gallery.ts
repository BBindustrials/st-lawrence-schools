// src/data/gallery.ts

// Importing the images we already use in the project
import imgStudent1 from "../assets/images/student1.jpeg";
import imgStudent2 from "../assets/images/student2.jpeg";
import imgStudent3 from "../assets/images/student3.jpeg";
import imgStudent4 from "../assets/images/student4.jpeg";
import imgStudent5 from "../assets/images/student5.jpeg";
import imgStudent6 from "../assets/images/student6.jpeg";

import imgNursery from "../assets/images/nursery.jpeg";
import imgPrimary from "../assets/images/primary.jpeg";
import imgSecondary from "../assets/images/secondary.jpeg";

import imgSpecial1 from "../assets/images/special-1.png";
import imgSpecial2 from "../assets/images/special-2.jpeg";
import imgSpecial3 from "../assets/images/special-3.png";

import imgAward1 from "../assets/images/award-spelling-bee.png";
import imgAward2 from "../assets/images/award-mtn.png";
import imgAward3 from "../assets/images/award-spell-africa.png";

export type GalleryImage = {
  id: number;
  src: string;
  category: string;
  title: string;
};

export const GALLERY_CATEGORIES = [
  "All",
  "School Events",
  "Classroom Activities",
  "Sports",
  "Cultural Activities",
  "Arts & Creativity"
];

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: 1,
    src: imgStudent1,
    category: "School Events",
    title: "Student Achievement Awards",
  },
  {
    id: 2,
    src: imgNursery,
    category: "Classroom Activities",
    title: "Nursery Learning Session",
  },
  {
    id: 3,
    src: imgStudent2,
    category: "School Events",
    title: "High Score Recognition",
  },
  {
    id: 4,
    src: imgPrimary,
    category: "Classroom Activities",
    title: "Primary School Studies",
  },
  {
    id: 5,
    src: imgSpecial1,
    category: "Learning Environment",
    title: "Enabling Environment",
  },
  {
    id: 6,
    src: imgAward1,
    category: "School Events",
    title: "African Spelling Bee Winner",
  },
  {
    id: 7,
    src: imgStudent3,
    category: "Sports",
    title: "Inter-House Sports Day",
  },
  {
    id: 8,
    src: imgSecondary,
    category: "Classroom Activities",
    title: "Secondary School Class",
  },
  {
    id: 9,
    src: imgSpecial2,
    category: "Learning Environment",
    title: "Highly Qualified Teachers",
  },
  {
    id: 10,
    src: imgStudent4,
    category: "Cultural Activities",
    title: "Cultural Day Celebration",
  },
  {
    id: 11,
    src: imgAward2,
    category: "School Events",
    title: "MTN mPulse Spelling Bee",
  },
  {
    id: 12,
    src: imgSpecial3,
    category: "Arts & Creativity",
    title: "Co-curricular Activities",
  },
  {
    id: 13,
    src: imgStudent5,
    category: "Classroom Activities",
    title: "Interactive Learning",
  },
  {
    id: 14,
    src: imgAward3,
    category: "School Events",
    title: "Spell Africa Champion",
  },
  {
    id: 15,
    src: imgStudent6,
    category: "Sports",
    title: "Physical Education Class",
  },
];