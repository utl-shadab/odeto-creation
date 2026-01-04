import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HotProduct from "@/components/HotProduct";
import Newsletter from "@/components/Newsletter";
import OurCraft from "@/components/OurCraft";
import TableText from "@/components/TableText";

export default function Home() {
  return (
    <>
      <Hero />
      <OurCraft />
      <TableText/>
      <HotProduct />
      <Newsletter />
    </>
  );
}
