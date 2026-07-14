import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <div className="pt-[var(--header-height)]">
      <section className="section-padding">
        <div className="container-custom max-w-3xl prose-custom">
          <h1 className="font-heading text-4xl font-bold text-foreground mb-8">Privacy Policy</h1>
          <p className="text-sm text-muted mb-6">Last updated: January 1, 2025</p>

          <h2>1. Information We Collect</h2>
          <p>At Clinica, we collect personal information that you provide directly to us, including your name, contact information, medical history, insurance details, and payment information when you use our services or interact with our website.</p>

          <h2>2. How We Use Your Information</h2>
          <p>We use the information we collect to provide, maintain, and improve our healthcare services, process appointments and payments, communicate with you about your care, and comply with legal obligations.</p>

          <h2>3. Information Sharing</h2>
          <p>We do not sell your personal information. We may share your information with healthcare providers involved in your treatment, insurance companies for claims processing, and as required by law or legal proceedings.</p>

          <h2>4. Data Security</h2>
          <p>We implement appropriate technical and organizational measures to protect your personal information, including encryption, access controls, and secure data storage in compliance with healthcare data protection standards.</p>

          <h2>5. Your Rights</h2>
          <p>You have the right to access, correct, or delete your personal information. You may also request a copy of your medical records or restrict certain uses of your data. Contact our privacy officer for any data-related requests.</p>

          <h2>6. Cookies and Tracking</h2>
          <p>Our website uses essential cookies for functionality and optional analytics cookies to improve our services. You can manage your cookie preferences through your browser settings.</p>

          <h2>7. Changes to This Policy</h2>
          <p>We may update this privacy policy from time to time. We will notify you of any material changes by posting the new policy on our website and updating the &quot;Last updated&quot; date.</p>

          <h2>8. Contact Us</h2>
          <p>If you have questions about this privacy policy or our data practices, please contact our Privacy Officer at privacy@clinica.health or call +91-98765-43210.</p>
        </div>
      </section>
    </div>
  );
}
