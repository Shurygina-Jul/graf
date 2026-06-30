export interface SidebarRow {
  key: string;
  value: string;
  isDate?: boolean;
}

export interface SidebarProps {
  rows: SidebarRow[];
}
