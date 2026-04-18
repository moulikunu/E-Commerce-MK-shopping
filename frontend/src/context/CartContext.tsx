/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useReducer, useEffect, ReactNode } from "react";
import { Product } from "@/data/products";
import { cartAPI } from "@/services/api";
import { useAuth } from "./AuthContext";

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  loading: boolean;
  synced: boolean;
}

type CartAction =
  | { type: "ADD_TO_CART"; product: Product }
  | { type: "REMOVE_FROM_CART"; productId: number }
  | { type: "UPDATE_QUANTITY"; productId: number; quantity: number }
  | { type: "CLEAR_CART" }
  | { type: "SET_CART"; items: CartItem[] }
  | { type: "SET_LOADING"; loading: boolean }
  | { type: "SET_SYNCED"; synced: boolean };

const CartContext = createContext<{
  state: CartState;
  dispatch: React.Dispatch<CartAction>;
  totalItems: number;
  totalPrice: number;
  addToCart: (product: Product) => Promise<void>;
  removeFromCart: (productId: number) => Promise<void>;
  updateQuantity: (productId: number, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
} | null>(null);

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_TO_CART": {
      const existing = state.items.find((i) => i.product.id === action.product.id);
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.product.id === action.product.id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        };
      }
      return { ...state, items: [...state.items, { product: action.product, quantity: 1 }] };
    }
    case "REMOVE_FROM_CART":
      return { ...state, items: state.items.filter((i) => i.product.id !== action.productId) };
    case "UPDATE_QUANTITY":
      if (action.quantity <= 0) {
        return { ...state, items: state.items.filter((i) => i.product.id !== action.productId) };
      }
      return {
        ...state,
        items: state.items.map((i) =>
          i.product.id === action.productId ? { ...i, quantity: action.quantity } : i
        ),
      };
    case "CLEAR_CART":
      return { ...state, items: [] };
    case "SET_CART":
      return { ...state, items: action.items };
    case "SET_LOADING":
      return { ...state, loading: action.loading };
    case "SET_SYNCED":
      return { ...state, synced: action.synced };
    default:
      return state;
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { 
    items: [], 
    loading: false,
    synced: false 
  });
  const { user } = useAuth();

  // Get cart key based on user (separate cart for each user)
  const getCartKey = () => {
    return user ? `cart_${user._id}` : 'cart_guest';
  };

  // Load cart from localStorage on mount or when user changes
  useEffect(() => {
    const cartKey = getCartKey();
    const savedCart = localStorage.getItem(cartKey);
    if (savedCart) {
      try {
        const items = JSON.parse(savedCart);
        dispatch({ type: "SET_CART", items });
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
      }
    } else {
      // Clear cart if no saved cart for this user
      dispatch({ type: "SET_CART", items: [] });
    }
    // Reset synced status when user changes
    dispatch({ type: "SET_SYNCED", synced: false });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?._id]); // Re-run when user ID changes

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    const cartKey = getCartKey();
    localStorage.setItem(cartKey, JSON.stringify(state.items));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.items, user?._id]);

  // Sync cart with backend when user logs in
  useEffect(() => {
    const syncWithBackend = async () => {
      if (user && !state.synced) {
        try {
          dispatch({ type: "SET_LOADING", loading: true });
          
          // First, fetch the cart from backend
          const response = await cartAPI.getCart();
          
          if (response.success && response.data && response.data.items.length > 0) {
            // User has items in database, load them
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const backendItems: CartItem[] = response.data.items.map((item: any) => ({
              product: {
                id: parseInt(item.productId),
                title: item.title,
                price: item.price,
                originalPrice: item.originalPrice,
                image: item.image,
                category: item.category,
                brand: item.brand,
              } as Product,
              quantity: item.quantity,
            }));
            
            // If user also has local items, merge them
            if (state.items.length > 0) {
              const localItems = state.items.map(item => ({
                id: item.product.id,
                title: item.product.title,
                price: item.product.price,
                originalPrice: item.product.originalPrice,
                image: item.product.image,
                category: item.product.category,
                brand: item.product.brand,
                quantity: item.quantity,
              }));
              
              // Sync local items with backend
              await cartAPI.syncCart(localItems);
              
              // Fetch updated cart after sync
              const updatedResponse = await cartAPI.getCart();
              if (updatedResponse.success && updatedResponse.data) {
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                const mergedItems: CartItem[] = updatedResponse.data.items.map((item: any) => ({
                  product: {
                    id: parseInt(item.productId),
                    title: item.title,
                    price: item.price,
                    originalPrice: item.originalPrice,
                    image: item.image,
                    category: item.category,
                    brand: item.brand,
                  } as Product,
                  quantity: item.quantity,
                }));
                dispatch({ type: "SET_CART", items: mergedItems });
              }
            } else {
              // No local items, just use backend items
              dispatch({ type: "SET_CART", items: backendItems });
            }
          } else if (state.items.length > 0) {
            // No backend cart but has local items, sync them
            const localItems = state.items.map(item => ({
              id: item.product.id,
              title: item.product.title,
              price: item.product.price,
              originalPrice: item.product.originalPrice,
              image: item.product.image,
              category: item.product.category,
              brand: item.product.brand,
              quantity: item.quantity,
            }));
            
            await cartAPI.syncCart(localItems);
          }
          
          dispatch({ type: "SET_SYNCED", synced: true });
        } catch (error) {
          console.error('Error syncing cart:', error);
          dispatch({ type: "SET_SYNCED", synced: true }); // Mark as synced even on error to prevent infinite loops
        } finally {
          dispatch({ type: "SET_LOADING", loading: false });
        }
      }
    };

    syncWithBackend();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?._id, state.synced]); // Depend on user ID and synced status

  // Reset sync status when user logs out
  useEffect(() => {
    if (!user) {
      dispatch({ type: "SET_SYNCED", synced: false });
    }
  }, [user]);

  const addToCart = async (product: Product) => {
    dispatch({ type: "ADD_TO_CART", product });
    
    if (user) {
      try {
        await cartAPI.addItem({
          productId: product.id.toString(),
          title: product.title,
          price: product.price,
          originalPrice: product.originalPrice,
          image: product.image,
          category: product.category,
          brand: product.brand,
          quantity: 1,
        });
      } catch (error) {
        console.error('Error adding to cart in backend:', error);
      }
    }
  };

  const removeFromCart = async (productId: number) => {
    dispatch({ type: "REMOVE_FROM_CART", productId });
    
    if (user) {
      try {
        await cartAPI.removeItem(productId.toString());
      } catch (error) {
        console.error('Error removing from cart in backend:', error);
      }
    }
  };

  const updateQuantity = async (productId: number, quantity: number) => {
    dispatch({ type: "UPDATE_QUANTITY", productId, quantity });
    
    if (user) {
      try {
        if (quantity > 0) {
          await cartAPI.updateQuantity(productId.toString(), quantity);
        } else {
          await cartAPI.removeItem(productId.toString());
        }
      } catch (error) {
        console.error('Error updating quantity in backend:', error);
      }
    }
  };

  const clearCart = async () => {
    dispatch({ type: "CLEAR_CART" });
    
    if (user) {
      try {
        await cartAPI.clearCart();
      } catch (error) {
        console.error('Error clearing cart in backend:', error);
      }
    }
  };

  const totalItems = state.items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = state.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

  return (
    <CartContext.Provider value={{ 
      state, 
      dispatch, 
      totalItems, 
      totalPrice,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}
