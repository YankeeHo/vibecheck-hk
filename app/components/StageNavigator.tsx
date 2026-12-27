import Link from "next/link";

const stages = [
  { label: "Learn", href: "/learn", number: "01" },
  { label: "Practice", href: "/practice", number: "02" },
  { label: "Reward", href: "/reward", number: "03" },
] as const;

type StageNavigatorProps = {
  currentStage: (typeof stages)[number]["label"];
};

export function StageNavigator({ currentStage }: StageNavigatorProps) {
  return (
    <nav
      aria-label="Stage navigation"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#0D0D12]/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_32px_rgba(0,0,0,0.35)] backdrop-blur"
    >
      <div className="mx-auto grid max-w-2xl grid-cols-3 px-3">
        {stages.map((stage) => {
          const isCurrent = stage.label === currentStage;
          return (
            <Link
              key={stage.href}
              href={stage.href}
              aria-current={isCurrent ? "step" : undefined}
              className={`flex min-h-16 items-center justify-center gap-2 border-t-2 px-2 text-sm font-bold transition-colors sm:gap-3 ${
                isCurrent
                  ? "border-cyan-300 text-cyan-100"
                  : "border-transparent text-white/55 hover:text-white"
              }`}
            >
              <span
                className={`grid size-7 shrink-0 place-items-center rounded-full border text-[10px] ${
                  isCurrent
                    ? "border-cyan-300 bg-cyan-300/15 text-cyan-100"
                    : "border-white/20 text-white/55"
                }`}
              >
                {stage.number}
              </span>
              <span>{stage.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}