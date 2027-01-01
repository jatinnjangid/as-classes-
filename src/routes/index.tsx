import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Sparkles, Users, BookOpen, Trophy, CheckCircle2 } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { isSupabaseConfigured, supabase } from "@/integrations/supabase/client";
import heroImage from "@/assets/as classes.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AS Classes — Coaching in Jagatpura, Jaipur (Classes 5–12)" },
      {
        name: "description",
        content:
          "Join AS Classes by Ankur Singhal in Jagatpura, Jaipur for Classes 5–12 coaching in Maths, Physics, Chemistry, Biology, English and Coding with weekly tests and doubt clearing.",
      },
      { property: "og:url", content: "https://asclasses.com/" },
    ],
    links: [{ rel: "canonical", href: "https://asclasses.com/" }],
  }),
  component: Home,
});

type Course = {
  id: string; title: string; subject: string; description: string;
  level: string; duration: string; price: number;
};

const FALLBACK_FEATURED_COURSES: Course[] = [
  {
    id: "featured-1",
    title: "Mathematics Mastery",
    subject: "Mathematics",
    description: "Build rock-solid foundations in algebra, geometry, calculus and problem solving.",
    level: "Class 9-12",
    duration: "6 months",
    price: 4999,
  },
  {
    id: "featured-2",
    title: "Physics Powerhouse",
    subject: "Physics",
    description: "Conceptual physics with real-world experiments and JEE/NEET-style problem sets.",
    level: "Class 11-12",
    duration: "8 months",
    price: 6499,
  },
  {
    id: "featured-3",
    title: "Chemistry Champion",
    subject: "Chemistry",
    description: "Master organic, inorganic and physical chemistry the smart way.",
    level: "Class 11-12",
    duration: "8 months",
    price: 5999,
  },
  {
    id: "featured-4",
    title: "Biology Brilliance",
    subject: "Biology",
    description: "NEET-focused biology with diagrams, mnemonics and chapter-wise tests.",
    level: "Class 11-12",
    duration: "8 months",
    price: 5999,
  },
  {
    id: "featured-5",
    title: "Coding for Kids",
    subject: "Computer Science",
    description: "Fun introduction to coding through games, animations and small projects.",
    level: "Class 5-8",
    duration: "3 months",
    price: 2999,
  },
  {
    id: "featured-6",
    title: "English Fluency",
    subject: "English",
    description: "Speaking, writing and grammar — built for confidence in school and beyond.",
    level: "Class 6-10",
    duration: "4 months",
    price: 3499,
  },
];

const FAQS = [
  {
    q: "Which classes and subjects do you cover?",
    a: "We offer coaching for Classes 5 to 12 across Mathematics, Physics, Chemistry, Biology, English, and Coding for Kids, including foundation support for JEE and NEET.",
  },
  {
    q: "Can I attend a demo class before enrolling?",
    a: "Yes. You can book a free demo class through the Contact page or by calling/WhatsApping us at +91 7014853551.",
  },
  {
    q: "Where is AS Classes located?",
    a: "Our campus is at 8, Vivek Vihar, Near Bank of India, Jagatpura, Jaipur.",
  },
  {
    q: "How do students get help with doubts?",
    a: "Students get regular doubt-clearing sessions, weekly tests, and personal mentorship from Ankur Singhal and our faculty.",
  },
  {
    q: "How can I check fees and batch timings?",
    a: "Course fees are listed on our Courses page (starting from ₹2,999). Reach out via the Contact form, phone, or WhatsApp for current batch timings.",
  },
];

function Home() {
  const { data: courses } = useQuery({
    queryKey: ["courses-featured"],
    enabled: isSupabaseConfigured(),
    queryFn: async () => {
      const { data, error } = await supabase
        .from("courses")
        .select("id, title, subject, description, level, duration, price")
        .limit(6);
      if (error) throw error;
      return data as Course[];
    },
  });

  const featuredCourses = courses && courses.length > 0 ? courses : FALLBACK_FEATURED_COURSES;

  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-radial">
        <div className="container mx-auto grid items-center gap-10 px-4 py-12 md:grid-cols-2 md:gap-12 md:py-20 lg:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
              <Sparkles className="h-3.5 w-3.5" /> Coaching in Jagatpura, Jaipur
            </span>
            <h1 className="mt-5 font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-6xl">
              AS Classes <span className="text-gradient">By Ankur Singhal</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg text-muted-foreground">
              Focused coaching for Classes 5–12 in Jagatpura, Jaipur. Build strong fundamentals in Maths, Science, English and Coding with personalized mentorship.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/courses">
                <Button size="lg" className="bg-gradient-hero text-primary-foreground shadow-glow hover:opacity-90">
                  Explore Courses <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline">Book a free demo</Button>
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-accent" /> Classes 5–12</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-accent" /> Personal mentorship</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-accent" /> Weekly tests & doubts</div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-hero opacity-30 blur-2xl" />
            <img
              src={heroImage}
              alt="AS Classes Success Celebration with Ankur Singhal and students"
              width={1536}
              height={1024}
              className="relative w-full rounded-3xl border border-border shadow-elegant object-cover"
            />
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            How We <span className="text-gradient">Teach</span>
          </h2>
          <p className="mt-3 text-muted-foreground">
            Structured guidance, concept clarity, and regular feedback to help every student improve steadily.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-border bg-card p-6 transition-smooth hover:border-accent/40">
            <h3 className="font-display text-lg font-bold text-accent">Strong Fundamentals</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              We focus on clear concepts first so students can solve board and competitive exam questions with confidence.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6 transition-smooth hover:border-accent/40">
            <h3 className="font-display text-lg font-bold text-accent">Weekly Tests & Feedback</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Regular tests, one-on-one doubt clarification sessions with Ankur Singhal and our team, and steady progress checks.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6 transition-smooth hover:border-accent/40">
            <h3 className="font-display text-lg font-bold text-accent">Personal Mentorship</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              We keep learning active and approachable so students feel supported asking questions and staying consistent.
            </p>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="container mx-auto grid grid-cols-2 gap-4 px-4 md:grid-cols-4">
        {[
          { icon: Users, label: "Classes covered", value: "5–12" },
          { icon: BookOpen, label: "Subjects", value: "6" },
          { icon: Trophy, label: "Weekly tests", value: "Yes" },
          { icon: Sparkles, label: "Demo class", value: "Free" },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl border border-border bg-card p-5 text-center">
            <s.icon className="mx-auto h-6 w-6 text-accent" />
            <div className="mt-2 font-display text-2xl font-bold">{s.value}</div>
            <div className="text-xs text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </section>

      {/* FEATURED COURSES */}
      <section className="container mx-auto px-4 py-20">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="font-display text-3xl font-bold md:text-4xl">Featured Courses</h2>
            <p className="mt-2 text-muted-foreground">Hand-picked programs for school and competitive exams.</p>
          </div>
          <Link to="/courses" className="hidden text-sm font-medium text-accent hover:underline md:inline">
            View all →
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredCourses.map((c) => (
            <div key={c.id} className="group rounded-2xl border border-border bg-card p-6 transition-smooth hover:-translate-y-1 hover:border-accent/50 hover:shadow-glow">
              <div className="text-xs font-semibold uppercase tracking-wider text-accent">{c.subject}</div>
              <h3 className="mt-2 font-display text-xl font-bold">{c.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{c.description}</p>
              <div className="mt-5 flex items-center justify-between">
                <span className="text-lg font-bold">₹{c.price.toLocaleString("en-IN")}</span>
                <span className="text-xs text-muted-foreground">{c.duration} · {c.level}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          {[
            { title: "Live + Recorded", desc: "Attend live, revisit anytime via recorded lectures." },
            { title: "Personal mentors", desc: "1-on-1 guidance from teachers who actually care." },
            { title: "Weekly tests", desc: "Track progress with structured assessments and analytics." },
          ].map((f) => (
            <div key={f.title} className="rounded-2xl border border-border bg-card p-6">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-hero">
                <CheckCircle2 className="h-5 w-5 text-primary-foreground" />
              </div>
              <h3 className="font-display text-lg font-bold">{f.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQS */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQS.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.a,
              },
            })),
          }),
        }}
      />
      <section className="container mx-auto max-w-3xl px-4 py-12">
        <div className="mb-8 text-center">
          <h2 className="font-display text-3xl font-bold">Frequently Asked Questions</h2>
          <p className="mt-2 text-muted-foreground text-sm">
            Quick answers for students and parents.
          </p>
        </div>
        <div className="space-y-3">
          {FAQS.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border border-border bg-card px-6 py-4"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between font-medium text-foreground">
                <span>{item.q}</span>
                <span className="ml-4 text-accent transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 pb-8">
        <div className="rounded-3xl border border-border bg-gradient-hero p-10 text-center shadow-elegant">
          <h2 className="font-display text-3xl font-bold text-primary-foreground md:text-4xl">
            Ready to start learning?
          </h2>
          <p className="mt-3 text-primary-foreground/90">Sign up free and book your first demo class today.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/auth" search={{ mode: "signup" }}>
              <Button size="lg" variant="secondary">Create free account</Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
                Talk to us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
