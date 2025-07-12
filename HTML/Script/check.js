import { products } from "../Model/product.js";
products.forEach((product)=>{
console.log(product.name)
})

  const thumbs = document.querySelectorAll('.thumb');
  const bgImage = document.querySelector('.js-background');

  thumbs.forEach((thumb) => {
    thumb.addEventListener('click', () => {
      const newSrc = thumb.dataset.image;
      bgImage.src = newSrc;
    });
  });

