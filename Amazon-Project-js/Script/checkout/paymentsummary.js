
import { cart } from "../../data/cart.js";
import { GetProducts } from "../../data/products.js";
import { GetDeliveryOption } from "../../data/deliveryoption.js";
import { FormatCurency } from "../Utils/Money.js";
import { AddOrder } from "../../data/order.js";
export function RenderPaymentSummary()
{
    let productpriceCents=0;
    let ShippingPriceCents=0;
    let cartQuantity=0;
    cart.forEach((Cartitem)=>{
const product=GetProducts(Cartitem.productId);
productpriceCents+= product. priceCents * Cartitem.quantity;
const deliveryOption=GetDeliveryOption(Cartitem.deliveryOptionId);
 ShippingPriceCents+= deliveryOption.priceCents

        cartQuantity+=Cartitem.quantity;
    })
    const TotalBeforeTax= productpriceCents +ShippingPriceCents;
    const TaxCent=TotalBeforeTax*0.1;
    const TotalCents=TotalBeforeTax+TaxCent;
    
    const PaymentSummaryHTML=`
                                <div class="payment-summary-title">
                                        Order Summary
                                    </div>

                                    <div class="payment-summary-row">
                                        <div>Items (${cartQuantity}):</div>
                                        <div class="payment-summary-money">

                                        $${FormatCurency(productpriceCents)}
                                        
                                        </div>
                                    </div>

                                    <div class="payment-summary-row">
                                        <div>Shipping &amp; handling:</div>
                                        <div class="payment-summary-money">

                                        $${FormatCurency(ShippingPriceCents)}
                                        </div>
                                    </div>

                                    <div class="payment-summary-row subtotal-row">
                                        <div>Total before tax:</div>
                                        <div class="payment-summary-money">

                                        $${FormatCurency(TotalBeforeTax)}
                                        </div>
                                    </div>

                                    <div class="payment-summary-row">
                                        <div>Estimated tax (10%):</div>
                                        <div class="payment-summary-money">

                                        $${FormatCurency(TaxCent)}

                                        </div>
                                    </div>

                                    <div class="payment-summary-row total-row">
                                        <div>Order total:</div>
                                        <div class="payment-summary-money">$${FormatCurency(TotalCents)}</div>
                                    </div>

                                    <button class="place-order-button button-primary  js-place-order">
                                        Place your order
                                    </button>
    
    `
    document.querySelector('.js-payment-summary')
.innerHTML=PaymentSummaryHTML;
document.querySelector('.js-place-order')
.addEventListener('click',
    async()=>     
        {
            try{
                const response=await fetch('https://supersimplebackend.dev/orders',{
                    method:'POST',
                    headers:{
                        'Content-Type':'application/json'
                    },
                    body:JSON.stringify({
                        cart:cart
                    })
                })
                const order=await response.json()
               AddOrder(order);

            }
            catch (error){
console.log('Unexpected Error Try again Later')
            }
        
            window.location.href='orders.html';
});
}

