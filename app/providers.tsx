"use client";

import { HeroUIProvider } from "@heroui/react";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <HeroUIProvider
      navigate={(to) => {
        window.location.href = to; // обязательная функция навигации для Next 14+
      }}
    >
      {children}
    </HeroUIProvider>
  );
}
