import { RenderOrderSummary } from "./checkout/ordersummary.js";
import { RenderPaymentSummary } from "./checkout/paymentsummary.js";
import { loadProducts,loadProductFetch } from "../data/products.js";
import { loadCart } from "../data/cart.js";
// import  '../data/cart-class.js';
// import '../data/backend-practice.js'
async function loadpage()
{
    try
{
    // throw 'error1';
    await loadProductFetch();

    const value = await new Promise((resolve,reject)=>{
        // throw 'error2';
                loadCart(()=>{
                     //reject ('error3')
                     resolve('value 3');
               });
                })
} catch(error){
    console.log('Unexpected Error Please try again later');
}
   
                      RenderOrderSummary();
                    RenderPaymentSummary(); 

}
loadpage()

// Promise.all([
//     loadProductFetch(),
//     new Promise((resolve)=>{
//         loadCart(()=>{
            
//             resolve();
//         });
//         })
// ]).then((values)=>{
//     console.log(values)
//     RenderOrderSummary();
//     RenderPaymentSummary(); 
// });



 /*loadProducts(()=>{
    loadCart(()=>{
        RenderOrderSummary();
        RenderPaymentSummary();
    });
 });
*/
