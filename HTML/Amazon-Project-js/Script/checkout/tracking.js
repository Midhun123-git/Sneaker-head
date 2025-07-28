
  import { orders } from "../../data/order.js";
  import { GetProducts, loadProductFetch } from "../../data/products.js";
  import dayjs from 'https://unpkg.com/dayjs@1.11.10/esm/index.js';

  async function loadTrackingPage() 
  
  {
    const url = new URL(window.location.href);
    const orderId = url.searchParams.get('orderId');
    const productId = url.searchParams.get('productId');

    await loadProductFetch();

    const order = orders.find(o => o.id === orderId);
    const productDetails = order?.products.find(p => p.productId === productId);
    const product = GetProducts(productId);

    if (!order || !productDetails || !product) {
      document.querySelector('.js-tracking-container').innerHTML = `
        <p>⚠️ Sorry, we couldn't find tracking information for this product.</p>
        <a class="back-to-orders-link link-primary" href="orders.html">Back to Orders</a>
      `;
      return;
    }

    const deliveryDate = dayjs(productDetails.estimatedDeliveryTime).format('dddd, MMMM D');

    const trackingHTML = `
      <a class="back-to-orders-link link-primary" href="orders.html">
        View all orders
      </a>

      <div class="delivery-date">
        Arriving on ${deliveryDate}
      </div>

      <div class="product-info">${product.name}</div>
      <div class="product-info">Quantity: ${productDetails.quantity}</div>

      <img class="product-image" src="${product.image}">

      <div class="progress-labels-container">
        <div class="progress-label">Preparing</div>
        <div class="progress-label current-status">Shipped</div>
        <div class="progress-label">Delivered</div>
      </div>

      <div class="progress-bar-container">
        <div class="progress-bar"></div>
      </div>
    `;

    document.querySelector('.js-tracking-container').innerHTML = trackingHTML;
  }

  loadTrackingPage();
