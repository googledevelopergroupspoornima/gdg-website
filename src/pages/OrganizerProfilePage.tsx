import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink, Globe, Info } from 'lucide-react';
import { getOrganizerBySlug, hasOrganizerDetails, organizers } from '../data/organizers';
import { TeamPortrait } from '../components/TeamPortrait';
import { socialLinks } from '../data/social';

function DetailList({ title, items }: { title: string; items?: string[] }) {
  if (!items?.length) return null;
  return (
    <div>
      <h3 className="organizer-subhead">{title}</h3>
      <ul style={{ paddingLeft: '1.2rem', display: 'grid', gap: '0.35rem' }}>
        {items.map((item) => (
          <li key={item}>{item}</li>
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
              <div style={{ display: 'grid', gap: '1.5rem' }}>
                <DetailList title="Education" items={details.education} />
                <DetailList title="Highlights" items={details.highlights} />
                <DetailList title="Skills & interests" items={details.skills} />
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
                    <img src={o.member.imageUrl} alt="" width={56} height={56} loading="lazy" />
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
