import { Heart, Sparkles } from "lucide-react";
import heroFlowers from "@/assets/hero-flowers.jpg";
import photo1 from "@/assets/photo1.png";
import photo2 from "@/assets/photo2.png";
import photo3 from "@/assets/photo3.png";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <img
          src={heroFlowers}
          alt="Beautiful tulips"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 to-background/70" />
        <div className="relative z-10 text-center px-4">
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-primary mb-4 drop-shadow-lg flex items-center justify-center gap-3">
            <Sparkles className="w-8 h-8 md:w-12 md:h-12 text-primary" />
            Happy Women's Day
            <Sparkles className="w-8 h-8 md:w-12 md:h-12 text-primary" />
          </h1>
          <p className="font-display italic text-xl md:text-2xl text-foreground/90 mb-2">
            For my amazing teacher, Charu Mam
          </p>
          <p className="text-muted-foreground text-sm">March 8, 2026</p>
        </div>
      </section>

      {/* Message Section */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary text-center mb-2">
            A Special Message
          </h2>
          <div className="w-20 h-0.5 bg-primary mx-auto mb-10 rounded-full" />
          <div className="bg-card rounded-xl p-8 md:p-12 border border-border shadow-xl space-y-5 text-foreground/90 leading-relaxed font-body text-lg">
            <p>Dear <span className="text-primary font-semibold">Charu Mam</span>,</p>
            <p>
              On this special Women's Day, I want to take a heartfelt moment to express my deepest gratitude for everything you've done for me. Having you as my Psychology teacher through Classes 11 and 12 was truly a blessing that I didn't always show — but always felt.
            </p>
            <p>
              You guided me through the most transformative years of my school life with patience, warmth, and unwavering dedication. During some of my toughest phases, when things felt overwhelming, you were the one who helped me find my way back. Your support went far beyond textbooks — you genuinely cared, and that made all the difference.
            </p>
            <p>
              I'll admit — I wasn't always the most well-behaved student in your classes. I had my fair share of mischievous moments, and I know I must have tested your patience more than once! But deep down, beneath all that mischief, I always admired your dedication and the effort you poured into every single class.
            </p>
            <p>
              Thank you for never giving up on me, for believing in me even when I made it difficult, and for being the incredible teacher and mentor that you are. You've left an impact on my life that I will carry forever.
            </p>
            <p className="text-right mt-8">
              With immense gratitude and respect,
              <br />
              <span className="text-primary font-display text-xl font-bold">Nayansh</span>
            </p>
          </div>
        </div>
      </section>

      {/* Memories Section */}
      <section className="py-20 px-4 bg-card/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary text-center mb-2">
            Our Memories Together
          </h2>
          <p className="text-muted-foreground text-center mb-4">
            Every moment we've shared has been special
          </p>
          <div className="w-20 h-0.5 bg-primary mx-auto mb-12 rounded-full" />

          <div className="grid md:grid-cols-2 gap-8">
            <MemoryCard
              title="Guidance Through Tough Times"
              description="Through the challenging phases of school life, Charu Mam was always there — offering not just academic support but genuine care and encouragement that helped me push through."
              icon="💛"
            />
            <MemoryCard
              title="The Mischief & The Patience"
              description="From sneaky classroom antics to unexpected interruptions — Charu Mam handled it all with a smile and never-ending patience. A true testament to her character!"
              icon="😄"
            />
            <MemoryCard
              title="Psychology Lessons for Life"
              description="More than just a subject, Psychology with Charu Mam became a lens through which I understood people, emotions, and myself better. Lessons that go beyond any exam."
              icon="📚"
            />
            <MemoryCard
              title="A Teacher Who Truly Cares"
              description="Not every teacher leaves an impact that lasts a lifetime. Charu Mam is one of those rare ones — her effort, dedication, and love for teaching are truly inspiring."
              icon="✨"
            />
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary text-center mb-2">
            Moments Captured
          </h2>
          <p className="text-muted-foreground text-center mb-4">
            Memories that I'll always cherish
          </p>
          <div className="w-20 h-0.5 bg-primary mx-auto mb-12 rounded-full" />

          <div className="grid md:grid-cols-3 gap-6">
            <PhotoCard src={photo1} caption="Good times together! 🎉" />
            <PhotoCard src={photo2} caption="Smiles and celebrations! 😊" />
            <PhotoCard src={photo3} caption="Moments to remember! 💛" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 text-center border-t border-border">
        <p className="flex items-center justify-center gap-2 text-muted-foreground">
          Made with <Heart className="w-4 h-4 text-red-400 fill-red-400" /> by Nayansh
        </p>
        <p className="text-muted-foreground/60 text-sm mt-2">Happy Women's Day 2026</p>
      </footer>
    </div>
  );
};

const MemoryCard = ({ title, description, icon }: { title: string; description: string; icon: string }) => (
  <div className="bg-card rounded-xl p-6 border border-border hover:border-primary/40 transition-all duration-300 hover:shadow-[var(--gold-glow)]">
    <span className="text-3xl mb-3 block">{icon}</span>
    <h3 className="font-display text-xl font-bold text-primary mb-2">{title}</h3>
    <p className="text-muted-foreground leading-relaxed">{description}</p>
  </div>
);

const PhotoCard = ({ src, caption }: { src: string; caption: string }) => (
  <div className="group rounded-xl overflow-hidden border border-border hover:border-primary/40 transition-all duration-300 hover:shadow-[var(--gold-glow)]">
    <div className="aspect-[4/3] overflow-hidden">
      <img
        src={src}
        alt={caption}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        loading="lazy"
      />
    </div>
    <p className="p-4 text-center text-sm text-muted-foreground bg-card">{caption}</p>
  </div>
);

export default Index;
