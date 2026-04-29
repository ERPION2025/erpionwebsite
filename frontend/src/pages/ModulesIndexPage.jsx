import ModulesGrid from "../components/ModulesGrid";

export default function ModulesIndexPage() {
  return (
    <main data-testid="modules-index" className="pt-10 pb-10">
      <div className="mx-auto max-w-7xl px-6 pt-6">
        <div className="font-mono-tight text-[11px] tracking-widest text-zinc-500">ERP MODULE MATRIX</div>
        <h1 className="font-display font-black text-5xl sm:text-6xl tracking-tighter mt-2">
          Pick a module. Run the room.
        </h1>
      </div>
      <ModulesGrid />
    </main>
  );
}
