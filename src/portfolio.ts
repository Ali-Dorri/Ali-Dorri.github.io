export const contact = {
  email: 'alidorri7899@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ali-dorri-721614255',
};

export const local = (path = '') => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path}`;
};

export const projects = [
  {
    slug: 'persepolis',
    title: 'Persepolis VR',
    role: 'Senior Unity XR Developer',
    studio: 'Hamrahe Aval (MCI) / MCINEXT',
    category: 'Immersive VR',
    platform: 'Unity · Meta Quest 3',
    image: 'persepolis.webp',
    alt: 'A mounted view into the palace courtyard of Persepolis, flanked by rows of shield bearers',
    summary: 'A cinematic reconstruction of Achaemenid-era Persepolis, showcased at GITEX Global 2025 in Dubai.',
    overview: 'The experience brings visitors through ancient Persepolis, past caravans arriving at the Gate of All Nations and into its monumental courtyards. The team built it in Unity as a guided VR cinematic with light interaction.',
    contributions: [
      'Co-developed the experience as part of MCI’s XR team.',
      'Helped test and fine-tune the experience during the exhibition.',
      'Presented live demos to visitors at MCI’s GITEX Global 2025 booth in Dubai.',
    ],
    gallery: [
      { image: 'persepolis-gate.webp', alt: 'A red-lit doorway between two carved figures', caption: 'An interior approach on horseback' },
      { image: 'persepolis-court.webp', alt: 'A reconstruction of the palace complex with visitors gathered in the courtyard', caption: 'A view from the palace grounds' },
    ],
  },
  {
    slug: 'pirate-raft',
    title: 'Pirate Raft',
    role: 'Technical development and gameplay programming',
    studio: 'DIW Game Studio',
    category: 'Gameplay systems',
    platform: 'Unity · C# · Android',
    image: 'pirate-raft.webp',
    alt: 'Pirate Raft key art showing a low-poly pirate with a curved sword',
    summary: 'A mobile survival game where scavenging feeds ship upgrades, crew growth, and exploration.',
    overview: 'The game follows a loop of gathering resources, building up a ship and crew, and expanding into new areas. Those systems work together to give the player reasons to keep exploring.',
    contributions: [
      'Led technical development and contributed to the Unity project architecture.',
      'Designed and implemented resource collection, ship progression, and upgrades.',
      'Built crew management and island expansion systems using modular gameplay components.',
    ],
  },
  {
    slug: 'unity-asset-pipeline',
    title: 'Unity Asset Pipeline',
    role: 'Tool design and implementation',
    studio: 'Unity Editor tooling',
    category: 'Editor tooling',
    platform: 'Unity Editor · C#',
    image: 'asset-pipeline.webp',
    alt: 'A configured 3D scene in Unity with a globe and warm desk lighting',
    summary: 'An Editor tool that automates the repetitive setup of imported 3D assets.',
    overview: 'Imported 3D assets needed repeated manual setup before they were ready to use in Unity scenes. I built an Editor pipeline to automate that preparation.',
    contributions: [
      'Built the Unity Editor pipeline for imported 3D assets.',
      'Moved repetitive configuration into a reusable workflow so imported assets could be prepared consistently.',
    ],
  },
];
