import type { RoleId } from '@/data/profile';

export interface PageMeta {
  title: string;
  description: string;
}

interface RoleCopy {
  organization: string;
  title: string;
  /** One or two sentences, used on the homepage and in llms.txt. */
  summary: string;
  /** Short label next to the bar in the career chart. */
  chartLabel: string;
  details: { heading: string; items: string[] }[];
}

/** All interface and page wording. Both languages must fill in every field, or the build fails. */
export interface Copy {
  ui: {
    skipToContent: string;
    menu: string;
    close: string;
    mainNavigation: string;
    breadcrumb: string;
    present: string;
    /** Name of the other language, written in that language. */
    otherLanguage: string;
    switchLanguage: string;
    exploreWork: string;
    connectLinkedIn: string;
    downloadCv: string;
    email: string;
    caseStudy: string;
    allProjects: string;
    fullExperience: string;
    allExpertise: string;
    moreLeadership: string;
    relatedProjects: string;
    role: string;
    period: string;
    status: string;
    category: string;
    technologies: string;
    website: string;
    published: string;
    updated: string;
    relatedArticles: string;
    location: string;
    portraitAlt: string;
  };
  nav: {
    home: string;
    about: string;
    experience: string;
    projects: string;
    expertise: string;
    leadership: string;
    insights: string;
    contact: string;
    privacy: string;
  };
  meta: Record<
    | 'home'
    | 'about'
    | 'experience'
    | 'projects'
    | 'expertise'
    | 'leadership'
    | 'insights'
    | 'contact'
    | 'privacy'
    | 'notFound',
    PageMeta
  >;
  profile: {
    /** Name as written in running text in this language. */
    name: string;
    jobTitle: string;
    location: string;
    city: string;
    /** Self-contained description, reused by structured data and llms.txt. */
    summary: string;
    knowsAbout: string[];
    credential: string;
  };
  roles: Record<RoleId, RoleCopy>;
  education: { degree: string; school: string; university: string }[];
  chart: { title: string; description: string; software: string; service: string };
  home: {
    headline: string;
    intro: string;
    highlights: { label: string; value: string }[];
    expertiseTitle: string;
    expertiseIntro: string;
    projectsTitle: string;
    projectsIntro: string;
    careerTitle: string;
    careerIntro: string;
    leadershipTitle: string;
    leadershipIntro: string;
  };
  about: { title: string; lead: string; sections: { heading: string; paragraphs: string[] }[] };
  experience: { title: string; lead: string; educationTitle: string; credentialTitle: string };
  projects: { title: string; lead: string };
  expertise: {
    title: string;
    lead: string;
    areas: { title: string; short: string; text: string; skills: string[] }[];
    technologyTitle: string;
    technologyIntro: string;
    technologies: { group: string; items: string[] }[];
  };
  leadership: {
    title: string;
    lead: string;
    principlesTitle: string;
    principles: { title: string; text: string }[];
    sections: { heading: string; paragraphs: string[] }[];
  };
  insights: { title: string; lead: string };
  contact: { title: string; lead: string; topicsTitle: string; topics: string[]; basedIn: string };
  privacy: {
    title: string;
    lead: string;
    updated: string;
    sections: { heading: string; paragraphs: string[] }[];
  };
  notFound: { title: string; text: string; back: string };
}
