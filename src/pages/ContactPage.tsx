import { Globe, Mail, MessageCircle, MessageSquare } from 'lucide-react';
import { socialLinks } from '../data/social';

const organizers = [
  { name: 'Raghav', email: 'Thataroradeveloper@gmail.com' },
  { name: 'Devika Kanoongo', email: 'godevika1220@gmail.com' },
  { name: 'Keshav', email: 'codekeshav3@gmail.com' },
];

const officialEmail = 'dsc@poornima.edu.in';

const channels = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/gdg.poornima',
    icon: MessageSquare,
    btn: 'btn-secondary',
    description: 'Announcements & community moments',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/gdg-on-campus-pu/',
    icon: Globe,
    btn: 'btn-secondary',
    description: 'Professional updates & recaps',
  },
  {
    label: 'WhatsApp',
    href: socialLinks.whatsapp,
    icon: MessageCircle,
    btn: 'btn-secondary',
    description: 'The active student chat',
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="page-header">
        <div className="section-container">
          <div className="section-label">Get in Touch</div>
          <h1 className="page-title">
            Let’s <span className="hl">connect</span>
          </h1>
          <p className="page-lede">
            Question about an event, want to collaborate, or just curious about getting involved?
            Email our organizers or reach us through any community channel.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-container">
          <div
            className="contact-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '3.5rem',
              alignItems: 'start',
            }}
          >
            {/* Email */}
            <div>
              <h2 style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>Email us</h2>
              <p style={{ marginBottom: '1.5rem' }}>
                Write to the organizers directly, or use the official GDG email for formal
                enquiries.
              </p>

              <div style={{ marginTop: 0 }}>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    color: 'var(--gray-500)',
                    marginBottom: '0.5rem',
                  }}
                >
                  Organizers
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', alignItems: 'flex-start' }}>
                  {organizers.map((o) => (
                    <a
                      key={o.email}
                      href={`mailto:${o.email}`}
                      className="btn btn-secondary"
                      style={{ textTransform: 'none' }}
                      aria-label={`Email ${o.name}: ${o.email}`}
                    >
                      <Mail size={16} aria-hidden="true" /> {o.name} — {o.email}
                    </a>
                  ))}
                </div>
              </div>

              <div style={{ marginTop: '2rem' }}>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    color: 'var(--gray-500)',
                    marginBottom: '0.5rem',
                  }}
                >
                  Official GDG email
                </div>
                <a
                  href={`mailto:${officialEmail}`}
                  className="btn btn-secondary"
                  style={{ textTransform: 'none' }}
                  aria-label={`Official GDG email: ${officialEmail}`}
                >
                  <Mail size={16} aria-hidden="true" /> {officialEmail}
                </a>
              </div>
            </div>

            {/* Social channels */}
            <aside>
              <h2 style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>Community channels</h2>
              <p style={{ marginBottom: '1.5rem' }}>
                The fastest way to reach us — join a channel and hear about events before anyone
                else. Tag your posts with{' '}
                <span style={{ color: 'var(--blue)', fontWeight: 700 }}>#GDGOnCampus</span>.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
                {channels.map((channel) => (
                  <a
                    key={channel.label}
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn ${channel.btn}`}
                    aria-label={`${channel.label} — ${channel.description} (opens in a new tab)`}
                  >
                    <channel.icon size={16} aria-hidden="true" /> {channel.label}
                  </a>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
