export const cart=[
{
    productId:'shoe1',
    quantity:1
},
{
    productId:'shoe2',
    quantity:5
}
];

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
        productId,
        quantity
    })
    }  
}