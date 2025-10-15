/*
 * Lógica de lotes e atualização de preços/urgência
 * Cada lote possui uma data limite e um preço correspondente.
 * A função updateUI busca o lote vigente com base na data atual
 * (considerando o fuso horário local) e atualiza os elementos
 * da página que exibem o valor e o rótulo de urgência.
 */

const LOTES = [
  {
    until: new Date("2025-10-31T23:59:59-03:00"),
    price: "R$ 245,00",
    name: "Lote 1",
  },
  {
    until: new Date("2025-11-20T23:59:59-03:00"),
    price: "R$ 275,00",
    name: "Lote 2",
  },
  {
    until: new Date("2025-11-29T23:59:59-03:00"),
    price: "R$ 295,00",
    name: "Lote Final",
  },
];

function getLoteAtual() {
  const now = new Date();
  let current = LOTES[LOTES.length - 1];
  for (const lote of LOTES) {
    if (now <= lote.until) {
      current = lote;
      break;
    }
  }
  return current;
}

function updateUI() {
  const lote = getLoteAtual();
  // Atualiza todos os elementos que exibem o preço
  document.querySelectorAll('.price').forEach((el) => {
    el.textContent = lote.price;
  });
  // Calcula quantos dias restam para mudança de lote
  const now = new Date();
  const diff = lote.until - now;
  const dias = Math.ceil(diff / (1000 * 60 * 60 * 24));
  const badge = document.querySelector('.lote-badge');
  if (badge) {
    if (dias <= 0) {
      badge.textContent = 'Encerra hoje';
    } else {
      badge.textContent = `Sobe em ${dias} dia${dias > 1 ? 's' : ''}`;
    }
  }
}

// Executa ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
  updateUI();
});