import "./globals.css";

export const metadata = {
  title: "小日子商店",
  description: "CM633 的日常用品示範商店",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-Hant">
      <body>
        <header className="site-header"><a href="/">小日子商店</a></header>
        <main className="page">{children}</main>
      </body>
    </html>
  );
}
