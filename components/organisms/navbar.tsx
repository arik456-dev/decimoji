import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full bg-white/80 backdrop-blur border-b sticky top-0">
      <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between">
        <Link href="/" className="font-bold text-blue-600">
          Dicemoji
        </Link>

        <div className="flex gap-4">
          <Link href="/" className="hover:text-blue-600">
            Home
          </Link>
          <Link href="/gallery" className="hover:text-blue-600">
            Gallery
          </Link>
        </div>
      </div>
    </nav>
  );
}