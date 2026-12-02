// Home page composition; change this order to rearrange the main page sections.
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
