const products = [
{
id:1,
name:"Laptop",
price:60000,
rating:4.8,
category:"Electronics",
image:"images/laptop.jpg"
},
{
id:2,
name:"Smartphone",
price:25000,
rating:4.6,
category:"Electronics",
image:"images/phone.jpg"
},
{
id:3,
name:"Headphones",
price:3500,
rating:4.5,
category:"Accessories",
image:"images/headphones.jpg"
},
{
id:4,
name:"Smart Watch",
price:4500,
rating:4.4,
category:"Accessories",
image:"images/watch.jpg"
},
{
id:5,
name:"Running Shoes",
price:3000,
rating:4.7,
category:"Fashion",
image:"images/shoes.jpg"
},
{
id:6,
name:"Backpack",
price:1800,
rating:4.3,
category:"Fashion",
image:"images/bag.jpg"
},
{
id:7,
name:"Keyboard",
price:1500,
rating:4.2,
category:"Accessories",
image:"images/keyboard.jpg"
},
{
id:8,
name:"Mouse",
price:900,
rating:4.1,
category:"Accessories",
image:"images/mouse.jpg"
}
];
const productList = document.getElementById("productList");
const searchInput = document.getElementById("search");
const categoryFilter = document.getElementById("category");
const sortFilter = document.getElementById("sort");

displayProducts(products);

function displayProducts(items){

productList.innerHTML="";

if(items.length===0){

productList.innerHTML="<h2>No Products Found</h2>";
return;

}

items.forEach(product=>{

const card=document.createElement("div");

card.classList.add("card");

card.innerHTML=`

<img src="${product.image}" alt="${product.name}">

<h2>${product.name}</h2>

<p>${product.category}</p>

<p class="price">₹${product.price}</p>

<p class="rating">⭐ ${product.rating}</p>

`;

productList.appendChild(card);

});

}

function filterProducts(){

let filtered=[...products];

const searchValue=searchInput.value.toLowerCase();

filtered=filtered.filter(product=>

product.name.toLowerCase().includes(searchValue)

);

if(categoryFilter.value!=="all"){

filtered=filtered.filter(product=>

product.category===categoryFilter.value

);

}

if(sortFilter.value==="low"){

filtered.sort((a,b)=>a.price-b.price);

}

else if(sortFilter.value==="high"){

filtered.sort((a,b)=>b.price-a.price);

}

else if(sortFilter.value==="rating"){

filtered.sort((a,b)=>b.rating-a.rating);

}

displayProducts(filtered);

}

searchInput.addEventListener("input",filterProducts);

categoryFilter.addEventListener("change",filterProducts);

sortFilter.addEventListener("change",filterProducts);