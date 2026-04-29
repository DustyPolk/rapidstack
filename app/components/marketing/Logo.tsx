import { ShieldCheck } from "lucide-react";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className="grid place-items-center h-8 w-8 rounded-md bg-brand/15 text-brand ring-1 ring-brand/30">
        <ShieldCheck className="h-4 w-4" strokeWidth={2.5} />
      </span>
      <span className="font-semibold tracking-tight text-[15px]">
        Rapid<span className="text-brand">Sec</span>
        <span className="text-muted font-normal"> Technologies</span>
      </span>
    </div>
  );
}
