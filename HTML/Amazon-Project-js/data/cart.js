 export let cart;
LoadFromStorage();
export function LoadFromStorage()
{
    cart=JSON.parse(localStorage.getItem('cart'));
    if(!cart)
    {
    cart=[
        {
            productId:'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
            quantity:2,
            deliveryOptionId:'1'
        },
        {
            productId:'15b6fc6f-327a-4ec4-896f-486349e85a3d',
            quantity:1,
            deliveryOptionId:'2'
        }
    ];
    }
}


function SaveToStorage()
{
    localStorage.setItem('cart',JSON.stringify(cart))
}

export function AddToCart(productId)
{
    let matchingItem;
    cart.forEach((Cartitem)=>{
    if(productId ===  Cartitem.productId)
    {
    matchingItem=Cartitem
    }
    })
    
    const selecter=document.querySelector(`.js-quantity-selector-${productId}`)
    const selecterValue=Number(selecter.value);
    
    if(matchingItem){
        matchingItem.quantity+=selecterValue;
    }
    
    else{
    
        cart.push({
            productId:productId,
            quantity:selecterValue,
            deliveryOptionId:'1'
            
                })
    }
    SaveToStorage();
}


export function RemoveCart(productId)
{
const newcart=[];
cart.forEach((Cartitem)=>{
if(Cartitem.productId !== productId)
{
    newcart.push(Cartitem);
}
});
cart=newcart;
SaveToStorage();
}


export function CalculateCartQuantity()
 {
    let cartQuantity = 0;

    cart.forEach((Cartitem)=>{
    cartQuantity += Cartitem.quantity;
    })
    
    return cartQuantity;
    
 }  

 export function updatenewquantity(productId,newquantity)
 {
 let matchingItem;
 cart.forEach((Cartitem)=>{
 if(productId === Cartitem.productId)
 {
     matchingItem=Cartitem;
 }
 })
 matchingItem.quantity=newquantity;
 SaveToStorage();
 }

 export function updateDeliveryOption(productId,deliveryOptionId)
 {
    let matchingItem;
    cart.forEach((Cartitem)=>{
        if(productId ===  Cartitem.productId)
        {
        matchingItem=Cartitem
        }
        })
        matchingItem.deliveryOptionId = deliveryOptionId;
        SaveToStorage();
 }


 export let products=[];
export function loadCart(fun){
 const xhr= new XMLHttpRequest();
 xhr.addEventListener('load',()=>{
  
  console.log(xhr.response)
  fun();
 });

 xhr.open('GET','https://supersimplebackend.dev/cart');
 xhr.send();
}
loadCart();