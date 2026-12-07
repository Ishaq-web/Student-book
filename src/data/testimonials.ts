export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: 5;
}

export const testimonials: Testimonial[] = [
  {
    id: "adnan-khan",
    name: "Adnan Khan",
    role: "Student",
    quote:
      "Finding my course books was easy, and the ordering process was very convenient.",
    rating: 5,
  },
  {
    id: "hira-saeed",
    name: "Hira Saeed",
    role: "College Student",
    quote:
      "I love having physical books and digital learning resources available in one place.",
    rating: 5,
  },
  {
    id: "qasim-ali",
    name: "Qasim Ali",
    role: "Teacher",
    quote:
      "A convenient platform for finding educational books and study resources.",
    rating: 5,
  },
];
