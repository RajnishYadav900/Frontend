export interface SocialLink {
  id: string;
  name: string;
  url: string;
  icon: string;
  label: string;
  description: string;
  isPlaceholder?: boolean;
}

export const contactInfo = {
  name: "Rajnish Kumar Yadav",
  title: "Web Developer & Aspiring AI/Data Engineer",
  email: "yadavrajnish123jnk@gmail.com",
  phone: "+977 98XXXXXXXX", // Placeholder ready for real number
  location: "Kathmandu & Janakpur, Nepal",
  availability: "Open for Opportunities & Collaborations",
  githubUsername: "YOUR_GITHUB_URL",
  linkedinUsername: "YOUR_LINKEDIN_URL",
};

export const socialLinks: SocialLink[] = [
  {
    id: "github",
    name: "GitHub",
    url: "https://github.com/YOUR_GITHUB_URL",
    icon: "Github",
    label: "Explore Repositories",
    description: "Source code & open source projects",
    isPlaceholder: true,
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    url: "https://linkedin.com/in/YOUR_LINKEDIN_URL",
    icon: "Linkedin",
    label: "Connect on LinkedIn",
    description: "Professional networking & updates",
    isPlaceholder: true,
  },
  {
    id: "facebook",
    name: "Facebook",
    url: "https://facebook.com/YOUR_FACEBOOK_URL",
    icon: "Facebook",
    label: "Follow on Facebook",
    description: "Social updates & tech articles",
    isPlaceholder: true,
  },
  {
    id: "whatsapp",
    name: "WhatsApp",
    url: "https://wa.me/YOUR_WHATSAPP_NUMBER",
    icon: "MessageCircle",
    label: "Direct Chat",
    description: "Instant messaging & fast inquiries",
    isPlaceholder: true,
  },
  {
    id: "email",
    name: "Email",
    url: "mailto:yadavrajnish123jnk@gmail.com",
    icon: "Mail",
    label: "Send an Email",
    description: "yadavrajnish123jnk@gmail.com",
    isPlaceholder: false,
  },
];
