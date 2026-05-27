import type { Metadata } from "next";
import { ColorSchemeScript, MantineProvider, mantineHtmlProps } from "@mantine/core";
import { Notifications } from "@mantine/notifications";

import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import "@mantine/dropzone/styles.css";
import "@mantine/dates/styles.css";
import "@mantine/charts/styles.css";
import "./globals.css";

import { theme } from "@/theme";

export const metadata: Metadata = {
  title: "FarmHalal AI — 라벨 한 장으로 할랄 진출 완성",
  description:
    "비할랄 성분 진단 · 4대 인증기관 견적 · 정부 지원 매칭 · 농가 연결 · ROI 예측까지 30초 안에. 농가-식품기업 통합 할랄 진출 AI 컨시어지.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript defaultColorScheme="auto" />
      </head>
      <body>
        <MantineProvider theme={theme} defaultColorScheme="auto">
          <Notifications position="top-right" />
          {children}
        </MantineProvider>
      </body>
    </html>
  );
}
