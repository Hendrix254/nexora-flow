import Button from "../components/ui/Button";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-950 text-white">
      <div className="text-center">
        <h1 className="text-6xl font-bold">
          Nexora Flow
        </h1>

        <p className="mt-4 text-zinc-400">
          Build. Grow. Repeat.
        </p>

        <div className="mt-8">
          <Button>Start Your Journey</Button>
        </div>
      </div>
    </main>
  )
}