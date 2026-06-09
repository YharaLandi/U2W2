// questo è il carrello!
// usiamo una closure: così il numero aumenterà (è un'inganno solo visivo e temporaneo per far vedere che funziona) ma non potrà essere modificato da nessuna parte al di fuori di questo blocco
const carrello = (() => {

  // questo array tiene in memoria i prodotti aggiunti al carrello, con nome, prezzo e quantità
  const items = [];

  // questa funzione prende "€ 89,00" e lo trasforma nel numero 89
  // serve per calcolare il totale del carrello, altrimenti avremmo solo stringhe e non funzionerebbe la somma (ricordiamo che js concatena le stringhe e non le somma)
  const parsePrezzo = str => parseFloat(str.replace("€", "").replace(",", ".").trim());

  // questa funzione aggiorna tutto quello che si vede nella pagina
  // la chiamiamo ogni volta che il carrello cambia
  const aggiorna = () => {

    // prendiamo gli elementi HTML che dobbiamo aggiornare
    const badge    = document.getElementById("badge-carrello");
    const lista    = document.getElementById("carrello-lista");
    const vuoto    = document.getElementById("carrello-vuoto");
    const totaleEl = document.getElementById("carrello-totale");

    // contiamo quanti pezzi totali ci sono nel carrello (sommando le quantità)
    const totaleQta = items.reduce((acc, i) => acc + i.qta, 0);

    // aggiorniamo il numerino rosso sulla navbar
    badge.textContent = totaleQta;

    // se il totale è 0 nascondiamo il badge, altrimenti lo mostriamo
    badge.classList.toggle("d-none", totaleQta === 0);

    // se il carrello è vuoto mostriamo il messaggio "carrello vuoto"
    if (items.length === 0) {
      lista.classList.add("d-none");
      vuoto.classList.remove("d-none");

    } else {
      // altrimenti nascondiamo il messaggio e costruiamo la lista dei prodotti
      vuoto.classList.add("d-none");
      lista.classList.remove("d-none");

      // per ogni prodotto nel carrello creiamo una riga con nome, prezzo e bottoni
      lista.innerHTML = items.map((item, idx) => `
        <li class="list-group-item d-flex justify-content-between align-items-center">
          <div>
            <span class="fw-bold">${item.nome}</span>
            <span class="text-muted ms-2">${item.prezzo}</span>
          </div>
          <div class="d-flex align-items-center gap-2">
            <button class="btn btn-sm btn-outline-secondary" data-idx="${idx}" data-op="dec">−</button>
            <span>${item.qta}</span>
            <button class="btn btn-sm btn-outline-secondary" data-idx="${idx}" data-op="inc">+</button>
            <button class="btn btn-sm btn-outline-danger ms-1" data-idx="${idx}" data-op="remove">✕</button>
          </div>
        </li>
      `).join("");
    }

// reduce scorre tutti i prodotti nel carrello e accumula un totale, parte da 0, e ad ogni giro aggiunge (prezzo × quantità) del prodotto corrente
// parsePrezzo converte la stringa "€ 89,00" in un numero 89
// prima toglie il simbolo €, poi sostituisce la virgola col punto (serve a parseFloat per capirlo)
// toFixed(2) arrotonda a due decimali (es. 89 → "89.00")
// replace(".", ",") converte il punto in virgola per il formato italiano (es. "89.00" → "89,00")
    const tot = items.reduce((acc, i) => acc + parsePrezzo(i.prezzo) * i.qta, 0);
    totaleEl.textContent = "€ " + tot.toFixed(2).replace(".", ",");
  };

  // questo è l'oggetto che restituiamo alla fine della closure, con i metodi per interagire col carrello
  return {

    // aggiunge un prodotto al carrello
    // se esiste già aumenta solo la quantità, altrimenti lo inserisce
    aggiungi(nome, prezzo) {
      const esistente = items.find(i => i.nome === nome);
      if (esistente) {
        esistente.qta++;
      } else {
        items.push({ nome, prezzo, qta: 1 });
      }
      aggiorna();
    },

    // modifica la quantità di un prodotto o lo rimuove
    // "op" può essere "inc" (aumenta), "dec" (diminuisce) o "remove" (elimina)
    modifica(idx, op) {
      if (op === "inc")    items[idx].qta++;
      if (op === "dec")    items[idx].qta > 1 ? items[idx].qta-- : items.splice(idx, 1);
      if (op === "remove") items.splice(idx, 1);
      aggiorna();
    },

    // svuota tutto il carrello
    svuota() {
      items.length = 0;
      aggiorna();
    }
  };

})();

// lista dei prodotti del negozio
const prodotti = [
  {
    id: 1,
    nome: "Sneaker Run",
    prezzo: "€ 89,00",
    descrizione: "Scarpa leggera per la corsa, suola in gomma traspirante. Disponibile dal 36 al 46.",
    img: "https://placehold.co/300x180"
  },
  {
    id: 2,
    nome: "T-shirt basic",
    prezzo: "€ 19,00",
    descrizione: "Cotone biologico, taglio regolare, disponibile in 5 colori.",
    img: "https://placehold.co/300x180"
  },
  {
    id: 3,
    nome: "Borsa city",
    prezzo: "€ 49,00",
    descrizione: "Tessuto resistente, tasca interna, cinghia regolabile.",
    img: "https://placehold.co/300x180"
  }
];

// mischiamo l'ordine dei prodotti in modo casuale ogni volta che si carica la pagina
prodotti.sort(() => Math.random() - 0.5);

// prendiamo i contenitori HTML dove inseriremo le card e i modal
const cardsContainer  = document.getElementById("cards-container");
const modalsContainer = document.getElementById("modals-container");

// per ogni prodotto creiamo la sua card e il suo modal
prodotti.forEach(p => {

  // aggiungiamo la card al contenitore delle card
  cardsContainer.innerHTML += `
    <article class="col-12 col-sm-6 col-xl-4 mb-3">
      <div class="card h-100 shadow-sm">
        <img src="${p.img}" class="card-img-top" alt="${p.nome}">
        <div class="card-body">
          <h5 class="card-title">${p.nome}</h5>
          <p class="card-text text-muted">${p.descrizione}</p>
          <p class="fw-bold fs-5 m-0">${p.prezzo}</p>
        </div>
        <div class="card-footer bg-white border-0">
          <button type="button"
                  class="btn btn-primary w-100"
                  data-bs-toggle="modal"
                  data-bs-target="#prodotto-${p.id}">
            Dettagli
          </button>
        </div>
      </div>
    </article>
  `;

  // aggiungiamo il modal corrispondente con i dettagli del prodotto
  modalsContainer.innerHTML += `
    <div class="modal fade" id="prodotto-${p.id}" tabindex="-1">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">${p.nome}</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <img src="https://placehold.co/600x300" class="img-fluid mb-3" alt="${p.nome}">
            <p>${p.descrizione}</p>
            <p class="fw-bold fs-4 m-0">${p.prezzo}</p>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Chiudi</button>
            <button type="button"
                    class="btn btn-success btn-aggiungi"
                    data-nome="${p.nome}"
                    data-prezzo="${p.prezzo}">
              Aggiungi al carrello
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
});

// ascoltiamo i click su tutta la pagina
// se il click è su un bottone "aggiungi al carrello" lo aggiungiamo
document.addEventListener("click", e => {
  const btn = e.target.closest(".btn-aggiungi");
  if (btn) carrello.aggiungi(btn.dataset.nome, btn.dataset.prezzo);
});

// ascoltiamo i click nella lista del carrello
// per gestire aggiunta, diminuizione e cancellazione di ogni prodotto
document.getElementById("carrello-lista").addEventListener("click", e => {
  const btn = e.target.closest("[data-op]");
  if (btn) carrello.modifica(Number(btn.dataset.idx), btn.dataset.op);
});

// quando si clicca "svuota" svuotiamo tutto il carrello
document.getElementById("btn-svuota").addEventListener("click", () => carrello.svuota());