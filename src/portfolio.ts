export const contact = {
  email: 'alidorri7899@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ali-dorri-721614255/',
  github: 'https://github.com/Ali-Dorri',
};

export const local = (path = '') => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path}`;
};

export type Picture = { image: string; alt: string; caption?: string };
export type Link = { label: string; url: string };
export type Video = { title: string; caption?: string } & (
  { file: string; poster?: string; captions?: string; orientation?: 'portrait' } | { url: string }
);
export type Group = 'xr' | 'games' | 'tools' | 'personal';
export type Project = {
  slug: string;
  order: number;
  featured?: boolean;
  published?: boolean;
  title: string;
  group: Group;
  category: string;
  genre?: string;
  studio: string;
  platform?: string;
  period?: string;
  role?: string;
  summary: string;
  overview?: string;
  contributions?: string[];
  cover?: Picture;
  gallery?: Picture[];
  links?: Link[];
  videos?: Video[];
};

export const groups: { id: Group; title: string }[] = [
  { id: 'xr', title: 'XR experiences' },
  { id: 'games', title: 'Studio games' },
  { id: 'tools', title: 'Unity tools and rendering' },
  { id: 'personal', title: 'Independent and university projects' },
];

const entries = import.meta.glob<Project>('./projects/*/project.json', { eager: true, import: 'default' });
export const projects = Object.entries(entries)
  .map(([path, project]) => {
    const folder = path.split('/')[2];
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(folder) || folder !== project.slug) {
      throw new Error(`Project slug must match its folder: ${path}`);
    }
    return project;
  })
  .filter((project) => project.published !== false)
  .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));

export const featured = projects.filter((project) => project.featured).map((project) => project.slug);

export const projectMedia = (slug: string, file: string) =>
  local(`project-media/${encodeURIComponent(slug)}/${encodeURIComponent(file)}`);

export const experience = [
  {
    studio: 'Hamrahe Aval (MCI) / MCINEXT', period: 'Mar 2024 – Present',
    summary: 'I develop immersive experiences in Unity for Meta Quest 3, from standalone headset builds to PC VR. My work includes interaction development, testing on headset, and preparing experiences for live demonstrations.',
    roles: [{ title: 'Senior Unity XR Developer', period: 'Mar 2024 – Present' }],
    links: [{ label: 'Persepolis VR', path: 'projects/persepolis/' }],
  },
  {
    studio: 'DIW Game Studio', period: 'Jul 2019 – Mar 2024',
    summary: 'I progressed from intern to lead at Unbound Game Studio, now DIW Game Studio, while shipping casual and hyper-casual mobile games. I designed gameplay systems, scoped and assigned work, reviewed code, and mentored developers while staying hands-on with Unity and C#.',
    roles: [
      { title: 'Lead Developer', period: 'May 2022 – Mar 2024' },
      { title: 'Senior Developer', period: 'Sep 2021 – May 2022' },
      { title: 'Mid-level Developer', period: 'May 2021 – Sep 2021' },
      { title: 'Junior Developer', period: 'Aug 2019 – May 2021' },
      { title: 'Developer Intern', period: 'Jul 2019 – Aug 2019' },
    ],
    links: [
      { label: 'Browse studio games', path: 'projects/#games' },
      { label: 'DIW Game Studio', url: 'https://diwgames.com/' },
    ],
  },
  {
    studio: 'FUM Scientific Society of Video Games', period: 'Dec 2017 – May 2022',
    summary: 'I was a core member of the university’s video game society during my software engineering studies.',
    roles: [{ title: 'Core Member', period: 'Dec 2017 – May 2022' }],
  },
];
