import { LegalLayout } from "@/components/legal-layout"
import { Metadata } from "next"
import Link from "next/link"
import { ADDRESS, LEGAL_NAME, SUPPORT_EMAIL, WHATSAPP_DISPLAY, WHATSAPP_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: "Data Deletion Policy - Textile Trade",
  description: "Learn how to request deletion of your personal data and account from Textile Trade.",
}

export default function DeletionPolicyPage() {
  return (
    <LegalLayout title="Data Deletion Policy" updated="Last updated: December 16, 2026">

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">1. Overview</h2>
              <p className="text-muted-foreground mb-4">
                At Textile Trade, a free B2B app run by {LEGAL_NAME}, we respect your right to control your personal data. This policy explains how you can request the deletion of your account and personal information from our platform.
              </p>
              <p className="text-muted-foreground">
                In accordance with the Digital Personal Data Protection Act, 2023 and the app store requirements of Google Play and the Apple App Store, we provide clear mechanisms for users to delete their data.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">2. How to Request Data Deletion</h2>
              <p className="text-muted-foreground mb-4">You can request deletion of your data through the following methods:</p>
              
              <div className="bg-card border border-border rounded-lg p-6 mb-4">
                {/* TODO(owner): confirm these in-app menu names and steps match the current app; the old text asked for a password, but the app logs in with a mobile number and one-time code. */}
                <h3 className="text-xl font-medium text-foreground mb-3">Option 1: In-App Deletion</h3>
                <ol className="list-decimal pl-6 text-muted-foreground space-y-2">
                  <li>Open the Textile Trade app</li>
                  <li>Go to Settings (gear icon)</li>
                  <li>Select &quot;Account Settings&quot;</li>
                  <li>Tap on &quot;Delete My Account&quot;</li>
                  <li>Confirm your decision when the app asks you to</li>
                  <li>Your account and data will be scheduled for deletion</li>
                </ol>
              </div>

              <div className="bg-card border border-border rounded-lg p-6 mb-4">
                <h3 className="text-xl font-medium text-foreground mb-3">Option 2: Email Request</h3>
                <p className="text-muted-foreground mb-3">Send an email or a WhatsApp message to our support team:</p>
                <ul className="list-none text-muted-foreground space-y-2">
                  <li><strong>Email:</strong> <a href={`mailto:${SUPPORT_EMAIL}`} className="text-primary hover:underline">{SUPPORT_EMAIL}</a></li>
                  <li><strong>WhatsApp:</strong> <a href={WHATSAPP_URL} className="text-primary hover:underline">{WHATSAPP_DISPLAY}</a></li>
                  <li><strong>Subject:</strong> Data Deletion Request</li>
                </ul>
                <p className="text-muted-foreground mt-3">
                  Include the following information in your email:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-1 mt-2">
                  <li>Your registered mobile number</li>
                  <li>Your registered email address (if you added one)</li>
                  <li>Business name (if applicable)</li>
                  <li>Reason for deletion (optional)</li>
                </ul>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-xl font-medium text-foreground mb-3">Option 3: Contact Form</h3>
                <p className="text-muted-foreground">
                  Visit our <Link href="/contact" className="text-primary hover:underline">Contact Page</Link> and submit a data deletion request through the form. Enter &quot;Data Deletion Request&quot; as the subject.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">3. What Data Will Be Deleted</h2>
              <p className="text-muted-foreground mb-4">Upon processing your deletion request, we will remove:</p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li><strong>Personal Information:</strong> Name, mobile number, email address (if you added one), profile picture</li>
                <li><strong>Business Information:</strong> Business name, GSTIN and Verified badge, business address or location, logo</li>
                <li><strong>Account Data:</strong> Login details, language and other preferences, settings</li>
                <li><strong>Posts and Uploads:</strong> Your feed posts and the catalogues, product photos, designs and other files you uploaded to your profile, chats and groups</li>
                <li><strong>Messages:</strong> Your chat history, including images, PDFs and voice notes</li>
                <li><strong>Connections:</strong> Your connections and group memberships</li>
                <li><strong>Usage Data:</strong> App usage logs and analytics data linked to your account</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">4. Data We May Retain</h2>
              <p className="text-muted-foreground mb-4">
                Certain information may be retained even after account deletion for legal or legitimate business purposes:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li><strong>Legal Records:</strong> Records that the law requires us to keep, for the period the law requires</li>
                <li><strong>Legal Compliance:</strong> Information required to comply with legal obligations, resolve disputes, or enforce agreements</li>
                <li><strong>Anonymized Data:</strong> Aggregated, non-identifiable data for analytics and service improvement</li>
                <li><strong>Fraud Prevention:</strong> Records necessary to prevent fraud or abuse</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">5. Deletion Timeline</h2>
              <div className="bg-secondary/50 rounded-lg p-6">
                <ul className="list-none text-muted-foreground space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium shrink-0">1</span>
                    <span><strong>Request Acknowledgment:</strong> Within 24-48 hours of receiving your request</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium shrink-0">2</span>
                    <span><strong>Verification:</strong> We may contact you to verify your identity (1-3 business days)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium shrink-0">3</span>
                    <span><strong>Account Deactivation:</strong> Your account will be deactivated immediately after verification</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium shrink-0">4</span>
                    <span><strong>Data Deletion:</strong> Complete deletion within 30 days of request approval</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium shrink-0">5</span>
                    <span><strong>Backup Purge:</strong> Removal from backup systems within 90 days</span>
                  </li>
                </ul>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">6. Before You Delete</h2>
              <p className="text-muted-foreground mb-4">Please consider the following before requesting deletion:</p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Save any catalogues, photos, chats or other files you may need, as they cannot be recovered afterwards</li>
                <li>Settle any open deals with your business contacts directly, because Textile Trade does not hold payments or goods for you</li>
                <li>Inform your business contacts about your departure from the platform</li>
                <li>Account deletion is <strong>permanent and cannot be undone</strong></li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">7. Effect of Deletion</h2>
              <p className="text-muted-foreground mb-4">Once your account is deleted:</p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>You will no longer be able to access the Textile Trade app with your account</li>
                <li>Your posts, catalogues and photos will be removed from the app</li>
                <li>Other users will not be able to view your profile or contact you</li>
                <li>You will lose access to your messages and connections</li>
                <li>Copies of messages or files you sent that other users already received or saved on their own devices are outside our control and may remain with them</li>
                <li>You may create a new account in the future, but your old data cannot be recovered</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">8. Contact Information</h2>
              <p className="text-muted-foreground mb-4">
                For questions about this policy or to request data deletion:
              </p>
              {/* TODO(owner): LEGAL PLACEHOLDER. Grievance Officer name is not supplied; add it here and in the Privacy Policy and Terms of Service. */}
              <div className="bg-card border border-border rounded-lg p-6">
                <ul className="list-none text-muted-foreground space-y-2">
                  <li><strong>Email:</strong> <a href={`mailto:${SUPPORT_EMAIL}`} className="text-primary hover:underline">{SUPPORT_EMAIL}</a></li>
                  <li><strong>WhatsApp:</strong> <a href={WHATSAPP_URL} className="text-primary hover:underline">{WHATSAPP_DISPLAY}</a></li>
                  <li><strong>Grievance Officer:</strong> Grievance Officer, {LEGAL_NAME} (name in our <Link href="/privacy-policy" className="text-primary hover:underline">Privacy Policy</Link>)</li>
                  <li><strong>Address:</strong> {LEGAL_NAME}, {ADDRESS.join(", ")}</li>
                </ul>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">9. Related Policies</h2>
              <p className="text-muted-foreground">
                For more information about how we handle your data, please refer to our{" "}
                <Link href="/privacy-policy" className="text-primary hover:underline">Privacy Policy</Link> and{" "}
                <Link href="/terms-of-service" className="text-primary hover:underline">Terms of Service</Link>.
              </p>
            </section>
          </div>
    </LegalLayout>
  )
}
