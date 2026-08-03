export interface Product {
  id: string;
  title: string;
  codename: string;
  description: string;
  iconName: string;
  badge?: string;
  metric?: string;
  category: 'core' | 'automation' | 'infrastructure' | 'devtools';
  demoType: 'assistant' | 'education' | 'automation' | 'cloud' | 'chatbot' | 'mobile' | 'devtools' | 'productivity';
}

export interface RoadmapItem {
  year: string;
  title: string;
  status: 'active' | 'upcoming' | 'planned';
  description: string;
  details: string[];
}

export interface StatItem {
  value: string;
  label: string;
  sublabel?: string;
  numericTarget?: number;
}

export interface TechStackItem {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  specs: { label: string; value: string }[];
  codeSnippet?: string;
}

