import Link from "next/link";

export default function NavBar(){
    return(
       <nav className="w-full h-20 bg-slate-900 text-white flex items-center justify-between px-8">

        

        <div>
            <h1>Meu portfolio - Nicoly Carvalho</h1>
        </div>

            <ul className="flex gap-8 text-lg"> 
                <li>
                  <Link href="#home"
                  className="houver:text bg-cyan-400 transtition default-300">

                     Home
                 </Link>
                </li>


                <li>
                  <Link href="#sobre"
                  className="houver:text bg-cyan-400 transtition default-300">

                     Sobre
                 </Link>
                </li>


                <li>
                  <Link href="projeto"
                  className="houver:text bg-cyan-400 transtition default-300">

                     projetos
                 </Link>
                </li>


                <li>
                  <Link href="#home"
                  className="houver:text bg-cyan-400 transtition default-300">

                    contatos
                 </Link>
                </li>

            </ul>

       </nav>
    )
}