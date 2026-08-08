import { useToastStore } from "../store/useToastStore";
import { CheckCircle2Icon, InfoIcon, AlertTriangleIcon, XIcon } from "lucide-react";

export default function ToastContainer() {
  const { toasts, removeToast } = useToastStore();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex items-start gap-3 p-4 rounded-2xl bg-slate-900/95 border border-slate-800 shadow-2xl backdrop-blur-xl animate-in slide-in-from-bottom duration-300"
        >
          <div className="shrink-0 pt-0.5">
            {toast.type === "success" && (
              <CheckCircle2Icon className="w-5 h-5 text-emerald-400" />
            )}
            {toast.type === "info" && (
              <InfoIcon className="w-5 h-5 text-sky-400" />
            )}
            {toast.type === "warning" && (
              <AlertTriangleIcon className="w-5 h-5 text-amber-400" />
            )}
          </div>

          <div className="flex-1 min-w-0">
            <h5 className="text-xs font-bold text-white">{toast.title}</h5>
            {toast.description && (
              <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                {toast.description}
              </p>
            )}
          </div>

          <button
            onClick={() => removeToast(toast.id)}
            className="text-slate-500 hover:text-white p-1 rounded-lg cursor-pointer"
          >
            <XIcon className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
