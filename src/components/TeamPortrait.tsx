import type { CSSProperties } from 'react';
import type { TeamMember } from '../data/team';

/** Frame a supplied poster portrait without modifying or recreating the photo. */
export function TeamPortrait({ member, style }: { member: TeamMember; style: CSSProperties }) {
  const crop = member.imageCrop;
  const label = `${member.name} profile photo`;

  if (crop && member.imageUrl) {
    return (
      <svg
        role="img"
        aria-label={label}
        viewBox={`${crop.x} ${crop.y} ${crop.size} ${crop.size}`}
        style={{ ...style, overflow: 'hidden' }}
      >
        <image href={member.imageUrl} width={crop.sourceWidth} height={crop.sourceHeight} />
      </svg>
    );
  }

  return <img src={member.imageUrl} alt={label} loading="lazy" style={style} />;
}
