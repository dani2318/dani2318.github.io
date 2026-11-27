import type { ReactNode } from "react";

export function Window({
  title,
  right,
  children,
  className = "",
}: {
  title: string;
  right?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`win ${className}`}>
      <div className="bar">
        <div className="dots">
          <i />
          <i />
          <i />
        </div>
        <span>{title}</span>
        {right && <div className="bar-right">{right}</div>}
      </div>
      {children}
    </div>
  );
}
