import { GraduationCap } from "lucide-react";

export function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[300] bg-canvas flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 rounded-2xl bg-ink flex items-center justify-center mx-auto mb-6 animate-pulse">
          <GraduationCap className="h-8 w-8 text-white" />
        </div>
        <div className="flex gap-1 justify-center">
          <div className="w-2 h-2 bg-fin-orange rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
          <div className="w-2 h-2 bg-fin-orange rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
          <div className="w-2 h-2 bg-fin-orange rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
        </div>
      </div>
    </div>
  );
}
