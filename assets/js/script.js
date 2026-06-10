// ── TOGGLE TEMA CHIARO/SCURO ─────────────────────────────────────────────────
// prendiamo il bottone e aggiungiamo un listener al click
// classList.toggle aggiunge la classe "dark" se non c'è, la toglie se c'è
const btnTema = document.getElementById("toggle-tema");

btnTema.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  // aggiorniamo il testo del bottone in base allo stato attuale
  // contains("dark") restituisce true se il body ha la classe "dark", false se no
  btnTema.textContent = document.body.classList.contains("dark") ? "Tema chiaro" : "Tema scuro";
});

// ── CARRELLO con CLOSURE ──────────────────────────────────────────────────────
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

      // svuotiamo la lista prima di ricostruirla
      // replaceChildren() senza argomenti rimuove tutti i figli dell'elemento
      lista.replaceChildren();

      // per ogni prodotto nel carrello creiamo una riga con nome, prezzo e bottoni
      items.forEach((item, idx) => {
        const li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between align-items-center";

        // colonna sinistra: nome e prezzo
        const info = document.createElement("div");

        const nome = document.createElement("span");
        nome.className = "fw-bold";
        nome.textContent = item.nome;

        const prezzo = document.createElement("span");
        prezzo.className = "text-muted ms-2";
        prezzo.textContent = item.prezzo;

        info.appendChild(nome);
        info.appendChild(prezzo);

        // colonna destra: bottoni − quantità + e ✕
        const controlli = document.createElement("div");
        controlli.className = "d-flex align-items-center gap-2";

        const btnDec = document.createElement("button");
        btnDec.className = "btn btn-sm btn-outline-secondary";
        btnDec.textContent = "−";
        btnDec.dataset.idx = idx;
        btnDec.dataset.op  = "dec";

        const qta = document.createElement("span");
        qta.textContent = item.qta;

        const btnInc = document.createElement("button");
        btnInc.className = "btn btn-sm btn-outline-secondary";
        btnInc.textContent = "+";
        btnInc.dataset.idx = idx;
        btnInc.dataset.op  = "inc";

        const btnRem = document.createElement("button");
        btnRem.className = "btn btn-sm btn-outline-danger ms-1";
        btnRem.textContent = "✕";
        btnRem.dataset.idx = idx;
        btnRem.dataset.op  = "remove";

        controlli.appendChild(btnDec);
        controlli.appendChild(qta);
        controlli.appendChild(btnInc);
        controlli.appendChild(btnRem);

        li.appendChild(info);
        li.appendChild(controlli);
        lista.appendChild(li);
      });
    }

    // reduce scorre tutti i prodotti nel carrello e accumula un totale, parte da 0, e ad ogni giro aggiunge (prezzo × quantità) del prodotto corrente
    // parsePrezzo converte la stringa "€ 89,00" in un numero 89
    // prima toglie il simbolo €, poi sostituisce la virgola col punto (serve a parseFloat per capirlo)
    // toFixed(2) arrotonda a due decimali (es. 89 → "89.00")
    // replace(".", ",") converte il punto in virgola per il formato italiano (es. "89.00" → "89,00")
    const tot = items.reduce((acc, i) => acc + parsePrezzo(i.prezzo) * i.qta, 0);
    totaleEl.textContent = "€ " + tot.toFixed(2).replace(".", ",");
  };

  // questo è l'oggetto che restituiamo: sono le uniche cose accessibili dall'esterno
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

// ── PRODOTTI ─────────────────────────────────────────────────────────────────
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

  // ── CARD ──────────────────────────────────────────────────────────────────

  const article = document.createElement("article");
  article.className = "col-12 col-sm-6 col-xl-4 mb-3";

  const card = document.createElement("div");
  card.className = "card h-100 shadow-sm";

  // immagine prodotto
  const img = document.createElement("img");
  img.src       = p.img;
  img.alt       = p.nome;
  img.className = "card-img-top";

  // corpo della card con nome, descrizione e prezzo
  const cardBody = document.createElement("div");
  cardBody.className = "card-body";

  const titolo = document.createElement("h5");
  titolo.className   = "card-title";
  titolo.textContent = p.nome;

  // togliamo text-muted così Bootstrap non sovrascrive il colore del tema scuro
  const desc = document.createElement("p");
  desc.className   = "card-text";
  desc.textContent = p.descrizione;

  const prezzo = document.createElement("p");
  prezzo.className   = "fw-bold fs-5 m-0";
  prezzo.textContent = p.prezzo;

  cardBody.appendChild(titolo);
  cardBody.appendChild(desc);
  cardBody.appendChild(prezzo);

  // footer della card con il bottone "Dettagli"
  const cardFooter = document.createElement("div");
  cardFooter.className = "card-footer  border-0";

  const btnDettagli = document.createElement("button");
  btnDettagli.type             = "button";
  btnDettagli.className        = "btn btn-primary w-100";
  btnDettagli.textContent      = "Dettagli";
  btnDettagli.dataset.bsToggle = "modal";
  btnDettagli.dataset.bsTarget = `#prodotto-${p.id}`;

  cardFooter.appendChild(btnDettagli);

  // assembliamo la card e la aggiungiamo alla pagina
  card.appendChild(img);
  card.appendChild(cardBody);
  card.appendChild(cardFooter);
  article.appendChild(card);
  cardsContainer.appendChild(article);

  // ── MODAL ─────────────────────────────────────────────────────────────────

  const modal = document.createElement("div");
  modal.className = "modal fade";
  modal.id        = `prodotto-${p.id}`;
  modal.tabIndex  = -1;

  const modalDialog = document.createElement("div");
  modalDialog.className = "modal-dialog";

  const modalContent = document.createElement("div");
  modalContent.className = "modal-content";

  // header del modal: titolo e bottone chiudi
  const modalHeader = document.createElement("div");
  modalHeader.className = "modal-header";

  const modalTitolo = document.createElement("h5");
  modalTitolo.className   = "modal-title";
  modalTitolo.textContent = p.nome;

  const btnChiudiHeader = document.createElement("button");
  btnChiudiHeader.type              = "button";
  btnChiudiHeader.className         = "btn-close";
  btnChiudiHeader.dataset.bsDismiss = "modal";

  modalHeader.appendChild(modalTitolo);
  modalHeader.appendChild(btnChiudiHeader);

  // body del modal: immagine grande, descrizione e prezzo
  const modalBody = document.createElement("div");
  modalBody.className = "modal-body";

  const imgModal = document.createElement("img");
  imgModal.src       = "https://placehold.co/600x300";
  imgModal.alt       = p.nome;
  imgModal.className = "img-fluid mb-3";

  const descModal = document.createElement("p");
  descModal.textContent = p.descrizione;

  const prezzoModal = document.createElement("p");
  prezzoModal.className   = "fw-bold fs-4 m-0";
  prezzoModal.textContent = p.prezzo;

  modalBody.appendChild(imgModal);
  modalBody.appendChild(descModal);
  modalBody.appendChild(prezzoModal);

  // footer del modal: bottone chiudi e aggiungi al carrello
  const modalFooter = document.createElement("div");
  modalFooter.className = "modal-footer";

  const btnChiudi = document.createElement("button");
  btnChiudi.type              = "button";
  btnChiudi.className         = "btn btn-secondary";
  btnChiudi.textContent       = "Chiudi";
  btnChiudi.dataset.bsDismiss = "modal";

  const btnAggiungi = document.createElement("button");
  btnAggiungi.type           = "button";
  btnAggiungi.className      = "btn btn-success btn-aggiungi";
  btnAggiungi.textContent    = "Aggiungi al carrello";
  btnAggiungi.dataset.nome   = p.nome;
  btnAggiungi.dataset.prezzo = p.prezzo;

  modalFooter.appendChild(btnChiudi);
  modalFooter.appendChild(btnAggiungi);

  // assembliamo il modal e lo aggiungiamo alla pagina
  modalContent.appendChild(modalHeader);
  modalContent.appendChild(modalBody);
  modalContent.appendChild(modalFooter);
  modalDialog.appendChild(modalContent);
  modal.appendChild(modalDialog);
  modalsContainer.appendChild(modal);
});

// ── EVENT LISTENERS ───────────────────────────────────────────────────────────

// ascoltiamo i click su tutta la pagina
// se il click è su un bottone "aggiungi al carrello" lo aggiungiamo
document.addEventListener("click", e => {
  const btn = e.target.closest(".btn-aggiungi");
  if (btn) carrello.aggiungi(btn.dataset.nome, btn.dataset.prezzo);
});

// ascoltiamo i click nella lista del carrello
// per gestire + − e ✕ di ogni prodotto
document.getElementById("carrello-lista").addEventListener("click", e => {
  const btn = e.target.closest("[data-op]");
  if (btn) carrello.modifica(Number(btn.dataset.idx), btn.dataset.op);
});

// quando si clicca "svuota" svuotiamo tutto il carrello
document.getElementById("btn-svuota").addEventListener("click", () => carrello.svuota());