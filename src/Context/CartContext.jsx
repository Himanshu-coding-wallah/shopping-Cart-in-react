import React, { createContext, useContext, useState } from "react";

const CartContext = createContext({
    addToCart: ()=>{},
    removeFromCart: ()=>{},
})

export const CartProvider = CartContext.Provider

export default function useCart(){
    return useContext(CartContext)
}


