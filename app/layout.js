import './globals.css';

export const metadata = {
  title: "Neerveda Smart RO - Production Ready Platform",
  description: "Advanced Smart RO Sales, Service, and IoT Telemetry Management Platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
