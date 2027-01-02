import AboutUsHome from "./homepage/aboutUs";
import Featured from "./homepage/featured";
import Hero from "./homepage/hero";
import ComingSoon from "./homepage/comingSoon";
import StoresHome from "./homepage/stores";

// Refresh products and prices every 5 minutes
export const revalidate = 300;

export default function Home() {
  return (
    <div className="text-slate-700 mx-auto">
      <Hero />
      <Featured />
      <AboutUsHome />
      <StoresHome />
      <ComingSoon />
    </div>
  );
}
