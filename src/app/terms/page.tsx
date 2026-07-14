import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <div className="pt-[var(--header-height)]">
      <section className="section-padding">
        <div className="container-custom max-w-3xl prose-custom">
          <h1 className="font-heading text-4xl font-bold text-foreground mb-8">Terms of Service</h1>
          <p className="text-sm text-muted mb-6">Last updated: January 1, 2025</p>

          <h2>1. Acceptance of Terms</h2>
          <p>By accessing or using the Clinica website and services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.</p>

          <h2>2. Medical Disclaimer</h2>
          <p>The information provided on this website is for general informational purposes only and does not constitute medical advice. Always seek the advice of your physician or other qualified health provider with any questions regarding a medical condition.</p>

          <h2>3. Appointment Policy</h2>
          <p>Appointments can be booked online, by phone, or in person. Cancellations should be made at least 2 hours before the scheduled time. Clinica reserves the right to reschedule appointments based on doctor availability or emergencies.</p>

          <h2>4. Payment Terms</h2>
          <p>Payment is due at the time of service unless covered by an approved insurance plan. We accept cash, cards, UPI, and net banking. Refunds for cancelled services are processed within 7-10 business days.</p>

          <h2>5. Patient Responsibilities</h2>
          <p>Patients are responsible for providing accurate medical history, following prescribed treatment plans, attending scheduled appointments, and treating staff and other patients with respect.</p>

          <h2>6. Limitation of Liability</h2>
          <p>Clinica and its staff provide healthcare services to the best of their professional abilities. While we strive for the best outcomes, we cannot guarantee specific results. Clinica shall not be liable for any indirect, incidental, or consequential damages.</p>

          <h2>7. Intellectual Property</h2>
          <p>All content on this website, including text, images, logos, and designs, is the property of Clinica Healthcare and is protected by copyright laws. Unauthorized use is prohibited.</p>

          <h2>8. Changes to Terms</h2>
          <p>Clinica reserves the right to modify these terms at any time. Continued use of our services after changes constitutes acceptance of the modified terms.</p>

          <h2>9. Contact</h2>
          <p>For questions about these terms, contact us at legal@clinica.health or call +91-98765-43210.</p>
        </div>
      </section>
    </div>
  );
}
