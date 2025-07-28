
import { cart,RemoveCart,CalculateCartQuantity,updatenewquantity,updateDeliveryOption } from "../../data/cart.js";
import { products } from "../../data/products.js";
import { FormatCurency } from "../Utils/Money.js";
import { deliveryOptions ,GetDeliveryOption} from "../../data/deliveryoption.js";
import { GetProducts } from "../../data/products.js";
import { RenderPaymentSummary } from "./paymentsummary.js";
import { loadProducts } from "../../data/products.js";
export function RenderOrderSummary()
   
   
   {
  
                                        
                                        let CartSummaryHTML='';
                                        cart.forEach((Cartitem)=>{
                                            const productId=Cartitem.productId;
                                       
                                            const matchingProduct=GetProducts(productId);


                                            const deliveryOptionId=Cartitem.deliveryOptionId;

                                            const deliveryOption=GetDeliveryOption(deliveryOptionId);

                                          
                                            const  today=dayjs();
                                            const deliveryDate= today.add(
                                            deliveryOption.deliveryDays,
                                            'days'
                                            );   
                                        const dateString=deliveryDate.format('dddd, MMMM  D');
                                        

                                        
                                        
                                        CartSummaryHTML +=  `<div class="cart-item-container   
                                        
                                        js-cart-item-container-${matchingProduct.id}">
                                                                                <div class="delivery-date">
                                                                                Delivery date: ${dateString}
                                                                                </div>

                                                                                <div class="cart-item-details-grid">
                                                                                <img class="product-image"
                                                                                    src="${matchingProduct.image}">

                                                                                <div class="cart-item-details">
                                                                                    <div class="product-name">
                                                                                ${matchingProduct.name}
                                                                                    </div>
                                                                                    <div class="product-price">
                                                                                    ${FormatCurency(matchingProduct.priceCents)}
                                                                                    </div>
                                                                                    <div class="product-quantity">
                                                                                    <span>
                                                                                        Quantity: <span class="quantity-label  js-quantity-label-${matchingProduct.id}">${Cartitem.quantity}</span>
                                                                                    </span>
                                                                                    <span class="update-quantity-link link-primary js-update-quantity"  data-product-id=${matchingProduct.id}>
                                                                                        Update
                                                                                    </span>
                                                                                    <input class="update-input   js-quantity-input-${matchingProduct.id}">
                                                                                    <span class="update-save-btn  js-save-link"  data-product-id=${matchingProduct.id}>
                                                                                    Save
                                                                                    </span>
                                                                                    <span class="delete-quantity-link link-primary  js-delete-link"  data-product-id=${matchingProduct.id}>
                                                                                        Delete
                                                                                    </span>
                                                                                    </div>
                                                                                </div>

                                                                                <div class="delivery-options">
                                                                                    <div class="delivery-options-title">
                                                                                    Choose a delivery option:
                                                                                    </div>
                                                                                ${DeliveryOptionHTML(matchingProduct,Cartitem)}
                                                                                    
                                                                                </div>
                                                                                </div>
                                                                                
                                                                                </div>`;



                                        })

                                        function DeliveryOptionHTML(matchingProduct,Cartitem)
                                        {
                                            let HTML='';
                                        deliveryOptions.forEach((deliveryOption)=>{
                                                            
                                            const  today=dayjs();
                                                            const deliveryDate= today.add(
                                                                deliveryOption.deliveryDays,
                                                                'days'
                                                            );   
                                                            const dateString=deliveryDate.format('dddd, MMMM  D');


                                                            const priceString= deliveryOption.priceCents === 0 ? 'FREE' :
                                                            `$${FormatCurency(deliveryOption.priceCents)} - `
                                                            const isChecked=deliveryOption.id === Cartitem.deliveryOptionId;
                                            
                                                            HTML += ` <div class="delivery-option js-delivery-option  "
                                                            data-product-id="${matchingProduct.id}" data-delivery-option-id="${deliveryOption.id}"  >
                                                                                    <input type="radio"
                                                                                    ${isChecked ? 'checked': ''}
                                                                                                class="delivery-option-input"
                                                                                                        name="delivery-option-${matchingProduct.id}">
                                                                                                <div>

                                                                                            <div class="delivery-option-date">
                                                                                                        ${dateString}
                                                                                            </div>

                                                                                            <div class="delivery-option-price">
                                                                                                ${priceString} - Shipping
                                                                                            </div>
                                                                                            
                                                                                    </div>
                                                                                </div>
                                        `
                                        })
                                        return HTML;
                                        }




                                        document.querySelector('.js-order-summary')
                                        .innerHTML=CartSummaryHTML;


                                        document.querySelectorAll('.js-delete-link')
                                        .forEach((link)=>
                                        {
                                        link.addEventListener('click',()=>{
                                        const {productId} =link.dataset;
                                        RemoveCart(productId);
                                        const container=document.querySelector(`.js-cart-item-container-${productId}`);
                                        console.log(container);
                                        container.remove();
                                        RenderPaymentSummary();
                                        UpdateCartQuantity();
                                        })
                                        })


                                        function UpdateCartQuantity()
                                        {
                                        const cartQuantity=CalculateCartQuantity();

                                        document.querySelector('.js-checkout-items')
                                        .innerHTML = `${cartQuantity} items`;
                                        }

                                        
                                        UpdateCartQuantity();


                                        document.querySelectorAll('.update-quantity-link')
                                        .forEach((link)=>{
                                        link.addEventListener('click',()=>{
                                            const productId=link.dataset.productId;
                                            const container=document.querySelector(`.js-cart-item-container-${productId}`)
                                            container.classList.add('edit-input');
                                            
                                        })
                                        })

                                        document.querySelectorAll('.js-save-link')
                                        .forEach((link)=>{
                                        link.addEventListener('click',()=>{
                                        const {productId}=link.dataset;
                                        const container=document.querySelector(`.js-cart-item-container-${productId}`)
                                        container.classList.remove('edit-input');

                                        const quantityupdate=document.querySelector(`.js-quantity-input-${productId}`)
                                        const newquantity=Number(quantityupdate.value);
                                        updatenewquantity(productId,newquantity);

                                        const updatedquantity=document.querySelector(`.js-quantity-label-${productId}`)
                                        updatedquantity.innerHTML=newquantity;


                                        UpdateCartQuantity();
                                        })
                                        })



                                        document.querySelectorAll('.js-delivery-option')
                                        .forEach((element)=>{
                                        element.addEventListener('click',()=>{
                                            const { productId,deliveryOptionId} =element.dataset
                                        updateDeliveryOption(productId,deliveryOptionId)
                                        RenderOrderSummary();
                                        RenderPaymentSummary();
                                        })
                                        })
}
