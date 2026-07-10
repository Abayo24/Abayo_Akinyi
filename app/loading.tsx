export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-ink-900">
      <div className="flex flex-col items-center gap-4">
        <div className="font-mono text-sm text-signal-400 flex items-center gap-1">
          <span>Loading</span>
          <span className="inline-block w-2 h-4 bg-signal-400 animate-blink" />
        </div>
        <div className="h-1 w-40 rounded-full bg-white/10 overflow-hidden">
          <div className="h-full w-1/3 bg-signal-400 rounded-full animate-[marquee_1.2s_ease-in-out_infinite]" />
        </div>
      </div>
    </div>
  );
}
