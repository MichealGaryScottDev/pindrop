import Link from "next/link";

export function PaperHeader() {
  return (
    <header className="flex items-center justify-between py-6">
      {/* Logo small beside display-font headline per editorial archetype */}
      <Link href="/" className="flex items-center gap-3 group">
        <img src="/logo.svg" alt="PinDrop" className="w-8 h-8 opacity-80 group-hover:opacity-100 transition-opacity" />
        <span className="font-display text-xl font-semibold text-foreground">
          PinDrop
        </span>
      </Link>

      {/* Text-only links, no border-b, no backdrop-blur */}
      <nav className="flex items-center gap-6 text-sm font-medium text-muted-foreground">
        <Link href="/" className="hover:text-foreground transition-colors">
          Home
        </Link>
        <Link href="/tool" className="hover:text-foreground transition-colors">
          Map
        </Link>
      </nav>
    </header>
  );
}