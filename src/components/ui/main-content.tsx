import React from "react";
import Title from "./title";

interface MainContextProps {
  title: string,
  children: React.ReactNode
}

export default function MainContent({ title, children }: MainContextProps) {
  return (
    <main className="h-full">
      <Title text={title} />
      {children}
    </main>
  );
}
