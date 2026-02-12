import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SEGA MEGA DRIVE 3 - 公式ポータル',
  description: '1996年にタイムスリップしたMEGA DRIVE 3の公式Webポータルサイト',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <head>
        <script src="https://cdn.tailwindcss.com"></script>
        <style dangerouslySetInnerHTML={{
          __html: `
            /* 1996 Corporate Aesthetics */
            body {
              background-color: #000010;
              font-family: "Arial", "Helvetica", sans-serif;
              color: #e0e0e0;
              scrollbar-width: auto;
              scrollbar-color: #000080 #000000;
            }

            /* Corporate Scrollbar */
            ::-webkit-scrollbar {
              width: 12px;
            }
            ::-webkit-scrollbar-track {
              background: #000020;
              border-left: 1px solid #000080;
            }
            ::-webkit-scrollbar-thumb {
              background: #000080;
              border: 1px outset #4040ff;
            }

            .border-outset {
              border-style: outset;
            }
            .border-inset {
              border-style: inset;
            }

            .marquee-container {
              overflow: hidden;
              white-space: nowrap;
            }
            .marquee-content {
              display: inline-block;
              animation: marquee 20s linear infinite;
            }
            @keyframes marquee {
              0% { transform: translateX(100%); }
              100% { transform: translateX(-100%); }
            }

            .blink {
              animation: blinker 1s steps(2, start) infinite;
            }
            @keyframes blinker {
              to { visibility: hidden; }
            }

            .animate-fade-in {
              animation: fadeIn 0.5s ease-in-out forwards;
            }
            @keyframes fadeIn {
              from { opacity: 0; transform: translateY(10px); }
              to { opacity: 1; transform: translateY(0); }
            }

            .animate-slide-down {
              animation: slideDown 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
            }
            @keyframes slideDown {
              0% { transform: translateY(-50px); opacity: 0; }
              100% { transform: translateY(0); opacity: 1; }
            }

            .scanlines {
              background: linear-gradient(
                to bottom,
                rgba(0,0,0,0),
                rgba(0,0,0,0) 50%,
                rgba(0,0,0,0.3) 50%,
                rgba(0,0,0,0.3)
              );
              background-size: 100% 3px;
              position: fixed;
              pointer-events: none;
              top: 0; left: 0; right: 0; bottom: 0;
              z-index: 9999;
              opacity: 0.3;
            }

            .metal-gradient {
              background: linear-gradient(to bottom, #a0a0a0 0%, #ffffff 20%, #808080 50%, #404040 100%);
              color: black;
            }

            .sega-gradient {
              background: linear-gradient(to right, #000080, #0000ff, #000080);
            }
          `
        }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
