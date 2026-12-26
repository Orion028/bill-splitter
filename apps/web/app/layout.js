import "./globals.css";

export const metadata = {
  title: "Bill Splitter",
  description: "Split shared expenses with friends and flatmates",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
