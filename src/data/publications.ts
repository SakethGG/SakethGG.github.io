// Edit this list directly; no need to touch any page code.
// status: 'published' | 'accepted' | 'in-review' | 'in-prep'

export interface Publication {
  title: string;
  authors: string;
  venue: string;
  year: string;
  status: 'published' | 'accepted' | 'in-review' | 'in-prep';
  link?: string;
  image?: string;
}

export const publications: Publication[] = [
  {
    title: 'BiPathCPG: A Novel Load-Sharing Design Architecture for Compound Planetary Gearboxes',
    authors: 'Deepak Kapa, Aman Singh, Saketh Vegesna, Suryank Joshi, Mayank Goswami, Shishir Kolathaya',
    venue: 'IEEE Robotics and Automation Letters (RA-L)',
    year: '2026',
    status: 'accepted',
    link: 'https://arxiv.org/abs/2611.24142',
  },
];
