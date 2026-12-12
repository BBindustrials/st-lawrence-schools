import imgFounder from "../assets/images/founder.jpeg";
import imgProprietress from "../assets/images/proprietress.png";

export type Leader = {
  id: number;
  name: string;
  role: string;
  image: string;
  isPlaceholder?: boolean;
};

export const LEADERS: Leader[] = [
  {
    id: 1,
    name: "Mr. Lawrence Oluwafemi",
    role: "Founder & Proprietor",
    image: imgFounder,
  },
  {
    id: 2,
    name: "Mrs. Victoria Lawrence",
    role: "Proprietress",
    image: imgProprietress,
  },
  {
    id: 3,
    name: "Name to be supplied",
    role: "Principal",
    image: "https://placehold.co/400x500/E2E8F0/64748B?text=Principal+Photo",
    isPlaceholder: true,
  },
  {
    id: 4,
    name: "Name to be supplied",
    role: "Vice Principal",
    image: "https://placehold.co/400x500/E2E8F0/64748B?text=Vice+Principal+Photo",
    isPlaceholder: true,
  },
];