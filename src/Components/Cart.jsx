import React from 'react'
import useCart from '../Context/CartContext'

const Cart = () => {

    const {cart, removeFromCart} = useCart()

     const removeCart = (element)=>{
        console.log(element);
        removeFromCart(element)
    }

    return (
        <div className="max-w-xl mx-auto">

            <h1 className="text-2xl font-semibold mb-6">
                Cart Items
            </h1>

            {cart.length === 0 ? (
                <p className="text-gray-500">Your cart is empty</p>
            ) : (

                cart.map((product)=>{
                    return(
                        <div
                          key={product.id}
                          className="bg-white border rounded-md p-4 mb-3 shadow-sm"
                        >
                            <h1 className="font-medium">{product.name}</h1>
                            <h1 className="text-gray-600">₹ {product.price}</h1>
                            
                        <button
                          className="bg-red-500 text-white px-4 py-2 rounded"
                          onClick={()=> removeCart(product.id)}
                        >
                          Remove
                        </button>
                        </div>
                    )
                })

            )}

        </div>
    )
}

export default Cart