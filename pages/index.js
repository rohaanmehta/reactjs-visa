import Feature from "../components/Feature";
import Pricing from "../components/Pricing";
import Hero from "../components/Hero";
import Banner from "../components/Banner";
import Visasteps from "../components/Visasteps";
import Layout from "../components/Layout/Layout";
import SeoHead from "../components/SeoHead";
import Services from "../components/Services";
import Search from "../components/Search";
import Evisa from "../components/Evisa";
import VisaDestinations from "../components/VisaDestinations";

export default function Home() {
  return (
    <>
      <SeoHead title='Riya Travel - Best Travel Agency in India | Book Flights, Hotels, Holidays & More' />
      <Layout>
        <Search />
        <Evisa/>
        <VisaDestinations/>
        <Hero />
        {/* <Banner/> */}
        <Visasteps/>
        <Feature />
        <Services />
        <Pricing />
      </Layout>
    </>
  );
}
