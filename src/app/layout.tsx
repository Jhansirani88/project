import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'Ande Jhansi Rani | Data Analyst & AI/ML Engineer Portfolio',
  description: 'Personal portfolio of Ande Jhansi Rani. Data Analyst and AI/ML Engineer skilled in Python, SQL, Power BI, OpenCV, Deep Learning, and Computer Vision.',
  keywords: [
    'Ande Jhansi Rani',
    'Data Analyst',
    'AI ML Engineer',
    'Computer Vision',
    'Power BI Specialist',
    'Python Developer',
    'SQL Analyst',
    'Deep Learning',
    'Tesseract OCR',
    'Portfolio'
  ],
  authors: [{ name: 'Ande Jhansi Rani' }],
  creator: 'Ande Jhansi Rani',
  openGraph: {
    title: 'Ande Jhansi Rani | Data Analyst & AI/ML Engineer',
    description: 'Transforming complex data into actionable insights through Machine Learning, SQL, Power BI, and Deep Computer Vision.',
    url: 'https://jhansirani-portfolio.vercel.app',
    siteName: 'Ande Jhansi Rani Portfolio',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ande Jhansi Rani | Data Analyst & AI/ML Engineer',
    description: 'Data Analyst and AI/ML Engineer specializing in Python, SQL, Power BI, and Deep Learning.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Ande Jhansi Rani',
    jobTitle: 'Data Analyst & AI/ML Engineer',
    url: 'https://jhansirani-portfolio.vercel.app',
    email: 'jhansirani100803@gmail.com',
    sameAs: [
      'https://github.com/Jhansirani88',
      'https://www.linkedin.com/in/jhansi-3480bb380'
    ],
    knowsAbout: [
      'Data Analysis',
      'Power BI',
      'SQL',
      'Python',
      'Computer Vision',
      'Deep Convolutional Neural Networks',
      'Tesseract OCR',
      'Generative AI'
    ],
    alumniOf: {
      '@type': 'EducationalOrganization',
      name: 'Vijaya Engineering College'
    }
  };

  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} ${jetbrainsMono.variable} antialiased bg-slate-950 text-slate-100`}>
        {children}
      </body>
    </html>
  );
}
