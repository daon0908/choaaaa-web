export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 p-12 font-sans dark:bg-black">
      <div className="max-w-xl text-center">
        <h1 className="text-4xl font-semibold tracking-tight text-black dark:text-zinc-50">
          choaaaa
        </h1>
        <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
          Hello world. Rails are up.
        </p>
        <p className="mt-8 text-sm text-zinc-500">
          <a className="underline" href="./health/">
            /health
          </a>
        </p>
      </div>
    </main>
  );
}
