
class Cart {
    cartItems=undefined; 
    localStorageKey=undefined;

    constructor(localStorageKey)
    {
        this.localStorageKey=localStorageKey;
        this.LoadFromStorage();
    }
    LoadFromStorage()
    {
        this.cartItems=JSON.parse(localStorage.getItem(this.localStorageKey));
        if(!this.cartItems)
        {
        this.cartItems=[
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


    SaveToStorage()
    {
        localStorage.setItem(this.localStorageKey,JSON.stringify(this.cartItems))
    }

    AddToCart(productId)
    {
        let matchingItem;
        this.cartItems.forEach((Cartitem)=>{
            if(productId === Cartitem.productId)
            {
                matchingItem = Cartitem;
            }
        });
    
        const selecter = document.querySelector(`.js-quantity-selector-${productId}`);
        if (!selecter) {
            console.error(`Selector not found for productId: ${productId}`);
            return;
        }
    
        const selecterValue = Number(selecter.value);
    
        if(matchingItem){
            matchingItem.quantity += selecterValue;
        } else {
            this.cartItems.push({
                productId: productId,
                quantity: selecterValue,
                deliveryOptionId: '1'
            });
        }
    
        this.SaveToStorage(); // changed this from AddToCartSaveToStorage to SaveToStorage, if that's what you intended
    }
    
    RemoveCart(productId)
    {
    const newcart=[];
    this.cartItems.forEach((Cartitem)=>{
    if(Cartitem.productId !== productId)
    {
        newcart.push(Cartitem);
    }
    });
    this.cartItems=newcart;
    this.SaveToStorage();
    }
    
     CalculateCartQuantity()
     {
        let cartQuantity = 0;
    
        this.cartItems.forEach((Cartitem)=>{
        cartQuantity += Cartitem.quantity;
        })
        
        return cartQuantity;
        
     } 

     
     updatenewquantity(productId,newquantity)
     {
     let matchingItem;
     this.cartItems.forEach((Cartitem)=>{
     if(productId === Cartitem.productId)
     {
         matchingItem=Cartitem;
     }
     })
     matchingItem.quantity=newquantity;
     this.SaveToStorage();
     }
    
     updateDeliveryOption(productId,deliveryOptionId)
    {
       let matchingItem;
       this.cartItems.forEach((Cartitem)=>{
           if(productId ===  Cartitem.productId)
           {
           matchingItem=Cartitem
           }
           })
           matchingItem.deliveryOptionId = deliveryOptionId;
           this.SaveToStorage();
    }
}


        
        
     
    // AddToCart(productId)
    // {
    //     let matchingItem;
    //     this.cartItems.forEach((Cartitem)=>{
    //     if(productId ===  Cartitem.productId)
    //     {
    //     matchingItem=Cartitem
    //     }
    //     })
        
    //     const selecter=document.querySelector(`.js-quantity-selector-${productId}`)
    //     const selecterValue=Number(selecter.value);
        
    //     if(matchingItem){
    //         matchingItem.quantity+=selecterValue;
    //     }
        
    //     else{
        
    //         this.cartItems.push({
    //             productId:productId,
    //             quantity:selecterValue,
    //             deliveryOptionId:'1'
                
    //                 })
    //     }
    //     this.AddToCartSaveToStorage();
    // }
    
    
    
     
    
        
   
const cart=new Cart('cart-oop');
const bussinesscart=new Cart('cart-bussiness');

console.log(cart);
console.log(bussinesscart);
console.log(bussinesscart instanceof Cart);










 
