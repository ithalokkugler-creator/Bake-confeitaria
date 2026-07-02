import HeroCookie from "@/components/sections/HeroCookie";
import Manifesto from "@/components/sections/Manifesto";
import Queridinhos from "@/components/sections/Queridinhos";
import Cardapio from "@/components/sections/Cardapio";
import Espaco from "@/components/sections/Espaco";
import ProvaSocial from "@/components/sections/ProvaSocial";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main>
      <HeroCookie />
      <Manifesto />
      <Queridinhos />
      <Cardapio />
      <Espaco />
      <ProvaSocial />
      <Footer />
    </main>
  );
}
