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
  title: string;
  group: Group;
  category: string;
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

const studioReport = { label: 'Studio project write-up', url: 'https://unboundgamestudio.com/report/unbound-game-studio-2022-report/' };
const play = (id: string) => ({ label: 'Google Play', url: `https://play.google.com/store/apps/details?id=com.unboundgamestudio.${id}` });
const appArchive = (id: string, slug: string) => ({ label: 'Archived app listing', url: `https://apprecs.com/android/${id}/${slug}` });
const gameArchive = (id: string, slug: string) => appArchive(`com.unboundgamestudio.${id}`, slug);
const source = (repo: string) => ({ label: 'Source on GitHub', url: `${contact.github}/${repo}` });
const capture = (slug: string, number: number, alt: string, caption?: string): Picture => ({
  image: `${slug}-capture-${number}.webp`, alt, caption,
});

type GameDetails = Partial<Omit<Project, 'slug' | 'title' | 'summary' | 'group'>>;
const game = (slug: string, title: string, summary: string, details: GameDetails = {}): Project => ({
  slug, title, summary, group: 'games', category: 'Mobile game', studio: 'DIW Game Studio', platform: 'Unity · C#', ...details,
});
const personal = (slug: string, title: string, summary: string, repo: string, platform?: string): Project => ({
  slug, title, summary, group: 'personal', category: 'Independent project', studio: 'Personal work', platform, links: [source(repo)],
});

export const featured = ['persepolis', 'pirate-raft', 'unity-asset-pipeline'];
export const projects: Project[] = [
  {
    slug: 'persepolis', title: 'Persepolis VR', group: 'xr', category: 'Immersive VR',
    role: 'Senior Unity XR Developer', studio: 'Hamrahe Aval (MCI) / MCINEXT', platform: 'Unity · Meta Quest 3 · PC VR',
    period: 'Showcased Oct 2025',
    cover: { image: 'persepolis.webp', alt: 'A mounted view into the palace courtyard of Persepolis, flanked by rows of shield bearers' },
    summary: 'A cinematic reconstruction of Achaemenid-era Persepolis, showcased at GITEX Global 2025 in Dubai.',
    overview: 'This guided VR cinematic follows a mounted journey from the Gate of All Nations to the Apadana. Visitors see arriving caravans and can ask an AI-powered vizier questions about the site’s history.',
    contributions: [
      'Co-developed the experience as part of MCI’s XR team.',
      'Helped test and fine-tune the experience during the exhibition.',
      'Presented live demos to visitors at MCI’s GITEX Global 2025 booth in Dubai.',
    ],
    videos: [{ title: 'Persepolis VR preview', file: 'persepolis-preview.mp4', poster: 'persepolis.webp', caption: 'A silent excerpt from the mounted approach to the palace courtyard.' }],
    gallery: [
      { image: 'persepolis-gate.webp', alt: 'A red-lit doorway between two carved figures', caption: 'An interior approach on horseback' },
      { image: 'persepolis-court.webp', alt: 'A reconstruction of the palace complex with visitors gathered in the courtyard', caption: 'A view from the palace grounds' },
    ],
    links: [{ label: 'GITEX coverage', url: 'https://wanaen.com/presence-of-iranian-tech-companies-at-alireza-mahmoudi-consul-general-of-the-islamic-republic-of-iran-in-dubai-and-the-northern-emirates-visited-gitex-global-2025-the-worlds-largest-techno/' }],
  },
  game('pirate-raft', 'Pirate Raft', 'Scavenge for resources, rescue crew, and upgrade a ship as you explore new islands.', {
    category: 'Gameplay systems', role: 'Technical development and gameplay programming', platform: 'Unity · C# · Android',
    period: 'Oct 2021 – Sep 2022',
    cover: { image: 'pirate-raft-feature.webp', alt: 'Pirate Raft title art with a stylized pirate holding a cutlass' },
    gallery: [
      { image: 'pirate-raft-gallery-1.webp', alt: 'Pirate Raft gameplay aboard a small ship' },
      { image: 'pirate-raft-gallery-2.webp', alt: 'An upgraded ship and crew in Pirate Raft' },
      { image: 'pirate-raft-gallery-3.webp', alt: 'A battle against another ship' },
      { image: 'pirate-raft-gallery-4.webp', alt: 'An island with buildings and crew' },
    ],
    videos: [{ title: 'Pirate Raft gameplay', file: 'pirate-raft-gameplay.mp4', poster: 'pirate-raft-video-poster.webp', orientation: 'portrait', caption: 'A silent excerpt from the original Android gameplay capture.' }],
    contributions: [
      'Led technical development and contributed to the Unity project architecture.',
      'Built resource collection, ship progression, and upgrades.',
      'Implemented crew management and island expansion using modular gameplay components.',
    ],
    links: [gameArchive('pirateraft', 'pirate-raft'), studioReport],
  }),
  {
    slug: 'unity-asset-pipeline', title: 'Unity Asset Pipeline', group: 'tools', category: 'Editor tooling',
    role: 'Tool design and implementation', studio: 'Production tooling', platform: 'Unity Editor · C#',
    summary: 'An Editor pipeline that prepares imported models, textures, materials, and prefabs.',
    overview: 'I built a pipeline that can run during import or from an Editor window. The same rules apply either way, so artists and developers can rerun it without losing intentional overrides.',
    contributions: [
      'Defined configurable naming and matching rules to resolve texture maps and create materials with the project’s shaders.',
      'Automated texture import settings, material assignment, and prefab setup.',
      'Made reprocessing reuse generated assets and preserve intentional prefab and material overrides.',
    ],
    videos: [{ title: 'Asset pipeline demo on LinkedIn', url: 'https://www.linkedin.com/posts/ali-dorri-721614255_unity-unity3d-gamedevelopment-activity-7512019991270043648-1azt' }],
  },
  game('galactico-stars-of-football', 'Galactico Stars of Football', 'A multiplayer Android football manager with server-side match simulation.', {
    category: 'Multiplayer simulation', role: 'Match simulation lead', platform: 'C# · Android · Server-side simulation',
    contributions: ['Led development of the match simulation.', 'Implemented football player behavior and AI.'],
  }),
  game('red-egg', 'Red Egg: The Rolling Ball Story', 'A 2D platformer that grew out of The Egg Story, following a young dinosaur egg on a journey.', {
    category: '2D gameplay and progression', role: 'Gameplay and systems development',
    period: 'Aug 2020 – May 2022',
    cover: capture('red-egg', 1, 'Red Egg Android store artwork'),
    overview: 'The rolling-platformer sequel to The Egg Story features levels synchronized with its soundtrack, an arcade mode, and collectible character skins.',
    gallery: [
      capture('red-egg', 2, 'Red Egg Android store screenshot'),
      capture('red-egg', 3, 'Before and after views of a room in Red Egg'),
      capture('red-egg', 4, 'Three collectible character skins in Red Egg'),
      capture('red-egg', 5, 'Red Egg rolling through a curved section of a level'),
    ],
    contributions: ['Developed enemies, levels, progression, and game modes.'],
    links: [{ ...play('redballegg'), label: 'Google Play and trailer' }, studioReport],
    videos: [{ title: 'Gameplay walkthrough by JonathanXDC', url: 'https://www.youtube.com/watch?v=2I_FNG7qpnI' }],
  }),
  game('non-stop-heroes-spider-legacy', 'Non-Stop Heroes Spider Legacy', 'A hyper-casual action game built around automatic movement and combat.', {
    category: 'Gameplay architecture', role: 'Project architecture and gameplay programming',
    period: 'Dec 2021 – Jan 2022',
    cover: { image: 'non-stop-heroes-cover.webp', alt: 'Non-Stop Heroes Spider Legacy character artwork' },
    gallery: [
      capture('non-stop-heroes-spider-legacy', 1, 'The hero facing several enemies in a combat encounter'),
      capture('non-stop-heroes-spider-legacy', 2, 'The player upgrade menu during a run'),
      capture('non-stop-heroes-spider-legacy', 3, 'The start of a level in the automatic runner'),
      capture('non-stop-heroes-spider-legacy', 4, 'An attack effect during a fight'),
    ],
    contributions: ['Designed the project architecture and implemented automated movement, combat, and character progression.'],
    links: [studioReport, { label: 'Archived Android listing', url: 'https://nonstop-spider-hero.bd.aptoide.com/app' }],
  }),
  game('mr-bean-solitaire-adventure', 'Mr. Bean Solitaire Adventure', 'A published mobile TriPeaks solitaire game.', {
    category: 'Card gameplay and UI', role: 'Gameplay and UI programming',
    cover: capture('mr-bean-solitaire-adventure', 1, 'Mr. Bean Solitaire card game artwork from DIW Game Studio'),
    contributions: ['Implemented card gameplay, UI, and animations.'],
    links: [{ label: 'DIW Game Studio project page', url: 'https://diwgames.com/game/bean-solitaire/' }],
  }),
  game('bamboo', 'Bamboo: Guardians of the Bamboo Forest', 'A learning game that helps students practice resilience through short, interactive challenges.', {
    studio: 'Collaboration with Engareh Physics Toos', category: 'Educational game', role: 'Unity gameplay and progression systems',
    period: 'Presented Sep 2026',
    overview: 'The game is part of the Bamboo Mindset learning kit. Mohammad Hadi Tabatabaei presented the project at the 7th International STEM Education Conference in Istanbul.',
    contributions: [
      'Built a modular Unity system that lets students choose minigames from a progression map and see the world change as they complete them.',
      'Designed the challenge structure to support new minigames as the project grows. One example, Choice of Kindness, asks students to decide how to respond in a difficult social situation.',
    ],
    links: [{ label: 'STEM PD conference program', url: 'https://www.stempd.net/wp-content/uploads/2025/06/STEM_PD_2026_programme.pdf#page=7' }],
  }),
  game('pin-them-all', 'Pin Them All', 'A mobile action game where players pin back waves of zombies with plungers.', {
    period: 'Sep 2021 – Jan 2022',
    cover: capture('pin-them-all', 1, 'Pin Them All Android store artwork'),
    gallery: [
      capture('pin-them-all', 2, 'A zombie approaching the player in a Pin Them All level'),
      capture('pin-them-all', 3, 'A Pin Them All encounter inside a furnished room'),
      capture('pin-them-all', 4, 'Pin Them All gameplay in a purple-lit level'),
    ],
    links: [play('pinthemall'), studioReport],
  }),
  game('squid-game-challenge', 'Squid Game Challenge', 'A short mobile prototype built around challenge rounds.'),
  game('banana-ski', 'Banana Ski', 'An arcade race where players tow skiers by boat and dodge obstacles.'),
  game('slice-wars', 'Slice Wars', 'A mobile action prototype built around melee combat.'),
  game('pet-makeup-run', 'Pet Makeup Run', 'A runner where players customize a pet while navigating obstacles.'),
  game('ragdoll-run', 'Ragdoll Run', 'A ragdoll obstacle race with collapsing bridges.'),
  game('limbo-dancer', 'Limbo Dancer', 'A runner where players bend or jump to clear obstacles.'),
  game('burger-gliding', 'Burger Gliding', 'A mobile prototype themed around assembling burgers.'),
  game('food-stranding', 'Food Stranding', 'An arcade delivery game about riding through traffic to deliver pizza.'),
  game('chubby-stories-airplane', 'Chubby Stories: Airplane', 'A minigame about balancing passengers aboard an aircraft.'),
  game('chubby-stories-yoga', 'Chubby Stories: Yoga', 'A lighthearted yoga simulator for mobile.', {
    cover: capture('chubby-stories-yoga', 1, 'Chubby Stories Yoga mobile store screenshot'),
    gallery: [capture('chubby-stories-yoga', 2, 'A second screenshot from Chubby Stories Yoga')],
    links: [gameArchive('chubbystoriesyoga', 'chubby-stories-yoga')],
  }),
  game('shatter-shooter', 'Shatter Shooter', 'An action game set along the outside of a building as the player rappels down.'),
  game('cooking-3d-slicing', 'Cooking 3D: Slicing', 'A cooking game built around slicing and preparing ingredients.', {
    cover: capture('cooking-3d-slicing', 1, 'Cooking 3D: Slicing mobile store screenshot'),
    gallery: [capture('cooking-3d-slicing', 2, 'A second screenshot from Cooking 3D: Slicing')],
    links: [appArchive('com.UnboundGameStudio.sliceanddice', 'cooking-3d-slicing')],
  }),
  game('mr-president', 'Mr. President', 'A decision-making game built around choices presented to a fictional president.'),
  game('pipes-and-dragons', 'Pipes & Dragons', 'A puzzle game where players connect pipes to help a firefighter battle a dragon.'),
  game('the-egg-story', 'The Egg Story', 'A 2D adventure following an egg searching for its mother.', {
    role: 'Gameplay development', period: 'Jul 2019 – Jul 2020', cover: capture('the-egg-story', 1, 'The Egg Story Android store screenshot'),
    gallery: [capture('the-egg-story', 2, 'A second Android store screenshot from The Egg Story')],
    contributions: ['Joined the project as an intern and continued contributing as a junior developer.'],
    links: [gameArchive('theeggstory', 'the-egg-story')],
  }),
  game('anarkill', 'Anarkill', 'A one-on-one 2D fighting game with pixel art.', {
    role: 'Gameplay development', period: 'Aug 2019 – May 2020', cover: capture('anarkill', 1, 'Anarkill Android store screenshot'),
    gallery: [capture('anarkill', 2, 'A second Android store screenshot from Anarkill')],
    links: [gameArchive('anarkill', 'anarkill')],
  }),
  {
    slug: 'shared-material-workflow', title: 'Shared Material Workflow', group: 'tools', category: 'Rendering workflow',
    studio: 'Production tooling', platform: 'Unity',
    summary: 'A material-sharing workflow I used in a Unity optimization pass.',
  },
  {
    slug: 'world-space-texture-tiling', title: 'World-Space Texture Tiling', group: 'tools', category: 'Shader development',
    studio: 'Unity shader demo', platform: 'Unity',
    summary: 'A Unity shader that keeps texture tile size consistent across differently sized objects.',
    contributions: ['Wrote and demonstrated a shader that uses world-space texture tiling.'],
  },
  personal('death-path', 'Death Path', 'Draw a path for a sword-wielding character to follow through enemies.', 'DeathPath', 'Unity · C#'),
  personal('chicken-invaders-simple', 'Chicken Invaders Simple', 'An early arcade shooter prototype with an optional Kinect control mode.', 'Chicken-Invaders-Simple', 'Unity · C# · Kinect'),
  personal('soccer-simple', 'Soccer Simple', 'A two-dimensional soccer prototype with passing, shooting, and a simple AI opponent.', 'Soccer-Simple', 'Unity · C#'),
  personal('snake', 'Snake', 'My first game, built as a C console application.', 'Snake_Game', 'C'),
  personal('ludo-multiplayer', 'Ludo Multiplayer', 'A board game prototype that can be played across multiple devices.', 'Ludo-Multiplayer', 'C#'),
  personal('tank-game', 'Tank Game', 'An early game project with source available on GitHub.', 'Tank-Game', 'C#'),
  personal('camera-pose-estimation', 'Camera Pose Estimation', 'An experiment using the grey wolf optimizer to improve camera pose estimation.', 'camera_pose_estimation_gwo'),
];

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
