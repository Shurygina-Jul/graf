import type { CSSProperties } from 'react';
import type { SidebarProps } from '@/components/Sidebar/types';
import { theme } from '@/theme';

const asideStyle: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  width: 52,
  flexShrink: 0,
  paddingTop: 24,
  paddingBottom: 16,
  paddingLeft: 10,
  paddingRight: 4,
};

export function Sidebar({ rows }: SidebarProps) {
  return (
    <aside style={asideStyle}>
      {rows.map((row) => (
        <div
          key={row.key}
          style={{
            minHeight: 18,
            fontSize: 11,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            color: row.isDate ? theme.textMuted : theme.textSecondary,
            fontWeight: row.isDate ? 500 : 400,
          }}
        >
          {row.value}
        </div>
      ))}
    </aside>
  );
}
