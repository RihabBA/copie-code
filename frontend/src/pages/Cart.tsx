
import { Button } from "@/components/ui/button";
import { useShoppingCart } from "@/hooks/use-shopping-cart";
import { AppLayout } from "@/components/layout/app-layout";
import { Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { toast } from "sonner";

const Cart = () => {
  const { items, removeItem, clearCart, cartTotal } = useShoppingCart();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCheckout = () => {
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      toast.success("Payment successful! Your items are now available in your library.");
      clearCart();
      setIsProcessing(false);
    }, 2000);
  };

  return (
    <AppLayout>
      <div className="container py-12 px-4 md:px-6">
        <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>
        
        {items.length === 0 ? (
          <div className="text-center py-12">
            <h2 className="text-xl font-medium mb-4">Your cart is empty</h2>
            <p className="text-muted-foreground mb-8">
              Looks like you haven't added any books to your cart yet.
            </p>
            <Link to="/books">
              <Button className="blue-gradient">Browse Books</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="border rounded-lg overflow-hidden">
                <div className="bg-muted p-4 border-b">
                  <div className="grid grid-cols-12 gap-4">
                    <div className="col-span-6">
                      <h3 className="font-medium">Product</h3>
                    </div>
                    <div className="col-span-3 text-right">
                      <h3 className="font-medium">Type</h3>
                    </div>
                    <div className="col-span-2 text-right">
                      <h3 className="font-medium">Price</h3>
                    </div>
                    <div className="col-span-1"></div>
                  </div>
                </div>
                
                {items.map((item) => (
                  <div key={item.id} className="p-4 border-b last:border-b-0">
                    <div className="grid grid-cols-12 gap-4 items-center">
                      <div className="col-span-6 flex items-center space-x-4">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="h-16 w-12 object-cover rounded"
                        />
                        <span className="font-medium">{item.name}</span>
                      </div>
                      <div className="col-span-3 text-right">
                        {/* Since we don't have type in the CartItem, we don't display it */}
                        <span>{/* item.type was removed */}</span>
                      </div>
                      <div className="col-span-2 text-right">
                        <span>${item.price.toFixed(2)}</span>
                      </div>
                      <div className="col-span-1 text-right">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          onClick={() => removeItem(item.id)}
                        >
                          <Trash2 className="h-4 w-4 text-muted-foreground" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="flex justify-between mt-4">
                <Button variant="outline" onClick={clearCart}>
                  Clear Cart
                </Button>
                <Link to="/books">
                  <Button variant="outline">
                    Continue Shopping
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="lg:col-span-1">
              <div className="border rounded-lg p-6">
                <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Items ({items.length})</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-medium">
                    <span className="text-muted-foreground">Total</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                </div>
                
                <Button 
                  className="w-full blue-gradient mt-4" 
                  onClick={handleCheckout}
                  disabled={isProcessing}
                >
                  {isProcessing ? "Processing..." : "Checkout with ClickToPay"}
                </Button>
                
                <p className="text-xs text-muted-foreground mt-4 text-center">
                  By completing your purchase, you agree to our Terms of Service and Privacy Policy.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default Cart;
