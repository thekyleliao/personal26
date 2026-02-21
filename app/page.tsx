import Link from "next/link";
import { ScrollProvider } from "@/components/ScrollContext";
import { NavBar } from "@/components/NavBar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { SectionCard } from "@/components/SectionCard";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <ScrollProvider>
      <NavBar />
      <HeroSection />

      <main className="bg-matte-black text-foreground">
        <div className="mx-auto w-full max-w-3xl px-3 sm:px-4 py-12 sm:py-16 md:py-24 space-y-10 sm:space-y-12 min-w-0">
          <AboutSection />

          <SectionCard id="projects" title="Recent Projects" imageSrc="/code.jpg">
            <ul className="space-y-3">
              <li>
                <a
                  href="https://www.medboard.design/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-gold hover:underline"
                >
                  MedBoard.Design
                </a>
                {" "}— Digital communication board designer.
              </li>
              <li>
                <a
                  href="https://juliantime.vercel.app/radio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-gold hover:underline"
                >
                  Julian Time / Radio
                </a>
                {" "}— Quick reference for Military Time.
              </li>
              <li>
                <a
                  href="https://affirmation-calendar.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-gold hover:underline"
                >
                  Affirmation Calendar
                </a>
                {" "}— AI affirmation calendar. Subscribe via your calendar app using the URL.
              </li>
            </ul>
          </SectionCard>

          <SectionCard id="writing" title="Writing" imageSrc="/write.jpg">
            <div className="pt-2">
              <Link
                href="/blog/from-angels-to-the-apocalypse"
                className="font-mono text-gold hover:underline"
              >
                From Angels to the Apocalypse
              </Link>
            </div>
          </SectionCard>
        </div>

        <div className="mx-auto w-full max-w-3xl px-3 sm:px-4 pt-6 pb-8 min-w-0">
          <iframe
            title="Spotify playlist"
            className="w-full rounded-xl"
            src="https://open.spotify.com/embed/playlist/37i9dQZEVXd6aafDZLj1tG?utm_source=generator&theme=0"
            width="100%"
            height="352"
            frameBorder="0"
            allowFullScreen
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          />
        </div>

        <Footer />
      </main>
    </ScrollProvider>
  );
}
