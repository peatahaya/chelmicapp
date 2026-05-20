import "./globals.css";

export const metadata = {
  title: "Parafia Chełmica",
  description: "Strona oficjalna",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pl">
      <body className="antialiased font-sans">
        {/* Tu nie dajemy tła ani Sidebaru – to tylko 'pudełko' na resztę */}
        {children}
      </body>
    </html>
  );
}