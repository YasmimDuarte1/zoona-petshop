// Menu do celular
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

menuBtn.addEventListener('click', () => {
  const aberto = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', aberto);
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => nav.classList.remove('open'));
});

// Filtro e busca da vitrine de produtos
const chips = document.querySelectorAll('.chip');
const produtos = document.querySelectorAll('.product');
const busca = document.getElementById('productSearch');
const vazio = document.getElementById('emptyMsg');
let categoria = 'todos';

function filtrar() {
  const termo = busca.value.trim().toLowerCase();
  let visiveis = 0;

  produtos.forEach(p => {
    const nome = p.textContent.toLowerCase();
    const ok = (categoria === 'todos' || p.dataset.cat === categoria) && nome.includes(termo);
    p.classList.toggle('hidden', !ok);
    if (ok) visiveis++;
  });

  vazio.hidden = visiveis > 0;
}

chips.forEach(chip => {
  chip.addEventListener('click', () => {
    chips.forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    categoria = chip.dataset.filter;
    filtrar();
  });
});

busca.addEventListener('input', filtrar);

// Ano no rodapé
document.getElementById('year').textContent = new Date().getFullYear();
