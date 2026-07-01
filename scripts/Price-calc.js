
export function totalPrice(price){
  let total = price;
  total = (total + total * 0.15).toFixed(2);
  return total;
};