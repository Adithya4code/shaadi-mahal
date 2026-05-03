"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { enquirySchema, type EnquirySchema } from "@/lib/enquirySchema";
import { cn } from "@/lib/utils"; // Ensure this import exists

const PACKAGES = ["Essential", "Classic", "Premium", "Not sure yet"] as const;

interface Props {
  source?: string;
  onSuccess?: () => void;
  compact?: boolean;
}

export default function EnquiryForm({
  source = "",
  onSuccess,
  compact = false,
}: Props) {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch, // Added watch to track form state changes
  } = useForm<EnquirySchema>({
    resolver: zodResolver(enquirySchema),
    defaultValues: { package: "Not sure yet", source },
  });

  // Watch the package field so the UI re-renders when a radio is selected
  const selectedPackage = watch("package");

  const onSubmit = async (data: EnquirySchema) => {
    setStatus("loading");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      reset();
      onSuccess?.();
    } catch {
      setStatus("error");
    }
  };

  const field = (
    label: string,
    error?: string,
    children: React.ReactNode = null,
  ) => (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
      <label
        style={{
          fontSize: "10px",
          letterSpacing: "2px",
          textTransform: "uppercase",
          color: "rgba(201,151,58,0.8)",
          fontFamily: "var(--font-body)",
        }}
      >
        {label}
      </label>
      {children}
      {error && (
        <span style={{ fontSize: "11px", color: "#e87070" }}>{error}</span>
      )}
    </div>
  );

  if (status === "success")
    return (
      <div
        style={{ textAlign: "center", padding: compact ? "32px 0" : "64px 0" }}
      >
        <div style={{ fontSize: "32px", marginBottom: "16px" }}>◆</div>
        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "28px",
            fontWeight: 300,
            color: "var(--gold-light)",
            marginBottom: "12px",
          }}
        >
          We've received your story.
        </h3>
        <p
          style={{
            fontSize: "var(--text-small)",
            color: "var(--text-dim)",
            maxWidth: "320px",
            margin: "0 auto",
          }}
        >
          Our team will call you within 24 hours to begin crafting your
          celebration.
        </p>
      </div>
    );

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: compact ? "16px" : "20px",
      }}
    >
      <input type="hidden" {...register("source")} />

      {/* Row 1 — Names */}
      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}
      >
        {field(
          "Your Name *",
          errors.name?.message,
          <input
            className="input-base"
            placeholder="Priya"
            {...register("name")}
          />,
        )}
        {field(
          "Partner's Name",
          errors.partnerName?.message,
          <input
            className="input-base"
            placeholder="Arjun"
            {...register("partnerName")}
          />,
        )}
      </div>

      {/* Row 2 — Phone + Date */}
      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}
      >
        {field(
          "Mobile Number *",
          errors.phone?.message,
          <input
            className="input-base"
            placeholder="98765 43210"
            maxLength={10}
            {...register("phone")}
          />,
        )}
        {field(
          "Wedding Date",
          errors.weddingDate?.message,
          <input
            className="input-base"
            type="date"
            {...register("weddingDate")}
            style={{ colorScheme: "dark" }}
          />,
        )}
      </div>

      {/* Package */}
      {field(
        "Package Interest *",
        errors.package?.message,
        <div
          className="grid gap-2"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "8px",
          }}
        >
          {PACKAGES.map((pkg) => {
            const { ref, ...rest } = register("package");
            const isActive = selectedPackage === pkg; // Check if this option is selected

            return (
              <label
                key={pkg}
                style={{ position: "relative", cursor: "pointer" }}
              >
                <input
                  type="radio"
                  value={pkg}
                  ref={ref}
                  {...rest}
                  style={{ position: "absolute", opacity: 0 }}
                />
                <div
                  className={cn(
                    "transition-all duration-200 text-center select-none",
                    isActive
                      ? "bg-[var(--gold)] text-[var(--off-black)] border-[var(--gold)] shadow-lg scale-[1.02]"
                      : "border-[var(--border)] text-[var(--text-dim)] hover:border-[var(--gold)]",
                  )}
                  style={{
                    padding: "10px 6px",
                    borderRadius: "var(--radius-sm)",
                    borderWidth: "1px",
                    borderStyle: "solid",
                    fontSize: "9px",
                    letterSpacing: "1.5px",
                    textTransform: "uppercase",
                    fontFamily: "var(--font-body)",
                  }}
                >
                  {pkg}
                </div>
              </label>
            );
          })}
        </div>,
      )}

      {/* Message */}
      {!compact &&
        field(
          "Your Vision (optional)",
          errors.message?.message,
          <textarea
            className="input-base"
            rows={3}
            placeholder="Tell us about your dream wedding..."
            style={{ resize: "vertical" }}
            {...register("message")}
          />,
        )}

      {status === "error" && (
        <p style={{ fontSize: "12px", color: "#e87070", textAlign: "center" }}>
          Something went wrong. Please try WhatsApp or call us directly.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn-primary"
        style={{
          width: "100%",
          justifyContent: "center",
          opacity: status === "loading" ? 0.6 : 1,
        }}
      >
        {status === "loading" ? "Sending…" : "Send Enquiry ◆"}
      </button>
    </form>
  );
}
