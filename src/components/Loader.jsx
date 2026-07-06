export default function Loader() {
  return (
    <main className="page-shell grid min-h-[55vh] place-items-center">
      <div className="space-y-4 text-center">
        <div className="mx-auto h-14 w-14 animate-spin rounded-full border-2 border-accent/20 border-t-accent" />
        <p className="text-sm text-muted">Loading portfolio....</p>
      </div>
    </main>
  );
}