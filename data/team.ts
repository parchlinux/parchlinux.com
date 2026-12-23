export type TeamGroup = "core" | "other";

export interface TeamMember {
  name: string;
  job: string;
  role: TeamGroup;
  image: string;
  links: Array<{
    mastadon?: string;
    mastodon?: string;
    twitter?: string;
    linkedin?: string;
    github?: string;
    website?: string;
  }>;
}

const team: TeamMember[] = [
  // Core Team
  {
    name: "Sohrab Behdani",
    job: "Founder",
    role: "core",
    image: "https://avatars.githubusercontent.com/u/72007820?v=4",
    links: [
      {
        mastadon: "https://persadon.com/@sohrab",
        github: "https://github.com/behdanisohrab",
        twitter: "https://twitter.com/sbehdani",
        website: "https://sohrabbehdani.ir",
      },
    ],
  },
  {
    name: "Parsa",
    job: "Founder",
    role: "core",
    image: "https://avatars.githubusercontent.com/metantesan",
    links: [
      {
        mastadon: "https://mastodon.bsd.cafe/@hikari",
        twitter: "https://twitter.com/metantesan",
        github: "https://github.com/metantesan",
      },
    ],
  },
  {
    name: "AliReza AsadolahiFard",
    job: "Team Leader & Core Developer",
    role: "core",
    image: "https://avatars.githubusercontent.com/u/283110861?v=4",
    links: [
      {
        github: "https://github.com/alfredafard",
        twitter: "https://x.com/alfredafard",
      },
    ],
  },
  {
    name: "Mohammad Mehdi Azizi",
    job: "Contributor",
    role: "core",
    image: "https://avatars.githubusercontent.com/u/121211931?v=4",
    links: [
      {
        github: "https://github.com/TheGreatAzizi",
        twitter: "https://x.com/the_azzi",
        website: "https://theazizi.ir",
      },
    ],
  },
  {
    name: "Hamid Reza",
    job: "Maintainer",
    role: "core",
    image: "https://avatars.githubusercontent.com/HRMCA",
    links: [
      {
        mastadon: "https://mas.to/@HRM_CA",
        github: "https://github.com/HRMCA",
      },
    ],
  },
  {
    name: "Erfan Arabi",
    job: "Former Team Leader",
    role: "core",
    image: "https://avatars.githubusercontent.com/ERFouX",
    links: [
      {
        mastadon: "https://mas.to/@ERFouX",
        twitter: "https://x.com/ERFouX",
        github: "https://github.com/ERFouX",
      },
    ],
  },

  // Other
  {
    name: "Mohammad Arshiya fardinfar",
    job: "UI/UX Designer",
    role: "other",
    image: "https://avatars.githubusercontent.com/arshiya-shadow",
    links: [
      {
        website: "https://fardinfar.ir/en.html",
        linkedin: "https://www.linkedin.com/in/mohammad-arshiya-fardinfar",
        github: "https://github.com/arshiya-shadow",
      },
    ],
  },
  {
    name: "Mobin Firooz",
    job: "Frontend Developer",
    role: "other",
    image: "https://avatars.githubusercontent.com/Bravemobin",
    links: [
      {
        github: "https://github.com/Bravemobin/",
        twitter: "https://x.com/Bravemobin/",
      },
    ],
  },
  {
    name: "AhmadReza Khatamian",
    job: "Graphic Designer",
    role: "other",
    image: "https://avatars.githubusercontent.com/ahmadreza00000",
    links: [
      {
        mastadon: "https://mas.to/@ahmad00000",
        github: "https://github.com/ahmadreza00000",
      },
    ],
  },
  {
    name: "Ali Lotfi",
    job: "Graphic/Web Designer",
    role: "other",
    image: "https://avatars.githubusercontent.com/AliLotfi09",
    links: [
      {
        mastadon: "https://mas.to/@lotfali",
        github: "https://github.com/AliLotfi09",
        website: "https://blog.imalixd.ir",
      },
    ],
  },
  {
    name: "Aydin Rahbaran",
    job: "Tools Developer",
    role: "other",
    image: "https://avatars.githubusercontent.com/u/154819637",
    links: [
      {
        website: "https://codewizaard.ir",
        github: "https://github.com/code-wizaard",
        mastodon: "https://techhub.social/@codewizaard",
      },
    ],
  },
  {
    name: "Amirhosein Ashkani",
    job: "Software engineer",
    role: "other",
    image: "https://avatars.githubusercontent.com/u/155793844",
    links: [
      {
        github: "https://avatars.githubusercontent.com/u/155793844",
      },
    ],
  },
  {
    name: "Meshya",
    job: "Contributor",
    role: "other",
    image: "https://avatars.githubusercontent.com/meshya",
    links: [
      {
        mastadon: "https://mas.to/@meshya",
        github: "https://github.com/meshya",
      },
    ],
  },
  {
    name: "Mehrad Taravati",
    job: "Software Engineer",
    role: "other",
    image: "https://avatars.githubusercontent.com/u/176372055?v=4",
    links: [
      {
        github: "https://github.com/MehradDraco",
      },
    ],
  },
];

export default team;
