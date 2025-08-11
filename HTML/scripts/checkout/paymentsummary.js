import { cart } from "../cart.js";
import { products } from "../../Model/product.js";
import { deliveryOptions } from "../deliveryoption.js";
import { formatCurency } from "./utils/money.js";
export function GetProducts(productId) {
  let matchingProduct;
  products.forEach((product) => {
    if (product.id === productId) {
      matchingProduct = product;
    }
  });
  return matchingProduct;
}

export function getdeliveryoption(deliveryOptionId) {
  let deliveryoption;
  deliveryOptions.forEach((option) => {
    if (option.id === deliveryOptionId) {
      deliveryoption = option;
    }
  });
  return deliveryoption || deliveryOptions[0];
}

export function RenderPaymentSummary() {
  let productprice = 0;
  let shippingprice = 0;

  cart.forEach((Cartitem) => {
    const product = GetProducts(Cartitem.productId);
    productprice += product.price * Cartitem.quantity;

    const deliveryoption = getdeliveryoption(Cartitem.deliveryOptionId);
    shippingprice += deliveryoption.price;
  });

  const taxbeforetax=productprice+shippingprice;
  const tax=taxbeforetax*0.1;
  const  totalcents=taxbeforetax + tax;

  

  const paymentsummaryHTML=`
                <div class="payement-summary-title">
                                Order Summary
                            </div>

                            <div class="payement-summary-row">
                                <div>Items(${cart.reduce((total, item) => total + item.quantity, 0)}):</div>
                                <div class="payement-summary-money">$${formatCurency(productprice)}</div>
                            </div>
                            
                            <div class="payement-summary-row ">
                                <div>Shipping :& Handling</div>
                                <div  class="payement-summary-money">$${formatCurency(shippingprice)}</div>
                            </div>

                            <div class="payement-summary-row subtotal-row">
                                <div>Total Before Tax</div>
                                <div class="payemnet-summary-money">$${formatCurency(taxbeforetax)}</div>
                            </div>

                                <div class="payement-summary-row">
                                    <div>]Estimated Tax (10%):</div>
                                    <div class="payement-summary-money">$${formatCurency(tax)}</div>
                                </div>
                                
                                <div class="payement-summary-row total-row">
                                    <div>Order Total:</div>
                                    <div class="payement-summary-money">$${formatCurency(totalcents)}</div>
                                </div>

                                <button class="Place-Order-Button">
                                    Place Your Order
                                </button>
  `;
  document.querySelector('.js-payment-summary').innerHTML=paymentsummaryHTML;
}



