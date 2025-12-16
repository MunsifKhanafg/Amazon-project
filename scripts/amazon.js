import { allProducts } from "../data/products.js";
import { cart,addlocalstorage } from "../data/cart.js";

let Html='';
allProducts.forEach((products)=>{
    Html +=` <div class="product-container">
                <div class="product-image-container" >
                    <img class="product-image"
                    src="${products.image}">
              
                    </div>

                <div class="product-name limit-text-to-2-lines">
                   ${products.name}
                </div>

                <div class="product-rating-container">
                    <img class="product-rating-stars"
                    src="images/ratings/rating-${products.rating.stars * 10}.png">
                    <div class="product-rating-count link-primary">
                   ${products.rating.count}
                    </div>
                </div>

                <div class="product-price">
                    $${(products.priceCents / 100).toFixed(2)}
                </div>

                <div class="product-quantity-container">
                    <select class="js-quantity-selector-${products.id}">

                    <option selected value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                    <option value="6">6</option>
                    <option value="7">7</option>
                    <option value="8">8</option>
                    <option value="9">9</option>
                    <option value="10">10</option>
                    </select>
                </div>

                <div class="product-spacer"></div>

                <div class="added-to-cart ">
                    <img src="images/icons/checkmark.png">
                    Added
                </div>

                <button class="add-to-cart-button button-primary js-add-to-cart-button"   data-product-id=
                "${products.id}">
                    Add to Cart
                </button>
                </div>`
})
// display all product on screen
   document.querySelector('.products-grid-All').innerHTML=Html;


// ===================== interactivity ===================================

// select the add to cart to add product in cart

 let   addTocart =document.querySelectorAll('.js-add-to-cart-button');
   addlocalstorage();
   cartQuantity()
   
  

    addTocart.forEach((addtocart)=>{
        let productId =addtocart.dataset.productId;
        //console.log(productId);
        addtocart.addEventListener("click", ()=>{
            productAddlogic(productId);
            cartQuantity();
            addlocalstorage()
            })
        
    })
    // function for selection product qantity from select and option
    function quantitySelection(productId) {
    const selectedQuantity = document.querySelector(`.js-quantity-selector-${productId}`);
     const quantity = Number(selectedQuantity.value);
    return quantity;


    
    
}

//  function for update cart quantity
 export function cartQuantity(){
      let numberOfproductIncart =0;
    cart.forEach((item)=>{
        numberOfproductIncart +=item.quantity;
    })
     const cartQtyElement = document.querySelector('.cart-quantity');
  
    cartQtyElement.innerHTML = numberOfproductIncart;
}

// function for localstorege ----------------



function productAddlogic(productId) {
    let existingProduct = false;
    let increaseproductquntity = '';
    let quantity = quantitySelection(productId);
      
    
    cart.forEach((product) => {
        if (productId === product.id) {
            existingProduct = true;
            increaseproductquntity = product;
            
        }
    });
    
    if (existingProduct) {
      // 👈 pass productId here
        increaseproductquntity.quantity += quantity;
        
        
    } else {
         // 👈 and here
        cart.push({
            id: productId,
            quantity: quantity
        });
        
    }
    document.querySelector(`.js-quantity-selector-${productId}`).value = "1";

   
}

