let cart = JSON.parse(localStorage.getItem('cart')||'[]');
const tbody = document.querySelector('#cart-table tbody');

function renderCart(){
  tbody.innerHTML = '';
  cart.forEach(item=>{
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${item.name}</td>
      <td>$${item.price.toFixed(2)}</td>
      <td>
        <button class="dec" data-id="${item.id}">-</button>
        <span class="qty">${item.qty}</span>
        <button class="inc" data-id="${item.id}">+</button>
      </td>
      <td>$${(item.price*item.qty).toFixed(2)}</td>
      <td><button class="delete" data-id="${item.id}">Delete</button></td>
    `;
    tbody.appendChild(tr);
  });
  updateTotals();
  updateHeaderCount();
}

function updateTotals(){
  const total = cart.reduce((s,i)=>s + i.price * i.qty, 0);
  document.getElementById('cart-total').textContent = total.toFixed(2);
}

function updateHeaderCount(){
  document.getElementById('cart-count').textContent = cart.reduce((s,i)=>s+i.qty,0);
}

document.addEventListener('click', e=>{
  if(e.target.classList.contains('inc')){
    const id = +e.target.dataset.id;
    const it = cart.find(i=>i.id===id);
    it.qty += 1;
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
  } else if(e.target.classList.contains('dec')){
    const id = +e.target.dataset.id;
    const it = cart.find(i=>i.id===id);
    if(it.qty>1){ it.qty -= 1; } else { /* keep at 1 or allow delete */ }
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
  } else if(e.target.classList.contains('delete')){
    const id = +e.target.dataset.id;
    cart = cart.filter(i=>i.id!==id);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
  } else if(e.target.id === 'checkout-btn'){
    document.getElementById('modal').classList.remove('hidden');
  } else if(e.target.id === 'continue-btn'){
    window.location.href = 'products.html';
  } else if(e.target.id === 'close-modal'){
    document.getElementById('modal').classList.add('hidden');
  }
});

window.addEventListener('DOMContentLoaded', renderCart);
