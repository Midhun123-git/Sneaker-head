export const orders= JSON.parse(localStorage.getItem('orders')) || [];
export function AddOrder(order){
orders.unshift(order);
SaveToStorage();
}
function SaveToStorage()
{
    localStorage.setItem('orders',JSON.stringify(orders));
}