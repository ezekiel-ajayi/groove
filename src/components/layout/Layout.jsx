import { useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import MobileMenu from "./MobileMenu";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";
import CartDrawer from "../cart/CartDrawer";

export default function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <ScrollToTop />
      <Header onMenuClick={() => setMobileMenuOpen(true)} />
      <MobileMenu open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

      <main>
        <Outlet />
      </main>

      <Footer />
      <CartDrawer />
    </div>
  );
}
