import HeroSection from "@/components/hero-section";
import DailySpecial from "@/components/daily-special";
import SignatureItems from "@/components/signature-items";
import Testimonials from "@/components/testimonials";
import OrderForm from "@/components/order-form";

export default function Home() {
  return (
    <div className="pt-16" data-testid="home-page">
      <HeroSection />
      <DailySpecial />
      <SignatureItems />
      <Testimonials />
      <OrderForm />
    </div>
  );
}
