import { MainSidebar } from "@/app/components/layout/main-sidebar";
import { Footer } from "@/app/components/layout/footer";
import { SidebarProvider, Sidebar, SidebarTrigger } from "@/app/components/ui/sidebar";
import { MobileBottomNav } from "./mobile-bottom-nav";
import { CartProvider } from "@/app/context/cart-context";
import { CartSheet } from "@/app/components/cards/cart-sheet";
import { Header } from "./header";

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <SidebarProvider>
        <div className="flex min-h-screen w-full">
          <Sidebar collapsible="icon" className="hidden md:flex">
            <MainSidebar />
          </Sidebar>
          
          <div className="flex flex-col flex-1 w-full md:w-[calc(100%-var(--sidebar-width))]">
            {/* Mobile Sidebar Trigger */}
            <div className="md:hidden fixed top-4 left-4 z-50">
              <SidebarTrigger />
            </div>
            
            <Header />
            
            <main className="flex-1 pt-16 md:pt-0 pb-16 md:pb-0">
              <div className="container mx-auto px-4 py-6">
                {children}
              </div>
            </main>
            
            <Footer />
          </div>
          
          <MobileBottomNav />
          <CartSheet />
        </div>
      </SidebarProvider>
    </CartProvider>
  );
}