import Link from "next/link";
import AvatarImage from "../atoms/avatar_image";

export default function AvatarGallery() {
  // SEED TETAP (tidak random setiap render)
  const seeds = Array.from({ length: 12 }, (_, i) => `avatar-${i + 1}`);

  return (
    <div className="grid grid-cols-3 gap-4">
      {seeds.map((seed) => (
        <Link key={seed} href={`/avatar/${seed}`}>
          <AvatarImage seed={seed} size={120} />
        </Link>
      ))}
    </div>
  );
}