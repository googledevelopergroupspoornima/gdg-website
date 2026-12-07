import { Link } from 'react-router-dom';
import { ArrowRight, Users } from 'lucide-react';
import { organizers } from '../data/organizers';
import { TeamPortrait } from '../components/TeamPortrait';

export default function OrganizersPage() {
  return (
    <>
      <section className="page-header">
        <div className="section-container">
          <div className="section-label">The Organizers</div>
          <h1 className="page-title">
            Meet the <span className="hl">organizers</span>
          </h1>
          <p className="page-lede">
            The students who lead GDG on Campus Poornima University. Select an organizer to read
            their profile.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="organizers-heading">
        <div className="section-container">
          <h2 id="organizers-heading" className="sr-only">
            All organizers
          </h2>

          {organizers.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon" aria-hidden="true">
                <Users size={22} />
              </span>
              <h3 style={{ marginBottom: '0.5rem', fontSize: '1.2rem' }}>No organizers listed yet</h3>
              <p style={{ fontSize: '0.92rem' }}>Check back soon.</p>
            </div>
          ) : (
            <ul className="organizer-grid" role="list">
              {organizers.map(({ slug, member }) => (
                <li key={slug}>
                  <Link to={`/organizers/${slug}`} className="neo-card organizer-card">
                    <TeamPortrait
                      member={member}
                      style={{
                        display: 'block',
                        width: '100%',
                        aspectRatio: '1 / 1',
                        objectFit: 'cover',
                        borderBottom: 'var(--border-thick)',
                      }}
                    />
                    <div className="organizer-card-body">
                      <h3 style={{ fontSize: '1.2rem' }}>{member.name}</h3>
                      <div className="organizer-role">{member.role}</div>
                      {member.bio && <p className="organizer-card-bio">{member.bio}</p>}
                      <span className="organizer-card-cta">
                        View profile <span className="sr-only">of {member.name}</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}

          <p style={{ marginTop: '2.5rem', fontSize: '0.9rem' }}>
            Looking for the wider core team?{' '}
            <Link to="/team" style={{ color: 'var(--blue)', textDecoration: 'underline' }}>
              See the full team
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
