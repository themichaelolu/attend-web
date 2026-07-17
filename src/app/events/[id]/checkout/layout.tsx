import { OfflineBanner } from "@/components/ui/OfflineBanner";

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col" style={{ background: "var(--bg)" }}>
      <OfflineBanner />
      {children}
    </div>
  );
}
