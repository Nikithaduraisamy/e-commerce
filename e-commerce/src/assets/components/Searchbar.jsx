import "./Searchbar.css"

function Searchbar(
{
search,
setSearch
}
){

return(

<div className="search">

<input

type="text"

placeholder=
"Search products"

value={search}

onChange={
(e)=>

setSearch(
e.target.value
)

}

/>

</div>

)

}

export default Searchbar