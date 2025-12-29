import Navbar from "../../../components/organisms/navbar";
import AvatarImage from "../../../components/atoms/avatar_image";

export default function AvatarDetail({
  params,
}: {
  params: { seed: string };
}) {
  const url = `https://api.dicebear.com/7.x/adventurer/png?seed=${params.seed}`;

  return (
    <>
      <Navbar />
      <main className="bg-slate-50 min-h-screen flex flex-col items-center justify-center gap-6">
        <AvatarImage seed={params.seed} size={260} />

        <a
          href={url}
          download={`avatar-${params.seed}.png`}
          className="px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700"
        >
          Download Avatar
        </a>
      </main>
    </>
  );
}