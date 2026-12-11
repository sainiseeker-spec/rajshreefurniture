import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import Products from "@/components/Products";
import WhyUs from "@/components/WhyUs";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Visit from "@/components/Visit";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <Products />
      <WhyUs />
      <About />
      <Testimonials />
      <Visit />
      <Contact />
    </>
  );
}
