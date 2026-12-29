import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FounderProvider from "@/components/FounderProvider";
import ContactToast from "@/components/ContactToast";

export default function Home() {
  return <FounderProvider>
    <Header />
    <main>
      <Hero />
    </main>
    <ContactToast />
  </FounderProvider>;
}
