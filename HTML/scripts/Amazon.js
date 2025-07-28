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
            <select name="" id="">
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
        <div class="added-to-cart">
            Added
        </div>
          <button class="add-to-cart-button"> Add To Cart</button>
      </div>
`
})


document.querySelector('.js-product-grid').innerHTML=ProductHtml;
