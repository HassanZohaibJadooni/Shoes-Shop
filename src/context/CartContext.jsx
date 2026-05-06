import React, { createContext, useState, useContext, useEffect } from 'react';
import { toast } from 'react-toastify';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) setCartItems(JSON.parse(savedCart));
    }, []);

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (shoe) => {
        let isExisting = false;

        setCartItems(prev => {
            const existing = prev.find(item => item.id === shoe.id);
            if (existing) {
                isExisting = true;
                return prev.map(item =>
                    item.id === shoe.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prev, { ...shoe, quantity: 1 }];
        });

        // Toast ko setState ke bahar call karo
        if (isExisting) {
            toast.info("Quantity increased in cart");
        } else {
            toast.success("Added to cart!");
        }
    };

    const updateQuantity = (id, newQty) => {
        if (newQty < 1) return;
        setCartItems(prev =>
            prev.map(item =>
                item.id === id ? { ...item, quantity: newQty } : item
            )
        );
    };

    const removeFromCart = (id) => {
        setCartItems(prev => prev.filter(item => item.id !== id));
        toast.success("Removed from cart"); // Ye theek hai kyunki setState ke bahar hai
    };

    const getTotalPrice = () => {
        return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    };

    const clearCart = () => {
        setCartItems([]);
        localStorage.removeItem('cart');
    };

    return (
        <CartContext.Provider value={{
            cartItems,
            addToCart,
            updateQuantity,
            removeFromCart,
            getTotalPrice,
            clearCart
        }}>
            {children}
        </CartContext.Provider>
    );
};