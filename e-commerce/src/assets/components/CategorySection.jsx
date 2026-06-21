import "./CategorySection.css"

function CategorySection(){

const categories=[

"Electronics",
"Fashion",
"Beauty",
"Sports"

]

return(

<div className="category">

<h1>
Shop by Category
</h1>

<div className="category-container">

{

categories.map(
(category,index)=>

<div
className="card"
key={index}
>

<p>
{category}
</p>

</div>

)

}

</div>

</div>

)

}

export default CategorySection