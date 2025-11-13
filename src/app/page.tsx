import ForestScene from "@/components/ForestScene";

export default function Home() {
  return (
    <main className="relative flex min-h-screen w-full items-center justify-center px-4 py-16 sm:px-10 lg:px-16">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-16 top-10 h-56 w-56 rounded-full bg-emerald-300/30 blur-3xl sm:-left-24 sm:h-72 sm:w-72" />
        <div className="absolute -right-10 top-0 h-48 w-48 rounded-full bg-amber-200/30 blur-3xl sm:-right-20 sm:top-20 sm:h-72 sm:w-72" />
        <div className="absolute bottom-0 left-1/2 h-60 w-96 -translate-x-1/2 rounded-full bg-sky-200/40 blur-3xl sm:h-72 sm:w-[32rem]" />
      </div>
      <ForestScene />
    </main>
  );
}
