"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import BootScreen from "./BootScreen";
import Cursor from "./Cursor";

/**
 * Site-wide effects that live outside the page content:
 * custom cursor, pointer-following glow on .spotlight cards, the first-visit boot screen,
 * and a floating WhatsApp button.
 */
export default function SiteFx({ whatsapp, assets }: { whatsapp: string; assets: string[] }) {
  const [boot, setBoot] = useState(false);
  const [fab, setFab] = useState(false);

  useEffect(() => {
    // The boot sequence plays once per browser session, on the first page visited.
    try {
      // sessionStorage only exists after hydration, so this has to run in an effect.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (sessionStorage.getItem("sapok:booted") !== "1") setBoot(true);
    } catch {}
    const t = setTimeout(() => setFab(true), 1500);

    let frame = 0;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const el = (e.target as Element | null)?.closest?.(".spotlight") as HTMLElement | null;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      clearTimeout(t);
      document.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  const wa = `https://wa.me/${whatsapp}?text=${encodeURIComponent("Hello SAPOK TECH, I have an idea I'd like to bring to life.")}`;

  return (
    <>
      {boot && <BootScreen assets={assets} onReveal={() => {}} />}
      <AnimatePresence>
        {fab && (
          <motion.a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
            initial={{ opacity: 0, scale: 0.4, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            className="group fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#25d366] p-3.5 text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,.6)] sm:bottom-7 sm:right-7"
          >
            <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-[#25d366] opacity-30 [animation-duration:2.6s]" />
            <MessageCircle className="relative size-6" />
            <span className="relative hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-500 group-hover:max-w-40 group-hover:pr-1 sm:inline-block">Chat with us</span>
          </motion.a>
        )}
      </AnimatePresence>
      <Cursor />
    </>
  );
}
