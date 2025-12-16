 export const cart= JSON.parse(localStorage.getItem('cart')) || [];

 export function addlocalstorage(){
    localStorage.setItem('cart' , JSON.stringify(cart));
}