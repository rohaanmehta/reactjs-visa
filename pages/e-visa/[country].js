import { useRouter } from "next/router";
import Script from "next/script";
import VisaDetails from "../../components/VisaDetails";

export default function EVisaPage() {
  const { country } = useRouter().query;

  if (!country) return null;
  const capitalizeWords = (text = "") =>
  text.replace(/\b\w/g, char => char.toUpperCase());

  return (
    <>
    <VisaDetails country={capitalizeWords(country)} />

      {/* Your script AFTER jQuery */}
      <Script
        src="/js/detail_page.js"
        strategy="afterInteractive"
      />
    </>
  );
}
