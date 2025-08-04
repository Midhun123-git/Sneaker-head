export function formatCurency(productprice)
{
    return (Math.round(productprice)/ 100).toFixed(2);
}
export default formatCurency();