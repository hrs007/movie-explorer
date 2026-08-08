import { useState } from "react";
import { XIcon, Share2Icon, CopyIcon, CheckIcon, ExternalLinkIcon } from "lucide-react";
import { useToastStore } from "../store/useToastStore";

interface ShareModalProps {
  title: string;
  isOpen: boolean;
  onClose: () => void;
}

export default function ShareModal({ title, isOpen, onClose }: ShareModalProps) {
  const { addToast } = useToastStore();
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const currentUrl = window.location.href;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    addToast({
      title: "Link Copied!",
      description: "Movie page URL copied to clipboard.",
      type: "success",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const socialLinks = [
    {
      name: "X (Twitter)",
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(
        `Check out "${title}" on Movie Explorer! ${currentUrl}`
      )}`,
      color: "bg-slate-800 hover:bg-slate-700",
    },
    {
      name: "WhatsApp",
      url: `https://api.whatsapp.com/send?text=${encodeURIComponent(
        `Check out "${title}" on Movie Explorer: ${currentUrl}`
      )}`,
      color: "bg-emerald-950/60 hover:bg-emerald-900/60 text-emerald-400 border border-emerald-800/60",
    },
    {
      name: "Facebook",
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
        currentUrl
      )}`,
      color: "bg-blue-950/60 hover:bg-blue-900/60 text-blue-400 border border-blue-800/60",
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
        >
          <XIcon className="w-5 h-5" />
        </button>

        <div className="space-y-1 text-center">
          <div className="w-10 h-10 rounded-2xl bg-rose-600/20 text-rose-500 flex items-center justify-center mx-auto">
            <Share2Icon className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-white">Share "{title}"</h3>
          <p className="text-xs text-slate-400">
            Copy link or share directly to your favorite social networks.
          </p>
        </div>

        {/* Copy Link Input */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-slate-400">
            Page Link
          </label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={currentUrl}
              className="flex-1 px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 focus:outline-none"
            />
            <button
              onClick={handleCopyLink}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
            >
              {copied ? (
                <>
                  <CheckIcon className="w-3.5 h-3.5" /> Copied
                </>
              ) : (
                <>
                  <CopyIcon className="w-3.5 h-3.5" /> Copy
                </>
              )}
            </button>
          </div>
        </div>

        {/* Social Buttons */}
        <div className="space-y-2 pt-2 border-t border-slate-800">
          <label className="block text-xs font-semibold text-slate-400">
            Share on Social Media
          </label>
          <div className="grid grid-cols-3 gap-2">
            {socialLinks.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className={`flex items-center justify-center gap-1.5 p-2.5 rounded-xl text-xs font-semibold transition-all ${s.color}`}
              >
                <span>{s.name}</span>
                <ExternalLinkIcon className="w-3 h-3 opacity-60" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
