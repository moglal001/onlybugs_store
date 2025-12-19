const CART_KEY = "myCart_v1";
let cart = JSON.parse(localStorage.getItem(CART_KEY) || "[]");

const cartFloating = document.getElementById("cartFloating");
const cartIcon = document.getElementById("cartIcon");
const cartCount = document.getElementById("cartCount");
const cartPopup = document.getElementById("cartPopup");
const cartPopupArrow = document.getElementById("cartPopupArrow");
const cartItemsBox = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");

function updateCounter() {
  const qty = cart.reduce((s,i)=>s + (i.quantity||0), 0);
  cartCount.textContent = qty;
}

function saveCart(){ localStorage.setItem(CART_KEY, JSON.stringify(cart)); }

function renderCartPopup(){
  cartItemsBox.innerHTML = "";
  if(cart.length === 0){
    cartItemsBox.innerHTML = "<p style='opacity:.8;padding:12px'>Your cart is empty.</p>";
    cartTotalEl.textContent = "0 EGP";
    return;
  }
  let total = 0;
  cart.forEach((it, idx)=>{
    total += (it.price * (it.quantity||1));
    const row = document.createElement("div");
    row.className = "cart-row";
    row.innerHTML = `
      <div class="name"><strong>${it.name}</strong><div style="font-size:12px;color:#fff8">${it.price} EGP each</div></div>
      <div style="display:flex;align-items:center;">
        <button onclick="decreaseQty(${idx})" style="background:none;border:none;color:#fff;cursor:pointer;margin-right:6px">−</button>
        <div class="qty">${it.quantity}</div>
        <button onclick="increaseQty(${idx})" style="background:none;border:none;color:#fff;cursor:pointer;margin-left:6px">+</button>
        <button class="remove" onclick="removeItem(${idx})" title="Remove" style = "margin-left :10px;">✕</button>
      </div>
    `;
    cartItemsBox.appendChild(row);
  });
  cartTotalEl.textContent =  total.toFixed(2)+ "EGP" ;
}


function increaseQty(i){ cart[i].quantity = (cart[i].quantity||1)+1; saveCart(); updateCounter(); renderCartPopup(); }
function decreaseQty(i){ if(cart[i].quantity>1){ cart[i].quantity--; saveCart(); updateCounter(); renderCartPopup(); } else removeItem(i); }
function removeItem(i){ cart.splice(i,1); saveCart(); updateCounter(); renderCartPopup(); }


function positionPopup(){
  const iconRect = cartFloating.getBoundingClientRect();
  const popupRect = cartPopup.getBoundingClientRect();
  const spaceBelow = window.innerHeight - iconRect.bottom;
  const spaceAbove = iconRect.top;

 
  const showBelow = spaceBelow > popupRect.height + 20 || spaceBelow > spaceAbove;

  let left = iconRect.right - popupRect.width + 6; 
  if(left < 8) left = 8; 
  if(left + popupRect.width > window.innerWidth - 8) left = window.innerWidth - popupRect.width - 8;

  if(showBelow){
    cartPopup.style.top = (iconRect.bottom + 12) + "px";
    cartPopup.style.left = left + "px";
    
  } else {
   
    cartPopup.style.top = (iconRect.top - popupRect.height - 12) + "px";
    cartPopup.style.left = left + "px";
    
    
  }
}


function openPopup(){
  renderCartPopup();
  cartPopup.classList.add("open");
  cartPopup.setAttribute("aria-hidden","false");
  
  requestAnimationFrame(()=> {
    positionPopup();
  });
}
function closePopup(){
  cartPopup.classList.remove("open");
  cartPopup.setAttribute("aria-hidden","true");
  cartPopupArrow.style.display = "none";
}

cartFloating.addEventListener("click", (e)=>{
  e.stopPropagation();
  if(cartPopup.classList.contains("open")) closePopup();
  else openPopup();
});

document.addEventListener("click", (e)=>{
  if(!cartPopup.contains(e.target) && !cartFloating.contains(e.target)){
    closePopup();
  }
});

window.addEventListener("resize", ()=>{ if(cartPopup.classList.contains("open")) positionPopup(); });
window.addEventListener("scroll", ()=>{ if(cartPopup.classList.contains("open")) positionPopup(); });

function addToCartItem(product){
  const existing = cart.find(p => p.id === product.id);
  if(existing){
    const ok = confirm("المنتج موجود بالفعل، هل تريد إضافته مرة أخرى؟");
    if(!ok) return;
    existing.quantity = (existing.quantity||1) + 1;
  } else {
    cart.push({...product, quantity:1});
  }
  saveCart();
  updateCounter();
}

updateCounter();
renderCartPopup();

window.addToCartItem = addToCartItem;
window.increaseQty = increaseQty;
window.decreaseQty = decreaseQty;
window.removeItem = removeItem;