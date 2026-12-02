import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { MotionConfig } from "motion/react";
import { BusinessLayout } from "./components/layout/SiteChrome";
import { ToastProvider } from "./components/ui/Overlay";
import { SavedProvider } from "./hooks/useSaved";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Product from "./pages/Product";
const Checkout = lazy(() => import("./pages/Checkout"));
const OrderConfirmed = lazy(() => import("./pages/Checkout").then((m) => ({ default: m.OrderConfirmed })));
const WishList = lazy(() => import("./pages/WishList"));
const Sell = lazy(() => import("./pages/Sell"));
const Contact = lazy(() => import("./pages/Info").then((m) => ({ default: m.Contact })));
const Policies = lazy(() => import("./pages/Info").then((m) => ({ default: m.Policies })));
const NotFound = lazy(() => import("./pages/Info"));

const CaseStudy = lazy(() => import("./pages/CaseStudy"));
const DesignSystem = lazy(() => import("./pages/DesignSystem"));

function Loading() {
  return <div className="grid min-h-[60dvh] place-items-center bg-paper text-sm text-muted" role="status">Loading…</div>;
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <SavedProvider>
          <ToastProvider>
            <Suspense fallback={<Loading />}>
              <Routes>
                <Route path="/case-study" element={<CaseStudy />} />
                <Route path="/design-system" element={<DesignSystem />} />
                <Route element={<BusinessLayout />}>
                  <Route index element={<Home />} />
                  <Route path="equipment" element={<Shop />} />
                  <Route path="equipment/:slug" element={<Product />} />
                  <Route path="checkout/:slug" element={<Checkout />} />
                  <Route path="order-confirmed" element={<OrderConfirmed />} />
                  <Route path="wish-list" element={<WishList />} />
                  <Route path="sell" element={<Sell />} />
                  <Route path="contact" element={<Contact />} />
                  <Route path="policies" element={<Policies />} />
                  <Route path="*" element={<NotFound />} />
                </Route>
              </Routes>
            </Suspense>
          </ToastProvider>
        </SavedProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}
