import Image from "next/image";

export default function AvatarImage({
  seed,
  size = 220,
}: {
  seed: string;
  size?: number;
}) {
  const src = `https://api.dicebear.com/7.x/adventurer/png?seed=${encodeURIComponent(
    seed
  )}&backgroundType=solid&backgroundColor=f1f5f9`;

  return (
    <div className="rounded-2xl overflow-hidden shadow-md bg-white p-4">
      <Image
        src={src}
        alt="Avatar"
        width={size}
        height={size}
        className="rounded-xl"
        unoptimized
      />
    </div>
  );
}