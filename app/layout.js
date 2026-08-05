import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://enquiryops.ie"),
  title: "EnquiryOps | Practical AI Workflows for Irish Businesses",
  description:
    "EnquiryOps helps Irish SMEs use AI safely across email, support, ticketing, CRM and everyday operational workflows.",
  keywords: [
    "AI implementation Ireland",
    "AI workflows for small business",
    "business process automation Ireland",
    "customer support workflows",
    "helpdesk and CRM integration"
  ],
  alternates: { canonical: "/" },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }]
  },
  openGraph: {
    title: "Put practical AI to work across your business.",
    description:
    "Safe, useful AI assisted workflows across email, support, ticketing, CRM and everyday operations.",
    url: "/",
    siteName: "EnquiryOps",
    locale: "en_IE",
    type: "website",
    images: [{ url: "/opengraph-image.svg", width: 1200, height: 630, alt: "EnquiryOps" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "EnquiryOps | Practical AI workflows that work",
    description:
      "Help your team use AI effectively across the systems and processes they already rely on."
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IE">
      <body>{children}</body>
    </html>
  );
}
