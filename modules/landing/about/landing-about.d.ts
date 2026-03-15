export type TabKey = 'tentang' | 'visi' | 'misi' | 'tujuan';

export interface TabItem {
  key: TabKey;
  title: string;
  subtitle: string;
  icon: string;
}

export interface AboutSectionProps {
  initialTab?: TabKey;
  className?: string;
}

export interface ContentItem {
  title: string;
  desc?: string;
  list?: string[];
}

export type TabContentMap = Record<TabKey, ContentItem>;
