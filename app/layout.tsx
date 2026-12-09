import type { Metadata } from "next";
import "./styles.css";

export const metadata: Metadata = {
  title: "SHARE — Fast, private file transfer",
  description:
    "Download the latest SHARE app for Android and Windows. Send files locally, directly between your devices.",
  applicationName: "SHARE",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
