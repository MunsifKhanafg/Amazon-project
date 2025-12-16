import { allProducts } from "../data/products.js";
import { cart, addlocalstorage } from "../data/cart.js";



function displayCartproduct() {

let checkout = '';
  cart.forEach((seleckproduct) => {

    allProducts.forEach((Selection) => {
      if (seleckproduct.id === Selection.id) {


        checkout += `<div class="cart-item-container">
            <div class="delivery-date">
              Delivery date: Tuesday, June 21
            </div>

            <div class="cart-item-details-grid">
              <img class="product-image"
                src="${Selection.image}">

              <div class="cart-item-details">
                <div class="product-name">
                  ${Selection.name}
                </div>
                <div class="product-price">
                  $10.90
                </div>
                <div class="product-quantity">
                  <span>
                    Quantity: <span class="cartQuantity js-cartQuantity">${seleckproduct.quantity}
                  </span>
                  <span class="update-quantity-link link-primary " data-updata-id="${Selection.id}">
                    Update
                  </span>
                  <span class="link-primary js-link-primary js-link-primary-${Selection.id}" > <input class="Quantity-input js-input-value " >
                  <span class="save-quantity-link js-save-button" data-quantity-id=${Selection.id}>Save</span></span>
                  <span class="delete-quantity-link link-primary js-delete-item " data-delete-id ="${Selection.id}"  >
                      Delete
                    </span>

                </div>
              </div>

              <div class="delivery-options">
                <div class="delivery-options-title">
                  Choose a delivery option:
                </div>
                <div class="delivery-option">
                  <input type="radio" checked
                    class="delivery-option-input"
                    name="delivery-option-1-${seleckproduct.id}">
                  <div>
                    <div class="delivery-option-date">
                      Tuesday, June 21
                    </div>
                    <div class="delivery-option-price">
                      FREE Shipping
                    </div>
                  </div>
                </div>
                <div class="delivery-option">
                  <input type="radio"
                    class="delivery-option-input"
                    name="delivery-option-1-${seleckproduct.id}">
                  <div>
                    <div class="delivery-option-date">
                      Wednesday, June 15
                    </div>
                    <div class="delivery-option-price">
                      $4.99 - Shipping
                    </div>
                  </div>
                </div>
                <div class="delivery-option">
                  <input type="radio"
                    class="delivery-option-input"
                    name="delivery-option-1-${seleckproduct.id}">
                  <div>
                    <div class="delivery-option-date">
                      Monday, June 13
                    </div>
                    <div class="delivery-option-price">
                      $9.99 - Shipping
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>`;

      }
    })

  });

  document.querySelector('.total-cart-quantity').innerHTML = `${cart.length} items`;

  document.querySelector('.js-order-summary').innerHTML = checkout ? checkout : "<h1>No any prodcut</h1>";
 
  // delete product from cart  
  const deleteItem = document.querySelectorAll(".js-delete-item");
  deleteItem.forEach((deleteLink) => {
    deleteLink.addEventListener("click", () => {
      let deleteid = deleteLink.dataset.deleteId;
      cart.forEach((items, index) => {
        if (items.id === deleteid) {
          cart.splice(index, 1);
          addlocalstorage();
          displayCartproduct();
        }
      

      });
    })



  });
}
// -----------------------------------------

// display all cart product  --------------

       displayCartproduct();
  
 
// -------------------------------

 const updateprodcut= document.querySelectorAll(".update-quantity-link");

updateprodcut.forEach((updateing)=>{
  updateing.addEventListener("click",(updatatingid)=>{
  let updateId=updateing.dataset.updataId;
  // show the input and sava button ------------------------
 let prodcutUpdate= document.querySelector(`.js-link-primary-${updateId}`);
    // prodcutUpdate.style.display="block";
    prodcutUpdate.classList.add('js-display-updatequantity');
    updateing.style.display="none";      
    })
  })
  let savequantity =document.querySelectorAll('.js-save-button');
  savequantity.forEach((quantityChange)=>{
    const inputValue =document.querySelector('.js-input-value');
    const changingId =quantityChange.dataset.changingId;
       const prodcutquantity =Number(inputValue.value);
  quantityChange.addEventListener("click",()=>{
    cart.forEach((prodcut)=>{
      if(prodcut.id === changingId){
             prodcutquantity =product.quantity;
    // let prodcutUpdate= document.querySelector(`.js-link-primary-${updateId}`);
    // // prodcutUpdate.style.display="block";
    // prodcutUpdate.classList.remove('js-display-updatequantity');
    // updateing.style.display="block";      
            addlocalstorage();
            console.log('yes')
          }
          
    
        })
     document.querySelector('.js-cartQuantity').innerHTML=prodcutquantity;    
       
    //   }
    // })
  })
})











