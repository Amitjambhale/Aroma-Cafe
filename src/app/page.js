
import Products from "./products/page";
import Story from "@/components/Story/Story";
import Reviews from "@/components/Reviews/Reviews";
import Hero from '@/components/Hero/Hero';


export default function Home() {
  return (
    <>
      <Hero />
      <Products />
      <Story />
      <Reviews />
    </>
  );
}