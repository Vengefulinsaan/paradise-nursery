const products = [
  {id:1,name:'Monstera Deliciosa',price:25,category:'low-light',img:'assets/images/monstera.jpg'},
  {id:2,name:'Snake Plant',price:18,category:'low-light',img:'assets/images/snake.jpg'},
  {id:3,name:'Jade Plant',price:15,category:'succulent',img:'assets/images/jade.jpg'},
  {id:4,name:'Aloe Vera',price:12,category:'succulent',img:'assets/images/aloe.jpg'},
  {id:5,name:'Boston Fern',price:20,category:'pet-friendly',img:'assets/images/fern.jpg'},
  {id:6,name:'Spider Plant',price:14,category:'pet-friendly',img:'assets/images/spider.jpg'}
];

let cart = JSON.parse(localStorage.getItem('cart')||'[]');

function updateCartCount() {
  const count = cart.reduce((s,p)=>s+p.qty,0);
  document.getElementById('cart-count').textContent = count;
}

function renderProducts(filter='all'){
  const list = document.getElementById('product-list');
  list.innerHTML = '';
  const filtered = products.filter(p => filter==='all' || p.category===filter);
  filtered.forEach(p=>{
    const btnDisabled = cart.some(ci => ci.id === p.id) ? 'disabled' : '';
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>$${p.price.toFixed(2)}</p>
      <button class="add-btn" data-id="${p.id}" ${btnDisabled}>${btnDisabled ? 'Added' : 'Add to Cart'}</button>
    `;
    list.appendChild(card);
  });
}

document.addEventListener('click', e=>{
  if(e.target.matches('[data-filter]') || e.target.matches('.categories button')) {
    const filter = e.target.getAttribute('data-filter') || e.target.textContent.toLowerCase().replace(' ','-');
    renderProducts(filter);
  }
  if(e.target.classList.contains('add-btn')){
    const id = Number(e.target.dataset.id);
    const product = products.find(p=>p.id===id);
    cart.push({...product, qty:1});
    localStorage.setItem('cart', JSON.stringify(cart));
    e.target.textContent='Added';
    e.target.disabled = true;
    updateCartCount();
  }
});

window.addEventListener('DOMContentLoaded', ()=>{
  renderProducts('all');
  updateCartCount();
});
