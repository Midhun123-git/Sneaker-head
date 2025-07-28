
import { cart , AddToCart ,CalculateCartQuantity} from "../data/cart.js";
import { products ,loadProducts} from "../data/products.js";
import { FormatCurency } from "./Utils/Money.js";
let productHTML='';

loadProducts(renderProductsGrid);
function renderProductsGrid()
{



                  products.forEach((product)=>
                  {
                      productHTML+=`
                                          <div class="product-container">
                                                  <div class="product-image-container">
                                                      <img class="product-image"
                                                      src="${product.image}">
                                                  </div>

                                                  <div class="product-name limit-text-to-2-lines">
                                                    ${product.name}
                                                  </div>

                                                  <div class="product-rating-container">
                                                      <img class="product-rating-stars"
                                                      src="images/ratings/rating-${product.rating.stars *10}.png">
                                                      <div class="product-rating-count link-primary">
                                                      ${product.rating.count}
                                                      </div>
                                                  </div>

                                                  <div class="product-price">
                                                    ${FormatCurency(product.priceCents)}
                                                  </div>

                                                  <div class="product-quantity-container">
                                                      <select class="js-quantity-selector-${product.id}">
                                                      <option selected value="1">1</option>
                                                      <option value="2">2</option>
                                                      <option value="3">3</option>
                                                      <option value="4">4</option>
                                                      <option value="5">5</option>
                                                      <option value="6">6</option>
                                                      <option value="7">7</option>
                                                      <option value="8">8</option>
                                                      <option value="9">9</option>
                                                      <option value="10">10</option>
                                                      </select>
                                                  </div>

                                                  <div class="product-spacer"></div>
                                    
                                                  <div class="added-to-cart added-to-cart-${product.id}">


                                                      <img src="images/icons/checkmark.png">
                                                      Added
                                                  </div>
                                                  <button class="add-to-cart-button button-primary  js-add-to-cart"  
                                                  data-product-id="${product.id}">
                                                      Add to Cart
                                                  </button>
                                                
                                                  </div>     `;

                  })


                  document.querySelector('.js-products-grid').innerHTML=productHTML;

                  function UpdateCartQuantity()
                  {
                  const cartQuantity=CalculateCartQuantity();

                  document.querySelector('.js-cart-quantity').innerHTML=cartQuantity
                  }

                  document.querySelectorAll('.js-add-to-cart')

                  .forEach((button)=>{
                  button.addEventListener('click',()=>{
                    const productId= button.dataset.productId;

                    AddToCart(productId);
                  
                  UpdateCartQuantity();

                  Message();




                    


                  
                  function Message()
                  {
                  const addedtocart = document.querySelector(`.added-to-cart-${productId}`);
                  if (addedtocart) {
                    addedtocart.classList.add('add-to-cart-visible');
                    setTimeout(() => {
                      addedtocart.classList.remove('add-to-cart-visible');
                    }, 2000);
                  }

                  }


                  });
                  });


                  UpdateCartQuantity();
}
