import Header from "@/components/header";
import Hero from "@/components/hero";
// import Services from "@/components/services";
// import Testimonials from "@/components/testimonials";
import TeamMembers from "@/components/team-members";
import Footer from "@/components/footer";
import Products from "@/components/products";
import Articles from "@/components/articles";
import WhyChooseUs from "@/components/why-choose-us";
import Portfolios from "@/components/portfolios";
import Partners from "@/components/partners";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main>
        <Hero />
        {/* <Services /> */}
        <WhyChooseUs />
        <Products />
        <Portfolios />
        {/* <Testimonials /> */}
        {/* <Partners /> */}
        <TeamMembers />
        <Articles />
      </main>
      <Footer />
    </div>
  );
}
