"use client";

import { useMemo, useState } from "react";
import { SectionHeading } from "./components/SectionHeading";
import { LuxCard } from "./components/LuxCard";

const automationSequence = [
  {
    step: "Gemini AI",
    focus: "Strategic Psychology & Multi-platform Captions",
    detail:
      "Decode buyer archetypes, sculpt their emotional triggers, and craft platform-specific storytelling prompts ready for immediate scheduling."
  },
  {
    step: "Lova Art AI",
    focus: "8K High-end Product Visuals",
    detail:
      "Generate cinematic hero shots with golden-hour rendering, noir luxury textures, and Maa-centric narratives that elevate humble products."
  },
  {
    step: "Flow AI",
    focus: "Cinematic Motion/Reel Generation",
    detail:
      "Transform stills into kinetic storyboards with dimensional lighting, choreographed captions, and shimmering overlays fit for premium reels."
  },
  {
    step: "Publer",
    focus: "Cross-platform Omni-channel Distribution",
    detail:
      "Autopilot publishing across Instagram, YouTube Shorts, LinkedIn, and WhatsApp channels with Maa-friendly scheduling intelligence."
  }
];

const autoResponseKeywords = [
  {
    keyword: "BETA",
    response: "SaaS Tester Onboarding Flow",
    vibe: "Exclusive Access",
    copy:
      "Unlock the Suruchi Synergia beta cockpit. Set up your automation sandbox, plug in your niche, and start manifesting cinematic content flows."
  },
  {
    keyword: "EBOOK",
    response: "Digital Roadmap Download Link",
    vibe: "Resource Drop",
    copy:
      "Receive the ₹0 Luxury Branding Blueprint. 30 pages of high-converting visuals, captions, and automation recipes for scrappy Maapreneurs."
  },
  {
    keyword: "ALCHEMY",
    response: "Free Brand Audit Consultation",
    vibe: "1:1 Soul Session",
    copy:
      "Book a personalised 30-minute brand resonance scan with Suruchi. We decode your current aura and prescribe your next quantum leap."
  }
];

const colorPalette = [
  { name: "Royal Gold", hex: "#C99A2E" },
  { name: "Deep Obsidian", hex: "#050505" },
  { name: "Pure Marble White", hex: "#F5F5F5" }
];

export default function Home() {
  const [niche, setNiche] = useState<string>("Organic Honey");

  const nicheInsights = useMemo(() => {
    if (!niche) {
      return null;
    }

    return {
      mindset: `Your niche "${niche}" speaks to trust, purity, and heritage. We frame your brand as the Maa-approved alchemist healing families through mindful indulgence.`,
      vision: `We craft 8K cinematic visuals of ${niche.toLowerCase()} bathed in molten gold light—shot against marble backdrops, accented with embossed Hindi typography.`,
      automation: `Your ${niche.toLowerCase()} drops feed into the Suruchi Synergia automation engine—captions, visuals, reels, and Publer distribution align within 6 minutes.`
    };
  }, [niche]);

  return (
    <main>
      <section
        style={{
          paddingTop: "8rem",
          paddingBottom: "7rem",
          position: "relative",
          overflow: "hidden"
        }}
      >
        <div
          className="glow"
          style={{
            filter: "blur(90px)",
            opacity: 0.7
          }}
        />

        <div className="hero">
          <div>
            <div className="hero-capsule">
              <span>Suruchi Synergia</span>
              <span style={{ opacity: 0.6 }}>Luxury AI Branding</span>
            </div>
            <h1>
              We transmute Maapreneur dreams into cinematic brand realities.
            </h1>
            <p style={{ fontSize: "1.2rem", color: "rgba(255,255,255,0.75)" }}>
              Suruchi Sharma – The AI Alchemist – weaves psychology, vision, and
              automation to empower Indian Maapreneurs with premium storytelling
              that feels like Maa ka pyaar wrapped in gold.
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <a className="button-prime" href="#automation">
                Invoke The Alchemy ⚗️
              </a>
              <span className="capsule">Founder: Suruchi Sharma</span>
            </div>
            <div style={{ marginTop: "2.5rem", display: "grid", gap: "1rem" }}>
              <span style={{ fontSize: "0.9rem", opacity: 0.65 }}>
                Mission: Empowering Maapreneurs via Luxury AI Branding &
                Automation
              </span>
              <span style={{ fontSize: "0.9rem", opacity: 0.65 }}>
                Archetype Blend: The Magician (Alchemist) ✴ The Caregiver (Maa)
              </span>
            </div>
          </div>

          <div className="hero-visual">
            <div
              style={{
                position: "absolute",
                top: "10%",
                left: "12%",
                right: "12%",
                bottom: "10%",
                borderRadius: "24px",
                border: "1px solid rgba(255,255,255,0.08)",
                backdropFilter: "blur(18px)",
                background:
                  "linear-gradient(160deg, rgba(255,255,255,0.08), rgba(5,5,5,0.7))",
                padding: "2.5rem",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                zIndex: 2,
                boxShadow: "0 26px 80px rgba(0,0,0,0.5)"
              }}
            >
              <div>
                <span className="badge">Cinematic 8K</span>
                <h3
                  style={{
                    marginTop: "1.5rem",
                    fontSize: "1.6rem",
                    letterSpacing: "0.12em"
                  }}
                >
                  Noir Luxury Moodboard
                </h3>
              </div>

              <div className="grid two">
                {colorPalette.map((color) => (
                  <div
                    key={color.name}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.5rem"
                    }}
                  >
                    <div
                      style={{
                        height: "56px",
                        borderRadius: "16px",
                        border: "1px solid rgba(255,255,255,0.08)",
                        background: color.hex
                      }}
                    />
                    <span
                      style={{
                        fontSize: "0.85rem",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        opacity: 0.7
                      }}
                    >
                      {color.name}
                    </span>
                    <span
                      style={{
                        fontFamily: "monospace",
                        fontSize: "0.85rem",
                        opacity: 0.5
                      }}
                    >
                      {color.hex}
                    </span>
                  </div>
                ))}
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontSize: "0.85rem",
                  opacity: 0.6
                }}
              >
                <span>Style: Photorealistic · Golden Hour · Hyper-detailed</span>
                <span>Stack: Lova Art ✺ Pomelli ✺ Flow AI</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="pillars">
        <SectionHeading
          eyebrow="The Alchemist Trio"
          title="Mindset, Vision, Automation"
          description={
            <>
              The Suruchi Synergia method infuses psychology, cinematic design,
              and ruthless automation to awaken underdog brands. Every ritual is
              tuned for Maapreneurs who crave impact without sacrificing warmth.
            </>
          }
        />

        <div className="grid three">
          <LuxCard title="Mindset: Psychology" eyebrow="Inner Quantum">
            <ul style={{ paddingLeft: "1.25rem", margin: 0 }}>
              <li>
                Archetype calibration for Maa-centric empathy and luxe authority.
              </li>
              <li>
                Daily mindset reframes to keep founders anchored in visionary
                confidence.
              </li>
              <li>
                Rituals that transform self-doubt into magnetic storytelling.
              </li>
            </ul>
          </LuxCard>
          <LuxCard title="Vision: Design" eyebrow="Visual Spellcraft">
            <ul style={{ paddingLeft: "1.25rem", margin: 0 }}>
              <li>8K noir luxury palettes that feel tactile and cinematic.</li>
              <li>
                Hinglish copy overlays blending Maa ki awaaz with premium polish.
              </li>
              <li>
                Hyper-detailed mockups sculpted using Lova Art & Pomelli AI.
              </li>
            </ul>
          </LuxCard>
          <LuxCard title="Automation: n8n + Publer" eyebrow="Flow State">
            <ul style={{ paddingLeft: "1.25rem", margin: 0 }}>
              <li>
                Gem-studded automation flows that ship captions, creatives, and
                reels in minutes.
              </li>
              <li>
                Publer orchestration ensures omnichannel cadence without burnout.
              </li>
              <li>
                Insight dashboards spotlight what resonates with Maa communities.
              </li>
            </ul>
          </LuxCard>
        </div>
      </section>

      <section id="signature-series">
        <SectionHeading
          eyebrow="Signature Series"
          title="Luxury Branding For ₹0 Budget"
          description={
            <>
              Bootstrapped does not mean basic. Suruchi Synergia crafts premium
              brand universes using agile AI tooling, grassroots storytelling,
              and Maa-approved messaging that converts without paid burn.
            </>
          }
        />

        <div className="grid two">
          <LuxCard title="Essence Capsule">
            <p>
              Curate your aura across Instagram, WhatsApp, LinkedIn, and D2C
              storefronts with a cohesive visual language anchored in noir
              luxury.
            </p>
            <p>
              Each deliverable is optimised for clarity, compassion, and cinematic
              flair—perfect for founders balancing family and bold ambition.
            </p>
            <p style={{ fontStyle: "italic", opacity: 0.7 }}>
              “Branding sirf photo nahi, ek Ehsaas hai.”
            </p>
          </LuxCard>
          <LuxCard title="Resilience Narrative" eyebrow="Personal Story">
            <p>
              Suruchi&apos;s journey from devoted housewife to tech founder
              informs every playbook. Expect empathetic guidance, systems that
              honour your bandwidth, and community rituals that feel like home.
            </p>
            <p>
              Every strategy is tested in the crucible of Maa life—streamlined,
              soulful, and automation-powered.
            </p>
          </LuxCard>
        </div>
      </section>

      <section id="automation">
        <SectionHeading
          eyebrow="Automation Logic v1.0"
          title="Plug In Your Niche — Emerge Cinematic"
          description={
            <>
              Enter your business niche and witness how the Suruchi Synergia
              engine transmutes it into a multi-platform brand experience.
            </>
          }
        />

        <div
          className="lux-card"
          style={{ marginBottom: "3rem", display: "grid", gap: "1.5rem" }}
        >
          <label
            htmlFor="niche"
            style={{
              fontSize: "0.85rem",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              opacity: 0.7
            }}
          >
            Trigger Input — Business Niche
          </label>
          <input
            id="niche"
            value={niche}
            onChange={(event) => setNiche(event.target.value)}
            placeholder="e.g., Organic Honey"
            style={{
              background: "rgba(5,5,5,0.6)",
              border: "1px solid rgba(201,154,46,0.35)",
              borderRadius: "14px",
              padding: "0.95rem 1.2rem",
              color: "var(--color-marble)",
              fontSize: "1rem",
              letterSpacing: "0.04em",
              outline: "none",
              boxShadow: "0 12px 30px rgba(0,0,0,0.25)"
            }}
          />
          {nicheInsights ? (
            <div className="grid three" style={{ marginTop: "1rem" }}>
              <div>
                <span className="badge">Mindset</span>
                <p style={{ marginTop: "1rem" }}>{nicheInsights.mindset}</p>
              </div>
              <div>
                <span className="badge">Vision</span>
                <p style={{ marginTop: "1rem" }}>{nicheInsights.vision}</p>
              </div>
              <div>
                <span className="badge">Automation</span>
                <p style={{ marginTop: "1rem" }}>{nicheInsights.automation}</p>
              </div>
            </div>
          ) : null}
        </div>

        <div className="grid two">
          {automationSequence.map((item, index) => (
            <LuxCard
              key={item.step}
              title={`${index + 1}. ${item.step}`}
              eyebrow={item.focus}
              footer={
                index === 0 ? "Powered by Gemini AI" : index === 1
                  ? "Rendered via Lova Art & Pomelli"
                  : index === 2
                    ? "Motion conjured with Flow AI"
                    : "Scheduled through Publer"
              }
            >
              <p>{item.detail}</p>
            </LuxCard>
          ))}
        </div>
      </section>

      <section id="keywords">
        <SectionHeading
          eyebrow="Auto-response Keywords"
          title="Tap A Keyword, Trigger A Ritual"
          description="Your audience receives instant magic the moment they DM specific words. Each response unlocks a guided micro-experience."
        />

        <div className="auto-respond-grid">
          {autoResponseKeywords.map((item) => (
            <div key={item.keyword} className="auto-respond-card">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "1rem",
                  flexWrap: "wrap"
                }}
              >
                <span
                  style={{
                    fontSize: "2rem",
                    fontFamily: "var(--font-playfair)",
                    letterSpacing: "0.14em"
                  }}
                >
                  {item.keyword}
                </span>
                <span className="badge">{item.vibe}</span>
              </div>
              <p style={{ margin: 0, fontWeight: 600, opacity: 0.8 }}>
                Auto Reply: {item.response}
              </p>
              <p style={{ margin: 0 }}>{item.copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="assets">
        <SectionHeading
          eyebrow="Signature Assets"
          title="The Suruchi Synergia Experience"
          description="From emotive sign-offs to high-gloss sticker packs, every touchpoint is crafted to leave a lingering Ehsaas."
        />

        <div className="grid three">
          <LuxCard title="Emotive Sign-off" eyebrow="❤️🔱✨">
            <p>
              Every communication ends with a triad that whispers love, royal
              guardianship, and luminous transformation. It acknowledges the Maa
              heart, honours her crown, and sparks alchemical wonder.
            </p>
          </LuxCard>
          <LuxCard title="Sticker Pack Logic" eyebrow="3D Die-cut">
            <p>
              High-gloss, white-border stickers inspired by vintage couture tags.
              Designed for WhatsApp storytelling, product packaging, and event
              swag that feels premium yet personal.
            </p>
          </LuxCard>
          <LuxCard title="The Maa Mantra" eyebrow="Motto">
            <p>
              “Branding sirf photo nahi, ek Ehsaas hai.” This is our north star,
              reminding every collaborator that technology must amplify emotion,
              not replace it.
            </p>
          </LuxCard>
        </div>
      </section>

      <section>
        <div className="lux-card" style={{ textAlign: "center" }}>
          <span className="badge">Founder Circle Invitation</span>
          <h2 style={{ marginTop: "1.5rem" }}>
            Step Into The Suruchi Synergia Lab
          </h2>
          <p style={{ margin: "1.5rem auto", maxWidth: "62ch" }}>
            Join a curated circle of Indian Maapreneurs ready to scale impact
            with cinematic branding, empathetic funnels, and automation that
            respects family rhythms. Your brand becomes an alchemical experience.
          </p>
          <a className="button-prime" href="#automation">
            Start Your Brand Audit ✨
          </a>
        </div>
      </section>

      <footer className="footer">
        <p>
          Suruchi Synergia © {new Date().getFullYear()} · Crafted in Hinglish
          empathy · Operated by Suruchi Sharma – The AI Alchemist.
        </p>
      </footer>
    </main>
  );
}
