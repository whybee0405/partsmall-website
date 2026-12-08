import type { Metadata, Viewport } from 'next'
import { Archivo, Public_Sans, Martian_Mono } from 'next/font/google'
import { Header } from '@/components/site/Header'
import { Footer } from '@/components/site/Footer'
import { CustomCursor } from '@/components/CustomCursor'
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp'
import { ChatWidget } from '@/components/ChatWidget'
import { AnalyticsTracker } from '@/components/analytics/AnalyticsTracker'
import { GoogleAdsTag } from '@/components/analytics/GoogleAdsTag'
import { COMPANY } from '@/lib/data/company'
import { getAllBranches, computeNetworkStats, getNetworkStats } from '@/lib/cms/branches'
import './globals.css'

export const dynamic = 'force-dynamic'

/**
 * Type.
 *
 * Archivo is loaded with its width axis so the display face can be pushed to
 * 112 to 125 percent. Every other brand in this category reaches for condensed
 * type, which is exactly why this one does not: wide reads as container
 * stencil and truck livery, and it is unmistakably not a template.
 *
 * Public Sans carries body copy. It is a workhorse built for public documents,
 * which suits a site people read at a counter under pressure.
 *
 * Martian Mono is reserved for data: part numbers, phone numbers, counts.
 */
const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
})

const publicSans = Public_Sans({
  subsets: ['latin'],
  variable: '--font-public-sans',
  display: 'swap',
})

const martianMono = Martian_Mono({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-martian-mono',
  display: 'swap',
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://partsmall.co.za'

export async function generateMetadata(): Promise<Metadata> {
  const network = await getNetworkStats()
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: 'Parts-Mall Africa | Korean Vehicle Parts Supplier',
      template: '%s | Parts-Mall Africa',
    },
    description:
      `Parts-Mall Africa supplies Kia, Hyundai, Chevrolet, Ssangyong, Suzuki, Daewoo, GWM and Haval replacement parts through ${network.southAfrica} branches across South Africa and ${network.panAfrican} pan-African country points. Trade accounts, branch stock checks and wholesale supply.`,
    keywords: [
      'car parts South Africa',
      'Korean car parts',
      'Kia parts',
      'Hyundai parts',
      'wholesale auto parts',
      'trade account car parts',
      'Parts-Mall',
    ],
    openGraph: {
      type: 'website',
      locale: 'en_ZA',
      siteName: COMPANY.name,
      url: siteUrl,
      images: [
        {
          url: '/images/og-default.jpg',
          width: 1200,
          height: 630,
          alt: 'Parts-Mall Africa — Korean vehicle parts supplier in Southern Africa.',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      images: ['/images/og-default.jpg'],
    },
    robots: { index: true, follow: true },
    alternates: { canonical: '/' },
  }
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  // Zoom is never disabled.
  maximumScale: 5,
  themeColor: '#16244a',
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const branches = await getAllBranches()

  return (
    <html
      lang="en-ZA"
      className={`${archivo.variable} ${publicSans.variable} ${martianMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Runs before first paint. Only once this lands does the scroll-reveal
            hidden state apply, so a blocked bundle leaves the page static
            rather than blank. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('js')`,
          }}
        />
      </head>
      {/* Contact links and enquiries are credited to head office unless a branch
          context nearer the link (data-cloudia-branch="<slug>") overrides it. */}
      <body className="min-h-[100dvh] antialiased" data-cloudia-branch="head-office">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-[var(--radius-base)] focus:bg-navy-900 focus:px-4 focus:py-3 focus:text-on-navy"
        >
          Skip to content
        </a>
        <Header network={computeNetworkStats(branches)} />
        <main id="main" data-cloudia-placement="page">{children}</main>
        <Footer />
        <CustomCursor />
        <FloatingWhatsApp branches={branches} />
        <ChatWidget />
        <AnalyticsTracker />
        <GoogleAdsTag />
      </body>
    </html>
  )
}
