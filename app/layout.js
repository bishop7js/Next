export const metadata = {
  title: 'My Next App',
  description: 'Demo app',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui, Arial, sans-serif', padding: 24 }}>
        {children}
      </body>
    </html>
  );
}
