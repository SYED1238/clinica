import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="pt-[var(--header-height)] min-h-[80vh] flex items-center justify-center">
      <div className="container-custom text-center max-w-lg">
        <div className="text-8xl mb-6 opacity-30">🏥</div>
        <h1 className="font-heading text-5xl font-bold text-foreground mb-3">404</h1>
        <h2 className="font-heading text-2xl font-bold text-foreground mb-4">Page Not Found</h2>
        <p className="text-muted leading-relaxed mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Let us help you find what you need.
        </p>
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          <Button href="/" size="lg">Back to Home</Button>
          <Button href="/appointment" variant="outline" size="lg">Book Appointment</Button>
          <Button href="/contact" variant="ghost" size="lg">Contact Us</Button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "Services", href: "/services", icon: "🩺" },
            { label: "Doctors", href: "/doctors", icon: "👨‍⚕️" },
            { label: "Health Packages", href: "/health-packages", icon: "📋" },
            { label: "Emergency", href: "/emergency", icon: "🚨" },
          ].map((link) => (
            <Link key={link.label} href={link.href} className="card-base card-interactive flex flex-col text-center !p-3">
              <span className="text-xl block mb-1" aria-hidden="true">{link.icon}</span>
              <span className="text-xs font-medium text-foreground">{link.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
