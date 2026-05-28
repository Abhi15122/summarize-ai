import Link from "next/link";
import { Sparkles } from "lucide-react";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <Sparkles className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold tracking-tight">SummarizeAI</span>
        </Link>
        <nav className="flex items-center space-x-6 text-sm font-medium">
          <Link href="#features" className="text-muted-foreground transition-colors hover:text-primary">Features</Link>
          <Link href="#how-it-works" className="text-muted-foreground transition-colors hover:text-primary">How it Works</Link>
          <Link href="https://github.com" target="_blank" className="text-muted-foreground transition-colors hover:text-primary">GitHub</Link>
        </nav>
      </div>
    </header>
  );
}
