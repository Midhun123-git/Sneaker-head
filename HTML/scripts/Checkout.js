import { cart ,RemovefromCart,CalculateCartQuantity,Updatequantity} from "./cart.js";
import { products } from "../Model/product.js";
let CartSummaryHTML='';
cart.forEach((Cartitem)=>{
const productId=Cartitem.productId;
let matchingProduct ;
products.forEach((product)=>{
if(product.id === productId)
{
    matchingProduct=product;
}
})

CartSummaryHTML+=`
    <div class="cart-item-conatiner 
    js-cart-item-conatiner-${matchingProduct.id}">
                                    <div class="delivery-date">
                                        Delivery Date Tuesday July 23
                                    </div>
                            <div class="cart-items-details-grid">
                                <img src="${matchingProduct.image}" alt="" class="product-image">
                            
                                    <div class="cart-item-details">
                                            <div class="product-name">
                                               ${matchingProduct.name}
                                            </div>

                                            <div class="product-price">
                                                ${matchingProduct.price}
                                            </div>

                                            <div class="product-quantity">

                                                <span>
                                                    Quantity:<span class="quantity-label js-quantity-label-${matchingProduct.id}">${Cartitem.quantity}</span>
                                                </span>
                                                <span class="update-quantity-link js-update-link" data-product-id="${matchingProduct.id}">
                                                    Update
                                                </span>
                                            <input class="quantity-input js-quantity-input-${matchingProduct.id}">
                                            <span class="save-quantity-link js-save-link" data-product-id="${matchingProduct.id}">Save</span>                                                
                                                <span class="delete-quantity-link  js-delete-link" data-product-id="${matchingProduct.id}">
                                                    Delete
                                                </span>
                                        
                                            </div>
                                    </div>

                                    <div class="delivery-options">
                                        <div class="delivery-options-title">
                                            Choose A Delivery Option
                                        </div>
                                        <div class="delivery-option">
                                            <input type="radio" checked class="delivery-option-input" name="delivery-option1">
                                            <div>
                                                <div class="delivery-option-date">
                                                    Tuesday June 21
                                                </div>

                                                <div class="delivery-option-price">
                                                    Free Shipping
                                                </div>

                                            </div>
                                        </div>

                                        <div class="delivery-option">
                                            <input type="radio" checked class="delivery-option-input" name="delivery-option1">
                                            <div>
                                                <div class="delivery-option-date">
                                                    Tuesday June 21
                                                </div>

                                                <div class="delivery-option-price">
                                                    Free Shipping
                                                </div>
                                                
                                            </div>
                                        </div>


                                        <div class="delivery-option">
                                            <input type="radio" checked class="delivery-option-input" name="delivery-option1">
                                            <div>
                                                <div class="delivery-option-date">
                                                    Tuesday June 21
                                                </div>

                                                <div class="delivery-option-price">
                                                    Free Shipping
                                                </div>
                                                
                                            </div>
                                        </div>


                                    </div>
                                </div>
    </div>
`
document.querySelector('.js-order-summary').innerHTML=CartSummaryHTML;

document.querySelectorAll('.js-delete-link').forEach((link)=>{
    link.addEventListener('click',()=>{
       const productId=link.dataset.productId;
      RemovefromCart(productId);
    const container=document.querySelector(`.js-cart-item-conatiner-${productId}`)
 container.remove();
 UpdateCartQuantity();
    })
})
})
function UpdateCartQuantity()
{
    const cartQuantity=CalculateCartQuantity();
    document.querySelector('.js-return-home-link').innerHTML=`${cartQuantity} Items`;
}

UpdateCartQuantity();

document.querySelectorAll('.js-update-link').forEach((link)=>{
link.addEventListener('click',()=>{
    const productId=link.dataset.productId;
    console.log(productId);
    const container=document.querySelector(`.js-cart-item-conatiner-${productId}`)
 container.classList.add('is-editing-quantity')
})
})

document.querySelectorAll('.js-save-link').forEach((link)=>{
link.addEventListener('click',()=>{
const productId=link.dataset.productId;
const container=document.querySelector(`.js-cart-item-conatiner-${productId}`);
container.classList.remove('is-editing-quantity')
const quantityInput=document.querySelector(`.js-quantity-input-${productId}`);
const newQuantity=Number(quantityInput.value);
Updatequantity(productId,newQuantity);

const quantitylabel=document.querySelector(`.js-quantity-label-${productId}`);
quantitylabel.innerHTML=newQuantity;
UpdateCartQuantity();
})
})