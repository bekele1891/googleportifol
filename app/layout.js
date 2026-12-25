import "./globals.css";

export const metadata = {
  title: "Bekele Taso Urgeessa | Full-Stack Developer",
  description: "Official portfolio of Bekele Taso Urgeessa, an Information Technology student and full-stack developer in Ethiopia. Explore software projects, technical skills, and achievements.",
  metadataBase: new URL("https://your-domain.example"),
  openGraph: {
    title: "Bekele Taso Urgeessa | Full-Stack Developer",
    description: "Explore the projects, technical skills, and professional journey of Bekele Taso Urgeessa.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}