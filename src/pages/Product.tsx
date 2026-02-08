import { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ShoppingBag, Check, Heart } from 'lucide-react';
import gsap from 'gsap';
import { getProductById, products } from '@/data/products';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { toast } from 'sonner';

export function Product() {
  const { id } = useParams<{ id: string }>();
  const product = getProductById(id || '');
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(undefined);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }
      );
    }
  }, [product]);

  if (!product) {
    return (
      <main className="relative bg-[#F6F5F2] min-h-screen pt-32 pb-20">
        <div className="w-full px-6 lg:px-12 text-center">
          <h1 className="font-serif text-4xl text-[#2B2B2B]">Product not found</h1>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 mt-6 text-[#2F5D50] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to shop
          </Link>
        </div>
      </main>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize);
    toast.success(`${product.name} added to cart`);
  };

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <main className="relative bg-[#F6F5F2] min-h-screen pt-28 pb-20">
      <div ref={contentRef} className="w-full px-6 lg:px-12">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-8">
          <Link to="/shop" className="text-sm text-[#6E6A63] hover:text-[#2B2B2B]">
            Shop
          </Link>
          <span className="text-[#6E6A63]">/</span>
          <span className="text-sm text-[#2B2B2B]">{product.name}</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* Image Gallery */}
          <div className="w-full lg:w-1/2">
            <div className="relative aspect-square bg-white rounded-xl overflow-hidden shadow-[0_10px_28px_rgba(0,0,0,0.08)]">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-3 mt-4">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                      selectedImage === index
                        ? 'border-[#2F5D50]'
                        : 'border-transparent hover:border-[#E9E4DC]'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="w-full lg:w-1/2">
            <span className="text-xs uppercase tracking-[0.14em] text-[#2F5D50] font-medium">
              {product.category.replace('-', ' ')}
            </span>
            <h1 className="mt-3 font-serif text-4xl lg:text-5xl text-[#2B2B2B]">
              {product.name}
            </h1>
            <p className="mt-4 font-serif text-2xl text-[#2B2B2B]">
              ${product.price}
            </p>
            <p className="mt-6 text-[#6E6A63] leading-relaxed">
              {product.description}
            </p>

            {/* Size Selection */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mt-8">
                <h3 className="text-sm uppercase tracking-[0.14em] text-[#2B2B2B] font-medium mb-3">
                  Size
                </h3>
                <div className="flex flex-wrap gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 rounded-lg border transition-colors ${
                        selectedSize === size
                          ? 'border-[#2F5D50] bg-[#2F5D50] text-white'
                          : 'border-[#E9E4DC] text-[#2B2B2B] hover:border-[#2F5D50]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mt-8">
              <h3 className="text-sm uppercase tracking-[0.14em] text-[#2B2B2B] font-medium mb-3">
                Quantity
              </h3>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-full border border-[#E9E4DC] flex items-center justify-center text-[#2B2B2B] hover:border-[#2F5D50] transition-colors"
                >
                  -
                </button>
                <span className="w-8 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-full border border-[#E9E4DC] flex items-center justify-center text-[#2B2B2B] hover:border-[#2F5D50] transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Button
                onClick={handleAddToCart}
                className="flex-1 bg-[#2F5D50] hover:bg-[#2F5D50]/90 text-white rounded-full py-6"
              >
                <ShoppingBag className="w-5 h-5 mr-2" />
                Add to Cart
              </Button>
              <Button
                variant="outline"
                className="border-[#E9E4DC] text-[#2B2B2B] hover:bg-[#E9E4DC] rounded-full py-6"
              >
                <Heart className="w-5 h-5 mr-2" />
                Wishlist
              </Button>
            </div>

            {/* Features */}
            <div className="mt-10 pt-10 border-t border-[#E9E4DC]">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-[#2F5D50]" />
                  <span className="text-sm text-[#6E6A63]">Handcrafted</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-[#2F5D50]" />
                  <span className="text-sm text-[#6E6A63]">UV Resistant</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-[#2F5D50]" />
                  <span className="text-sm text-[#6E6A63]">Unique Design</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-[#2F5D50]" />
                  <span className="text-sm text-[#6E6A63]">Made to Order</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-24">
            <h2 className="font-serif text-3xl text-[#2B2B2B] mb-8">
              You may also like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((related) => (
                <Link
                  key={related.id}
                  to={`/product/${related.id}`}
                  className="group bg-white rounded-xl overflow-hidden shadow-[0_10px_28px_rgba(0,0,0,0.08)] hover:shadow-[0_18px_45px_rgba(0,0,0,0.12)] transition-shadow"
                >
                  <div className="relative aspect-square overflow-hidden">
                    <img
                      src={related.image}
                      alt={related.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-serif text-lg text-[#2B2B2B] group-hover:text-[#2F5D50] transition-colors">
                      {related.name}
                    </h3>
                    <p className="mt-2 text-[#2F5D50] font-medium">
                      ${related.price}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
