'use client';

import { ReactNode } from "react";

export default function LayoutClient({ 
  children,
  geistSans,
  geistMono,
}: { 
  children: ReactNode;
  geistSans: string;
  geistMono: string;
}) {
  return (
    <body
      className={`${geistSans} ${geistMono} antialiased bg-black text-white overflow-x-hidden`}
    >
      {children}
    </body>
  );
}
