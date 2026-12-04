export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  eventId?: string;
  uploadedAt?: string;
}

// Photos committed to the repo live in /public/assets/gallery.
// To add one permanently: drop the file there and add an entry below.
export const galleryImages: GalleryImage[] = [
  {
    id: 'team-with-audience',
    src: '/assets/gallery/team-with-audience.jpg',
    alt: 'GDG on Campus Poornima organizing team posing in front of the audience in the auditorium',
    caption: 'The organizing team with the audience',
  },
  {
    id: 'audience-session',
    src: '/assets/gallery/audience-session.jpg',
    alt: 'Students filling the auditorium and watching a GDG on Campus session',
    caption: 'A full house at the session',
  },
  {
    id: 'flashlight-moment',
    src: '/assets/gallery/flashlight-moment.jpg',
    alt: 'Audience members raising their phone flashlights in the dark auditorium',
    caption: 'Phone flashlights up',
  },
  {
    id: 'audience-question',
    src: '/assets/gallery/audience-question.jpg',
    alt: 'A team member speaking into a microphone in front of a seated audience',
    caption: 'Taking questions from the audience',
  },
  {
    id: 'goodie-handover',
    src: '/assets/gallery/goodie-handover.jpg',
    alt: 'A team member handing over a Google Developer Groups on Campus goodie pack',
    caption: 'Handing over a GDG on Campus goodie pack',
  },
];
