export type RouteId = 'home' | 'projects' | 'notebook' | 'about' | 'guest-book';

export type ThemeId = 'cream' | 'white' | 'zinc' | 'black' | 'mint';

export interface ProjectItem {
  id: string;
  nodeId: string;
  caseNumber: string;
  category: string;
  timeframe: string;
  title: string;
  summary: string;
  tags: Array<'cloud' | 'backend' | 'fullstack' | 'games'>;
  techStack: string[];
  ctaLabel: string;
  githubUrl: string;
  isFlagship?: boolean;
  isPlayableDemo?: boolean;
  highlights?: Array<{
    label: string;
    value: string;
    description: string;
  }>;
  architectureDetails: {
    overview: string;
    decisions: string[];
    metrics: Array<{ label: string; value: string }>;
  };
}

export interface OpenSourceRepo {
  name: string;
  language: string;
  stars: number;
  description: string;
  url: string;
}

export interface ArticleItem {
  id: string;
  refId: string;
  lang: 'ID' | 'EN';
  category: string;
  readTime: string;
  date: string;
  isoDate: string;
  title: string;
  excerpt: string;
  tags: string[];
  ctaLabel: string;
  paragraphs: string[];
  keyTakeaways: string[];
}

export interface SnippetItem {
  id: string;
  filename: string;
  category: string;
  languageLabel: string;
  description: string;
  tags: string[];
  code: string;
  icon: 'terminal' | 'shield' | 'speed' | 'database' | 'cloud' | 'code';
}

export interface BookItem {
  title: string;
  author: string;
  status: string;
  statusTone: 'primary' | 'secondary' | 'neutral';
  notes: string;
  progress?: number;
  progressLabel?: string;
}

export interface GuestBookEntry {
  id: string;
  initials: string;
  name: string;
  handle: string;
  timeAgo: string;
  timestamp: number;
  message: string;
  node: string;
  sha: string;
  avatarVariant: 'secondary' | 'slate' | 'primary-container' | 'amber' | 'primary' | 'tertiary';
}
