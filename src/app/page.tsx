import CallForm from "./call-form";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-8">
        <header className="space-y-3">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-400">
            Twilio Voice Demo
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Place an outbound call with inline TwiML
          </h1>
          <p className="max-w-xl text-base leading-7 text-slate-300">
            Enter a phone number and message, then submit the form to have the
            server create a Twilio call that speaks your message directly.
          </p>
        </header>

        <section className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-cyan-950/20 backdrop-blur">
          <CallForm />
        </section>
      </div>
    </main>
  );
}
