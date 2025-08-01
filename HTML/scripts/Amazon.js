import { products } from "../Model/product.js";
let ProductHtml='';
products.forEach((product)=>{
ProductHtml+=`
 <div class="product-container">
            <div class="product-image-container">
            <img src="${product.image}" alt="" class="product-image">
        </div>
        
        <div class="product-name">
            ${product.name}
        </div>
        <div class="product-price">
         ${product.price}   
        </div>
        <div class="product-quantity-container">
            <select name="" id=""  class="js-quantity-selector-${product.id}">
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
                <option value="6">6</option>
                <option value="7">7</option>
                <option value="8">8</option>
                <option value="9">9</option>
            </select>
        </div>
        <div class="product-spacer">
        </div>
        <div class="added-to-cart added-to-cart-${product.id}">
            Added
        </div>
          <button class="add-to-cart-button js-add-to-cart" data-product-id="${product.id}"> Add To Cart</button>
      </div>
`
})


document.querySelector('.js-product-grid').innerHTML=ProductHtml;

document.querySelectorAll('.js-add-to-cart').forEach((button)=>
{
button.addEventListener('click',()=>{
const productId=button.dataset.productId;

let matchingItem;

cart.forEach((item)=>{
if(productId === item.productId)
{
matchingItem=item;
}
})

const  quantityselctor=document.querySelector(`.js-quantity-selector-${productId}`)
const quantity=Number(quantityselctor.value);

console.log(quantity);
console.log(cart);

if (matchingItem)
{
    matchingItem.quantity+=1;
}

else
{
cart.push({
    productId,
    quantity
})
}

let cartQuantity=0;
cart.forEach((item)=>{
cartQuantity+=item.quantity;

})
document.querySelector('.js-cart-quantity').innerHTML=cartQuantity;
const addedtocart=document.querySelector(`.added-to-cart-${productId}`);
addedtocart.classList.add('add-to-cart-visible');
setTimeout(()=>{
    addedtocart.classList.remove('add-to-cart-visible');
},2000)






})
})
