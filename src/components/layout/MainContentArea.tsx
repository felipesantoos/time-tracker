import { ReactNode } from "react";

interface MainContentAreaProps {
  children: ReactNode;
}

export default function MainContentArea({ children }: MainContentAreaProps) {
  return (
    <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
      {children}
    </div>
  );
}

