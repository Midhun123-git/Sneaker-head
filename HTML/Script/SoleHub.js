import { products } from "../Model/product.js";
let productHTML='';
products.forEach
(
    (product)=>
        { 
             productHTML+=`
                            <div class="product-container">

                                        <div class="product-image-container">
                                            <img src="${product.image}" alt="AeroPluseEvo" class="product-image">
                                        </div>

                                        <div class="product-name limit-text-to-2-lines">
                                            ${product.name}
                                        </div>

                                        <div class="product-brand limit-text-to-2-lines">
                                            ${product.brand}
                                        </div>
                                                
                                        <div class="product-price">
                                            $${product.price}   
                                        </div>

                                        <div class="product-quantity-container">
                                            <select name="" id="" class="js-quantity-selector">
                                                <option value="1">1</option>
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
                                            <select name="" id="" class="js-quantity-selector">
                                                <option value="6">6</option>
                                                <option value="7">7</option>
                                                <option value="8">8</option>
                                                <option value="9">9</option>
                                                <option value="10">10</option>
                                            </select>
                                        </div>


                                        <div class="product-spacer"></div>

                                        <div class="added-to-cart added-to-cart-${product.id}">
                                    
                                                    Added
                                        
                                        </div>

                                        <button class="add-to-cart-button js-add-to-cart" data-product-id="${product.id}">
                                    
                                                        Add To Cart
                                        
                                        </button>
                                
                            </div>
`
        }
)

document.querySelector('.js-product-grid')
.innerHTML=productHTML;

 document.querySelectorAll('.js-add-to-cart')
 .forEach
 (
    (button)=>
    {
        button.addEventListener
        (
            'click',()=>
                 {
                        const productId=button.dataset.productId;
                        Message();
    
                            function Message()
                            {
                            const addedtocart=document.querySelector(`.added-to-cart-${productId}`)
                            addedtocart.classList.add('add-to-cart-visible');
                                    setTimeout(()=>
                                    {
                                      addedtocart.classList.remove('add-to-cart-visible');
                                    },2000)
                            }
                }
            )

    }
)

 