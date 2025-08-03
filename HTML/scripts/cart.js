export let cart=JSON.parse(localStorage.getItem('cart'));
if(!cart)
{
    cart=[
        {
            productId:'shoe1',
            quantity:1,
            deliveryOptionId:'1'
        },
        {
            productId:'shoe2',
            quantity:5,
            deliveryOptionId:'2'
        }
        ];
}

function SavetoStorage()
{
   localStorage.setItem('cart',JSON.stringify(cart)); 
}
export function AddToCart(productId)
{
    let matchingItem;

    cart.forEach((Cartitem)=>{
    if(productId === Cartitem.productId)
    {
    matchingItem=Cartitem;
    }
    })
    
    const  quantityselctor=document.querySelector(`.js-quantity-selector-${productId}`)
    const quantity=Number(quantityselctor.value);
    
    console.log(quantity);
    console.log(cart);
    
    if (matchingItem)
    {
        matchingItem.quantity+=quantity;
    }
    
    else
    {
    cart.push({
        productId:productId,
        quantity:quantity,
        deliveryOptionId:'1'
    })
    }  
    SavetoStorage();
}


export function RemovefromCart(productId)
{
const newcart=[];
cart.forEach((Cartitem)=>{
if(Cartitem.productId!== productId)
{
    newcart.push(Cartitem);
}
})
cart=newcart;
SavetoStorage();
}


export function  CalculateCartQuantity()
{
let cartQuantity=0;
cart.forEach((Cartitem)=>{
cartQuantity+=Cartitem.quantity;
})
return cartQuantity;
}


export function Updatequantity(productId,newQuantity)
{
    let matchingItem;
    cart.forEach((Cartitem)=>{
if(productId === Cartitem.productId)
{
    matchingItem=Cartitem;
}
    })
    matchingItem.quantity=newQuantity;
    SavetoStorage();
}

export function UpdateDeliveryOption (productId,deliveryOptionId)
{
    let matchingItem;

    cart.forEach((Cartitem)=>{
    if(productId === Cartitem.productId)
    {
    matchingItem=Cartitem;
    }
    })
    matchingItem.deliveryOptionId= deliveryOptionId;
    SavetoStorage();
}