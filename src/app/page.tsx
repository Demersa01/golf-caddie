import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-4xl font-bold tracking-tight">Golf Caddie</h1>
      <p className="max-w-md text-center text-muted-foreground">
        Track your rounds, analyze your stats, and get smarter club suggestions.
      </p>
      <div className="flex gap-3">
        <Button render={<Link href="/signup" />}>Get started</Button>
        <Button render={<Link href="/login" />} variant="outline">
          Sign in
        </Button>
      </div>
    </main>
  );
}
