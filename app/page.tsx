
import Projetos from "@/app/projetos/page";
import NavBar from "./components/Navbar";
import Sobre from "@/app/Sobre/page";
import Contatos from "./contatos/page";


export default function Home() {
  return (
    <div>
      <NavBar />
      <Sobre />
      <Projetos />
      <Contatos />
    </div>
  );
}
