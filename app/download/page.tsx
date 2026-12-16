import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { LogoMark } from '@/components/brand/logo-mark';
import { StoreBadges } from '@/components/brand/store-badges';
import { SilkWeave } from '@/components/webgl/silk-weave';

const IOS_STORE_URL = 'https://apps.apple.com/in/app/textile-trade/id6764899520';
const ANDROID_STORE_URL = 'https://play.google.com/store/apps/details?id=com.textiletrade.in';

/**
 * Smart download redirect page.
 * Server-side: reads User-Agent and instantly redirects to the
 * correct app store (App Store for iOS, Play Store for Android).
 * Desktop users see a download landing page with a QR code.
 */
export default async function DownloadPage() {
  const headersList = await headers();
  const userAgent = headersList.get('user-agent') || '';

  const isIOS = /iPhone|iPad|iPod/i.test(userAgent);
  const isAndroid = /Android/i.test(userAgent);

  if (isIOS) {
    redirect(IOS_STORE_URL);
  }

  if (isAndroid) {
    redirect(ANDROID_STORE_URL);
  }

  // Desktop fallback
  return (
    <main className="relative flex min-h-[100dvh] flex-col overflow-hidden bg-ink-deep text-fog">
      <SilkWeave calm={0.6} />
      <header className="relative mx-auto flex w-full max-w-[1200px] items-center px-6 py-8 md:px-10">
        <Link href="/" className="inline-flex items-center gap-2.5" aria-label="Textile Trade home">
          <LogoMark className="h-[18px]" />
          <span className="text-[15px] font-medium tracking-[-0.01em]">Textile Trade</span>
        </Link>
      </header>

      <div className="relative mx-auto grid w-full max-w-[1200px] flex-1 items-center gap-16 px-6 pb-20 md:grid-cols-[1.2fr_1fr] md:px-10">
        <div>
          <h1 className="max-w-[16ch] display-lg">Get Textile Trade on your phone.</h1>
          <p className="mt-6 max-w-[40ch] lede text-haze">
            Free on Android and iOS. Scan the code with your phone camera and it opens the right store.
          </p>
          <StoreBadges tone="ink" className="mt-10" />
        </div>

        <div className="mx-auto w-full max-w-[320px]">
          <div className="bezel-ink">
            <div className="flex flex-col items-center gap-6 bg-ink p-8 bezel-core-ink">
              <div className="rounded-2xl bg-fog p-4">
                <img src="/qr-download.svg" alt="QR code linking to textiletrade.in/download" className="size-44" />
              </div>
              <p className="text-center text-[14px] text-haze">textiletrade.in/download</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export const metadata = {
  title: 'Download',
  description: 'Download the Textile Trade app for Android and iOS. Free to join, 0% commission.',
};
