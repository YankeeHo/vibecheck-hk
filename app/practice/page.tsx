import Link from "next/link";
import { PracticeChat } from "../components/PracticeChat";
import { StageNavigator } from "../components/StageNavigator";
// Practice page screen
export default function PracticePage() {
  return (
    <main className="practice-screen min-h-screen pb-24 text-white">
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col px-5 py-5 sm:px-8 sm:py-7 lg:px-10">
        <header className="relative z-10 mb-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-cyan-100/80">
              Kowloon · after dark
            </p>
            <h1 className="mt-1 text-xl font-bold text-white sm:text-2xl">
              A conversation on the way
            </h1>
          </div>

          <Link
            href="/"
            className="inline-flex shrink-0 items-center justify-center border border-white/25 bg-black/30 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-white backdrop-blur-md transition hover:border-cyan-200 hover:bg-black/50"
          >
            Back home
          </Link>
        </header>

        <div className="relative z-10 flex flex-1 items-center justify-center pb-8">
          <PracticeChat />
        </div>
      </div>
      <StageNavigator currentStage="Practice" />
    </main>
  );
}
import Link from "next/link";
import Stage1Practice from "../learn/Stage1Practice";
import { StageNavigator } from "../components/StageNavigator";
// Practice page screen
export default function PracticePage() {
  return (
    <main className="min-h-screen bg-[#0D0D12] pb-24 text-white">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-10">
        <header className="mb-6 flex flex-col gap-4 rounded-[28px] border border-[#FF2E93]/30 bg-[linear-gradient(110deg,rgba(255,46,147,0.1),rgba(17,17,23,0.9)_55%,rgba(0,240,255,0.07))] p-5 shadow-[0_0_25px_rgba(255,46,147,0.1)] backdrop-blur-xl sm:p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.32em] text-pink-200">Stage 2</p>
              <h1 className="mt-2 text-3xl font-black tracking-[-0.06em] text-white sm:text-4xl">
                Practice with a Hong Kong persona
              </h1>
            </div>

            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-slate-100 transition hover:border-cyan-300/60 hover:text-white"
            >
              Back home
            </Link>
          </div>
        </header>

        <Stage1Practice />
      </div>
      <StageNavigator currentStage="Practice" />
    </main>
  );
}
