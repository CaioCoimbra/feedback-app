import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="pt-br">
      <Head />
      <body className="flex flex-col bg-linear-to-br from-[#383838] to-[#4a4a4a]">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
