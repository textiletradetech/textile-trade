import { LegalLayout } from "@/components/legal-layout"
import { Metadata } from "next"
import { ADDRESS, LEGAL_NAME, SUPPORT_EMAIL, WHATSAPP_DISPLAY, WHATSAPP_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: "Refund Policy - Textile Trade",
  description: "Textile Trade is free and does not handle payments. Read how refunds, returns and cancellations work between buyers and sellers.",
}

export default function RefundPolicyPage() {
  return (
    <LegalLayout title="Refund Policy" updated="Last updated: December 16, 2026">

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">1. Overview</h2>
              <p className="text-muted-foreground mb-4">
                Textile Trade is a free B2B app run by {LEGAL_NAME}. We charge 0% commission, we do not charge users a fee for joining or using the app, and the platform never holds payments or goods. Buyers and sellers agree price, payment, delivery, cancellations and returns between themselves in chat.
              </p>
              <p className="text-muted-foreground">
                This policy explains what that means for refunds, returns and cancellations.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">2. Refunds From Textile Trade</h2>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Textile Trade charges no fee, subscription or commission at present, so there is nothing for us to refund</li>
                <li>We do not take payment for any deal, so we cannot refund, hold back, reverse or release a payment between users</li>
                <li>If we ever introduce a paid feature, we will tell you in the app and update this policy before any charge applies, and the refund terms for it will be stated at that time</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">3. Cancellations, Returns and Refunds Between Users</h2>
              <p className="text-muted-foreground mb-4">
                When you buy from or sell to another business you met on Textile Trade, the sale is a contract between the two of you. Whether an order can be cancelled, whether goods can be returned, who pays for return transport, and whether and when money is refunded are for you and the other business to agree. Textile Trade is not a party to the deal and does not decide these matters.
              </p>
              <p className="text-muted-foreground mb-4">To protect yourself, we suggest that before you deal you agree in the chat, in writing:</p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>The exact product, quality, quantity, design and price, with photos or the catalogue page you are relying on</li>
                <li>Payment terms and delivery terms, including who bears transport and transit risk</li>
                <li>Cancellation terms, and what happens to made-to-order, custom or cut goods</li>
                <li>The time within which defects or wrong goods must be reported, and how they will be returned, replaced or refunded</li>
                <li>A GST invoice and any other documents for the goods</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">4. If Something Goes Wrong</h2>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Raise the issue with the other business promptly, in the chat, with photos and details</li>
                <li>Keep your chats, photos, invoices and payment records as evidence</li>
                <li>If you cannot settle it, you may use the legal remedies available to you, such as a notice, arbitration if you agreed to it, the civil or commercial courts or, for eligible micro and small enterprises, the MSME Facilitation Council</li>
                <li>Textile Trade does not mediate, arbitrate or make binding decisions between buyers and sellers, and does not guarantee that any refund will be made</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">5. Reporting Fraud or Misuse to Us</h2>
              <p className="text-muted-foreground mb-4">
                If another user cheats you, uses fake information, or misuses the platform, please report it to us. We may review the report and warn, restrict or remove the account or content as our Terms of Service allow, and we may share information with authorities when the law requires. We cannot recover money or goods for you or order a refund.
              </p>
              <p className="text-muted-foreground">
                If you have been defrauded, you may also report it to the police or the cybercrime helpline (1930, cybercrime.gov.in).
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">6. Contact Us</h2>
              <p className="text-muted-foreground mb-4">
                For questions about this policy or to report a problem, please contact our support team:
              </p>
              {/* TODO(owner): LEGAL PLACEHOLDER. Name the Grievance Officer in the Privacy Policy and Terms of Service; no name has been supplied. */}
              <ul className="list-none text-muted-foreground space-y-2">
                <li><strong>Email:</strong> <a href={`mailto:${SUPPORT_EMAIL}`} className="text-primary hover:underline">{SUPPORT_EMAIL}</a></li>
                <li><strong>WhatsApp:</strong> <a href={WHATSAPP_URL} className="text-primary hover:underline">{WHATSAPP_DISPLAY}</a></li>
                <li><strong>Address:</strong> {LEGAL_NAME}, {ADDRESS.join(", ")}</li>
              </ul>
            </section>
          </div>
    </LegalLayout>
  )
}
