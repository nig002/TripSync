import axios from "axios";

// Axios setup
axios.defaults.xsrfCookieName = 'csrftoken';
axios.defaults.xsrfHeaderName = 'X-CSRFToken';
axios.defaults.withCredentials = true;

export const client = axios.create({
  baseURL: "http://127.0.0.1:8000"
});

// Interfaces

export interface Task {
  id: number;
  description: string;
}

export interface Plan {
  id: number;
  name: string;
  date_from: string;
  date_to: string;
}

export interface CalendarDate {
  id: number;
  date: string;
  title: string;
  description: string;
  items: CalendarDateItem[];
}

export interface CalendarDateItem {
  calendar_date: CalendarDate;
  id: number;
  title: string;
  description: string;
  time_from: string;
  time_to: string;
}

// Profile pictures
export type ProfilePicture = { id: number; path: string; href: string; };

export const profilePictures: ProfilePicture[] = [
  {
    id: 0,
    path: "",
    href: "",
  },
  {
    id: 1,
    path: "/static/astronaut.png",
    href: "https://www.flaticon.com/free-icons/helmet",
  },
  {
    id: 2,
    path: "/static/hawaiian.png",
    href: "https://www.flaticon.com/free-icons/hawaiian",
  },
  {
    id: 3,
    path: "/static/businessman.png",
    href: "https://www.flaticon.com/free-icons/people",
  },
  {
    id: 4,
    path: "/static/businesswoman.png",
    href: "https://www.flaticon.com/free-icons/professions-and-jobs",
  },
  {
    id: 6,
    path: "/static/hinduMale.png",
    href: "https://www.flaticon.com/free-icons/hindu",
  },
  {
    id: 5,
    path: "/static/hinduFemale.png",
    href: "https://www.flaticon.com/free-icons/hindu",
  },
  {
    id: 7,
    path: "/static/swimmerMale.png",
    href: "https://www.flaticon.com/free-icons/swimmer",
  },
  {
    id: 8,
    path: "/static/swimmerFemale.png",
    href: "https://www.flaticon.com/free-icons/swimmer",
  },
  {
    id: 9,
    path: "/static/surfer.png",
    href: "https://www.flaticon.com/free-icons/caucasian",
  },
  {
    id: 10,
    path: "/static/backpacker.png",
    href: "https://www.flaticon.com/free-icons/travel",
  },
  {
    id: 11,
    path: "/static/skier.png",
    href: "https://www.flaticon.com/free-icons/skier",
  },
  {
    id: 12,
    path: "/static/snowboarder.png",
    href: "https://www.flaticon.com/free-icons/caucasian",
  },
  {
    id: 13,
    path: "/static/hiker.png",
    href: "https://www.flaticon.com/free-icons/hitchhiker",
  },
  {
    id: 14,
    path: "/static/eskimo.png",
    href: "https://www.flaticon.com/free-icons/north-pole",
  },
  {
    id: 15,
    path: "/static/irish.png",
    href: "https://www.flaticon.com/free-icons/woman",
  },
  {
    id: 16,
    path: "/static/traveller.png",
    href: "https://www.flaticon.com/free-icons/caucasian",
  },
  {
    id: 17,
    path: "/static/arab-woman.png",
    href: "https://www.flaticon.com/free-icons/arab-woman",
  },
];
