import { Navigation, Header } from '@/widgets/header';
import { Footer } from '@/widgets/footer';
import { ShoppingCart } from '@/widgets/shopping-cart';
import { DesignTool } from '@/widgets/design-tool';
import { CheckoutForm } from '@/widgets/checkout';

export default function OrderPage() {
  return (
    <div className="flex flex-col min-h-screen bg-cream">
      <Navigation />
      <Header />

      <main className="flex-1 px-2 py-4 max-w-screen-xl mx-auto w-full">
        <div className="flex flex-col gap-4 md:grid md:grid-cols-1 xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)_minmax(0,2fr)] md:items-start">
          <ShoppingCart />
          <DesignTool />
          <CheckoutForm />
        </div>
      </main>

      <Footer />
    </div>
  );
}
