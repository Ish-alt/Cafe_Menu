import { catag, } from "../data/items.js";
import { list, addList, totalItem } from "../data/order-list.js";
import { totalPrice } from "./Price-calc.js";

let catagHTML = '';
let orderList = '';
let priceSum = 0;

//body
catag.forEach((catagory, index) => {
  catagHTML += `
  <div class="cat-title">
      <h2>Hot Drinks</h2>
  </div>
  <section class="container">
    
    ${catagory.map((orderList) => `
        <div class="item-wrapper">
          <div class="image">
            <img src="${orderList.image}">
          </div>
          <div class="title">
            <h2>${orderList.name}</h2>
          </div>
          <div class="mid">
            <p>Price: ${orderList.price} ETB</p>
            <div class="foot">
              <div class="item-qtt">
                <button class="js-minus">-</button>
                <input type="number" class="num-inp" min="0" value="1">
                <button class="js-plus">+</button>
              </div>
              <button class="add-to-list" data-item-id = "${orderList.id}">
                Add to List
              </button>
            </div>
          </div>
        </div>
      `).join('')}
  </section>`

});

//lists
list.forEach((itemList) =>{
  const addedId = itemList.itemId;
  let addedItem;
  catag.forEach((catagory) =>{
    catagory.forEach((item) =>{
      if(addedId === item.id){
        addedItem = item
      }
    });
  });
  let itemPrice = addedItem.price * itemList.quantity
  orderList += `
    <div class="each-list">
      <p>${itemList.quantity}x ${addedItem.name}</p>
      <p>${itemPrice} ETB</p>
    </div>
  `
  priceSum += itemPrice
})

//list head
document.querySelector('.detail').innerHTML = `
  <p>${totalItem()} Item(s) Added</p>
  <p style="text-align: center;">Total Price : ${totalPrice(priceSum)} ETB</p>
  <button class="bill-detail">Show more</button>
`

//stt(sum, tax, total)
document.querySelector('.billing').innerHTML = `
  <div class ="sum">
    <p>Sum :</p>
    <p>${priceSum} ETB</p>
  </div>
  <div class="tax">
    <p>Tax :</p>
    <p>15%</p>
  </div>
  <div class="total">
    <p><strong>Total :</strong></p>
    <p><strong>${totalPrice(priceSum)} ETB</strong></p>
  </div>
`


document.querySelector('.list').innerHTML = orderList;
document.querySelector('.container-wrapper').innerHTML = catagHTML;



const plus = document.querySelectorAll('.js-plus');
const qtt = document.querySelectorAll('.num-inp');
const minus = document.querySelectorAll('.js-minus');
const detailBtn = document.querySelector('.bill-detail');
const resit = document.querySelector('.resit');

document.querySelectorAll('.add-to-list') .forEach((btn) =>{
  btn.addEventListener('click', ()=>{
    const itemId = btn.dataset.itemId
    const card = btn.closest('.item-wrapper');
    const qttInput = card.querySelector('.num-inp');
    const itemQtt = Number(qttInput.value);
    
    addList(itemId, itemQtt);
    console.log(list)
  })
})

detailBtn.addEventListener('click', () => {
  resit.classList.toggle('open')
  if (detailBtn.innerHTML === 'Show more') {
    detailBtn.innerHTML = 'Show less';
  }
  else {
    detailBtn.innerHTML = 'Show more';
  }
})

