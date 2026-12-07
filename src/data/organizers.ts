import { teamMembers } from './team';
import type { TeamMember } from './team';

/**
 * Organizer profiles are built from the Organiser entries in `team.ts`
 * (name, role, bio, portrait, LinkedIn URL), so there is a single source of truth.
 *
 * `details` holds extra profile content, taken from each organizer's own
 * public LinkedIn profile:
 *   headline   – one-line professional headline, in your own words
 *   education  – e.g. ['Degree, Institution']
 *   highlights – short original bullets (roles, projects, achievements)
 *   skills     – short list of skills / interests
 *
 * Keshav Verma's LinkedIn profile lists no education or experience, so his
 * entry only includes his GDG role and the official Google nomination
 * (2026–27 chapter) — nothing has been invented for him.
 */
export interface OrganizerDetails {
  headline?: string;
  education?: string[];
  highlights?: string[];
  skills?: string[];
}

export interface Organizer {
  slug: string;
  member: TeamMember;
  linkedinUrl?: string;
  details: OrganizerDetails;
}

const organizerDetails: Record<string, OrganizerDetails> = {
  'raghav-arora': {
    headline:
      'Founder @ Webpeaker · GDG Organizer @ Poornima University · Ethical Hacker & Developer — awarded by Rajasthan Police & DOIT&C, 5× Hackathon Winner',
    education: [
      'Board of Secondary Education Rajasthan — 12th Class, Commerce (Jun 2024 – May 2025), 79.40% (Computer Science: 99/100)',
      '3-time District Gold Medalist in Ball Badminton; 5-time State-Level Ball Badminton player; 1-time District-Level Basketball player',
      'In Class 12, discovered a serious security flaw in his school\u2019s internal system that allowed access to high-privilege accounts',
    ],
    highlights: [
      'Founder of Webpeaker (Sep 2024 – present) — helps organisations secure their digital infrastructure and build high-performance web products',
      'Full Stack Web Developer and Bug Bounty Hunter; bug bounty credits listed on LinkedIn include NASA, WHO, Nokia, Jio, TCS and Swiggy',
      'Awarded by Rajasthan Police and DOIT&C; 5× hackathon winner and 1× CTF winner, including 5th place in the Rajasthan Police CTF and a \u20B935,000 cash-prize hackathon win',
      'Organiser, Google Developer Groups On Campus – Poornima University (Oct 2026 – present)',
      'Web Developer Intern at Srastr (May – Jul 2025)',
    ],
    skills: [
      'Bug Bounty',
      'Web Hacking',
      'Front-End Development',
      'Full Stack Web Development',
      'Social Media Marketing',
      'Editing',
    ],
  },
  'devika-kanoongo': {
    headline:
      'Lead Organizer at GDG on Campus Poornima University · SAP HACKFEST\u201926 Finalist · PRAYOGAM\u201926 Winner',
    education: [
      'Poornima University — Pursuing BCA in AI and Data Science (2025 – 2028)',
      'Maheshwari Girls Public School',
    ],
    highlights: [
      'Lead Organizer, Google Developer Groups on Campus – Poornima University; nominated by Google for the 2026–27 chapter year alongside Raghav Arora and Keshav Verma',
      'SAP HACKFEST\u201926 Finalist',
      'PRAYOGAM\u201926 Winner',
    ],
    skills: ['AI', 'IoT and Sensors', 'Vibe Coding', 'Anchoring'],
  },
  'keshav-verma': {
    headline: 'GDG on Campus Organizer, Poornima University',
    highlights: [
      'One of three organizers nominated by Google to lead Google Developer Groups On Campus – Poornima University for the 2026–27 chapter year, alongside Raghav Arora and Devika Kanoongo',
    ],
  },
};

export const organizers: Organizer[] = teamMembers
  .filter((m) => m.isCurrent && m.category === 'Organiser')
  .map((member) => ({
    slug: member.id,
    member,
    linkedinUrl: member.social?.linkedin,
    details: organizerDetails[member.id] ?? {},
  }));

export const getOrganizerBySlug = (slug: string): Organizer | undefined =>
  organizers.find((o) => o.slug === slug);

export const hasOrganizerDetails = (d: OrganizerDetails): boolean =>
  Boolean(d.headline || d.education?.length || d.highlights?.length || d.skills?.length);
