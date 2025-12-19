export enum Page {
  DASHBOARD = 'DASHBOARD',
  CALENDAR = 'CALENDAR',
  PREGNANCY = 'PREGNANCY',
  INSIGHTS = 'INSIGHTS',
  PROFILE = 'PROFILE',
  COMMUNITY = 'COMMUNITY',
  ARTICLE = 'ARTICLE',
  SHOP = 'SHOP',
  CHAT = 'CHAT'
}

export interface NavItem {
  id: Page;
  label: string;
  icon: string;
}

export interface PageProps {
  onNavigate: (page: Page) => void;
  onOpenLogModal?: () => void;
}