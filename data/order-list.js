import { catag } from "./items.js";
export const list = []

export function addList(listedId, qtt) {
  let match;

  list.forEach((listedItems) => {
    if (listedId === listedItems.itemId) {
      match = listedItems;
    }
  });

  if (match) {
    match.quantity+=qtt;
  } else {
    list.push({
      itemId: listedId,
      quantity: qtt
    });
  }
}

export function totalItem(){
  let totQtt = 0;
  list.forEach((eachList) =>{
    totQtt += eachList.quantity
  });
  return totQtt;
};

