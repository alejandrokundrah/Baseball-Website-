import { photos } from "@/lib/photos";

export const programs = [
  {
    name: "Rookie Ready",
    tags: ["Beginner", "Basics"],
    image: photos.rookie,
    description: "Hands-on hitting, throwing and fielding basics for ages 8–14.",
  },
  {
    name: "IHB Squad",
    tags: ["Intermediate", "Team play"],
    image: photos.squad,
    description: "Position-specific training and scrimmages for ages 12–18.",
  },
  {
    name: "MVP Grind",
    tags: ["Advanced", "Performance"],
    image: photos.mvp,
    description: "Individual feedback, strength and conditioning for ages 16+.",
  },
] as const;

export const games = [
  {
    name: "Home Run Derby",
    detail:
      "This event is all about power hitting, where players aim to hit the most home runs and claim the slugger crown.",
    when: "Saturday, April 10, 2027 · 10:00 AM – 1:00 PM",
  },
  {
    name: "Diamond Showdown",
    detail: "A friendly team scrimmage with plenty of time on the field.",
    when: "Saturday, April 17, 2027 · 11:00 AM – 3:00 PM",
  },
  {
    name: "Fastpitch Frenzy",
    detail: "A morning of pitching and hitting with coach-led challenges.",
    when: "Sunday, April 25, 2027 · 9:00 AM – 12:00 PM",
  },
  {
    name: "All-Star Weekend",
    detail: "Skills challenges, community games and a full day of baseball.",
    when: "Saturday, May 1, 2027 · 10:00 AM – 4:00 PM",
  },
];
