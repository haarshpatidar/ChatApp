import "./globals.css";

export const metadata = {
  title: "Chat App",
  description: "Minimal chat frontend",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>{children}</div>
      </body>
    </html>
  );
}
