import CookieConsent from "./cookie-consent";
import Footer from "./footer";
import Navbar from "./navbar";

export default function Localelayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
      <CookieConsent />
    </>
  );
}
export const dynamic = "force-static";
