import { teamMembers } from './team';
import type { TeamMember } from './team';

/**
 * Organizer profiles are built from the Organiser entries in `team.ts`
 * (name, role, bio, portrait, LinkedIn URL), so there is a single source of truth.
 *
 * `details` holds extra profile content. LinkedIn could not be read automatically
 * (it blocks automated access), so these fields are intentionally EMPTY and the
 * profile page shows a clearly marked placeholder until they are filled in.
 *
 * To complete a profile, add (from the organizer's own LinkedIn / approval):
 *   headline   – one-line professional headline, in your own words
 *   education  – e.g. ['Degree, Institution']
 *   highlights – short original bullets (roles, projects, achievements)
 *   skills     – short list of skills / interests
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
  'raghav-arora': {},
  'devika-kanoongo': {},
  'keshav-verma': {},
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
