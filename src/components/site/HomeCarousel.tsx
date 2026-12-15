import { useEffect, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import ponds from "@/assets/home-shrimp-ponds.webp";
import aeration from "@/assets/home-shrimp-aeration.webp";
import feeding from "@/assets/home-shrimp-feeding.webp";
import { homeSlides } from "@/lib/content";
import { Button } from "@/components/ui/button";

const images = [ponds, aeration, feeding];

export function HomeCarousel({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [interacting, setInteracting] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (!playing || reducedMotion || interacting) return;
    const timer = window.setInterval(() => setActive(i => (i + 1) % images.length), 6000);
    return () => window.clearInterval(timer);
  }, [playing, reducedMotion, interacting, active]);
  function select(index: number) { setActive((index + images.length) % images.length); }
  return <section role="region" aria-roledescription="نمایش گردشی" aria-label="تصاویر مزارع میگو و تجهیزات" className="relative -mx-4 overflow-hidden sm:-mx-6"
    onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)}
    onFocusCapture={() => setInteracting(true)} onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) setInteracting(false); }}>
    <div className="relative h-[36rem] sm:h-[30rem]" aria-live="off">
      {homeSlides.map((slide, i) => <img key={slide.alt} src={images[i]} width={1920} height={1088} alt={slide.alt} aria-hidden={active !== i} loading={i === 0 ? "eager" : "lazy"}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 motion-reduce:transition-none ${active === i ? "opacity-100" : "opacity-0"}`} />)}
    </div>
    <div className="absolute inset-0 bg-foreground/55" />
    {children}
    <div className="absolute inset-x-0 bottom-4 flex items-center justify-center gap-2 text-primary-foreground" dir="ltr">
      <Button variant="ghost" size="icon" aria-label="تصویر قبلی" title="تصویر قبلی" onClick={() => select(active - 1)} className="size-10 bg-foreground/70 hover:bg-foreground/90 hover:text-primary-foreground"><ChevronLeft /></Button>
      {homeSlides.map((slide, i) => <Button key={slide.alt} variant="ghost" size="icon" aria-label={`نمایش تصویر ${i + 1}`} title={slide.title} aria-pressed={active === i} onClick={() => select(i)} className="size-10 bg-foreground/70 hover:bg-foreground/90 hover:text-primary-foreground">
        <span className={`block size-2.5 rounded-full border border-primary-foreground ${active === i ? "bg-primary-foreground" : "bg-transparent"}`} />
      </Button>)}
      <Button variant="ghost" size="icon" aria-label="تصویر بعدی" title="تصویر بعدی" onClick={() => select(active + 1)} className="size-10 bg-foreground/70 hover:bg-foreground/90 hover:text-primary-foreground"><ChevronRight /></Button>
      <Button variant="ghost" size="icon" aria-label={playing ? "توقف گردش تصاویر" : "شروع گردش تصاویر"} title={playing ? "توقف گردش تصاویر" : "شروع گردش تصاویر"} onClick={() => setPlaying(p => !p)} className="size-10 bg-foreground/70 hover:bg-foreground/90 hover:text-primary-foreground">{playing ? <Pause /> : <Play />}</Button>
    </div>
  </section>;
}