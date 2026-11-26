import { faSearch, faUserTie, faBookOpen, faStar } from '@fortawesome/free-solid-svg-icons';

export const mentorshipLinks = [
  {
    title: "Find a Mentor",
    desc: "Connect with experienced alumni for guidance.",
    icon: faSearch,
    path: "/mentorship/find"
  },
  {
    title: "Become a Mentor",
    desc: "Share your knowledge and guide students.",
    icon: faUserTie,
    path: "/mentorship/apply"
  },
  {
    title: "Mentorship Guidelines",
    desc: "Best practices for a successful mentorship.",
    icon: faBookOpen,
    path: "/mentorship/guidelines"
  }
];

export const featuredMentorship = {
  title: "Mentorship Program",
  desc: "Join our exclusive program to accelerate your career growth with top industry experts.",
  icon: faStar,
  btnText: "Learn More",
  btnPath: "/mentorship/about"
};
