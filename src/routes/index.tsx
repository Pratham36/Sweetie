import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { StarsBg } from "@/components/love/StarsBg";
import { Opening } from "@/components/love/Opening";
import { CursorHeart } from "@/components/love/CursorHeart";
import { Petals } from "@/components/love/Petals";
import { MusicToggle } from "@/components/love/MusicToggle";
import { Loader } from "@/components/love/Loader";

const Timeline = lazy(() => import("@/components/love/Timeline").then(m => ({ default: m.Timeline })));
const Galaxy = lazy(() => import("@/components/love/Galaxy").then(m => ({ default: m.Galaxy })));
const WhyLove = lazy(() => import("@/components/love/WhyLove").then(m => ({ default: m.WhyLove })));
const LoveMeter = lazy(() => import("@/components/love/LoveMeter").then(m => ({ default: m.LoveMeter })));
const VoiceRoom = lazy(() => import("@/components/love/VoiceRoom").then(m => ({ default: m.VoiceRoom })));
const Surprise = lazy(() => import("@/components/love/Surprise").then(m => ({ default: m.Surprise })));
const Dreams = lazy(() => import("@/components/love/Dreams").then(m => ({ default: m.Dreams })));
const Final = lazy(() => import("@/components/love/Final").then(m => ({ default: m.Final })));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Still Here ❤️ — For Sweetie, from Pratham" },
      { name: "description", content: "A private cinematic love letter. Happy Birthday Sweetie." },
    ],
  }),
  component: Index,
});

function Index() {
  const [loading, setLoading] = useState(true);
  const [begun, setBegun] = useState(false);
  const storyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(t);
  }, []);

  const begin = () => {
    setBegun(true);
    setTimeout(() => storyRef.current?.scrollIntoView({ behavior: "smooth" }), 700);
  };

  return (
    <main className="relative min-h-screen bg-night text-white">
      <AnimatePresence>{loading && <Loader onDone={() => {}} />}</AnimatePresence>

      <div className="fixed inset-0 -z-10 bg-night">
        <StarsBg />
      </div>

      <Petals />
      <CursorHeart />
      <MusicToggle />

      <Opening onBegin={begin} />

      <AnimatePresence>
        {begun && (
          <motion.div
            ref={storyRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
          >
            <Suspense fallback={<div className="py-32 text-center text-rose">loading...</div>}>
              <Timeline />
              <Galaxy />
              <WhyLove />
              <LoveMeter />
              <VoiceRoom />
              <Surprise />
              <Dreams />
              <Final />
            </Suspense>

            <footer className="border-t border-white/5 px-6 py-10 text-center text-xs uppercase tracking-[0.4em] text-white/40">
              made with ❤ · for sweetie · always
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
