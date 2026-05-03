import Image from "next/image";
import Link from "next/link";
import { GALLERY_IMAGES } from "@/lib/constants";

export default function GalleryTeaser() {
  const [a, b, c, d] = GALLERY_IMAGES;

  return (
    <section
      style={{
        background: "var(--charcoal)",
        padding: "var(--sec-y) 0",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          maxWidth: "var(--max-width)",
          margin: "0 auto",
          padding: "0 var(--sec-x)",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: "48px",
            flexWrap: "wrap",
            gap: "20px",
          }}
        >
          <div>
            <div className="ornament" data-reveal>
              Our Work
            </div>
            <h2
              data-reveal
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-h1)",
                fontWeight: 300,
                color: "var(--ivory)",
              }}
            >
              Celebrations that
              <br />
              <em style={{ color: "var(--gold)", fontStyle: "italic" }}>
                live forever.
              </em>
            </h2>
          </div>
          <Link href="/gallery" data-reveal="right" className="btn-ghost">
            View Full Gallery
          </Link>
        </div>

        {/* Asymmetric 4-image grid */}
        <div
          data-reveal="scale"
          style={{
            display: "grid",
            gridTemplateColumns: "5fr 3fr",
            gridTemplateRows: "auto auto",
            gap: "16px",
          }}
        >
          {/* Large left */}
          <div
            style={{
              gridRow: "1 / 3",
              position: "relative",
              borderRadius: "var(--radius-md)",
              overflow: "hidden",
              minHeight: "520px",
            }}
          >
            <Image
              src={a.imageUrl}
              alt={a.imageAlt}
              fill
              sizes="60vw"
              style={{
                objectFit: "cover",
                transition: "transform 0.7s var(--ease-gold)",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLImageElement).style.transform =
                  "scale(1.04)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLImageElement).style.transform =
                  "scale(1)")
              }
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to top, rgba(13,8,2,0.7) 0%, transparent 50%)",
              }}
            />
            <div style={{ position: "absolute", bottom: "24px", left: "24px" }}>
              <span className="pill pill-gold">{a.category}</span>
              <p
                style={{
                  fontSize: "13px",
                  color: "var(--ivory)",
                  marginTop: "8px",
                }}
              >
                {a.caption}
              </p>
            </div>
          </div>

          {/* Top right */}
          {[b, c].map((img) => (
            <div
              key={img.id}
              style={{
                position: "relative",
                borderRadius: "var(--radius-md)",
                overflow: "hidden",
                minHeight: "250px",
              }}
            >
              <Image
                src={img.imageUrl}
                alt={img.imageAlt}
                fill
                sizes="35vw"
                style={{
                  objectFit: "cover",
                  transition: "transform 0.7s var(--ease-gold)",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLImageElement).style.transform =
                    "scale(1.05)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLImageElement).style.transform =
                    "scale(1)")
                }
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to top, rgba(13,8,2,0.65) 0%, transparent 55%)",
                }}
              />
              <div
                style={{ position: "absolute", bottom: "16px", left: "16px" }}
              >
                <span className="pill pill-gold" style={{ fontSize: "8px" }}>
                  {img.category}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom wide image */}
        <div
          data-reveal
          style={{
            position: "relative",
            marginTop: "16px",
            borderRadius: "var(--radius-md)",
            overflow: "hidden",
            height: "240px",
          }}
        >
          <Image
            src={d.imageUrl}
            alt={d.imageAlt}
            fill
            sizes="100vw"
            style={{ objectFit: "cover", objectPosition: "center 60%" }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(13,8,2,0.45)",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Link href="/gallery" className="btn-primary">
              Explore the Gallery
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
