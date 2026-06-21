import "./App.css"
import Navbar from "./assets/components/Navbar"
import Hero from "./assets/components/Hero"
import CategorySection from "./assets/components/CategorySection"
import Searchbar from "./assets/components/Searchbar"
import Filterbar from "./assets/components/Filterbar"
import ProductCard from "./assets/components/ProductCard"
import Footer from "./assets/components/Footer"
import { useState } from "react"

function App(){

const [search,setSearch]=useState("")
const [cart,setCart]=useState(0)

const addToCart=()=>{
setCart(cart+1)
}

const products=[

{
category:"Electronics",
name:"Gaming Laptop",
price:69999,
image:"https://images.unsplash.com/photo-1593642632823-8f785ba67e45"
},

{
category:"Electronics",
name:"Wireless Mouse",
price:999,
image:"https://images.unsplash.com/photo-1527814050087-3793815479db"
},

{
category:"Electronics",
name:"Mechanical Keyboard",
price:3499,
image:"https://images.unsplash.com/photo-1511467687858-23d96c32e4ae"
},

{
category:"Fashion",
name:"Oversized Hoodie",
price:1999,
image:"https://images.unsplash.com/photo-1556821840-3a63f95609a7"
},

{
category:"Fashion",
name:"Sneakers",
price:2999,
image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff"
},

{
category:"Fashion",
name:"Denim Jacket",
price:2499,
image:"https://images.unsplash.com/photo-1541099649105-f69ad21f3246"
},

{
category:"Beauty",
name:"Face Serum",
price:899,
image:"https://images.unsplash.com/photo-1612817288484-6f916006741a"
},

{
category:"Beauty",
name:"Perfume",
price:2499,
image:"https://images.unsplash.com/photo-1594035910387-fea47794261f"
},

{
category:"Beauty",
name:"Lipstick",
price:799,
image:"https://images.unsplash.com/photo-1631214540553-ff044a3ff1d4"
},

{
category:"Sports",
name:"Basketball",
price:1499,
image:"https://images.unsplash.com/photo-1519861531473-9200262188bf"
},

{
category:"Sports",
name:"Running Shoes",
price:3999,
image:"https://images.unsplash.com/photo-1460353581641-37baddab0fa2"
},

{
category:"Sports",
name:"Cricket Bat",
price:2999,
image:"https://images.unsplash.com/photo-1624880357913-a8539238245b"
}

]

const filteredProducts=
products.filter((item)=>

item.name
.toLowerCase()
.includes(
search.toLowerCase()
)

)

return(
<>
<Navbar cart={cart}/>

<Hero/>

<CategorySection/>

<Searchbar
search={search}
setSearch={setSearch}
/>

<Filterbar/>

<div className="product-grid">

{
filteredProducts.map((item,index)=>

<ProductCard
key={index}
name={item.name}
price={item.price}
category={item.category}
image={item.image}
addToCart={addToCart}
/>

)
}

</div>

<Footer/>

</>
)

}

export default App