import './globals.css';

export const metadata = {
  title: 'Noble Funded | Get Funded & Trade',
  description: 'Noble Funded is Africa\'s premier prop trading firm. Get funded up to $200,000 or ₦300,000,000. Trade forex, indices, and commodities with our capital.',
  keywords: 'prop firm, noble funded, forex funding, funded trader, trading challenge, naira account, FTMO alternative Nigeria',
  openGraph: {
    title: 'Noble Funded | Get Funded & Trade',
    description: 'Africa\'s premier prop trading firm offering Naira and Dollar funded accounts.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
