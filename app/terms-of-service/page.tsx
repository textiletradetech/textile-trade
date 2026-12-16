import { LegalLayout } from "@/components/legal-layout"
import { Metadata } from "next"
import { ADDRESS, LEGAL_NAME, SUPPORT_EMAIL, WHATSAPP_DISPLAY, WHATSAPP_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: "Terms of Service - Textile Trade",
  description: "Read the terms and conditions for using the Textile Trade platform and services.",
}

export default function TermsOfServicePage() {
  return (
    <LegalLayout title="Terms of Service" updated="Last updated: December 16, 2026">

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">1. Acceptance of Terms</h2>
              <p className="text-muted-foreground mb-4">
                Welcome to Textile Trade, a free B2B mobile app (Android and iOS) for India&apos;s textile trade, run by {LEGAL_NAME}, {ADDRESS.join(", ")}. By accessing or using our mobile application, website and services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
              </p>
              <p className="text-muted-foreground">
                These terms apply to all users of the platform, including buyers, sellers, and visitors.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">2. Description of Service</h2>
              <p className="text-muted-foreground mb-4">
                Textile Trade is a free platform that helps textile manufacturers, wholesalers, traders, retailers, agents and brokers find and talk to each other. Our services include:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                <li>Business profiles, with an optional Verified badge for businesses that enter a valid 15-digit GSTIN</li>
                <li>A feed where users post updates such as new products, surplus stock and introductions</li>
                <li>Connecting with other businesses</li>
                <li>Chat: personal chats, group chats and broadcasts, with images, PDFs and voice notes</li>
                <li>Uploading and sharing catalogues and product photos or designs on your profile, in chats and in groups</li>
                <li>The app in English, Hindi and Gujarati</li>
              </ul>
              <p className="text-muted-foreground">
                Textile Trade charges 0% commission. The platform does not hold payments or goods, does not handle delivery, and does not take part in negotiations. Buyers and sellers deal between themselves in chat.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">3. User Accounts</h2>
              <h3 className="text-xl font-medium text-foreground mb-3">3.1 Registration</h3>
              <p className="text-muted-foreground mb-4">
                To use certain features, you must create an account by logging in with your mobile number and a one-time code. You agree to provide accurate, current, and complete information during registration and to update such information to keep it accurate.
              </p>

              <h3 className="text-xl font-medium text-foreground mb-3">3.2 Account Security</h3>
              <p className="text-muted-foreground mb-4">
                You are responsible for keeping your mobile number, one-time codes and device secure. You agree to notify us immediately of any unauthorized access to your account.
              </p>

              <h3 className="text-xl font-medium text-foreground mb-3">3.3 Account Eligibility</h3>
              <p className="text-muted-foreground mb-4">
                You must be at least 18 years old and have the legal authority to enter into these terms. If you register a business, you confirm that you are authorised to act for it.
              </p>

              <h3 className="text-xl font-medium text-foreground mb-3">3.4 Verified Badge</h3>
              <p className="text-muted-foreground">
                The Verified badge shows that the GSTIN entered for a business was validated. It is not a guarantee of the business&apos;s quality, reliability, solvency or conduct, and you should do your own checks before dealing with anyone.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">4. User Conduct</h2>
              <p className="text-muted-foreground mb-4">You agree not to:</p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Violate any applicable laws or regulations</li>
                <li>Post or send false, misleading, or fraudulent content, or give a false GSTIN or business identity</li>
                <li>Upload or share content that infringes anyone&apos;s intellectual property rights (see section 8)</li>
                <li>Engage in spam, phishing, or malicious activities</li>
                <li>Manipulate prices or engage in unfair trade practices</li>
                <li>Harass, abuse, threaten or harm other users</li>
                <li>Share another user&apos;s contact details or chats without their permission</li>
                <li>Use automated systems to access our services without permission</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">5. Obligations of Sellers</h2>
              <p className="text-muted-foreground mb-4">If you offer goods or services to other users, you agree to:</p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Describe your products accurately, with photos and designs that fairly show them</li>
                <li>Keep your posts, catalogues and prices reasonably up to date</li>
                <li>Comply with all applicable trade and tax regulations, including GST</li>
                <li>Honor the terms you agree with a buyer</li>
                <li>Respond to enquiries within reasonable timeframes</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">6. Obligations of Buyers</h2>
              <p className="text-muted-foreground mb-4">If you buy from other users, you agree to:</p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Make clear to the seller what you want, and agree price, quantity, payment and delivery terms with the seller directly</li>
                <li>Pay the seller as agreed</li>
                <li>Inspect goods on receipt and raise any issue with the seller promptly</li>
                <li>Communicate professionally with sellers</li>
                <li>Not make false claims or disputes</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">7. Deals Between Users</h2>
              <p className="text-muted-foreground mb-4">
                Any deal you make is solely between you and the other business. Textile Trade is not a party to it.
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>We do not hold, collect or process payments, and we do not hold or deliver goods</li>
                <li>We do not take part in negotiations, compare or set prices, or guarantee that any deal will be completed</li>
                <li>We do not charge a commission on deals</li>
                <li>You are responsible for agreeing price, quality, payment, delivery, returns, invoices and taxes with the other business</li>
                <li>Cancellations, returns and refunds are matters between the buyer and seller (see our Refund Policy)</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">8. User Content: Catalogues, Photos and Designs</h2>
              <h3 className="text-xl font-medium text-foreground mb-3">8.1 Your Content and Your Responsibility</h3>
              <p className="text-muted-foreground mb-4">
                You may upload and share catalogues, product photos, designs, posts, messages, PDFs, voice notes and other material (&quot;User Content&quot;) on your profile, in the feed, in chats and in groups. You own your User Content, and you are solely responsible for it, including what you choose to share and with whom.
              </p>

              <h3 className="text-xl font-medium text-foreground mb-3">8.2 Your Promise About Ownership</h3>
              <p className="text-muted-foreground mb-4">
                By uploading or sharing User Content you confirm and promise that:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                <li>You own the User Content or have all the rights, licences and permissions needed to upload it and to grant the licence in section 8.3. This includes designs, prints, patterns, brand names, logos and photographs, whether taken by you, a photographer or a designer, and any people shown in them</li>
                <li>The User Content, and our hosting and displaying it as described in these terms, does not infringe any copyright, registered design, trademark or other right of anyone, and does not breach any law or contract</li>
                <li>The User Content is accurate and is not misleading about the products it shows, and you do not pass off another business&apos;s brand or designs as yours</li>
              </ul>

              <h3 className="text-xl font-medium text-foreground mb-3">8.3 Limited Licence to Textile Trade</h3>
              <p className="text-muted-foreground mb-4">
                You give {LEGAL_NAME} a non-exclusive, royalty-free, limited licence to host, store, copy, resize or compress, and display and transmit your User Content inside the Textile Trade app and website, to the users you choose to share it with or who can see the place where you post it, only so that we can run and provide the service. This licence does not let us sell your User Content or use it for advertising. It ends when you delete the User Content or your account, except for backup copies kept for a limited period, copies already saved by other users, and what we must keep by law.
              </p>

              <h3 className="text-xl font-medium text-foreground mb-3">8.4 Prohibited Content</h3>
              <p className="text-muted-foreground mb-4">You must not upload, post or send User Content that:</p>
              <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                <li>Infringes or copies another person&apos;s designs, photographs, catalogues, trademarks or brand names without permission</li>
                <li>Shows counterfeit or fake-brand goods, or is a fake or misleading offer</li>
                <li>Is obscene, pornographic, defamatory, hateful, harassing, or invades another person&apos;s privacy, including intimate images shared without consent</li>
                <li>Threatens public order, promotes violence, or is otherwise unlawful or prohibited under applicable law</li>
                <li>Contains viruses or malicious code, or is meant to deceive or harm users</li>
                <li>Contains another person&apos;s personal data, such as identity documents or bank details, without their permission</li>
              </ul>
              <p className="text-muted-foreground mb-4">
                We may remove or disable access to User Content that breaks these terms or the law, and may suspend or end the account of a user who repeatedly does so. We are not obliged to check User Content in advance.
              </p>

              <h3 className="text-xl font-medium text-foreground mb-3">8.5 Reporting Infringement and Takedown</h3>
              <p className="text-muted-foreground mb-4">
                If you believe User Content on Textile Trade infringes your copyright, design, trademark or other rights, or is otherwise unlawful, write to us at{" "}
                <a href={`mailto:${SUPPORT_EMAIL}`} className="text-primary hover:underline">{SUPPORT_EMAIL}</a> or message us on WhatsApp at{" "}
                <a href={WHATSAPP_URL} className="text-primary hover:underline">{WHATSAPP_DISPLAY}</a>, with:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground mb-4 space-y-2">
                <li>Your name, business name and contact details</li>
                <li>A description of your work or right, and proof that you own it (for example a registration, original files or earlier publication)</li>
                <li>Where the content is on Textile Trade (profile, feed post, group or chat, the user&apos;s name, a screenshot or link)</li>
                <li>A statement that you believe in good faith that the use is not authorised, and that your information is accurate and you are the owner or authorised to act for the owner</li>
              </ul>
              <p className="text-muted-foreground mb-4">
                We will acknowledge your report within 24 hours, review it, and may remove or disable access to the content while we do. We may tell the user who uploaded it, who may respond with proof of their rights. We may restore content if the complaint is withdrawn or found to be wrong. Knowingly false reports may lead to action against your account.
              </p>
              <p className="text-muted-foreground">
                Notices from a court or government authority are dealt with as the law requires. Reporting to us does not limit any right you have to go to a court or authority.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">9. Intellectual Property of Textile Trade</h2>
              <p className="text-muted-foreground mb-4">
                The Textile Trade platform, including its design, features, name, logo and software, belongs to {LEGAL_NAME} and is protected by copyright, trademark, and other intellectual property laws. You may not copy, modify or reverse-engineer it. Other than the licence in section 8.3, we do not claim ownership of your User Content.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">10. Disclaimers</h2>
              <p className="text-muted-foreground mb-4">
                Textile Trade provides the platform &quot;as is&quot; without warranties of any kind. We do not guarantee:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>The quality, safety, or legality of products shown by users</li>
                <li>The accuracy of posts, catalogues or other User Content, or that it does not infringe anyone&apos;s rights</li>
                <li>That any user will pay, deliver or complete a deal</li>
                <li>The identity or reliability of users, including those with a Verified badge</li>
                <li>Uninterrupted or error-free service</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">11. Limitation of Liability</h2>
              <p className="text-muted-foreground">
                To the maximum extent permitted by law, Textile Trade shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the platform or from any deal between users, including lost profits, data loss, or business interruption.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">12. Indemnification</h2>
              <p className="text-muted-foreground">
                You agree to indemnify and hold harmless Textile Trade, its officers, directors, employees, and agents from any claims, damages, losses, or expenses arising from your use of the platform, your User Content, your violation of these terms, or your infringement of any rights of another party.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">13. Termination</h2>
              <p className="text-muted-foreground">
                We may suspend or terminate your account at any time for violations of these terms or where required by law. You may also delete your account at any time (see our Data Deletion Policy). Upon termination, your right to use the platform ceases, but certain provisions of these terms will survive.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">14. Dispute Resolution</h2>
              <p className="text-muted-foreground mb-4">
                Disputes between buyers and sellers are for them to resolve between themselves, as Textile Trade is not a party to their deals and does not decide them. For disputes with Textile Trade:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Disputes shall be governed by the laws of India</li>
                <li>The courts of Gujarat, India shall have exclusive jurisdiction</li>
                <li>You agree to attempt informal resolution before pursuing legal action</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">15. Changes to Terms</h2>
              <p className="text-muted-foreground">
                We may modify these terms at any time. We will notify users of material changes through the app or email. Your continued use of the platform after changes constitutes acceptance of the modified terms.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">16. Grievance Officer and Contact Information</h2>
              <p className="text-muted-foreground mb-4">
                For questions about these Terms of Service, or to make a complaint, please contact us. As required by the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021, complaints go to our Grievance Officer; we acknowledge them within 24 hours and aim to resolve them within 15 days.
              </p>
              {/* TODO(owner): LEGAL PLACEHOLDER. Name the Grievance Officer here (IT Rules 2021, rule 3(2)). No name has been supplied; do not publish a guess. */}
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
