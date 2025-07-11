import CookieConsent from "./cookie-consent";
import Footer from "./footer";
import Navbar from "./navbar";

export default function Localelayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-[#040711]">
      <Navbar />
      <main>{children}</main>
      <Footer />
      <CookieConsent />
    </div>
  );
}
export const dynamic = "force-static";
