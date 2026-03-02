import { useState } from 'react'
import { CartProvider } from './Context/CartContext'
import Cart from './Components/Cart'
import Product from './Components/Product'
import Navbar from './Components/Navbar'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

function App() {

  const [cart, setCart] = useState([])

  const addToCart=(element)=>{
    setCart((prev)=>[...prev, element])
  }

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter(item => item.id !== id))
  }

  return (
    <BrowserRouter>

      <Navbar/>

      <CartProvider value={{addToCart,removeFromCart, cart, setCart}}>

        <div className="max-w-6xl mx-auto p-6">

          <Routes>
            <Route path='/' element={<Product/>}/>
            <Route path='/cart' element={<Cart/>}/>
          </Routes>

        </div>

      </CartProvider>

    </BrowserRouter>
  )
}

export default App