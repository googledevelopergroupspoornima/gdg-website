export type TeamCategory =
  | 'Organiser'
  | 'Technical Lead'
  | 'Media Lead'
  | 'Community Coordinator'
  | 'Production Lead'
  | 'Operations Lead'
  | 'Training Lead'
  | 'Marketing Lead'
  | 'Content Lead';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  category: TeamCategory;
  bio?: string;
  profileUrl?: string;
  imageUrl?: string;
  /** Portrait viewport in the original announcement image; the source stays unchanged. */
  imageCrop?: { x: number; y: number; size: number; sourceWidth: number; sourceHeight: number };
  initials: string;
  avatarColor: string;
  social?: {
    linkedin?: string;
    instagram?: string;
    github?: string;
    twitter?: string;
  };
  isCurrent: boolean;
  /** Previous-team only: the chapter this member belonged to (e.g. '2025-26') */
  chapter?: string;
}

export const teamCategories: TeamCategory[] = [
  'Organiser',
  'Technical Lead',
  'Media Lead',
  'Community Coordinator',
  'Production Lead',
  'Operations Lead',
  'Training Lead',
  'Marketing Lead',
  'Content Lead',
];

// Add optional social: { linkedin: 'https://...', instagram: 'https://...' }
// to a member below to show their links on the home and team pages.
// Organizer data: https://gdg.community.dev/gdg-on-campus-poornima-university-jaipur-india/
// Additional current-team names, roles, bios, and portraits: supplied chapter announcements.
export const teamMembers: TeamMember[] = [
  {
    id: 'raghav-arora',
    name: 'Raghav Arora',
    role: 'GDG on Campus Organizer',
    category: 'Organiser',
    bio: 'Leading the GDG on Campus chapter at Poornima University, passionate about building a thriving developer community where students can learn, build, and grow together.',
    profileUrl: 'https://gdg.community.dev/gdg-on-campus-poornima-university-jaipur-india/',
    imageUrl: '/assets/organizers/raghav-arora.jpg',
    initials: 'RA',
    avatarColor: '#4285F4',
    social: { linkedin: 'https://www.linkedin.com/in/thatraghavarora' },
    isCurrent: true,
  },
  {
    id: 'devika-kanoongo',
    name: 'Devika Kanoongo',
    role: 'GDG on Campus Organizer',
    category: 'Organiser',
    bio: 'Organizer at GDG on Campus Poornima University, committed to creating inclusive, hands-on events that inspire students to explore technology and build real-world solutions.',
    profileUrl: 'https://gdg.community.dev/gdg-on-campus-poornima-university-jaipur-india/',
    imageUrl: '/assets/organizers/devika-kanoongo.jpg',
    // Her photo is a medium shot with a lot of background (unlike the
    // other organizers' close-up headshots), so crop to head/shoulders
    // for a consistent portrait size wherever the photo is shown.
    imageCrop: { x: 210, y: 110, size: 360, sourceWidth: 800, sourceHeight: 800 },
    initials: 'DK',
    avatarColor: '#34A853',
    social: { linkedin: 'https://www.linkedin.com/in/devika-kanoongo-59974626b' },
    isCurrent: true,
  },
  {
    id: 'keshav-verma',
    name: 'Keshav Verma',
    role: 'GDG on Campus Organizer',
    category: 'Organiser',
    bio: 'Co-organizer at GDG on Campus Poornima University, focused on delivering impactful workshops, hackathons, and learning experiences for students.',
    profileUrl: 'https://gdg.community.dev/gdg-on-campus-poornima-university-jaipur-india/',
    imageUrl: '/assets/organizers/keshav-verma.jpg',
    initials: 'KV',
    avatarColor: '#EA4335',
    social: { linkedin: 'https://www.linkedin.com/in/keshav-verma-9a1517379' },
    isCurrent: true,
  },
  {
    id: 'girraj-sharma',
    name: 'Girraj Sharma',
    role: 'Technical Lead',
    category: 'Technical Lead',
    bio: 'A skilled developer with a keen interest in building scalable solutions.',
    imageUrl: '/assets/team/technical-leads.png',
    imageCrop: { x: 414, y: 250, size: 250, sourceWidth: 720, sourceHeight: 925 },
    initials: 'GS',
    avatarColor: '#4285F4',
    isCurrent: true,
  },
  {
    id: 'charming-khatri',
    name: 'Charming Khatri',
    role: 'Technical Lead',
    category: 'Technical Lead',
    bio: 'A tech enthusiast with a passion for problem solving and innovation.',
    imageUrl: '/assets/team/technical-leads.png',
    imageCrop: { x: 100, y: 250, size: 250, sourceWidth: 720, sourceHeight: 925 },
    initials: 'CK',
    avatarColor: '#4285F4',
    isCurrent: true,
  },
  {
    id: 'aryan-pradhan',
    name: 'Aryan Pradhan',
    role: 'Production Lead',
    category: 'Production Lead',
    bio: 'Bringing ideas to life with creativity and seamless execution.',
    imageUrl: '/assets/team/production-lead.png',
    imageCrop: { x: 235, y: 225, size: 275, sourceWidth: 693, sourceHeight: 914 },
    initials: 'AP',
    avatarColor: '#FBBC04',
    isCurrent: true,
  },
  {
    id: 'm-shahid-khan',
    name: 'M. Shahid Khan',
    role: 'Media Lead',
    category: 'Media Lead',
    bio: 'A tech guy with a good eye for creativity, turning ideas into impactful stories.',
    imageUrl: '/assets/team/media-leads.png',
    imageCrop: { x: 110, y: 245, size: 225, sourceWidth: 728, sourceHeight: 902 },
    initials: 'SK',
    avatarColor: '#EA4335',
    isCurrent: true,
  },
  {
    id: 'shivam-kumar-darve',
    name: 'Shivam Kumar Darve',
    role: 'Media Lead',
    category: 'Media Lead',
    bio: 'A creative mind with strong design & content skills, always ready to create.',
    imageUrl: '/assets/team/media-leads.png',
    imageCrop: { x: 420, y: 250, size: 225, sourceWidth: 728, sourceHeight: 902 },
    initials: 'SD',
    avatarColor: '#EA4335',
    isCurrent: true,
  },
  {
    id: 'gargi-arora',
    name: 'Gargi Arora',
    role: 'Community Coordinator',
    category: 'Community Coordinator',
    bio: 'A creative soul who builds connections and brings ideas together.',
    imageUrl: '/assets/team/community-coordinators.png',
    imageCrop: { x: 55, y: 250, size: 195, sourceWidth: 723, sourceHeight: 896 },
    initials: 'GA',
    avatarColor: '#34A853',
    isCurrent: true,
  },
  {
    id: 'shridhar-kanurkar',
    name: 'Shridhar Kanurkar',
    role: 'Community Coordinator',
    category: 'Community Coordinator',
    bio: 'A problem solver who strengthens our community with tech and teamwork.',
    imageUrl: '/assets/team/community-coordinators.png',
    imageCrop: { x: 280, y: 245, size: 190, sourceWidth: 723, sourceHeight: 896 },
    initials: 'SK',
    avatarColor: '#34A853',
    isCurrent: true,
  },
  {
    id: 'khushi-gupta',
    name: 'Khushi Gupta',
    role: 'Community Coordinator',
    category: 'Community Coordinator',
    bio: 'A people person who turns participation into impact.',
    imageUrl: '/assets/team/community-coordinators.png',
    imageCrop: { x: 505, y: 240, size: 190, sourceWidth: 723, sourceHeight: 896 },
    initials: 'KG',
    avatarColor: '#34A853',
    isCurrent: true,
  },
];

export const getTeamByCategory = (members: TeamMember[]): Record<string, TeamMember[]> => {
  const grouped: Record<string, TeamMember[]> = {};
  for (const member of members) {
    if (!grouped[member.category]) {
      grouped[member.category] = [];
    }
    grouped[member.category].push(member);
  }
  return grouped;
};

export const getCurrentTeam = (members: TeamMember[] = teamMembers): TeamMember[] =>
  members.filter((m) => m.isCurrent);

export const getPreviousTeam = (members: TeamMember[] = teamMembers): TeamMember[] =>
  members.filter((m) => !m.isCurrent);

// Previous chapter rosters — newest first. Members join a chapter via `chapter: '2025-26'`.
export const previousChapters: { id: string; label: string }[] = [
  { id: '2025-26', label: 'Chapter 2025–26' },
  { id: '2024-25', label: 'Chapter 2024–25' },
  { id: '2023-24', label: 'Chapter 2023–24' },
];

export const getPreviousTeamsByChapter = (members: TeamMember[] = teamMembers): {
  chapter: { id: string; label: string };
  members: TeamMember[];
}[] =>
  previousChapters.map((chapter) => ({
    chapter,
    members: members.filter((m) => !m.isCurrent && m.chapter === chapter.id),
  }));
