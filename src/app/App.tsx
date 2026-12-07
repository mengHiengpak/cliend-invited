import { useState, useEffect, useRef } from "react";
import {
  MapPin, Clock, Music, Calendar, CheckSquare, Heart, Gift,
  Camera, MessageSquare, ChevronLeft, ChevronRight, Play, Pause, Star,
  QrCode, Menu, X, Sparkles, Users, ArrowRight, Phone, Wifi
} from "lucide-react";
import { LanguageProvider, useLanguage } from "./i18n/LanguageContext";
import { LanguageSwitcher } from "./i18n/LanguageSwitcher";

// ─── Countdown hook ───────────────────────────────────────────────────────────
function useCountdown(targetDate: Date) {
  const [t, setT] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  useEffect(() => {
    const tick = () => {
      const dist = targetDate.getTime() - Date.now();
      if (dist > 0) {
        setT({
          days: Math.floor(dist / 86400000),
          hours: Math.floor((dist % 86400000) / 3600000),
          minutes: Math.floor((dist % 3600000) / 60000),
          seconds: Math.floor((dist % 60000) / 1000),
        });
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetDate]);
  return t;
}

// ─── Floating petals ─────────────────────────────────────────────────────────
const PETALS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${(i * 5.8) % 100}%`,
  delay: `${(i * 0.7) % 9}s`,
  duration: `${8 + (i % 5)}s`,
  size: `${10 + (i % 8)}px`,
  rotate: `${(i * 37) % 360}deg`,
  opacity: 0.3 + (i % 4) * 0.1,
}));

function FloatingPetals() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <style>{`
        @keyframes petalFall {
          0%   { transform: translateY(-60px) rotate(0deg) translateX(0); opacity: 0; }
          10%  { opacity: 1; }
          90%  { opacity: 0.6; }
          100% { transform: translateY(110vh) rotate(720deg) translateX(40px); opacity: 0; }
        }
        .petal { animation: petalFall linear infinite; position: absolute; top: 0; }
      `}</style>
      {PETALS.map((p) => (
        <div
          key={p.id}
          className="petal"
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
            opacity: p.opacity,
          }}
        >
          <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill="none">
            <ellipse cx="12" cy="12" rx="6" ry="10" fill="#e8b4b8" style={{ transform: `rotate(${p.rotate})`, transformOrigin: "center" }} />
          </svg>
        </div>
      ))}
    </div>
  );
}

// ─── Section label ────────────────────────────────────────────────────────────
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-center gap-2 mb-4">
      <div className="h-px w-8 bg-primary/50" />
      <span className="text-primary text-xs font-medium tracking-[0.2em] uppercase" style={{ fontFamily: "var(--font-body)" }}>{children}</span>
      <div className="h-px w-8 bg-primary/50" />
    </div>
  );
}

// ─── Phone mockup shell ───────────────────────────────────────────────────────
function PhoneMockup({
  children,
  frameColor = "#0c0a0f",
  size = "md",
}: {
  children: React.ReactNode;
  frameColor?: string;
  size?: "sm" | "md";
}) {
  const w = size === "sm" ? 210 : 260;
  const h = size === "sm" ? 430 : 530;
  return (
    <div className="relative" style={{ width: w, height: h, flexShrink: 0 }}>
      <div
        className="absolute inset-0 shadow-2xl shadow-black/70 overflow-hidden"
        style={{ borderRadius: 36, border: "5px solid rgba(255,255,255,0.08)", background: frameColor }}
      >
        {/* Notch */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 z-10 flex items-center justify-center gap-1.5"
          style={{ width: 90, height: 24, background: frameColor, borderRadius: "0 0 14px 14px" }}
        >
          <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
          <div className="w-10 h-1 rounded-full bg-white/10" />
        </div>
        {/* Buttons */}
        <div className="absolute -left-1.5 top-20 w-1 h-7 rounded-l bg-white/10" />
        <div className="absolute -left-1.5 top-32 w-1 h-12 rounded-l bg-white/10" />
        <div className="absolute -right-1.5 top-24 w-1 h-10 rounded-r bg-white/10" />
        {/* Screen */}
        <div className="absolute inset-0 overflow-y-auto scrollbar-hide pt-6" style={{ borderRadius: 31 }}>
          {children}
        </div>
      </div>
    </div>
  );
}

// ─── RSVP Tab content ─────────────────────────────────────────────────────────
function RSVPMockup() {
  const { t, n } = useLanguage();
  const [attending, setAttending] = useState<"yes" | "no" | null>(null);
  const [guests, setGuests] = useState(2);
  const [food, setFood] = useState("standard");
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-8 gap-4">
        <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
          <Heart className="w-8 h-8 text-primary" fill="currentColor" />
        </div>
        <h3 className="text-foreground font-semibold" style={{ fontFamily: "var(--font-display)" }}>{t.rsvp.thanks}</h3>
        <p className="text-muted-foreground text-sm">{t.rsvp.recorded}</p>
        <button onClick={() => setSubmitted(false)} className="text-primary text-sm underline">{t.rsvp.edit}</button>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-5">
      <div>
        <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1" style={{ fontFamily: "var(--font-body)" }}>{t.rsvp.guestName}</p>
        <div className="bg-muted rounded-lg px-4 py-2.5 text-foreground text-sm">{t.rsvp.sampleGuest}</div>
      </div>

      <div>
        <p className="text-xs text-muted-foreground uppercase tracking-widest mb-2" style={{ fontFamily: "var(--font-body)" }}>{t.rsvp.attend}</p>
        <div className="grid grid-cols-2 gap-2">
          {(["yes", "no"] as const).map((v) => (
            <button
              key={v}
              onClick={() => setAttending(v)}
              className={`py-2.5 rounded-lg text-sm font-medium border transition-all ${attending === v ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:border-primary/50"}`}
            >
              {v === "yes" ? t.rsvp.yes : t.rsvp.no}
            </button>
          ))}
        </div>
      </div>

      {attending === "yes" && (
        <>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-widest mb-2" style={{ fontFamily: "var(--font-body)" }}>{t.rsvp.guests}</p>
            <div className="flex items-center gap-3">
              <button onClick={() => setGuests(Math.max(1, guests - 1))} className="w-8 h-8 rounded-full border border-border text-foreground flex items-center justify-center hover:border-primary transition-colors">−</button>
              <span className="text-foreground font-medium w-4 text-center">{n(guests)}</span>
              <button onClick={() => setGuests(Math.min(6, guests + 1))} className="w-8 h-8 rounded-full border border-border text-foreground flex items-center justify-center hover:border-primary transition-colors">+</button>
            </div>
          </div>

          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-widest mb-2" style={{ fontFamily: "var(--font-body)" }}>{t.rsvp.meal}</p>
            <div className="space-y-2">
              {[["standard", t.rsvp.meals.standard], ["vegetarian", t.rsvp.meals.vegetarian], ["halal", t.rsvp.meals.halal]].map(([val, label]) => (
                <button
                  key={val}
                  onClick={() => setFood(val)}
                  className={`w-full text-left px-4 py-2 rounded-lg text-sm border transition-all ${food === val ? "border-primary/60 bg-primary/10 text-foreground" : "border-border text-muted-foreground hover:border-primary/30"}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </>
      )}

      {attending && (
        <button
          onClick={() => setSubmitted(true)}
          className="w-full bg-primary text-primary-foreground py-3 rounded-xl font-semibold text-sm transition-transform hover:scale-[1.02]"
        >
          {t.rsvp.confirm}
        </button>
      )}
    </div>
  );
}

// ─── Wishes wall card ─────────────────────────────────────────────────────────
// Wishes now live in i18n/translations.ts (t.wishes)

// ─── Theme catalog data ───────────────────────────────────────────────────────
const THEMES = [
  {
    id: "classical",
    tag: "traditional",
    palette: ["#8B2635", "#C9A96E", "#2D1F0E"],
    img: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=300&h=400&fit=crop&auto=format",
  },
  {
    id: "modern",
    tag: "modern",
    palette: ["#F5F0E8", "#1A1A2E", "#B8A99A"],
    img: "https://images.unsplash.com/photo-1519741497674-611481863552?w=300&h=400&fit=crop&auto=format",
  },
  {
    id: "floral",
    tag: "floral",
    palette: ["#F9E4E4", "#7C4D6E", "#B5D5C5"],
    img: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=300&h=400&fit=crop&auto=format",
  },
  {
    id: "celestial",
    tag: "celestial",
    palette: ["#0D0A1E", "#C9A96E", "#6B5CA5"],
    img: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=300&h=400&fit=crop&auto=format",
  },
] as const;

const THEME_TAGS = ["all", "traditional", "modern", "floral", "celestial"] as const;

// ─── Pricing ──────────────────────────────────────────────────────────────────
const PLANS = [
  { id: "blossom", price: 12, highlight: false },
  { id: "bloom", price: 29, highlight: true },
  { id: "radiance", price: 55, highlight: false },
] as const;

// ─── Nav ──────────────────────────────────────────────────────────────────────
function Nav() {
  const { t, n } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const links = ["features", "templates", "rsvp", "pricing"] as const;

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#0c0a0f]/90 backdrop-blur-md border-b border-border" : ""}`}>
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Heart className="w-5 h-5 text-primary" fill="currentColor" />
          <span className="text-foreground font-semibold tracking-wide" style={{ fontFamily: "var(--font-display)" }}>
            Ever<span className="text-primary">After</span>
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l} href={`#${l}`} className="text-muted-foreground hover:text-foreground text-sm transition-colors" style={{ fontFamily: "var(--font-body)" }}>
              {t.nav[l]}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <LanguageSwitcher />
          <a href="https://t.me/Pak_Menghieng" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground text-sm transition-colors" style={{ fontFamily: "var(--font-body)" }}>{t.nav.signIn}</a>
          <button className="bg-primary text-primary-foreground px-5 py-2 rounded-full text-sm font-medium hover:bg-primary/90 transition-all" style={{ fontFamily: "var(--font-body)" }}>
            {t.nav.getStarted}
          </button>
        </div>

        <div className="md:hidden flex items-center gap-3">
          <LanguageSwitcher />
          <button className="text-foreground" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-[#0c0a0f]/95 backdrop-blur-md border-b border-border px-6 pb-6 space-y-4">
          {links.map((l) => (
            <a key={l} href={`#${l}`} onClick={() => setOpen(false)} className="block text-muted-foreground hover:text-foreground text-sm py-1" style={{ fontFamily: "var(--font-body)" }}>
              {t.nav[l]}
            </a>
          ))}
          <a href="https://t.me/Pak_Menghieng" target="_blank" rel="noopener noreferrer" className="block text-muted-foreground hover:text-foreground text-sm py-1" style={{ fontFamily: "var(--font-body)" }}>{t.nav.signIn}</a>
          <button className="w-full bg-primary text-primary-foreground py-2.5 rounded-full text-sm font-medium" style={{ fontFamily: "var(--font-body)" }}>
            {t.nav.getStarted}
          </button>
        </div>
      )}
    </header>
  );
}

// ─── Phone 1: Dark Celestial invitation ──────────────────────────────────────
function DarkPhone({ days, hours, minutes, seconds }: { days: number; hours: number; minutes: number; seconds: number }) {
  const { t, n } = useLanguage();
  const [playing, setPlaying] = useState(false);
  return (
    <PhoneMockup frameColor="#0c0a0f" size="md">
      <div className="min-h-full" style={{ background: "linear-gradient(160deg, #1a0d18 0%, #0d0810 45%, #150f00 100%)" }}>
        {/* Style tag */}
        <div className="pt-8 px-4 pb-3 text-center" style={{ borderBottom: "1px solid rgba(201,169,110,0.18)" }}>
          <p className="text-[8px] tracking-[0.3em] uppercase mb-1.5" style={{ color: "rgba(201,169,110,0.6)", fontFamily: "var(--font-body)" }}>
            ✦ {t.styles.midnight} ✦
          </p>
          <h2 className="text-lg leading-tight mb-0.5" style={{ fontFamily: "var(--font-display)", fontWeight: 600, color: "#f0e6d6" }}>
            {t.dark.couple}
          </h2>
          <p className="text-[9px] tracking-widest" style={{ color: "rgba(201,169,110,0.7)", fontFamily: "var(--font-body)" }}>
            {t.dark.date}
          </p>
        </div>

        {/* Cover photo */}
        <div className="mx-3 mt-3 rounded-xl overflow-hidden relative" style={{ height: 108 }}>
          <img
            src="https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=500&h=280&fit=crop&auto=format"
            alt={t.dark.altCover}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 40%, rgba(13,8,16,0.7))" }} />
          {/* Star overlays */}
          {["10%,15%", "80%,8%", "55%,20%", "30%,5%"].map((pos, i) => (
            <div key={i} className="absolute text-primary/70" style={{ left: pos.split(",")[0], top: pos.split(",")[1], fontSize: 7 }}>✦</div>
          ))}
        </div>

        {/* Countdown */}
        <div className="px-3 mt-3">
          <p className="text-center text-[8px] uppercase tracking-widest mb-2" style={{ color: "rgba(201,169,110,0.5)", fontFamily: "var(--font-body)" }}>
            {t.dark.countdown}
          </p>
          <div className="grid grid-cols-4 gap-1">
            {[[t.units.days, days], [t.units.hours, hours], [t.units.minutes, minutes], [t.units.seconds, seconds]].map(([label, val]) => (
              <div key={String(label)} className="text-center rounded-lg py-1.5" style={{ background: "rgba(201,169,110,0.08)", border: "1px solid rgba(201,169,110,0.15)" }}>
                <div className="text-sm font-semibold" style={{ fontFamily: "var(--font-display)", color: "#c9a96e" }}>
                  {n(String(val).padStart(2, "0"))}
                </div>
                <div className="text-[7px] uppercase tracking-wider mt-0.5" style={{ color: "rgba(201,169,110,0.45)", fontFamily: "var(--font-body)" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Action buttons */}
        <div className="px-3 mt-3 space-y-1.5">
          <button className="w-full rounded-lg py-2 text-[10px] font-semibold flex items-center justify-center gap-1.5" style={{ background: "#c9a96e", color: "#0c0a0f", fontFamily: "var(--font-body)" }}>
            <CheckSquare className="w-3 h-3" /> {t.dark.rsvpNow}
          </button>
          <div className="grid grid-cols-3 gap-1">
            {[
              { icon: MapPin, label: t.dark.venue },
              { icon: playing ? Pause : Play, label: t.dark.music, action: () => setPlaying(!playing) },
              { icon: Calendar, label: t.dark.saveDate },
            ].map(({ icon: Icon, label, action }) => (
              <button key={label} onClick={action} className="rounded-lg py-1.5 text-[9px] flex flex-col items-center gap-0.5 transition-colors" style={{ background: "rgba(255,255,255,0.04)", color: "rgba(240,230,214,0.7)", fontFamily: "var(--font-body)" }}>
                <Icon className="w-3 h-3" style={{ color: "#c9a96e" }} /> {label}
              </button>
            ))}
          </div>
        </div>

        {/* Venue card */}
        <div className="mx-3 mt-3 mb-5 rounded-xl p-2.5 flex items-center gap-2.5" style={{ border: "1px solid rgba(201,169,110,0.15)", background: "rgba(255,255,255,0.03)" }}>
          <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "rgba(201,169,110,0.15)" }}>
            <MapPin className="w-3.5 h-3.5" style={{ color: "#c9a96e" }} />
          </div>
          <div>
            <p className="text-[9px] font-medium" style={{ color: "#f0e6d6", fontFamily: "var(--font-body)" }}>{t.dark.venueName}</p>
            <p className="text-[8px]" style={{ color: "rgba(155,138,158,0.8)", fontFamily: "var(--font-body)" }}>{t.dark.tapNav}</p>
          </div>
        </div>
      </div>
    </PhoneMockup>
  );
}

// ─── Phone 2: Royal Khmer invitation ─────────────────────────────────────────
function RoyalPhone() {
  const { t, n } = useLanguage();
  return (
    <PhoneMockup frameColor="#18080b" size="md">
      <div className="min-h-full text-center" style={{ background: "linear-gradient(160deg, #4a0e19 0%, #26080e 55%, #16080a 100%)" }}>
        <div className="pt-8 px-4 pb-3 relative overflow-hidden" style={{ borderBottom: "1px solid rgba(231,196,116,0.25)" }}>
          <div className="absolute -top-8 -left-8 w-24 h-24 rounded-full border border-[#d9b96e]/20" />
          <div className="absolute -top-5 -left-5 w-16 h-16 rounded-full border border-[#d9b96e]/30" />
          <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full border border-[#d9b96e]/20" />
          <div className="absolute -top-5 -right-5 w-16 h-16 rounded-full border border-[#d9b96e]/30" />
          <p className="text-[8px] tracking-[0.28em] uppercase mb-1.5" style={{ color: "rgba(231,196,116,0.72)", fontFamily: "var(--font-body)" }}>
            {t.styles.royal}
          </p>
          <h2 className="text-xl leading-tight mb-0.5" style={{ fontFamily: "var(--font-display)", fontWeight: 600, color: "#fff2d5" }}>
            {t.royal.couple}
          </h2>
          <p className="text-[9px] tracking-widest" style={{ color: "#d9b96e", fontFamily: "var(--font-body)" }}>
            {t.royal.date}
          </p>
        </div>

        <div className="mx-3 mt-3 rounded-xl overflow-hidden relative" style={{ height: 112, border: "1px solid rgba(231,196,116,0.25)" }}>
          <img
            src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=500&h=280&fit=crop&auto=format"
            alt={t.royal.altCover}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(74,14,25,0.08), rgba(38,8,14,0.72))" }} />
          <p className="absolute inset-x-0 bottom-2 text-[8px] tracking-[0.2em] uppercase" style={{ color: "#f4d995", fontFamily: "var(--font-body)" }}>
            {t.royal.together}
          </p>
        </div>

        <div className="mx-3 mt-3 rounded-xl p-3" style={{ border: "1px solid rgba(231,196,116,0.2)", background: "rgba(255,238,199,0.04)" }}>
          <p className="text-[8px] uppercase tracking-[0.2em] mb-2" style={{ color: "rgba(231,196,116,0.7)", fontFamily: "var(--font-body)" }}>
            {t.royal.ceremony}
          </p>
          <div className="flex items-center justify-center gap-2 text-[10px]" style={{ color: "#fff2d5", fontFamily: "var(--font-body)" }}>
            <Calendar className="w-3 h-3" style={{ color: "#d9b96e" }} />
            {t.royal.when}
          </div>
          <div className="flex items-center justify-center gap-2 text-[9px] mt-1.5" style={{ color: "rgba(255,242,213,0.65)", fontFamily: "var(--font-body)" }}>
            <MapPin className="w-3 h-3" style={{ color: "#d9b96e" }} />
            {t.royal.where}
          </div>
        </div>

        <div className="px-3 mt-3">
          <button className="w-full rounded-lg py-2 text-[10px] font-semibold" style={{ background: "#d9b96e", color: "#2b080e", fontFamily: "var(--font-body)" }}>
            {t.royal.confirm}
          </button>
        </div>

        <div className="mx-3 mt-3 mb-5">
          <p className="text-[8px] uppercase tracking-[0.2em] mb-2" style={{ color: "rgba(231,196,116,0.7)", fontFamily: "var(--font-body)" }}>
            {t.royal.registry}
          </p>
          <div className="grid grid-cols-2 gap-2">
            {[
              { bank: "ABA", account: t.royal.acct1 },
              { bank: "ACLEDA", account: t.royal.acct2 },
            ].map(({ bank, account }) => (
              <button key={bank} className="rounded-xl p-2 flex items-center gap-2 text-left" style={{ border: "1px solid rgba(231,196,116,0.18)", background: "rgba(255,255,255,0.04)" }}>
                <div className="w-8 h-8 rounded-md bg-[#fff7e6] flex items-center justify-center flex-shrink-0">
                  <QrCode className="w-6 h-6 text-[#3a1016]" />
                </div>
                <div>
                  <p className="text-[9px] font-semibold" style={{ color: "#f4d995", fontFamily: "var(--font-body)" }}>{bank}</p>
                  <p className="text-[7px]" style={{ color: "rgba(255,242,213,0.55)", fontFamily: "var(--font-body)" }}>{account}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </PhoneMockup>
  );
}

// ─── Phone 3: Light Floral invitation ────────────────────────────────────────
function FloralPhone({ days, hours, minutes, seconds }: { days: number; hours: number; minutes: number; seconds: number }) {
  const { t, n } = useLanguage();
  const [rsvpDone, setRsvpDone] = useState(false);
  return (
    <PhoneMockup frameColor="#f9f4ef" size="md">
      <div className="min-h-full" style={{ background: "linear-gradient(170deg, #fdf6f0 0%, #fef0f3 40%, #f7f0ff 100%)" }}>
        {/* Floral header decoration */}
        <div className="pt-8 px-4 pb-3 text-center relative" style={{ borderBottom: "1px solid rgba(180,100,120,0.15)" }}>
          {/* Decorative flowers */}
          <div className="absolute top-6 left-3 text-lg opacity-60">🌸</div>
          <div className="absolute top-6 right-3 text-lg opacity-60">🌸</div>
          <div className="absolute top-8 left-8 text-sm opacity-40">✿</div>
          <div className="absolute top-8 right-8 text-sm opacity-40">✿</div>
          <p className="text-[8px] tracking-[0.28em] uppercase mb-1.5" style={{ color: "#b47088", fontFamily: "var(--font-body)" }}>
            {t.styles.garden}
          </p>
          <h2 className="text-xl leading-tight mb-0.5" style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontStyle: "italic", color: "#4a2d3a" }}>
            {t.floral.couple}
          </h2>
          <p className="text-[9px] tracking-widest" style={{ color: "#b47088", fontFamily: "var(--font-body)" }}>
            {t.floral.date}
          </p>
        </div>

        {/* Floral banner image */}
        <div className="mx-3 mt-3 rounded-2xl overflow-hidden relative" style={{ height: 108 }}>
          <img
            src="https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=500&h=280&fit=crop&auto=format"
            alt={t.floral.altCover}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(253,246,240,0.1) 0%, rgba(253,246,240,0.5) 100%)" }} />
          <div className="absolute bottom-2 right-2 text-xs">🌷</div>
        </div>

        {/* Countdown — light style */}
        <div className="px-3 mt-3">
          <p className="text-center text-[8px] uppercase tracking-widest mb-2" style={{ color: "#b47088", fontFamily: "var(--font-body)" }}>
            {t.floral.countdown}
          </p>
          <div className="grid grid-cols-4 gap-1">
            {[[t.units.days, days], [t.units.hours, hours], [t.units.minutes, minutes], [t.units.seconds, seconds]].map(([label, val]) => (
              <div key={String(label)} className="text-center rounded-xl py-1.5" style={{ background: "rgba(180,112,136,0.08)", border: "1px solid rgba(180,112,136,0.2)" }}>
                <div className="text-sm font-semibold" style={{ fontFamily: "var(--font-display)", color: "#7c3d5c" }}>
                  {n(String(val).padStart(2, "0"))}
                </div>
                <div className="text-[7px] uppercase tracking-wider mt-0.5" style={{ color: "#b47088", fontFamily: "var(--font-body)" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* RSVP area */}
        <div className="px-3 mt-3 space-y-1.5">
          {!rsvpDone ? (
            <>
              <p className="text-[9px] text-center" style={{ color: "#9b6070", fontFamily: "var(--font-body)" }}>
                {t.floral.replyBy}
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  onClick={() => setRsvpDone(true)}
                  className="rounded-2xl py-2 text-[10px] font-semibold transition-all"
                  style={{ background: "#b47088", color: "#fff", fontFamily: "var(--font-body)" }}
                >
                  {t.floral.accept}
                </button>
                <button className="rounded-2xl py-2 text-[10px] font-medium" style={{ border: "1px solid rgba(180,112,136,0.35)", color: "#b47088", fontFamily: "var(--font-body)" }}>
                  {t.floral.decline}
                </button>
              </div>
            </>
          ) : (
            <div className="rounded-2xl py-2.5 text-center" style={{ background: "rgba(180,112,136,0.1)", border: "1px solid rgba(180,112,136,0.25)" }}>
              <p className="text-[10px] font-medium" style={{ color: "#7c3d5c", fontFamily: "var(--font-body)" }}>{t.floral.seeYou}</p>
            </div>
          )}
          <div className="grid grid-cols-3 gap-1">
            {[
              { icon: MapPin, label: t.floral.venue },
              { icon: Music, label: t.floral.music },
              { icon: Gift, label: t.floral.gift },
            ].map(({ icon: Icon, label }) => (
              <button key={label} className="rounded-xl py-1.5 text-[9px] flex flex-col items-center gap-0.5" style={{ background: "rgba(180,112,136,0.08)", color: "#9b6070", fontFamily: "var(--font-body)" }}>
                <Icon className="w-3 h-3" style={{ color: "#b47088" }} /> {label}
              </button>
            ))}
          </div>
        </div>

        {/* Wishes preview */}
        <div className="mx-3 mt-3 mb-5 rounded-2xl p-2.5" style={{ background: "rgba(255,255,255,0.7)", border: "1px solid rgba(180,112,136,0.15)" }}>
          <p className="text-[8px] uppercase tracking-widest mb-1.5" style={{ color: "#b47088", fontFamily: "var(--font-body)" }}>{t.floral.wishFrom}</p>
          <p className="text-[9px] leading-relaxed" style={{ color: "#6b3d50", fontFamily: "var(--font-display)", fontStyle: "italic" }}>
            {t.floral.wish}
          </p>
        </div>
      </div>
    </PhoneMockup>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  const { t, n } = useLanguage();
  const weddingDate = new Date("2025-12-20T10:00:00");
  const { days, hours, minutes, seconds } = useCountdown(weddingDate);
  const [activeStyle, setActiveStyle] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const styles = [
    { name: t.styles.midnight, color: "#c9a96e" },
    { name: t.styles.royal, color: "#e0bd72" },
    { name: t.styles.garden, color: "#e8b4b8" },
  ];

  const scrollToStyle = (index: number) => {
    const nextIndex = Math.max(0, Math.min(styles.length - 1, index));
    carouselRef.current?.scrollTo({ left: nextIndex * 260, behavior: "smooth" });
    setActiveStyle(nextIndex);
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* Mesh background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0" style={{
          background: "radial-gradient(ellipse 90% 60% at 65% 40%, rgba(124,45,72,0.28) 0%, transparent 60%), radial-gradient(ellipse 60% 80% at 20% 65%, rgba(201,169,110,0.1) 0%, transparent 55%), #0c0a0f"
        }} />
      </div>

      <FloatingPetals />

      {/* Decorative rings */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/3 w-[500px] h-[500px] rounded-full border border-primary/[0.06] hidden lg:block" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/4 w-[720px] h-[720px] rounded-full border border-primary/[0.04] hidden lg:block" />

      <div className="relative max-w-6xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-10 xl:gap-16 items-center py-20">

        {/* Left copy */}
        <div className="space-y-8 max-w-xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10">
            <Sparkles className="w-3 h-3 text-primary" />
            <span className="text-primary text-xs tracking-widest uppercase" style={{ fontFamily: "var(--font-body)" }}>{t.hero.badge}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl xl:text-6xl leading-[1.15] text-foreground" style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}>
            {t.hero.titlePre}{" "}
            <span className="italic text-primary">{t.hero.titleEm}</span>{" "}
            {t.hero.titlePost}
          </h1>

          <p className="text-muted-foreground text-lg leading-relaxed" style={{ fontFamily: "var(--font-body)" }}>
            {t.hero.desc}
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="flex items-center gap-2 bg-primary text-primary-foreground px-7 py-3.5 rounded-full font-medium hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/20" style={{ fontFamily: "var(--font-body)" }}>
              {t.hero.ctaPrimary} <ArrowRight className="w-4 h-4" />
            </button>
            <button className="flex items-center gap-2 border border-border text-foreground px-7 py-3.5 rounded-full font-medium hover:border-primary/50 transition-all" style={{ fontFamily: "var(--font-body)" }}>
              {t.hero.ctaSecondary}
            </button>
          </div>

          {/* Social proof */}
          <div className="flex items-center gap-6 pt-2">
            <div className="flex -space-x-2">
              {["#8B4E6E", "#C9A96E", "#6B5CA5", "#7C2D48"].map((c, i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-[#0c0a0f]" style={{ background: c }} />
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 mb-0.5">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 text-primary" fill="currentColor" />)}
              </div>
              <p className="text-muted-foreground text-xs" style={{ fontFamily: "var(--font-body)" }}>{t.hero.social}</p>
            </div>
          </div>
        </div>

        {/* Right — invitation preview */}
        <div className="flex justify-center">
          <div className="flex flex-col items-center gap-3">
            <div
              className="px-3 py-1 rounded-full text-[10px] font-medium border transition-colors"
              style={{
                fontFamily: "var(--font-body)",
                background: `${styles[activeStyle].color}18`,
                borderColor: `${styles[activeStyle].color}55`,
                color: styles[activeStyle].color,
              }}
            >
              {styles[activeStyle].name}
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => scrollToStyle(activeStyle - 1)}
                disabled={activeStyle === 0}
                aria-label={t.hero.prev}
                className="absolute z-20 left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full border border-primary/30 bg-[#171019]/90 text-primary flex items-center justify-center backdrop-blur-sm transition-all hover:bg-primary hover:text-primary-foreground disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div
                ref={carouselRef}
                onScroll={(event) => {
                  const index = Math.round(event.currentTarget.scrollLeft / 260);
                  if (index !== activeStyle) setActiveStyle(index);
                }}
                aria-label={t.hero.previews}
                className="w-[260px] overflow-x-auto scrollbar-hide snap-x snap-mandatory"
              >
                <div className="flex">
                  <div className="w-[260px] shrink-0 snap-center">
                    <DarkPhone days={days} hours={hours} minutes={minutes} seconds={seconds} />
                  </div>
                  <div className="w-[260px] shrink-0 snap-center">
                    <RoyalPhone />
                  </div>
                  <div className="w-[260px] shrink-0 snap-center">
                    <FloralPhone days={days} hours={hours} minutes={minutes} seconds={seconds} />
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => scrollToStyle(activeStyle + 1)}
                disabled={activeStyle === styles.length - 1}
                aria-label={t.hero.next}
                className="absolute z-20 right-0 top-1/2 translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full border border-primary/30 bg-[#171019]/90 text-primary flex items-center justify-center backdrop-blur-sm transition-all hover:bg-primary hover:text-primary-foreground disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-2" aria-label={`${n(activeStyle + 1)} / ${n(styles.length)}`}>
              {styles.map((style, index) => (
                <button
                  key={style.name}
                  type="button"
                  onClick={() => scrollToStyle(index)}
                  aria-label={`${t.hero.show} ${style.name}`}
                  className={`h-1.5 rounded-full transition-all ${index === activeStyle ? "w-6" : "w-1.5 bg-muted-foreground/40"}`}
                  style={index === activeStyle ? { background: style.color } : undefined}
                />
              ))}
            </div>
            <p className="text-[10px] text-muted-foreground tracking-wide" style={{ fontFamily: "var(--font-body)" }}>
              {t.hero.swipe}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Features section ─────────────────────────────────────────────────────────
const FEATURES = [
  {
    icon: Clock,
    demo: "countdown",
    color: "from-primary/20 to-transparent",
  },
  {
    icon: MapPin,
    demo: "map",
    color: "from-secondary/30 to-transparent",
  },
  {
    icon: Music,
    demo: "music",
    color: "from-accent/20 to-transparent",
  },
  {
    icon: Calendar,
    demo: "calendar",
    color: "from-primary/20 to-transparent",
  },
  {
    icon: Camera,
    demo: "gallery",
    color: "from-secondary/20 to-transparent",
  },
  {
    icon: MessageSquare,
    demo: "wishes",
    color: "from-accent/20 to-transparent",
  },
];

function CountdownDemo() {
  const { t, n } = useLanguage();
  const d = new Date("2025-12-20T10:00:00");
  const { days, hours, minutes, seconds } = useCountdown(d);
  return (
    <div className="flex gap-2 justify-center mt-4">
      {[[t.units.d, days], [t.units.h, hours], [t.units.m, minutes], [t.units.s, seconds]].map(([l, v]) => (
        <div key={l} className="text-center bg-background/50 rounded-lg px-3 py-2 border border-border">
          <div className="text-primary text-2xl font-semibold" style={{ fontFamily: "var(--font-display)" }}>{n(String(v).padStart(2, "0"))}</div>
          <div className="text-muted-foreground text-xs mt-0.5" style={{ fontFamily: "var(--font-body)" }}>{l}</div>
        </div>
      ))}
    </div>
  );
}

function MusicDemo() {
  const { t, n } = useLanguage();
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(38);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setProgress((p) => (p >= 100 ? 0 : p + 0.5)), 200);
    return () => clearInterval(id);
  }, [playing]);

  return (
    <div className="mt-4 bg-background/50 rounded-xl p-4 border border-border">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
          <Music className="w-5 h-5 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-foreground text-sm font-medium truncate" style={{ fontFamily: "var(--font-body)" }}>Perfect — Ed Sheeran</p>
          <p className="text-muted-foreground text-xs" style={{ fontFamily: "var(--font-body)" }}>{t.features.musicSub}</p>
        </div>
        <button onClick={() => setPlaying(!playing)} className="w-9 h-9 rounded-full bg-primary flex items-center justify-center hover:bg-primary/90 transition-colors flex-shrink-0">
          {playing ? <Pause className="w-4 h-4 text-primary-foreground" /> : <Play className="w-4 h-4 text-primary-foreground" />}
        </button>
      </div>
      <div className="mt-3 bg-border rounded-full h-1">
        <div className="h-1 rounded-full bg-primary transition-all duration-200" style={{ width: `${progress}%` }} />
      </div>
      <div className="flex justify-between mt-1">
        <span className="text-muted-foreground text-xs" style={{ fontFamily: "var(--font-body)" }}>{n("1:52")}</span>
        <span className="text-muted-foreground text-xs" style={{ fontFamily: "var(--font-body)" }}>{n("4:23")}</span>
      </div>
    </div>
  );
}

function MapDemo() {
  const { t, n } = useLanguage();
  return (
    <div className="mt-4 bg-background/50 rounded-xl overflow-hidden border border-border">
      <div className="h-28 relative" style={{
        background: "linear-gradient(135deg, #1a2535 0%, #0d1520 100%)"
      }}>
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: "linear-gradient(rgba(201,169,110,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(201,169,110,0.3) 1px, transparent 1px)",
          backgroundSize: "20px 20px"
        }} />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex flex-col items-center">
            <MapPin className="w-7 h-7 text-red-400" fill="rgba(239,68,68,0.3)" />
            <div className="mt-1 bg-foreground text-background text-[10px] px-2 py-0.5 rounded-full" style={{ fontFamily: "var(--font-body)" }}>{t.features.mapName}</div>
          </div>
        </div>
      </div>
      <div className="p-3 flex items-center justify-between">
        <div>
          <p className="text-foreground text-xs font-medium" style={{ fontFamily: "var(--font-body)" }}>{t.features.mapFull}</p>
          <p className="text-muted-foreground text-xs" style={{ fontFamily: "var(--font-body)" }}>{t.features.mapTap}</p>
        </div>
        <button className="bg-primary text-primary-foreground text-xs px-3 py-1.5 rounded-full font-medium" style={{ fontFamily: "var(--font-body)" }}>{t.features.navigate}</button>
      </div>
    </div>
  );
}

function CalendarDemo() {
  return (
    <div className="mt-4 grid grid-cols-3 gap-2">
      {[
        { name: "Google", color: "#4285F4", icon: "G" },
        { name: "Apple", color: "#888", icon: "" },
        { name: "Outlook", color: "#0078D4", icon: "O" },
      ].map((c) => (
        <button key={c.name} className="flex flex-col items-center gap-2 bg-background/50 rounded-xl p-3 border border-border hover:border-primary/50 transition-colors">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-bold" style={{ background: c.color }}>
            {c.icon || <Calendar className="w-4 h-4" />}
          </div>
          <span className="text-muted-foreground text-xs" style={{ fontFamily: "var(--font-body)" }}>{c.name}</span>
        </button>
      ))}
    </div>
  );
}

function GalleryDemo() {
  const { t, n } = useLanguage();
  const imgs = [
    "https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=200&h=260&fit=crop",
    "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=200&h=140&fit=crop",
    "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=200&h=140&fit=crop",
  ];
  return (
    <div className="mt-4 grid grid-cols-3 gap-1.5">
      <img src={imgs[0]} alt={t.features.altPre} className="col-span-1 row-span-2 rounded-lg w-full object-cover" style={{ height: 144 }} />
      <img src={imgs[1]} alt={t.features.altCouple} className="col-span-2 rounded-lg w-full object-cover" style={{ height: 68 }} />
      <img src={imgs[2]} alt={t.features.altPrep} className="col-span-2 rounded-lg w-full object-cover" style={{ height: 68 }} />
    </div>
  );
}

function WishesDemo() {
  const { t, n } = useLanguage();
  return (
    <div className="mt-4 space-y-2 max-h-36 overflow-hidden relative">
      {t.wishes.slice(0, 3).map((w) => (
        <div key={w.name} className="flex gap-2.5 bg-background/50 rounded-xl p-3 border border-border">
          <div className="w-7 h-7 rounded-full bg-primary/30 flex items-center justify-center text-primary text-[10px] font-semibold flex-shrink-0">
            {w.avatar}
          </div>
          <div>
            <p className="text-foreground text-xs font-medium" style={{ fontFamily: "var(--font-body)" }}>{w.name}</p>
            <p className="text-muted-foreground text-[11px] leading-relaxed" style={{ fontFamily: "var(--font-body)" }}>{w.msg}</p>
          </div>
        </div>
      ))}
      <div className="absolute bottom-0 inset-x-0 h-12 bg-gradient-to-t from-card to-transparent" />
    </div>
  );
}

const DEMO_MAP: Record<string, React.ReactNode> = {
  countdown: <CountdownDemo />,
  map: <MapDemo />,
  music: <MusicDemo />,
  calendar: <CalendarDemo />,
  gallery: <GalleryDemo />,
  wishes: <WishesDemo />,
};

function Features() {
  const { t, n } = useLanguage();
  return (
    <section id="features" className="py-24 relative">
      <div className="absolute inset-0" style={{
        background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(124,45,72,0.08) 0%, transparent 70%)"
      }} />
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <SectionLabel>{t.features.label}</SectionLabel>
          <h2 className="text-3xl sm:text-4xl text-foreground" style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}>
            {t.features.titlePre} <span className="italic text-primary">{t.features.titleEm}</span> {t.features.titlePost}
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto" style={{ fontFamily: "var(--font-body)" }}>
            {t.features.sub}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.demo} className="relative bg-card rounded-2xl p-6 border border-border hover:border-primary/30 transition-all group overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${f.color} opacity-0 group-hover:opacity-100 transition-opacity`} />
                <div className="relative">
                  <div className="w-11 h-11 rounded-xl bg-primary/15 flex items-center justify-center mb-4 group-hover:bg-primary/25 transition-colors">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-foreground font-semibold mb-2" style={{ fontFamily: "var(--font-display)" }}>{t.features.items[f.demo as keyof typeof t.features.items].title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed" style={{ fontFamily: "var(--font-body)" }}>{t.features.items[f.demo as keyof typeof t.features.items].desc}</p>
                  {DEMO_MAP[f.demo]}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── RSVP section ─────────────────────────────────────────────────────────────
function RSVPSection() {
  const { t, n } = useLanguage();
  const stats = [
    { value: n("247"), label: t.rsvpSection.stats.invited },
    { value: n("183"), label: t.rsvpSection.stats.accepted },
    { value: n("24"), label: t.rsvpSection.stats.declined },
    { value: n("40"), label: t.rsvpSection.stats.awaiting },
  ];

  return (
    <section id="rsvp" className="py-24 relative">
      <div className="absolute inset-0" style={{
        background: "radial-gradient(ellipse 70% 60% at 30% 50%, rgba(201,169,110,0.06) 0%, transparent 65%)"
      }} />
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <SectionLabel>{t.rsvpSection.label}</SectionLabel>
          <h2 className="text-3xl sm:text-4xl text-foreground mb-6" style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}>
            {t.rsvpSection.titlePre}{" "}
            <span className="italic text-primary">{t.rsvpSection.titleEm}</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-8" style={{ fontFamily: "var(--font-body)" }}>
            {t.rsvpSection.desc}
          </p>

          <div className="grid grid-cols-2 gap-4 mb-8">
            {stats.map((s) => (
              <div key={s.label} className="bg-card rounded-xl p-4 border border-border">
                <div className="text-2xl font-semibold text-primary mb-1" style={{ fontFamily: "var(--font-display)" }}>{s.value}</div>
                <div className="text-muted-foreground text-sm" style={{ fontFamily: "var(--font-body)" }}>{s.label}</div>
              </div>
            ))}
          </div>

          <div className="space-y-3">
            {t.rsvpSection.bullets.map((t) => (
              <div key={t} className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <ChevronRight className="w-3 h-3 text-primary" />
                </div>
                <span className="text-muted-foreground text-sm" style={{ fontFamily: "var(--font-body)" }}>{t}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center">
          <div className="bg-card rounded-3xl border border-border overflow-hidden w-full max-w-sm">
            <div className="p-6 border-b border-border text-center">
              <p className="text-muted-foreground text-xs uppercase tracking-widest mb-1" style={{ fontFamily: "var(--font-body)" }}>{t.rsvpSection.cardCouple}</p>
              <h3 className="text-foreground text-xl" style={{ fontFamily: "var(--font-display)" }}>{t.rsvpSection.formTitle}</h3>
            </div>
            <RSVPMockup />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Gift registry ─────────────────────────────────────────────────────────────
function GiftRegistry() {
  const { t, n } = useLanguage();
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0" style={{
        background: "radial-gradient(ellipse 60% 50% at 70% 50%, rgba(124,45,72,0.12) 0%, transparent 65%)"
      }} />
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* QR mockup */}
        <div className="flex justify-center order-last lg:order-first">
          <div className="relative">
            <div className="bg-card rounded-3xl border border-border p-8 space-y-6 w-72">
              <h3 className="text-center text-foreground" style={{ fontFamily: "var(--font-display)" }}>{t.gift.cardTitle}</h3>

              <div className="space-y-3">
                {[
                  { bank: t.gift.aba, letter: "A", acc: "•••• 4821", color: "#1E40AF" },
                  { bank: t.gift.acleda, letter: "A", acc: "•••• 9374", color: "#15803D" },
                ].map((b) => (
                  <div key={b.bank} className="flex items-center gap-3 bg-background/50 rounded-xl p-3 border border-border">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0" style={{ background: b.color }}>
                      {b.letter}
                    </div>
                    <div>
                      <p className="text-foreground text-sm font-medium" style={{ fontFamily: "var(--font-body)" }}>{b.bank}</p>
                      <p className="text-muted-foreground text-xs" style={{ fontFamily: "var(--font-body)" }}>{n(b.acc)}</p>
                    </div>
                    <QrCode className="w-6 h-6 text-primary ml-auto" />
                  </div>
                ))}
              </div>

              <div className="text-center">
                <div className="inline-flex flex-col items-center gap-2 p-4 rounded-2xl border border-primary/30 bg-primary/5">
                  <div className="w-24 h-24 rounded-xl bg-primary/10 flex items-center justify-center">
                    <QrCode className="w-14 h-14 text-primary/60" />
                  </div>
                  <p className="text-muted-foreground text-xs" style={{ fontFamily: "var(--font-body)" }}>{t.gift.scan}</p>
                </div>
              </div>

              <p className="text-center text-muted-foreground text-xs" style={{ fontFamily: "var(--font-body)" }}>
                {t.gift.secure}
              </p>
            </div>

            {/* Floating badge */}
            <div className="absolute -top-4 -right-4 bg-primary text-primary-foreground rounded-full px-4 py-2 text-xs font-medium flex items-center gap-1.5 shadow-lg shadow-primary/30" style={{ fontFamily: "var(--font-body)" }}>
              <Gift className="w-3.5 h-3.5" /> {t.gift.badge}
            </div>
          </div>
        </div>

        <div>
          <SectionLabel>{t.gift.label}</SectionLabel>
          <h2 className="text-3xl sm:text-4xl text-foreground mb-6" style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}>
            {t.gift.titlePre}{" "}
            <span className="italic text-primary">{t.gift.titleEm}</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6" style={{ fontFamily: "var(--font-body)" }}>
            {t.gift.desc}
          </p>

          <div className="space-y-4">
            {t.gift.items.map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                <div>
                  <p className="text-foreground text-sm font-medium mb-0.5" style={{ fontFamily: "var(--font-body)" }}>{item.title}</p>
                  <p className="text-muted-foreground text-sm" style={{ fontFamily: "var(--font-body)" }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Theme catalog ─────────────────────────────────────────────────────────────
function ThemeCatalog() {
  const { t, n } = useLanguage();
  const [activeTag, setActiveTag] = useState<(typeof THEME_TAGS)[number]>("all");

  const filtered = activeTag === "all" ? THEMES : THEMES.filter((t) => t.tag === activeTag);

  return (
    <section id="templates" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <SectionLabel>{t.catalog.label}</SectionLabel>
          <h2 className="text-3xl sm:text-4xl text-foreground" style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}>
            {t.catalog.titlePre} <span className="italic text-primary">{t.catalog.titleEm}</span> {t.catalog.titlePost}
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto" style={{ fontFamily: "var(--font-body)" }}>
            {t.catalog.sub}
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {THEME_TAGS.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`px-5 py-2 rounded-full text-sm font-medium border transition-all ${activeTag === tag ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:border-primary/50"}`}
              style={{ fontFamily: "var(--font-body)" }}
            >
              {t.catalog.tags[tag]}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((theme) => (
            <div key={theme.id} className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/40 transition-all cursor-pointer">
              <div className="relative overflow-hidden" style={{ height: 220 }}>
                <img
                  src={theme.img}
                  alt={t.catalog.themes[theme.id].name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-3 left-3 flex gap-1">
                  {theme.palette.map((c, i) => (
                    <div key={i} className="w-4 h-4 rounded-full border border-white/30" style={{ background: c }} />
                  ))}
                </div>
                <span className="absolute top-3 right-3 text-xs px-2.5 py-1 rounded-full bg-black/40 text-white/80 border border-white/20 backdrop-blur-sm" style={{ fontFamily: "var(--font-body)" }}>
                  {t.catalog.themes[theme.id].tag}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="w-full bg-primary text-primary-foreground py-2 rounded-xl text-sm font-medium" style={{ fontFamily: "var(--font-body)" }}>
                    {t.catalog.preview}
                  </button>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-foreground font-semibold mb-1" style={{ fontFamily: "var(--font-display)" }}>{t.catalog.themes[theme.id].name}</h3>
                <p className="text-muted-foreground text-xs" style={{ fontFamily: "var(--font-body)" }}>{t.catalog.themes[theme.id].desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Pricing ──────────────────────────────────────────────────────────────────
function Pricing() {
  const { t, n } = useLanguage();
  return (
    <section id="pricing" className="py-24 relative">
      <div className="absolute inset-0" style={{
        background: "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(124,45,72,0.1) 0%, transparent 65%)"
      }} />
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <SectionLabel>{t.pricing.label}</SectionLabel>
          <h2 className="text-3xl sm:text-4xl text-foreground" style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}>
            {t.pricing.titlePre} <span className="italic text-primary">{t.pricing.titleEm}</span>
          </h2>
          <p className="text-muted-foreground mt-4" style={{ fontFamily: "var(--font-body)" }}>{t.pricing.sub}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-2xl border p-7 ${plan.highlight ? "border-primary bg-card" : "border-border bg-card/60"}`}
            >
              {plan.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs px-4 py-1 rounded-full font-medium" style={{ fontFamily: "var(--font-body)" }}>
                  {t.pricing.popular}
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-foreground font-semibold mb-1" style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem" }}>{t.pricing.plans[plan.id].name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-semibold text-foreground" style={{ fontFamily: "var(--font-display)" }}>{n(`$${plan.price}`)}</span>
                  <span className="text-muted-foreground text-sm" style={{ fontFamily: "var(--font-body)" }}>{t.pricing.oneTime}</span>
                </div>
              </div>

              <ul className="space-y-3 mb-7">
                {t.pricing.plans[plan.id].features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-muted-foreground" style={{ fontFamily: "var(--font-body)" }}>
                    <div className="w-4 h-4 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <ChevronRight className="w-2.5 h-2.5 text-primary" />
                    </div>
                    {f}
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-xl text-sm font-medium transition-all ${plan.highlight ? "bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20" : "border border-border text-foreground hover:border-primary/50"}`}
                style={{ fontFamily: "var(--font-body)" }}
              >
                {t.pricing.choose} {t.pricing.plans[plan.id].name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CTA banner ───────────────────────────────────────────────────────────────
function CTABanner() {
  const { t, n } = useLanguage();
  return (
    <section className="py-20 px-6 relative overflow-hidden">
      <div className="max-w-3xl mx-auto text-center relative">
        <div className="absolute inset-0 -z-10 rounded-3xl" style={{
          background: "radial-gradient(ellipse 80% 80% at 50% 50%, rgba(201,169,110,0.15) 0%, transparent 70%)"
        }} />
        <Heart className="w-8 h-8 text-primary mx-auto mb-6" fill="currentColor" />
        <h2 className="text-3xl sm:text-4xl text-foreground mb-4" style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}>
          {t.cta.titlePre}{" "}
          <span className="italic text-primary">{t.cta.titleEm}</span>
        </h2>
        <p className="text-muted-foreground mb-8 max-w-lg mx-auto" style={{ fontFamily: "var(--font-body)" }}>
          {t.cta.desc}
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <button className="flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-medium hover:bg-primary/90 transition-all hover:shadow-xl hover:shadow-primary/25 text-sm" style={{ fontFamily: "var(--font-body)" }}>
            {t.cta.primary} <ArrowRight className="w-4 h-4" />
          </button>
          <button className="flex items-center gap-2 border border-border text-foreground px-8 py-4 rounded-full font-medium hover:border-primary/50 transition-all text-sm" style={{ fontFamily: "var(--font-body)" }}>
            <Phone className="w-4 h-4" /> {t.cta.secondary}
          </button>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const { t, n } = useLanguage();
  return (
    <footer className="border-t border-border py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Heart className="w-4 h-4 text-primary" fill="currentColor" />
              <span className="text-foreground font-semibold" style={{ fontFamily: "var(--font-display)" }}>Ever<span className="text-primary">After</span></span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed" style={{ fontFamily: "var(--font-body)" }}>
              {t.footer.tagline}
            </p>
          </div>
          {t.footer.columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-foreground text-sm font-semibold mb-4" style={{ fontFamily: "var(--font-body)" }}>{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-muted-foreground hover:text-foreground text-sm transition-colors" style={{ fontFamily: "var(--font-body)" }}>{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-xs" style={{ fontFamily: "var(--font-body)" }}>
            {t.footer.copyright}
          </p>
          <div className="flex items-center gap-4">
            {t.footer.legal.map((l) => (
              <a key={l} href="#" className="text-muted-foreground hover:text-foreground text-xs transition-colors" style={{ fontFamily: "var(--font-body)" }}>{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────
function AppContent() {
  return (
    <div className="bg-background min-h-screen" style={{ fontFamily: "var(--font-body)" }}>
      <style>{`
        .scrollbar-hide { scrollbar-width: none; -ms-overflow-style: none; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
      `}</style>
      <Nav />
      <Hero />
      <Features />
      <RSVPSection />
      <GiftRegistry />
      <ThemeCatalog />
      <Pricing />
      <CTABanner />
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
