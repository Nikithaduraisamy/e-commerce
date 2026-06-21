import "./ProductCard.css"
import { useState } from "react"

function ProductCard(props){

const [added,setAdded]=useState(false)

const handleCart=()=>{

props.addToCart()

setAdded(true)

}

const buyNow=()=>{

alert(
`${props.name} purchased`
)

}

return(

<div className="product-card">

<img
src={props.image}
alt={props.name}
/>

<div className="product-info">

<h2>{props.name}</h2>

<p>{props.category}</p>

<h3>₹{props.price}</h3>

<button
onClick={handleCart}
disabled={added}
>

{
added
?
"Added To Cart ✅"
:
"Add To Cart"
}

</button>

<button
className="buy-btn"
onClick={buyNow}
>

Buy Now

</button>

</div>

</div>

)

}

export default ProductCard