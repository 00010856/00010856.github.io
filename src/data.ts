// All site content lives here. Edit this file to update the portfolio.

export type Lang = 'en' | 'fr'
export type T = Record<Lang, string>

export const profile = {
  name: 'Jeeyun Song',
  handle: 'jeeyun',
  githubUser: '00010856',
  email: 'jeeyun.song@ut-capitole.fr',
  linkedin: '', // e.g. 'linkedin.com/in/your-profile' (leave empty to hide)
  cvUrl: '', // e.g. 'cv.pdf' placed in /public (leave empty to show "on request")
  location: 'Toulouse, France',
  role: {
    en: '.NET full-stack developer · C# · Angular · OCR + LLM pipelines',
    fr: 'Développeur full-stack .NET · C# · Angular · pipelines OCR + LLM',
  } as T,
  status: {
    en: 'Open to a 6-month internship from 22 March 2027',
    fr: 'Disponible pour un stage de 6 mois dès le 22 mars 2027',
  } as T,
  bio: {
    en: [
      'Master 2 student in MIAGE Innovative Information Systems (2IS) at Université Toulouse Capitole, with about six years of professional IT experience. I build back ends, APIs and the web apps that sit on top of them, mostly in C#, ASP.NET Core and Angular.',
      'My current project is the Maintenance Records Extractor: an OCR + LLM pipeline that turns scanned work orders into validated, queryable records, with schema validation, a self-repair loop and a measured accuracy baseline.',
      'Around it: IoT with Raspberry Pi and MQTT, Spring Boot back ends, React and Expo clients, and applied machine learning. I am looking for an internship where clean architecture and shipped features matter equally.',
    ],
    fr: [
      'Étudiant en Master 2 MIAGE Systèmes d’Information Innovants (2IS) à l’Université Toulouse Capitole, avec environ six ans d’expérience professionnelle en informatique. Je construis des back ends, des API et les applications web qui les consomment, surtout en C#, ASP.NET Core et Angular.',
      'Mon projet du moment est le Maintenance Records Extractor : un pipeline OCR + LLM qui transforme des bons d’intervention scannés en données validées et requêtables, avec validation par schéma, boucle d’auto-correction et une mesure de précision de référence.',
      'À côté : IoT avec Raspberry Pi et MQTT, back ends Spring Boot, clients React et Expo, et machine learning appliqué. Je cherche un stage où une architecture propre compte autant que les fonctionnalités livrées.',
    ],
  } as Record<Lang, string[]>,
}

export type Project = {
  id: string
  name: string
  repo?: string // GitHub repository name under profile.githubUser
  year: string
  stack: string[]
  lang: string // main language, used for the colour dot
  team?: T
  summary: T
  points: Record<Lang, string[]>
  featured?: boolean
}

export const projects: Project[] = [
  {
    id: 'mrex',
    name: 'Maintenance Records Extractor',
    repo: 'maintenance-records-extractor',
    year: '2026',
    lang: 'Python',
    stack: ['Python', 'Tesseract OCR', 'LLM (OpenAI / Ollama / Claude)', 'Pydantic', 'FastAPI', 'SQLite', 'Docker', 'GitHub Actions'],
    featured: true,
    summary: {
      en: 'OCR + LLM pipeline that turns scanned maintenance work orders into validated, structured records.',
      fr: 'Pipeline OCR + LLM qui transforme des bons d’intervention scannés en enregistrements structurés et validés.',
    },
    points: {
      en: [
        'Ingests photos, scanned and digital PDFs; preprocesses images before Tesseract and keeps OCR confidence',
        'Provider-agnostic extraction (OpenAI-compatible, local Ollama, Anthropic) against a Pydantic JSON Schema',
        'Business-rule validation with one self-repair round; low-confidence records flagged for human review',
        'Exports CSV, JSONL audit trail and SQLite; field-level evaluation on a labelled sample set (regex baseline 64.8%)',
      ],
      fr: [
        'Ingestion de photos, PDF scannés et natifs ; prétraitement d’image avant Tesseract, confiance OCR conservée',
        'Extraction indépendante du fournisseur (compatible OpenAI, Ollama en local, Anthropic) contre un JSON Schema Pydantic',
        'Validation par règles métier avec un tour d’auto-correction ; les cas douteux sont signalés pour revue humaine',
        'Export CSV, JSONL d’audit et SQLite ; évaluation champ par champ sur un jeu annoté (baseline regex 64,8 %)',
      ],
    },
  },
  {
    id: 'timetable',
    name: 'Smart Student Timetable Companion',
    repo: 'timetable',
    year: '2025–26',
    lang: 'C#',
    stack: ['ASP.NET Core', 'Clean Architecture', 'EF Core', 'PostgreSQL', 'Expo Router', 'React Native', 'TypeScript', 'expo-notifications'],
    team: { en: 'Team of 4 · M1 term project', fr: 'Équipe de 4 · projet tutoré M1' },
    summary: {
      en: 'Mobile-first companion for UT Capitole’s ADE timetable: sync, campus navigation and time-to-leave alerts.',
      fr: 'Compagnon mobile de l’emploi du temps ADE de l’UT Capitole : synchronisation, navigation entre campus et alertes de départ.',
    },
    points: {
      en: [
        'Scraper signs in to ADE; a sync service normalises events into PostgreSQL',
        'ASP.NET Core REST API in clean architecture layers with EF Core',
        'Expo Router client (TypeScript): home, schedule, courses, campus map and settings tabs',
        'Local notifications for upcoming classes, campus routes with Google Maps directions, light and dark themes',
      ],
      fr: [
        'Un scraper se connecte à ADE ; un service de synchronisation normalise les cours dans PostgreSQL',
        'API REST ASP.NET Core en couches (clean architecture) avec EF Core',
        'Client Expo Router (TypeScript) : onglets accueil, emploi du temps, cours, carte des campus et réglages',
        'Notifications locales avant les cours, itinéraires entre campus via Google Maps, thèmes clair et sombre',
      ],
    },
  },
  {
    id: 'salon',
    name: 'Salon Booking',
    repo: 'salon-booking',
    year: '2024',
    lang: 'C#',
    stack: ['ASP.NET Core 8', 'EF Core', 'SQL Server', 'AutoMapper', 'FluentValidation', 'Swagger', 'xUnit', 'Moq', 'Expo / React Native', 'Firebase'],
    summary: {
      en: 'Mobile app to find beauty salons and barbers by category, book a service and leave reviews.',
      fr: 'Application mobile pour trouver salons de beauté et barbiers par catégorie, réserver une prestation et laisser un avis.',
    },
    points: {
      en: [
        '.NET 8 Web API with repository pattern, EF Core migrations, AutoMapper DTOs and FluentValidation rules',
        'xUnit tests on controllers and repositories with Moq and the EF Core in-memory provider',
        'React Native (Expo) client: categories, sorting, salon details, services, booking modal, favourites and review editing',
      ],
      fr: [
        'API Web .NET 8 avec pattern repository, migrations EF Core, DTO AutoMapper et règles FluentValidation',
        'Tests xUnit sur contrôleurs et repositories avec Moq et le provider EF Core in-memory',
        'Client React Native (Expo) : catégories, tri, fiche salon, prestations, réservation, favoris et édition d’avis',
      ],
    },
  },
  {
    id: 'foodwaste',
    name: 'Smart Food Waste Management',
    repo: 'smart-food-waste',
    year: '2026',
    lang: 'JavaScript',
    stack: ['Raspberry Pi', 'Python', 'MQTT / Mosquitto', 'Node.js / Express', 'MongoDB', 'AngularJS', 'RGESN'],
    team: { en: 'Team of 4 · M2 IoT project', fr: 'Équipe de 4 · projet IoT M2' },
    summary: {
      en: 'IoT smart bin: RFID login, barcode scanning and servo-sorted disposal, tracked on a web dashboard.',
      fr: 'Poubelle connectée : connexion RFID, scan de codes-barres et tri par servomoteur, suivi sur un tableau de bord web.',
    },
    points: {
      en: [
        'Raspberry Pi bin with RFID, USB camera barcode reading, servo, button, LEDs and speaker feedback',
        'Second Pi runs the MQTT broker and a gateway into MongoDB; Express API with RFID-based sessions',
        'Inventory with expiry alerts and disposal history; sustainability assessed with the RGESN framework',
      ],
      fr: [
        'Raspberry Pi avec RFID, lecture de codes-barres par caméra USB, servomoteur, bouton, LED et retour sonore',
        'Un second Pi héberge le broker MQTT et une passerelle vers MongoDB ; API Express avec sessions RFID',
        'Inventaire avec alertes de péremption et historique des dépôts ; écoconception évaluée avec le RGESN',
      ],
    },
  },
  {
    id: 'sporttogether',
    name: 'Sport Together',
    repo: 'webdev_sports',
    year: '2026',
    lang: 'TypeScript',
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Spring Boot', 'Spring Security', 'JWT', 'JPA', 'SQLite', 'Open-Meteo API'],
    team: { en: 'Pair project · web development', fr: 'Projet en binôme · développement web' },
    summary: {
      en: 'Social platform for sharing sport activities, challenges, friendships and badges.',
      fr: 'Plateforme sociale pour partager ses activités sportives, défis, amis et badges.',
    },
    points: {
      en: [
        'Spring Boot REST API secured with Spring Security and JWT, JPA on SQLite',
        'Activity feed with comments and reactions, challenges, friendships, badges and a stats dashboard',
        'Weather for each outdoor activity from the Open-Meteo geocoding and forecast APIs',
      ],
      fr: [
        'API REST Spring Boot sécurisée par Spring Security et JWT, JPA sur SQLite',
        'Fil d’activités avec commentaires et réactions, défis, amis, badges et tableau de bord statistique',
        'Météo de chaque activité en extérieur via les API de géocodage et de prévision Open-Meteo',
      ],
    },
  },
  {
    id: 'qa',
    name: 'Q&A Web Application',
    repo: 'qa-web-app',
    year: '2026',
    lang: 'Java',
    stack: ['Java', 'Spring Boot', 'Thymeleaf', 'JPA', 'Maven', 'GitLab CI', 'JaCoCo', 'Selenium'],
    team: { en: 'Group project · software industrialisation', fr: 'Projet de groupe · industrialisation logicielle' },
    summary: {
      en: 'Stack Overflow-style Q&A site with categories, questions, answers, profiles and a leaderboard.',
      fr: 'Site de questions-réponses façon Stack Overflow : catégories, questions, réponses, profils et classement.',
    },
    points: {
      en: ['TDD, unit and Selenium acceptance tests with coverage in CI', 'GitLab CI pipeline, Renovate and a strict Git workflow'],
      fr: ['TDD, tests unitaires et tests d’acceptation Selenium avec couverture en CI', 'Pipeline GitLab CI, Renovate et workflow Git strict'],
    },
  },
  {
    id: 'cafe',
    name: 'Café Shift Scheduling (CSP vs Search)',
    repo: 'cafe-shift-scheduling',
    year: '2026',
    lang: 'Python',
    stack: ['Python', 'python-constraint', 'DFS / BFS / A*', 'Forward checking', 'Graphviz'],
    team: { en: 'Team of 4 · AI course, written as a paper', fr: 'Équipe de 4 · cours d’IA, rédigé en article' },
    summary: {
      en: 'Assigns 10 employees to 50 weekly role-slots and benchmarks search against constraint satisfaction.',
      fr: 'Affecte 10 employés à 50 créneaux hebdomadaires et compare recherche classique et satisfaction de contraintes.',
    },
    points: {
      en: [
        'Same model solved with BFS, DFS, A*, forward checking with MRV, and a CSP library',
        'Forward checking solves the 10- and 50-employee instances in milliseconds while BFS and A* hit a 100k node cap',
      ],
      fr: [
        'Même modèle résolu par BFS, DFS, A*, forward checking avec MRV et une bibliothèque CSP',
        'Le forward checking résout les instances à 10 et 50 employés en millisecondes, BFS et A* atteignent la limite de 100 000 nœuds',
      ],
    },
  },
  {
    id: 'bpi',
    name: 'MicroFinance Observatory',
    repo: 'microfinance-bpi',
    year: '2026',
    lang: 'Python',
    stack: ['BPMN 2.0', 'Camunda 8', 'Camunda Forms', 'Python workers', 'BIMP simulation', 'SQL'],
    team: { en: 'Team of 3 · business process intelligence', fr: 'Équipe de 3 · business process intelligence' },
    summary: {
      en: 'Credit application process for a microfinance institution, modelled, automated and simulated.',
      fr: 'Processus de demande de crédit d’une institution de microfinance, modélisé, automatisé et simulé.',
    },
    points: {
      en: ['Executable BPMN with user forms and a Python service worker on Camunda', 'Three simulation scenarios to compare cycle times and resource load'],
      fr: ['BPMN exécutable avec formulaires et worker Python sur Camunda', 'Trois scénarios de simulation pour comparer délais et charge des ressources'],
    },
  },
  {
    id: 'stress',
    name: 'Student Stress as a System',
    repo: 'student-stress-analysis',
    year: '2026',
    lang: 'Jupyter Notebook',
    stack: ['Python', 'pandas', 'scikit-learn', 'Random Forest', 'SHAP', 'Network analysis'],
    summary: {
      en: 'When does academic stress turn from motivating to harmful? Two datasets, interpretable ML and a scientific poster.',
      fr: 'Quand le stress académique devient-il nocif ? Deux jeux de données, ML interprétable et un poster scientifique.',
    },
    points: {
      en: ['1,100 numeric records and 843 survey answers', 'Finding: distress follows collapsing recovery capacity, not just higher workload'],
      fr: ['1 100 mesures numériques et 843 réponses à un questionnaire', 'Résultat : la détresse suit l’effondrement de la récupération, pas seulement la charge'],
    },
  },
  {
    id: 'ml',
    name: 'Applied ML notebooks',
    repo: 'ml-notebooks',
    year: '2025–26',
    lang: 'Jupyter Notebook',
    stack: ['scikit-learn', 'Ridge / Random Forest / SVR', 'PCA + KMeans', 'Classification', 'Regression'],
    summary: {
      en: 'Diamond price prediction, Seoul bike demand, California housing regression and loan approval classification.',
      fr: 'Prix des diamants, demande de vélos à Séoul, régression sur l’immobilier californien et classification de prêts.',
    },
    points: {
      en: ['Leakage-safe workflow: hold-out test set isolated before any EDA', 'Model comparison across linear, ensemble and kernel families'],
      fr: ['Workflow sans fuite de données : jeu de test isolé avant toute exploration', 'Comparaison de modèles linéaires, ensemblistes et à noyau'],
    },
  },
  {
    id: 'space',
    name: 'Space Exploration Database',
    year: '2025',
    lang: 'SQL',
    stack: ['SQL', 'Window functions', 'Nested queries'],
    team: { en: 'Pair project · advanced databases', fr: 'Projet en binôme · bases de données avancées' },
    summary: {
      en: 'USSR vs US astronauts: participation, mission duration and EVA performance analysed in SQL.',
      fr: 'Astronautes URSS vs États-Unis : participation, durée des missions et sorties extravéhiculaires analysées en SQL.',
    },
    points: { en: ['From descriptive aggregates to analytic queries on the evolution of success rates'], fr: ['Des agrégats descriptifs aux requêtes analytiques sur l’évolution des taux de réussite'] },
  },
  {
    id: 'azsport',
    name: 'A-Z Sport',
    year: '2026',
    lang: 'JavaScript',
    stack: ['React', 'Framer Motion', 'Tailwind CSS', 'Business model'],
    team: { en: 'Pair project · startup pitch', fr: 'Projet en binôme · pitch startup' },
    summary: {
      en: '“The Spotify of fitness”: one subscription for many sports, with a pitch deck and a landing page.',
      fr: '« Le Spotify du fitness » : un abonnement pour plusieurs sports, avec pitch deck et landing page.',
    },
    points: { en: ['Market analysis of unused gym capacity, pricing tiers and app concept'], fr: ['Analyse de la capacité inutilisée des salles, offres tarifaires et concept d’app'] },
  },
]

export type Job = { title: T; org: string; when: string; points: Record<Lang, string[]> }

export const experience: Job[] = [
  {
    title: { en: 'Backend Software Engineer', fr: 'Ingénieur logiciel backend' },
    org: 'Karrot (Danggeun Market)',
    when: '2025',
    points: {
      en: ['Spring back-end development on relational databases'],
      fr: ['Développement back end Spring sur bases de données relationnelles'],
    },
  },
  {
    title: { en: 'Project presenter', fr: 'Présentateur de projet' },
    org: 'GameDev Goethe · Goethe-Institut Uzbekistan',
    when: '2023',
    points: { en: ['Presented the Voca Learn educational game'], fr: ['Présentation du jeu éducatif Voca Learn'] },
  },
  {
    title: { en: 'AI optimisation, research lab', fr: 'Optimisation IA, laboratoire de recherche' },
    org: 'Pusan National University · Digital Twin / Physical AI Lab',
    when: '2017',
    points: { en: ['AI optimisation work'], fr: ['Travaux d’optimisation par IA'] },
  },
]

export const skills: { group: T; items: string[] }[] = [
  { group: { en: 'Back end', fr: 'Back end' }, items: ['C#', '.NET 8', 'ASP.NET Core', 'Entity Framework Core', 'AutoMapper', 'FluentValidation', 'Java', 'Spring Boot', 'Spring Security / JWT', 'Node.js / Express', 'Python', 'FastAPI'] },
  { group: { en: 'Front end & mobile', fr: 'Front end & mobile' }, items: ['Angular', 'TypeScript', 'React', 'Expo / React Native', 'Expo Router', 'Tailwind CSS', 'Firebase'] },
  { group: { en: 'Data', fr: 'Données' }, items: ['PostgreSQL', 'SQL Server', 'MongoDB', 'SQLite', 'pandas', 'scikit-learn'] },
  { group: { en: 'AI & documents', fr: 'IA & documents' }, items: ['LLM structured extraction', 'Tesseract OCR', 'Pydantic', 'CSP & search algorithms', 'SHAP'] },
  { group: { en: 'Delivery', fr: 'Livraison' }, items: ['Docker', 'Azure DevOps', 'GitHub Actions', 'GitLab CI', 'xUnit', 'Moq', 'JUnit', 'JaCoCo', 'Selenium', 'Swagger', 'Git'] },
  { group: { en: 'IoT & process', fr: 'IoT & processus' }, items: ['Raspberry Pi', 'ESP32 / Arduino', 'MQTT', 'BPMN / Camunda', 'UML', 'RGESN'] },
]

export const education = [
  {
    title: { en: 'Master MIAGE, Innovative Information Systems (2IS)', fr: 'Master MIAGE, Systèmes d’Information Innovants (2IS)' } as T,
    org: 'Université Toulouse Capitole',
    when: '2025 – 2027',
    note: { en: 'Currently in M2', fr: 'Actuellement en M2' } as T,
  },
  {
    title: { en: 'BSc Business Information Systems', fr: 'Licence (BSc) Business Information Systems' } as T,
    org: 'Westminster International University in Tashkent',
    when: '2019 – 2023',
    note: { en: 'First-Class Honours', fr: 'Mention First-Class Honours' } as T,
  },
]

export const languages: { name: T; level: T }[] = [
  { name: { en: 'Korean', fr: 'Coréen' }, level: { en: 'Native', fr: 'Langue maternelle' } },
  { name: { en: 'English', fr: 'Anglais' }, level: { en: 'C2 (IELTS 8.5)', fr: 'C2 (IELTS 8,5)' } },
  { name: { en: 'French', fr: 'Français' }, level: { en: 'B1', fr: 'B1' } },
]

export const langColor: Record<string, string> = {
  Python: '#3572A5',
  'C#': '#178600',
  TypeScript: '#3178c6',
  JavaScript: '#e0b400',
  Java: '#b07219',
  'Jupyter Notebook': '#DA5B0B',
  SQL: '#e38c00',
  HTML: '#e34c26',
}
