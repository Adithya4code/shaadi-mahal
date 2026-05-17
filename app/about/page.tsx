"use client";
import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useEnquiryModal } from "@/context/EnquiryModalContext";
import { TEAM, MILESTONES, STATS } from "@/lib/constants";
import { IMAGES } from "@/lib/images";

export default function AboutPage() {
  useScrollReveal();
  const { open } = useEnquiryModal();

  return (
    <>
      <section
        style={{
          position: "relative",
          minHeight: "70vh",
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
          background: "var(--bg-hero)",
        }}
      >
        <div style={{ position: "absolute", inset: 0 }}>
          <Image
            src={IMAGES.HERO_COUPLE}
            alt="Couple at their Shaadi Mahal wedding"
            fill
            sizes="100vw"
            style={{
              objectFit: "cover",
              objectPosition: "center 30%",
              opacity: 0.3,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to right, var(--bg-hero) 40%, transparent 100%)",
            }}
          />
        </div>
        <div
          style={{
            position: "relative",
            zIndex: 1,
            maxWidth: "var(--max-width)",
            margin: "0 auto",
            padding: "calc(var(--sec-y)*1.2) var(--sec-x)",
          }}
        >
          <div className="ornament" data-reveal>
            Our Story
          </div>
          <h1
            data-reveal
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-h1)",
              fontWeight: 300,
              lineHeight: 1.06,
              maxWidth: "640px",
              marginBottom: "24px",
            }}
          >
            Twelve years of turning
            <br />
            <em style={{ color: "var(--gold)", fontStyle: "italic" }}>
              love into legend.
            </em>
          </h1>
          <p
            data-reveal
            style={{
              fontSize: "var(--text-small)",
              color: "var(--text-dim)",
              maxWidth: "480px",
              lineHeight: 1.85,
              marginBottom: "36px",
            }}
          >
            Shaadi Mahal was founded on a single belief — that every wedding
            deserves to feel like the most beautiful day in the history of your
            family.
          </p>
          <button
            data-reveal
            onClick={() => open("About Hero")}
            className="btn-primary"
            style={{ padding: "16px 36px" }}
          >
            Begin Your Story
          </button>
        </div>
      </section>

      <div
        style={{
          background: "var(--burgundy)",
          borderTop: "1px solid var(--border)",
          borderBottom: "1px solid var(--border)",
          padding: "36px var(--sec-x)",
        }}
      >
        <div
          data-reveal-stagger
          style={{
            maxWidth: "var(--max-width)",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
            gap: "24px",
            textAlign: "center",
          }}
        >
          {STATS.map((s) => (
            <div key={s.label}>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(32px,4vw,52px)",
                  fontWeight: 300,
                  color: "var(--gold)",
                  lineHeight: 1,
                }}
              >
                {s.value}
                {s.suffix}
              </div>
              <div
                style={{
                  fontSize: "var(--text-caption)",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  color: "rgba(232,197,176,0.7)",
                  marginTop: "6px",
                  fontFamily: "var(--font-body)",
                }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <section
        style={{
          background: "var(--bg-body)",
          padding: "var(--sec-y) var(--sec-x)",
        }}
      >
        <div
          style={{
            maxWidth: "var(--max-width)",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "80px",
            alignItems: "center",
          }}
        >
          <div>
            <div className="ornament" data-reveal>
              Philosophy
            </div>
            <h2
              data-reveal
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-h2)",
                fontWeight: 300,
                marginBottom: "24px",
                lineHeight: 1.1,
              }}
            >
              We don't plan events.
              <br />
              <em style={{ color: "var(--gold)", fontStyle: "italic" }}>
                We craft memories.
              </em>
            </h2>
            <p
              data-reveal
              style={{
                fontSize: "var(--text-small)",
                color: "var(--text-dim)",
                lineHeight: 1.9,
                marginBottom: "20px",
              }}
            >
              Most wedding companies manage logistics. We obsess over meaning.
              The way the light falls through the marigolds at 6pm. The
              expression on a mother's face when she sees the mandap for the
              first time.
            </p>
            <p
              data-reveal
              style={{
                fontSize: "var(--text-small)",
                color: "var(--text-dim)",
                lineHeight: 1.9,
                marginBottom: "20px",
              }}
            >
              Our team of planners, floral directors, lighting designers and
              day-of coordinators work as a single unit — guided by one
              standard: if it isn't extraordinary, we redesign it.
            </p>
            <p
              data-reveal
              style={{
                fontSize: "var(--text-small)",
                color: "var(--text-dim)",
                lineHeight: 1.9,
              }}
            >
              We're based in Indiranagar, Bangalore — but our weddings have
              taken us across Karnataka, Kerala, Goa, and beyond.
            </p>
          </div>
          <div data-reveal="right" style={{ position: "relative" }}>
            <div
              style={{
                borderRadius: "var(--radius-lg)",
                overflow: "hidden",
                aspectRatio: "3/4",
                border: "1px solid var(--border)",
              }}
            >
              <Image
                src={IMAGES.SVC_FLORAL_ARCH}
                alt="Floral arch"
                fill
                sizes="50vw"
                style={{ objectFit: "cover" }}
              />
            </div>
            <div
              style={{
                position: "absolute",
                bottom: "-24px",
                left: "-24px",
                width: "120px",
                height: "120px",
                border: "1px solid var(--gold)",
                borderRadius: "var(--radius-md)",
                zIndex: -1,
              }}
            />
          </div>
        </div>
      </section>

      <section
        style={{
          background: "var(--bg-section)",
          padding: "var(--sec-y) var(--sec-x)",
        }}
      >
        <div style={{ maxWidth: "var(--max-width)", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "64px" }}>
            <div
              className="ornament"
              data-reveal
              style={{ justifyContent: "center" }}
            >
              Our Journey
            </div>
            <h2
              data-reveal
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-h2)",
                fontWeight: 300,
              }}
            >
              Twelve years of milestones
            </h2>
          </div>
          <div
            style={{
              position: "relative",
              maxWidth: "720px",
              margin: "0 auto",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: "72px",
                top: 0,
                bottom: 0,
                width: "1px",
                background:
                  "linear-gradient(to bottom, transparent, var(--gold), transparent)",
              }}
            />
            {MILESTONES.map((m, i) => (
              <div
                key={m.year}
                data-reveal
                style={{
                  display: "flex",
                  gap: "40px",
                  alignItems: "flex-start",
                  marginBottom: i < MILESTONES.length - 1 ? "52px" : 0,
                }}
              >
                <div
                  style={{ flexShrink: 0, width: "72px", textAlign: "right" }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "20px",
                      fontWeight: 300,
                      color: "var(--gold)",
                    }}
                  >
                    {m.year}
                  </span>
                </div>
                <div
                  style={{
                    flexShrink: 0,
                    marginTop: "6px",
                    width: "10px",
                    height: "10px",
                    borderRadius: "50%",
                    background: "var(--gold)",
                    boxShadow: "var(--shadow-gold)",
                    position: "relative",
                    zIndex: 1,
                  }}
                />
                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "20px",
                      fontWeight: 300,
                      marginBottom: "6px",
                    }}
                  >
                    {m.title}
                  </div>
                  <p
                    style={{
                      fontSize: "var(--text-small)",
                      color: "var(--text-dim)",
                      lineHeight: 1.75,
                    }}
                  >
                    {m.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        style={{
          background: "var(--bg-body)",
          padding: "var(--sec-y) var(--sec-x)",
        }}
      >
        <div style={{ maxWidth: "var(--max-width)", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "64px" }}>
            <div
              className="ornament"
              data-reveal
              style={{ justifyContent: "center" }}
            >
              The People
            </div>
            <h2
              data-reveal
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-h2)",
                fontWeight: 300,
              }}
            >
              The team behind the magic
            </h2>
          </div>
          <div
            data-reveal-stagger
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4,1fr)",
              gap: "28px",
            }}
          >
            {TEAM.map((member) => (
              <div
                key={member.id}
                className="card-glass"
                style={{ borderRadius: "var(--radius-md)", overflow: "hidden" }}
              >
                <div style={{ position: "relative", aspectRatio: "3/4" }}>
                  <Image
                    src={member.imageUrl}
                    alt={member.name}
                    fill
                    sizes="25vw"
                    style={{ objectFit: "cover", objectPosition: "center top" }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(to top, var(--overlay-dark) 0%, transparent 55%)",
                    }}
                  />
                </div>
                <div style={{ padding: "20px" }}>
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "20px",
                      fontWeight: 300,
                      marginBottom: "4px",
                    }}
                  >
                    {member.name}
                  </div>
                  <div
                    style={{
                      fontSize: "var(--text-caption)",
                      letterSpacing: "2px",
                      textTransform: "uppercase",
                      color: "var(--gold)",
                      fontFamily: "var(--font-body)",
                      marginBottom: "12px",
                    }}
                  >
                    {member.role}
                  </div>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "var(--text-dim)",
                      lineHeight: 1.7,
                    }}
                  >
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        style={{
          background: "var(--burgundy)",
          borderTop: "1px solid var(--border)",
          padding: "80px var(--sec-x)",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: "560px", margin: "0 auto" }}>
          <h2
            data-reveal
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(32px,4vw,56px)",
              fontWeight: 300,
              color: "#FAF7F2",
              marginBottom: "16px",
            }}
          >
            Let's write your story.
          </h2>
          <p
            data-reveal
            style={{
              fontSize: "var(--text-small)",
              color: "rgba(232,197,176,0.85)",
              lineHeight: 1.8,
              marginBottom: "36px",
            }}
          >
            Every wedding begins with a conversation. Reach out and let's start
            yours.
          </p>
          <button
            data-reveal
            onClick={() => open("About CTA")}
            className="btn-primary"
            style={{ padding: "16px 44px" }}
          >
            Send an Enquiry
          </button>
        </div>
      </section>
      <style>{`@media(max-width:1024px){[style*="repeat(4,1fr)"]{grid-template-columns:repeat(2,1fr)!important}[style*="grid-template-columns: 1fr 1fr"]{grid-template-columns:1fr!important;gap:48px!important}}@media(max-width:640px){[style*="repeat(4,1fr)"]{grid-template-columns:1fr!important}}`}</style>
    </>
  );
}
