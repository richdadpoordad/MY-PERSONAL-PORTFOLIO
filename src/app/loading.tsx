export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-16 sm:px-6" aria-busy="true">
      <div className="space-y-4">
        <div className="h-5 w-40 animate-pulse rounded-md bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-12 w-3/4 max-w-xl animate-pulse rounded-xl bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-6 w-2/3 max-w-lg animate-pulse rounded-lg bg-zinc-200 dark:bg-zinc-800" />
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="h-64 animate-pulse rounded-2xl border border-zinc-200 bg-zinc-100/80 dark:border-zinc-800 dark:bg-zinc-900/60"
          />
        ))}
      </div>
    </div>
  );
}
