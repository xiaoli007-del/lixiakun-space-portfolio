export interface NavItem {
  id: string;
  number: string;
  label: string;
  english: string;
}

export interface ProfileCard {
  label: string;
  value: string;
  meta: string;
}

export interface Project {
  number: string;
  title: string;
  subtitle: string;
  type: string;
  role: string;
  url: string;
  tags: string[];
  features: string[];
}
