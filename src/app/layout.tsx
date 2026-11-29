import { FC, ReactNode } from "react";
import "@/styles/globals.css";
import type { Metadata } from "next";
import { ThemeProvider } from "@/context/ThemeContext";

export const metadata: Metadata = {
  title: "VNPT URD AI Studio - Trợ lý Soạn thảo & Thẩm định URD Chuẩn VNPT-IT-DTC",
  description:
    "Công cụ hỗ trợ Business Analysts (BA) soạn thảo yêu cầu nghiệp vụ theo đúng Mục lục URD chuẩn VNPT (Mục A → F) và thẩm định chất lượng tài liệu bằng AI Agents.",
  keywords: [
    "VNPT",
    "URD",
    "VNPT-IT",
    "Prompt Builder",
    "Business Analyst",
    "vnpt-urd-docx",
    "vnpt-urd-reviewer",
    "OneApp",
  ],
};

interface RootLayoutProps {
  children: ReactNode;
}

const RootLayout: FC<RootLayoutProps> = ({ children }) => (
  <html lang="vi" suppressHydrationWarning>
    <head>
      <script
        dangerouslySetInnerHTML={{
          __html: `
            (function() {
              try {
                var theme = localStorage.getItem('vnpt_theme_mode');
                if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
              } catch (_) {}
            })();
          `,
        }}
      />
    </head>
    <body
      suppressHydrationWarning
      className="font-sans antialiased bg-gradient-to-br from-sky-50/70 via-white to-indigo-50/50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 min-h-screen text-slate-800 dark:text-slate-100 selection:bg-sky-100 selection:text-sky-900 dark:selection:bg-sky-900 dark:selection:text-sky-100 transition-colors duration-200"
    >
      <ThemeProvider>{children}</ThemeProvider>
    </body>
  </html>
);

export default RootLayout;
