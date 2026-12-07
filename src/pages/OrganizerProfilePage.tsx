import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  ExternalLink,
  Globe,
  GraduationCap,
  Info,
  Zap,
} from 'lucide-react';
import { getOrganizerBySlug, hasOrganizerDetails, organizers } from '../data/organizers';
import { TeamPortrait } from '../components/TeamPortrait';
import { socialLinks } from '../data/social';

function DetailHeading({
  icon,
  title,
  chipClass,
}: {
  icon: React.ReactNode;
  title: string;
  chipClass: string;
}) {
  return (
    <h3 className="organizer-subhead organizer-subhead-icon">
      <span className={`organizer-subhead-chip ${chipClass}`} aria-hidden="true">
        {icon}
      </span>
      {title}
    </h3>
  );
}

function EducationSection({ items }: { items?: string[] }) {
  if (!items?.length) return null;
  return (
    <div className="organizer-details-span">
      <DetailHeading icon={<GraduationCap size={15} />} title="Education" chipClass="chip-mint" />
      <ul className="organizer-edu-list">
        {items.map((item) => (
          <li key={item} className="organizer-edu-item">
            <span className="organizer-edu-icon" aria-hidden="true">
              <GraduationCap size={17} />
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function HighlightsSection({ items }: { items?: string[] }) {
  if (!items?.length) return null;
  return (
    <div>
      <DetailHeading icon={<Award size={15} />} title="Highlights" chipClass="chip-yellow" />
      <ul className="organizer-highlight-list">
        {items.map((item) => (
          <li key={item} className="organizer-highlight-item">
            <span className="organizer-highlight-marker" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const SKILL_TAG_CLASSES = ['tag-yellow', 'tag-blue', 'tag-coral', 'tag-ink'];

function SkillsSection({ items }: { items?: string[] }) {
  if (!items?.length) return null;
  return (
    <div>
      <DetailHeading icon={<Zap size={15} />} title="Skills & interests" chipClass="chip-coral" />
      <ul className="organizer-skill-pills">
        {items.map((item, i) => (
          <li key={item}>
            <span className={`tag ${SKILL_TAG_CLASSES[i % SKILL_TAG_CLASSES.length]}`}>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function OrganizerProfilePage() {
  const { slug } = useParams<{ slug: string }>();
  const organizer = slug ? getOrganizerBySlug(slug) : undefined;

  if (!organizer) {
    return (
      <div style={{ padding: '5rem 0', textAlign: 'center' }}>
        <div className="section-container">
          <div
            style={{
              fontSize: '5rem',
              fontFamily: 'var(--font-heading)',
              fontWeight: 700,
              color: 'var(--gray-200)',
              lineHeight: 1,
              marginBottom: '1rem',
            }}
            aria-hidden="true"
          >
            404
          </div>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.75rem' }}>Organizer not found</h1>
          <p style={{ marginBottom: '2rem' }}>We couldn’t find an organizer at this address.</p>
          <Link to="/organizers" className="btn btn-primary">
            <ArrowLeft size={16} aria-hidden="true" /> Back to Organizers
          </Link>
        </div>
      </div>
    );
  }

  const { member, details, linkedinUrl } = organizer;
  const others = organizers.filter((o) => o.slug !== organizer.slug);
  const hasDetails = hasOrganizerDetails(details);

  return (
    <>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <div className="section-container">
          <ol>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link to="/organizers">Organizers</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{member.name}</li>
          </ol>
        </div>
      </nav>

      <section className="page-header" style={{ paddingTop: '3rem' }}>
        <div className="section-container">
          <Link to="/organizers" className="btn btn-secondary btn-sm" style={{ marginBottom: '1.75rem' }}>
            <ArrowLeft size={14} aria-hidden="true" /> All organizers
          </Link>

          <div className="organizer-profile">
            <TeamPortrait
              member={member}
              style={{
                width: '100%',
                aspectRatio: '1 / 1',
                objectFit: 'cover',
                border: 'var(--border-thick)',
                boxShadow: 'var(--shadow-md)',
                display: 'block',
              }}
            />
            <div>
              <div className="section-label">{member.category}</div>
              <h1 className="page-title">{member.name}</h1>
              <p className="organizer-role" style={{ fontSize: '0.8rem', marginBottom: '1.25rem' }}>
                {member.role} · GDG on Campus Poornima University
              </p>
              {details.headline && <p className="page-lede" style={{ marginBottom: '1rem' }}>{details.headline}</p>}
              {member.bio && <p className="page-lede">{member.bio}</p>}

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', marginTop: '1.5rem' }}>
                {linkedinUrl && (
                  <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                    <Globe size={15} aria-hidden="true" /> LinkedIn
                    <span className="sr-only"> profile of {member.name} (opens in a new tab)</span>
                  </a>
                )}
                <a href={socialLinks.community} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                  <ExternalLink size={14} aria-hidden="true" /> Community page
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="organizer-more-heading">
        <div className="section-container" style={{ display: 'grid', gap: '2.5rem' }}>
          <div className="neo-card" style={{ padding: '1.75rem' }}>
            <h2 id="organizer-more-heading" style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>
              Background &amp; experience
            </h2>
            {hasDetails ? (
              <div className="organizer-details-grid">
                <EducationSection items={details.education} />
                <HighlightsSection items={details.highlights} />
                <SkillsSection items={details.skills} />
              </div>
            ) : (
              <div className="organizer-placeholder" role="note">
                <Info size={18} aria-hidden="true" style={{ flexShrink: 0, marginTop: '0.15rem' }} />
                <p style={{ fontSize: '0.92rem' }}>
                  <strong>Placeholder — details to be added.</strong> Education, experience and skills for{' '}
                  {member.name} haven’t been added yet. In the meantime, see their LinkedIn profile for
                  their own account of their background.
                </p>
              </div>
            )}
          </div>

          <nav aria-label="Other organizers">
            <h2 style={{ fontSize: '1.15rem', marginBottom: '1rem' }}>Other organizers</h2>
            <ul className="organizer-grid organizer-grid-compact" role="list">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link to={`/organizers/${o.slug}`} className="neo-card organizer-mini">
                    <TeamPortrait
                      member={o.member}
                      style={{
                        width: '3.5rem',
                        height: '3.5rem',
                        objectFit: 'cover',
                        border: '2.5px solid var(--ink)',
                        flexShrink: 0,
                      }}
                    />
                    <span>
                      <strong style={{ display: 'block', fontFamily: 'var(--font-heading)' }}>{o.member.name}</strong>
                      <span className="organizer-role">{o.member.role}</span>
                    </span>
                    <ArrowRight size={16} aria-hidden="true" style={{ marginLeft: 'auto', flexShrink: 0 }} />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
    </>
  );
}
