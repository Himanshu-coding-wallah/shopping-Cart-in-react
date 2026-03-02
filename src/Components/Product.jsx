import React from 'react'
import useCart from '../Context/CartContext'

const Product = () => {

    const {addToCart, removeFromCart} = useCart()
    
    const addCart = (element)=>{
        console.log(element.id);
        addToCart(element)
    }

   
  
    const products = [
        { id: 1, name: "Laptop", price: 75000 },
        { id: 2, name: "Smartphone", price: 30000 },
        { id: 3, name: "Headphones", price: 2500 },
        { id: 4, name: "Keyboard", price: 1200 },
        { id: 5, name: "Mouse", price: 800 }
    ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {products.map((element)=>{
            return(
                <div
                  key={element.id}
                  className="bg-white shadow-md rounded-lg p-6 border text-center"
                >

                    <h1 className="text-lg font-semibold mb-2">
                        {element.name}
                    </h1>

                    <h1 className="text-gray-600 mb-4">
                        ₹ {element.price}
                    </h1>

                    <div className="flex justify-center gap-3">

                        <button
                          className="bg-green-600 text-white px-4 py-2 rounded"
                          onClick={()=>addCart(element)}
                        >
                          Add
                        </button>


                    </div>

                </div>
            )
        })}

    </div>
  )
}

export default Product