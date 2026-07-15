import Link from "next/link";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`flex items-center gap-2 font-semibold text-brand-900 ${className}`}
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-teal-500 text-white text-sm font-bold shadow-soft">
        P
      </span>
      <span className="text-lg tracking-tight">ProfileHub</span>
    </Link>
  );
}
