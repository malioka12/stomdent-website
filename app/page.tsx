"use client";

import { Button } from "@heroui/react";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center h-screen gap-4">
      <h1 className="text-3xl font-bold text-blue-600">Hello HeroUI!</h1>
      <Button color="primary" variant="shadow" size="lg">
        Click Me 💙
      </Button>
    </main>
  );
}
