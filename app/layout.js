import './globals.css';

export const metadata = {
  title: 'FocusMath — Train Your Mind',
  description: 'A fast-paced math game to sharpen your focus',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="noise">{children}</body>
    </html>
  );
}
