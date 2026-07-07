import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";

export function Nav() {
  return (
    <nav className="flex items-center justify-between py-4 border-b border-border">
      <Link href="/" className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-md bg-accent flex items-center justify-center text-white text-sm">
          🏀
        </div>
        <span className="font-medium text-textPrimary">NBA Explorer</span>
      </Link>
      <div className="flex items-center gap-4 text-sm text-textSecondary">
        <Link href="/" className="hover:text-textPrimary transition-colors">
          Teams
        </Link>
        <Link href="/players" className="hover:text-textPrimary transition-colors">
          Players
        </Link>
        <Link href="/compare" className="hover:text-textPrimary transition-colors">
          Compare
        </Link>
        <Link href="/games" className="hover:text-textPrimary transition-colors">
          Games
        </Link>
        <ThemeToggle />
      </div>
    </nav>
  );
}
