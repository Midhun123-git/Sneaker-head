import { cart, RemovefromCart, CalculateCartQuantity, Updatequantity, UpdateDeliveryOption } from "../cart.js";
import { products} from "../../Model/product.js";
import { GetProducts ,getdeliveryoption} from "./paymentsummary.js";
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import { RenderPaymentSummary } from "./paymentsummary.js";
import { deliveryOptions } from "../deliveryoption.js";
import { formatCurency } from "./utils/money.js";
const today=dayjs();
const deliverydate=today.add(7,'days');
console.log(deliverydate);
console.log(deliverydate.format('dddd, MMMM D'))

export function Renderordersummary()
{



                    let CartSummaryHTML='';
                    cart.forEach((Cartitem)=>{
                    
                        const productId=Cartitem.productId;
                    
                        const  matchingProduct=GetProducts(productId);

                    

                    const  deliveryOptionId=Cartitem.deliveryOptionId;
                    
                const deliveryoption=getdeliveryoption(deliveryOptionId);
                   

                    const today=dayjs();
                    const DeliveryDate=today.add(
                    deliveryoption.deliveryDays,
                    'Days'
                    );
                    const DateString=DeliveryDate.format(
                        'dddd, MMMM D'
                    )

                    CartSummaryHTML+=`
                        <div class="cart-item-conatiner 
                        js-cart-item-conatiner-${matchingProduct.id}">
                                                        <div class="delivery-date">
                                                            Delivery Date ${DateString }
                                                        </div>
                                                <div class="cart-items-details-grid">
                                                    <img src="${matchingProduct.image}" alt="" class="product-image">
                                                
                                                        <div class="cart-item-details">
                                                                <div class="product-name">
                                                                ${matchingProduct.name}
                                                                </div>

                                                                <div class="product-price">
                                                                    ${formatCurency(matchingProduct.price)}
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
                                                        ${deliveryOptionHTML(matchingProduct,Cartitem)}

                                                        




                                                        </div>
                                                    </div>
                        </div>
                    `
                    function deliveryOptionHTML(matchingProduct,Cartitem)
                    {
                    let HTML=''; 
                    deliveryOptions.forEach((deliveryoption)=>{


                        const today=dayjs();
                        const DeliveryDate=today.add(
                    deliveryoption.deliveryDays,
                    'Days'
                        );
                        const DateString=DeliveryDate.format(
                            'dddd, MMMM D'
                        )


                    const price= deliveryoption.price === 0 ? 'Free': `${formatCurency(deliveryoption.price)}`
                    const Ischecked=deliveryoption.id === Cartitem.deliveryOptionId
                    HTML+=`
                                    <div class="delivery-option js-delivery-option" 
                                    data-product-id="${matchingProduct.id}"
                                    data-delivery-option-id="${deliveryoption.id}">
                                                                                <input type="radio" ${Ischecked ? 'Checked': ''}
                                                                                
                                                                                class="delivery-option-input" name="delivery-option-${matchingProduct.id}">
                                                                                <div>
                                                                                    <div class="delivery-option-date">
                                                                                    ${DateString}
                                                                                    </div>

                                                                                    <div class="delivery-option-price">
                                                                                        ${price} Shipping
                                                                                    </div>

                                                                                </div>
                                    </div>

                    `
                    })
                    return HTML;
                    }


                    document.querySelector('.js-order-summary').innerHTML=CartSummaryHTML;

                    document.querySelectorAll('.js-delete-link').forEach((link)=>{
                        link.addEventListener('click',()=>{
                        const productId=link.dataset.productId;
                        RemovefromCart(productId);
                        const container=document.querySelector(`.js-cart-item-conatiner-${productId}`)
                    container.remove();
                    RenderPaymentSummary()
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


                    document.querySelectorAll('.js-delivery-option').forEach((element)=>{
                    element.addEventListener('click',()=>{
                        const {productId,deliveryOptionId}=element.dataset;
                    UpdateDeliveryOption(productId,deliveryOptionId)
                    Renderordersummary();
                    RenderPaymentSummary();
                    })
                    })
}
