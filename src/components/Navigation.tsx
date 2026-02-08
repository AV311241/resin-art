import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, ShoppingBag, Menu, X, Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { items, totalItems, totalPrice, removeFromCart, updateQuantity, isCartOpen, setIsCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Shop', href: '/shop' },
    { name: 'Collections', href: '/collections' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#F6F5F2]/95 backdrop-blur-sm shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="w-full px-6 lg:px-12">
        <nav className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <span className="font-serif text-2xl lg:text-3xl text-[#2B2B2B] tracking-tight">
              Resin Art Gallery
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={`text-xs uppercase tracking-[0.14em] font-medium transition-colors duration-300 ${
                  isActive(link.href)
                    ? 'text-[#2F5D50]'
                    : 'text-[#6E6A63] hover:text-[#2B2B2B]'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <button
              className="p-2 text-[#6E6A63] hover:text-[#2B2B2B] transition-colors"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Cart */}
            <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
              <SheetTrigger asChild>
                <button
                  className="p-2 text-[#6E6A63] hover:text-[#2B2B2B] transition-colors relative"
                  aria-label="Cart"
                >
                  <ShoppingBag className="w-5 h-5" />
                  {totalItems > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#2F5D50] text-white text-[10px] font-medium rounded-full flex items-center justify-center">
                      {totalItems}
                    </span>
                  )}
                </button>
              </SheetTrigger>
              <SheetContent className="w-full sm:max-w-md bg-[#F6F5F2] border-l border-[#E9E4DC]">
                <SheetHeader>
                  <SheetTitle className="font-serif text-2xl text-[#2B2B2B]">Your Cart</SheetTitle>
                </SheetHeader>
                <div className="mt-8 flex flex-col h-[calc(100vh-180px)]">
                  {items.length === 0 ? (
                    <div className="flex-1 flex flex-col items-center justify-center text-center">
                      <ShoppingBag className="w-16 h-16 text-[#E9E4DC] mb-4" />
                      <p className="text-[#6E6A63] font-serif text-lg">Your cart is empty</p>
                      <p className="text-sm text-[#6E6A63]/70 mt-2">Add some beautiful pieces to get started</p>
                      <Button
                        onClick={() => setIsCartOpen(false)}
                        className="mt-6 bg-[#2F5D50] hover:bg-[#2F5D50]/90 text-white rounded-full px-8"
                        asChild
                      >
                        <Link to="/shop">Continue Shopping</Link>
                      </Button>
                    </div>
                  ) : (
                    <>
                      <div className="flex-1 overflow-auto space-y-6 pr-2">
                        {items.map((item) => (
                          <div key={`${item.product.id}-${item.size}-${item.color}`} className="flex gap-4">
                            <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#E9E4DC] flex-shrink-0">
                              <img
                                src={item.product.image}
                                alt={item.product.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-serif text-[#2B2B2B] truncate">{item.product.name}</h4>
                              {item.size && (
                                <p className="text-xs text-[#6E6A63] mt-0.5">{item.size}</p>
                              )}
                              <p className="text-sm text-[#2F5D50] font-medium mt-1">
                                ${item.product.price}
                              </p>
                              <div className="flex items-center gap-3 mt-2">
                                <button
                                  onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                  className="w-6 h-6 rounded-full border border-[#E9E4DC] flex items-center justify-center text-[#6E6A63] hover:border-[#2F5D50] hover:text-[#2F5D50] transition-colors"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="text-sm text-[#2B2B2B] w-4 text-center">{item.quantity}</span>
                                <button
                                  onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                  className="w-6 h-6 rounded-full border border-[#E9E4DC] flex items-center justify-center text-[#6E6A63] hover:border-[#2F5D50] hover:text-[#2F5D50] transition-colors"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                            <button
                              onClick={() => removeFromCart(item.product.id)}
                              className="text-[#6E6A63] hover:text-red-500 transition-colors self-start"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                      <div className="border-t border-[#E9E4DC] pt-6 mt-6">
                        <div className="flex justify-between items-center mb-4">
                          <span className="text-[#6E6A63]">Subtotal</span>
                          <span className="font-serif text-xl text-[#2B2B2B]">${totalPrice}</span>
                        </div>
                        <p className="text-xs text-[#6E6A63] mb-4">Shipping calculated at checkout</p>
                        <Button className="w-full bg-[#2F5D50] hover:bg-[#2F5D50]/90 text-white rounded-full py-6">
                          Proceed to Checkout
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => setIsCartOpen(false)}
                          className="w-full mt-3 border-[#2B2B2B] text-[#2B2B2B] hover:bg-[#2B2B2B] hover:text-white rounded-full py-6 transition-colors"
                          asChild
                        >
                          <Link to="/shop">Continue Shopping</Link>
                        </Button>
                      </div>
                    </>
                  )}
                </div>
              </SheetContent>
            </Sheet>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 text-[#6E6A63] hover:text-[#2B2B2B] transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-full left-0 right-0 bg-[#F6F5F2]/98 backdrop-blur-sm border-t border-[#E9E4DC] transition-all duration-300 ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="px-6 py-8 space-y-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block text-sm uppercase tracking-[0.14em] font-medium transition-colors ${
                isActive(link.href)
                  ? 'text-[#2F5D50]'
                  : 'text-[#6E6A63] hover:text-[#2B2B2B]'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
