import Link from "next/link";
import { Button } from "@melikechan/ui";

export default function NotFound() {
  return (
    <main className="grow flex flex-col items-center justify-center gap-6 text-center">
      <h1 className="text-2xl font-bold">404</h1>
      <p className="text-muted-foreground">This page could not be found.</p>
      <Button variant="gradient_x" className="tap" asChild>
        <Link href="/">Back to home</Link>
      </Button>
    </main>
  );
}
