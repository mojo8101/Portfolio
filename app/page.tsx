import Hero from "./components/Hero";
// import Navbar from "./components/Navbar";
import CareerTimeline from "./components/CareerTimeline";
import VerticalCardCarousel from "./VerticalCardCarousel";

 
export default function Home() {
  return (
    <main>
      <Hero />
      <VerticalCardCarousel />
      <CareerTimeline />
    {/*  <Navbar /> */}
    </main>
  );
}
