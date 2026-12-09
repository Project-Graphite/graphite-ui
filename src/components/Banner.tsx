import type { ReactNode } from 'react';
import { Icon } from './Icon.js';

export function Banner({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`banner ${className}`} role="alert">
      <span aria-hidden="true" className="banner-icon">
        <Icon name="alert" size={18} />
      </span>
      <div className="banner-body">
        <div>{children}</div>
      </div>
    </div>
  );
}
