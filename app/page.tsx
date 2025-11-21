import Image from "next/image";
import Header from "@/components/header"
import Contact from "@/components/contact";
import Hero from "@/components/hero";
export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-bg-color font-sans dark:bg-black">
     <main >
      <Header/>
     <Hero/>
    <Contact/>

      <button ><a href="/menu">Menu</a></button>
      </main>
    </div>
  );
}
