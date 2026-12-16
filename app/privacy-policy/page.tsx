import { LegalLayout } from "@/components/legal-layout"
import { Metadata } from "next"
import { ADDRESS, LEGAL_NAME, SUPPORT_EMAIL, WHATSAPP_DISPLAY, WHATSAPP_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: "Privacy Policy - Textile Trade",
  description: "Learn how Textile Trade collects, uses, and protects your personal information.",
}

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout title="Privacy Policy" updated="Last updated: December 16, 2026">

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">1. Introduction</h2>
              <p className="text-muted-foreground mb-4">
                Welcome to Textile Trade. Textile Trade is a free B2B mobile app (Android and iOS) for India&apos;s textile trade, run by {LEGAL_NAME}, {ADDRESS.join(", ")} (&quot;Textile Trade&quot;, &quot;we&quot;, &quot;us&quot;).
                We respect your privacy and are committed to protecting your personal data.
                This privacy policy explains how we collect, use, share, and safeguard your information when you use our mobile application, our website and our services, in line with the Digital Personal Data Protection Act, 2023 and the Information Technology Act, 2000 and the rules made under it.
              </p>
              <p className="text-muted-foreground mb-4">
                Textile Trade does not hold payments or goods and does not take part in negotiations. Buyers and sellers deal between themselves in chat. We therefore do not collect payment card or bank details for any deal.
              </p>
              <p className="text-muted-foreground">
                By using Textile Trade, you agree to the collection and use of information in accordance with this policy.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">2. Information We Collect</h2>
              <h3 className="text-xl font-medium text-foreground mb-3">2.1 Account and Business Information</h3>
              <p className="text-muted-foreground mb-4">When you register and set up your business profile, we may collect:</p>
              <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                <li>Full name and business name</li>
                <li>Mobile number (used to log in with a one-time code) and, if you provide it, email address</li>
                <li>Business type, the categories and subcategories you work in, and the city or business address you add</li>
                <li>Your 15-digit GSTIN, if you enter it to get the Verified badge</li>
                <li>Profile picture and business logo</li>
              </ul>

              <h3 className="text-xl font-medium text-foreground mb-3">2.2 Content You Post, Upload and Send</h3>
              <p className="text-muted-foreground mb-4">When you use the app, we collect and store the content you choose to post or send, including:</p>
              <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                <li>Feed posts such as new products, surplus stock and introductions</li>
                <li>Catalogues, product photos and designs that you upload to your profile or share in chats and groups</li>
                <li>Messages in personal chats, group chats and broadcasts, including images, PDFs and voice notes</li>
                <li>Connections you make with other businesses and groups you join</li>
              </ul>
              <p className="text-muted-foreground mb-4">
                To let you attach photos, files or voice notes, the app asks for your permission to use your camera, photos, files or microphone. You can refuse or withdraw a permission in your phone settings; the features that need it will then not work.
              </p>

              <h3 className="text-xl font-medium text-foreground mb-3">2.3 Usage and Device Data</h3>
              <p className="text-muted-foreground mb-4">We automatically collect certain information when you use our app:</p>
              <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                <li>Device information (model, operating system, unique identifiers)</li>
                <li>Log data (access times, screens viewed, app crashes)</li>
                <li>Usage patterns and preferences, such as your language setting (English, Hindi or Gujarati)</li>
              </ul>

              <h3 className="text-xl font-medium text-foreground mb-3">2.4 Website</h3>
              <p className="text-muted-foreground">
                Our website uses Vercel Web Analytics to count visits and page views. Our contact form opens your own email app with the message you typed; we receive it only when you send it.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">3. How We Use Your Information</h2>
              <p className="text-muted-foreground mb-4">We use the collected information for:</p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Creating your account, logging you in and providing and maintaining our services</li>
                <li>Showing your profile, feed posts and catalogues, and letting you connect and chat with other businesses</li>
                <li>Validating your GSTIN and showing the Verified badge on your profile</li>
                <li>Hosting, storing and displaying the content you upload, as described in section 5</li>
                <li>Sending service messages and notifications about your account and activity</li>
                <li>Sending promotional communications (with your consent)</li>
                <li>Improving our app and developing new features</li>
                <li>Detecting and preventing fraud, abuse and infringing content</li>
                <li>Complying with legal obligations</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">4. Information Sharing</h2>
              <p className="text-muted-foreground mb-4">We may share your information with:</p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li><strong>Other Users:</strong> Your business profile (for example business name, type, categories, city and Verified badge) and your feed posts are visible to other users for trading purposes. Your contact details, such as your phone number, are shared only when both parties connect or choose to deal.</li>
                <li><strong>Share Links:</strong> If a link to your business profile or to a group is shared, anyone who opens the link can see the basic details shown on that page: for a business, its name, the owner&apos;s name, picture, business type and location; for a group, its name, picture and number of members.</li>
                <li><strong>Service Providers:</strong> Third parties who help us operate our platform (such as cloud hosting and storage, one-time-code message delivery, analytics and crash reporting), who may use your data only to provide those services to us</li>
                <li><strong>Legal Requirements:</strong> When required by law, a court or a government authority, or to protect our rights and the safety of users</li>
                <li><strong>Business Transfers:</strong> In connection with mergers, acquisitions, or asset sales</li>
              </ul>
              <p className="text-muted-foreground mt-4">
                We do not sell your personal information to third parties for marketing purposes.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">5. Catalogues, Photos and Other Content You Upload</h2>
              <p className="text-muted-foreground mb-4">
                Catalogues, product photos, designs and other files you upload are visible to the other users you share them with:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                <li>Content on your profile can be seen by users who can view your profile</li>
                <li>Content you post in the feed can be seen by users who can view the feed</li>
                <li>Content you send in a personal chat can be seen by the other person in that chat</li>
                <li>Content you send in a group or broadcast can be seen by the members of that group or the recipients of that broadcast</li>
              </ul>
              <p className="text-muted-foreground mb-4">
                Other users may save, download or forward what you share with them, and we cannot control or recall copies stored on their devices or outside the app. Share only what you are comfortable with that audience seeing, and do not upload personal data of other people without their permission.
              </p>
              <p className="text-muted-foreground">
                If you delete a piece of content or your account, we remove it from the app as described in our Data Deletion Policy.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">6. Data Security</h2>
              <p className="text-muted-foreground">
                We implement reasonable technical and organizational security safeguards to protect your personal information, such as encrypted connections, access controls and secure servers. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security. If a personal data breach affects you, we will inform you and the authorities as required by law.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">7. Data Retention</h2>
              <p className="text-muted-foreground">
                We retain your personal information for as long as your account is active or as needed to provide you services. When you delete your account we erase your personal data unless the law requires us to keep it, as explained in our Data Deletion Policy. We may retain certain information as required by law or for legitimate purposes, such as resolving disputes, preventing fraud and enforcing our agreements.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">8. Your Rights</h2>
              <p className="text-muted-foreground mb-4">Under the Digital Personal Data Protection Act, 2023 you have the right to:</p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Get a summary of the personal data we process about you and how we process it</li>
                <li>Correct, complete or update inaccurate or incomplete information</li>
                <li>Ask us to erase your personal data and delete your account</li>
                <li>Withdraw your consent at any time</li>
                <li>Get your grievance redressed, as described in section 12</li>
                <li>Nominate another person to exercise your rights if you die or become unable to do so</li>
              </ul>
              <p className="text-muted-foreground mt-4">
                To exercise these rights, please contact us at{" "}
                <a href={`mailto:${SUPPORT_EMAIL}`} className="text-primary hover:underline">{SUPPORT_EMAIL}</a> or on WhatsApp at{" "}
                <a href={WHATSAPP_URL} className="text-primary hover:underline">{WHATSAPP_DISPLAY}</a>. If you are not satisfied with our response, you may complain to the Data Protection Board of India.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">9. Children&apos;s Privacy</h2>
              <p className="text-muted-foreground">
                Textile Trade is a business app and is not intended for users under 18 years of age. We do not knowingly collect personal information from children. If we discover that we have collected information from a child, we will delete it.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">10. Third-Party Links</h2>
              <p className="text-muted-foreground">
                Our app may contain links to third-party websites or services. We are not responsible for the privacy practices of these external sites. We encourage you to read the privacy policies of any third-party services you access.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">11. Changes to This Policy</h2>
              <p className="text-muted-foreground">
                We may update this privacy policy from time to time. We will notify you of any material changes in the app or by posting the new policy on this page and updating the &quot;Last updated&quot; date. We encourage you to review this policy periodically.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">12. Grievance Officer and Contact Us</h2>
              <p className="text-muted-foreground mb-4">
                If you have any questions about this Privacy Policy, or a complaint about how your personal data is handled, please contact our Grievance Officer. We acknowledge complaints within 24 hours and aim to resolve them within 15 days.
              </p>
              {/* TODO(owner): LEGAL PLACEHOLDER. Name the Grievance Officer here (full name, as required by the IT Rules 2021, rule 3(2), and the DPDP Act 2023 contact requirement). No name has been supplied; do not publish a guess. */}
              <ul className="list-none text-muted-foreground space-y-2">
                <li><strong>Grievance Officer:</strong> Grievance Officer, {LEGAL_NAME}</li>
                <li><strong>Email:</strong> <a href={`mailto:${SUPPORT_EMAIL}`} className="text-primary hover:underline">{SUPPORT_EMAIL}</a></li>
                <li><strong>WhatsApp:</strong> <a href={WHATSAPP_URL} className="text-primary hover:underline">{WHATSAPP_DISPLAY}</a></li>
                <li><strong>Address:</strong> {LEGAL_NAME}, {ADDRESS.join(", ")}</li>
              </ul>
            </section>
          </div>
    </LegalLayout>
  )
}
