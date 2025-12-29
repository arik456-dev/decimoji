import Navbar from "../../components/organisms/navbar";
import AvatarImage from "../../components/atoms/avatar_image";
import Link from "next/link";

export default function Gallery() {
  const seeds = Array.from({ length: 12 }, (_, i) => `avatar-${i}`);

  return (
    <>
      <Navbar />
      <main className="bg-slate-50 min-h-screen p-10">
        <h1 className="text-2xl font-semibold mb-8 text-center">
          Avatar Gallery
        </h1>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {seeds.map((seed) => (
            <Link key={seed} href={`/avatar/${seed}`}>
              <AvatarImage seed={seed} />
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}