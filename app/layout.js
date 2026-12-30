import './globals.css';

export const metadata = {
  title: 'RuralCare Bridge',
  description: 'Telehealth access for rural America',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-emerald-50 text-gray-900">{children}</body>
    </html>
  );
}
