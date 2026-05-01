export default function PageLoader() {
  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-zinc-800 border-t-brand-500 rounded-full animate-spin mx-auto mb-4" />
        <p className="text-zinc-500 text-sm font-medium tracking-widest uppercase">Loading...</p>
      </div>
    </div>
  );
}
