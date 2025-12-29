import Navbar from "../components/organisms/navbar";
import AvatarGenerator from "../components/organisms/avatar_generator";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50 flex items-center justify-center">
        <AvatarGenerator />
      </main>
    </>
  );
}