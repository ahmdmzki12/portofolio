import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="w-full h-14 border-t border-border/50 bg-bg px-5 md:px-8 flex justify-between items-center">
      {/* Left side: Logo */}
      <Link href="/" className="font-serif text-[16px] font-bold tracking-tight text-ink flex items-baseline">
        muzaki<span className="italic text-accent-dark">.</span>
      </Link>

      {/* Right side: Copyright info */}
      <span className="font-sans font-light text-[11px] text-ink-3">
        Built with passion &middot; &copy; 2025 Ahmad Muzaki
      </span>
    </footer>
  )
}
