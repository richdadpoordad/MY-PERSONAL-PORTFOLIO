import type { Locale } from '@/types/portfolio';

export interface Dictionary {
  nav: {
    home: string;
    about: string;
    skills: string;
    projects: string;
    resume: string;
    services: string;
    certificates: string;
    contact: string;
  };
  hero: {
    eyebrow: string;
    viewProjects: string;
    downloadCv: string;
    contactMe: string;
    scrollHint: string;
  };
  sections: {
    featuredTitle: string;
    featuredSubtitle: string;
    allProjects: string;
    skillsTitle: string;
    skillsSubtitle: string;
    viewAllSkills: string;
    servicesTitle: string;
    servicesSubtitle: string;
    exploreServices: string;
    ctaTitle: string;
    ctaSubtitle: string;
    startConversation: string;
  };
  contact: {
    badge: string;
    title: string;
    subtitle: string;
    nameLabel: string;
    emailLabel: string;
    subjectLabel: string;
    messageLabel: string;
    sendButton: string;
    sending: string;
    successTitle: string;
  };
  footer: {
    builtWith: string;
    rights: string;
  };
}

export const DICTIONARIES: Record<Locale, Dictionary> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      resume: 'Resume',
      services: 'Services',
      certificates: 'Certificates',
      contact: 'Contact',
    },
    hero: {
      eyebrow: 'Software Engineer · Ethiopia · Remote Ready',
      viewProjects: 'View Projects',
      downloadCv: 'Download CV',
      contactMe: 'Contact Me',
      scrollHint: 'Explore featured engineering work',
    },
    sections: {
      featuredTitle: 'Selected Case Studies',
      featuredSubtitle:
        'Fullstack systems engineered with clean data models, role-based security, and responsive interfaces.',
      allProjects: 'Explore all projects',
      skillsTitle: 'Technical Stack by Domain',
      skillsSubtitle:
        'Every skill maps directly to real architecture and shipped components—no arbitrary percentage bars.',
      viewAllSkills: 'View skill-to-project matrix',
      servicesTitle: 'Freelance Engineering Services',
      servicesSubtitle:
        'Available for remote fullstack web apps, APIs, and operational dashboards built with clarity and speed.',
      exploreServices: 'Request a project',
      ctaTitle: 'Let’s build something reliable together.',
      ctaSubtitle:
        'Hiring for a software engineering role or scoping a remote fullstack product? Let’s talk.',
      startConversation: 'Get in touch',
    },
    contact: {
      badge: 'Contact',
      title: 'Start a Conversation',
      subtitle:
        'Share a software engineering opportunity, technical question, or freelance project brief. Messages are validated and delivered securely.',
      nameLabel: 'Full Name',
      emailLabel: 'Email Address',
      subjectLabel: 'Subject',
      messageLabel: 'Message',
      sendButton: 'Send Message',
      sending: 'Sending…',
      successTitle: 'Message received',
    },
    footer: {
      builtWith: 'Built with Next.js, TypeScript, Tailwind CSS, Prisma & Framer Motion.',
      rights: 'All rights reserved.',
    },
  },
  am: {
    nav: {
      home: 'መነሻ',
      about: 'ስለ እኔ',
      skills: 'ክህሎቶች',
      projects: 'ፕሮጀክቶች',
      resume: 'ሲቪ',
      services: 'አገልግሎቶች',
      certificates: 'ሰርተፊኬቶች',
      contact: 'አግኙኝ',
    },
    hero: {
      eyebrow: 'ሶፍትዌር ኢንጂነር · ኢትዮጵያ · ለሪሞት ሥራ ዝግጁ',
      viewProjects: 'ፕሮጀክቶችን ይመልከቱ',
      downloadCv: 'CV ያውርዱ',
      contactMe: 'ያግኙኝ',
      scrollHint: 'የተመረጡ ሥራዎችን ይመልከቱ',
    },
    sections: {
      featuredTitle: 'የተመረጡ ፕሮጀክቶች',
      featuredSubtitle:
        'በጠንካራ ዳታቤዝ፣ በሚና-ተኮር ደህንነት እና በዘመናዊ ዲዛይን የተገነቡ ፉልስታክ ሲስተሞች።',
      allProjects: 'ሁሉንም ፕሮጀክቶች ይመልከቱ',
      skillsTitle: 'የቴክኖሎጂ ክህሎቶች',
      skillsSubtitle:
        'እያንዳንዱ ክህሎት ከተሠራበት ፕሮጀክት ጋር የተገናኘ ነው።',
      viewAllSkills: 'ሁሉንም ክህሎቶች ይመልከቱ',
      servicesTitle: 'የፍሪላንስ አገልግሎቶች',
      servicesSubtitle:
        'የዌብ አፕሊኬሽኖች፣ APIዎች እና ዳሽቦርዶች ግንባታ በጥራት እና በፍጥነት።',
      exploreServices: 'ፕሮጀክት ይጠይቁ',
      ctaTitle: 'አብረን አስተማማኝ ሶፍትዌር እንገንባ።',
      ctaSubtitle:
        'ለሶፍትዌር ኢንጂነሪንግ ሥራ ወይም ለፍሪላንስ ፕሮጀክት መልእክት ይላኩልኝ።',
      startConversation: 'መልእክት ይላኩ',
    },
    contact: {
      badge: 'ግንኙነት',
      title: 'መልእክት ይላኩ',
      subtitle:
        'ስለ ሥራ እድል ወይም ስለ አዲስ ፕሮጀክት ያጋሩኝ። መልእክትዎ በአስተማማኝ ሁኔታ ይደርሰኛል።',
      nameLabel: 'ሙሉ ስም',
      emailLabel: 'ኢሜይል',
      subjectLabel: 'ርዕስ',
      messageLabel: 'መልእክት',
      sendButton: 'መልእክት ላክ',
      sending: 'በመላክ ላይ…',
      successTitle: 'መልእክቱ ደርሷል',
    },
    footer: {
      builtWith: 'በ Next.js, TypeScript, Tailwind CSS, Prisma እና Framer Motion የተገነባ።',
      rights: 'መብቱ በህግ የተጠበቀ ነው።',
    },
  },
  om: {
    nav: {
      home: 'Mana',
      about: 'Waa’ee Koo',
      skills: 'Ogummaa',
      projects: 'Pirojektoota',
      resume: 'CV',
      services: 'Tajaajila',
      certificates: 'Ragaa',
      contact: 'Quunnamaa',
    },
    hero: {
      eyebrow: 'Injiinera Sooftiweerii · Itoophiyaa · Hojii Fagoof Qophii',
      viewProjects: 'Pirojektoota Ilaali',
      downloadCv: 'CV Buufadhu',
      contactMe: 'Na Quunnamaa',
      scrollHint: 'Hojiiwwan filatamoo ilaali',
    },
    sections: {
      featuredTitle: 'Pirojektoota Filatamoo',
      featuredSubtitle:
        'Sirnoota fullstack qulqullina daataa, nageenya gahee irratti hundaa’ee fi fuula ammayyaatiin ijaaraman.',
      allProjects: 'Pirojektoota hunda ilaali',
      skillsTitle: 'Teeknooloojii fi Ogummaa',
      skillsSubtitle:
        'Ogummaan hundi kallattiin pirojektoota dhugaa hojjetaman waliin walqabata.',
      viewAllSkills: 'Ogummaa hunda ilaali',
      servicesTitle: 'Tajaajila Freelance',
      servicesSubtitle:
        'Appilikeeshinii weebii, API fi daashboordii qulqullina olaanaadhaan hojjechuu.',
      exploreServices: 'Pirojektii gaafadhu',
      ctaTitle: 'Waliin sooftiweerii amanamaa haa ijaarru.',
      ctaSubtitle:
        'Carraa hojii injiineringii ykn pirojektii haaraa qabduu? Na quunnamaa.',
      startConversation: 'Ergaa ergi',
    },
    contact: {
      badge: 'Quunnamtii',
      title: 'Haasaa Jalqabi',
      subtitle:
        'Waa’ee carraa hojii ykn pirojektii keessanii naaf barreessaa.',
      nameLabel: 'Maqaa Guutuu',
      emailLabel: 'Imeelii',
      subjectLabel: 'Mata Duree',
      messageLabel: 'Ergaa',
      sendButton: 'Ergaa Ergi',
      sending: 'Ergamaa jira…',
      successTitle: 'Ergaan ga’eera',
    },
    footer: {
      builtWith: 'Next.js, TypeScript, Tailwind CSS, Prisma fi Framer Motion’n ijaarame.',
      rights: 'Mirgi hundi kan eegame dha.',
    },
  },
};

export const LOCALE_LABELS: Record<Locale, string> = {
  en: 'EN',
  am: 'አማ',
  om: 'OM',
};
