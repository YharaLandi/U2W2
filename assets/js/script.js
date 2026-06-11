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
// usiamo una closure: l'array items è privato e non modificabile dall'esterno
const carrello = (() => {

  // array privato dei prodotti nel carrello, ogni item ha nome, prezzo e quantità
  const items = [];

  // converte "€ 89,00" nel numero 89
  // serve per calcolare il totale (JS concatenerebbe le stringhe invece di sommarle)
  const parsePrezzo = str => parseFloat(str.replace("€", "").replace(",", ".").trim());

  // aggiorna tutto ciò che si vede: badge, lista, totale
  // chiamata ogni volta che il carrello cambia
  const aggiorna = () => {
    const badge    = document.getElementById("badge-carrello");
    const lista    = document.getElementById("carrello-lista");
    const vuoto    = document.getElementById("carrello-vuoto");
    const totaleEl = document.getElementById("carrello-totale");

    // somma di tutte le quantità
    const totaleQta = items.reduce((acc, i) => acc + i.qta, 0);

    badge.textContent = totaleQta;
    badge.classList.toggle("d-none", totaleQta === 0);

    if (items.length === 0) {
      lista.classList.add("d-none");
      vuoto.classList.remove("d-none");
    } else {
      vuoto.classList.add("d-none");
      lista.classList.remove("d-none");

      // svuotiamo e ricostruiamo la lista
      lista.replaceChildren();

      items.forEach((item, idx) => {
        const li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between align-items-center";

        const info = document.createElement("div");

        const nome = document.createElement("span");
        nome.className   = "fw-bold";
        nome.textContent = item.nome;

        const prezzo = document.createElement("span");
        prezzo.className   = "text-muted ms-2";
        prezzo.textContent = item.prezzo;

        info.appendChild(nome);
        info.appendChild(prezzo);

        const controlli = document.createElement("div");
        controlli.className = "d-flex align-items-center gap-2";

        const btnDec = document.createElement("button");
        btnDec.className    = "btn btn-sm btn-outline-secondary";
        btnDec.textContent  = "−";
        btnDec.dataset.idx  = idx;
        btnDec.dataset.op   = "dec";

        const qta = document.createElement("span");
        qta.textContent = item.qta;

        const btnInc = document.createElement("button");
        btnInc.className    = "btn btn-sm btn-outline-secondary";
        btnInc.textContent  = "+";
        btnInc.dataset.idx  = idx;
        btnInc.dataset.op   = "inc";

        const btnRem = document.createElement("button");
        btnRem.className    = "btn btn-sm btn-outline-danger ms-1";
        btnRem.textContent  = "✕";
        btnRem.dataset.idx  = idx;
        btnRem.dataset.op   = "remove";

        controlli.appendChild(btnDec);
        controlli.appendChild(qta);
        controlli.appendChild(btnInc);
        controlli.appendChild(btnRem);

        li.appendChild(info);
        li.appendChild(controlli);
        lista.appendChild(li);
      });
    }

    // calcola totale: somma (prezzo × quantità) per ogni item, formattato in italiano
    const tot = items.reduce((acc, i) => acc + parsePrezzo(i.prezzo) * i.qta, 0);
    totaleEl.textContent = "€ " + tot.toFixed(2).replace(".", ",");
  };

  return {
    /** Aggiunge un prodotto al carrello; se esiste già incrementa la quantità */
    aggiungi(nome, prezzo) {
      const esistente = items.find(i => i.nome === nome);
      if (esistente) {
        esistente.qta++;
      } else {
        items.push({ nome, prezzo, qta: 1 });
      }
      aggiorna();
    },

    /**
     * Modifica la quantità di un prodotto o lo rimuove
     * @param {number} idx - indice nell'array items
     * @param {"inc"|"dec"|"remove"} op - operazione da eseguire
     */
    modifica(idx, op) {
      if (op === "inc")    items[idx].qta++;
      if (op === "dec")    items[idx].qta > 1 ? items[idx].qta-- : items.splice(idx, 1);
      if (op === "remove") items.splice(idx, 1);
      aggiorna();
    },

    /** Svuota completamente il carrello */
    svuota() {
      items.length = 0;
      aggiorna();
    }
  };

})();

// ── PRODOTTI ─────────────────────────────────────────────────────────────────
// almeno 6 prodotti con campo categoria (scarpe / abbigliamento / accessori)
const prodotti = [
  { id: 1, nome: "Sneaker Run",       prezzo: "€ 89,00", categoria: "scarpe",        descrizione: "Scarpa leggera per la corsa, suola in gomma traspirante. Disponibile dal 36 al 46.", img: "https://placehold.co/300x180" },
  { id: 2, nome: "Boot Urban",        prezzo: "€ 129,00", categoria: "scarpe",        descrizione: "Stivale da città, pelle sintetica, suola carrarmato.", img: "https://placehold.co/300x180" },
  { id: 3, nome: "T-shirt basic",     prezzo: "€ 19,00", categoria: "abbigliamento", descrizione: "Cotone biologico, taglio regolare, disponibile in 5 colori.", img: "https://placehold.co/300x180" },
  { id: 4, nome: "Felpa oversize",    prezzo: "€ 45,00", categoria: "abbigliamento", descrizione: "Cotone pesante, cappuccio, tasca anteriore. Unisex.", img: "https://placehold.co/300x180" },
  { id: 5, nome: "Borsa city",        prezzo: "€ 49,00", categoria: "accessori",     descrizione: "Tessuto resistente, tasca interna, cinghia regolabile.", img: "https://placehold.co/300x180" },
  { id: 6, nome: "Cintura in pelle",  prezzo: "€ 29,00", categoria: "accessori",     descrizione: "Vera pelle, fibbia in metallo, taglie XS-XL.", img: "https://placehold.co/300x180" },
  { id: 7, nome: "Cappello bucket",   prezzo: "€ 22,00", categoria: "accessori",     descrizione: "100% cotone, tesa larga, disponibile in 4 colori.", img: "https://placehold.co/300x180" },
];

// mischiamo l'ordine in modo casuale ad ogni caricamento
prodotti.sort(() => Math.random() - 0.5);

// aggiorniamo il denominatore del contatore con il totale dei prodotti
document.getElementById("totale-prodotti").textContent = prodotti.length;

// ── FUNZIONE renderProdotti ───────────────────────────────────────────────────
/**
 * Renderizza la lista prodotti nel contenitore HTML usando innerHTML.
 * Aggiorna anche il contatore e il totale catalogo.
 * @param {Array} lista - array di prodotti da visualizzare
 */
/**
 * Renderizza la lista prodotti nel contenitore HTML usando createElement.
 * Aggiorna anche il contatore e il totale catalogo.
 * @param {Array} lista - array di prodotti da visualizzare
 */
function renderProdotti(lista) {
  const contenitore = document.getElementById("contenitore-prodotti");

  // aggiorniamo il contatore dei prodotti mostrati
  document.getElementById("contatore").textContent = lista.length;

  // svuotiamo il contenitore senza toccare il resto del DOM
  // replaceChildren() senza argomenti rimuove tutti i figli dell'elemento
  contenitore.replaceChildren();

  // per ogni prodotto costruiamo la card e la aggiungiamo al contenitore
  lista.forEach(p => {

    const article = document.createElement("article");
    article.className = "col-12 col-sm-6 col-xl-4 mb-3";

    // la card riceve la classe della categoria così il mixin SASS si applica
    const card = document.createElement("div");
    card.className = `card h-100 shadow-sm ${p.categoria}`;

    const img = document.createElement("img");
    img.src       = p.img;
    img.alt       = p.nome;
    img.className = "card-img-top";

    // corpo della card: titolo, descrizione e prezzo
    const cardBody = document.createElement("div");
    cardBody.className = "card-body";

    const titolo = document.createElement("h5");
    titolo.className   = "card-title";
    titolo.textContent = p.nome;

    // usiamo textContent e mai innerHTML: evita attacchi XSS se i dati
    // venissero da una fonte esterna (es. un'API)
    const desc = document.createElement("p");
    desc.className   = "card-text";
    desc.textContent = p.descrizione;

    const prezzo = document.createElement("p");
    prezzo.className   = "fw-bold fs-5 m-0";
    prezzo.textContent = p.prezzo;

    cardBody.appendChild(titolo);
    cardBody.appendChild(desc);
    cardBody.appendChild(prezzo);

    // footer della card con il bottone che apre il modal del prodotto
    const cardFooter = document.createElement("div");
    cardFooter.className = "card-footer border-0";

    const btnDettagli = document.createElement("button");
    btnDettagli.type             = "button";
    btnDettagli.className        = "btn btn-primary w-100";
    btnDettagli.textContent      = "Dettagli";
    btnDettagli.dataset.bsToggle = "modal";
    // il target punta all'id del modal corrispondente a questo prodotto
    btnDettagli.dataset.bsTarget = `#prodotto-${p.id}`;

    cardFooter.appendChild(btnDettagli);

    // assembliamo la card e la aggiungiamo alla pagina
    card.appendChild(img);
    card.appendChild(cardBody);
    card.appendChild(cardFooter);
    article.appendChild(card);
    contenitore.appendChild(article);
  });

  calcolaTotale(lista);
}

// ── MODAL PRODOTTI ────────────────────────────────────────────────────────────
// i modal si costruiscono una volta sola su tutti i prodotti (non dentro renderProdotti)
// riscrivere il DOM ad ogni filtro farebbe perdere a Bootstrap
// il riferimento al carousel, bloccandone lo scorrimento automatico
const modalsContainer = document.getElementById("modals-container");

prodotti.forEach(p => {

  const modal = document.createElement("div");
  modal.className = "modal fade";
  modal.id        = `prodotto-${p.id}`;
  modal.tabIndex  = -1;

  const modalDialog = document.createElement("div");
  modalDialog.className = "modal-dialog";

  const modalContent = document.createElement("div");
  modalContent.className = "modal-content";

  // header: titolo del prodotto e bottone per chiudere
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

  // body: immagine grande, descrizione e prezzo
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

  // footer: bottone chiudi e bottone aggiungi al carrello
  // dataset.nome e dataset.prezzo vengono letti dal listener del carrello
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

// ── calcolaTotale ─────────────────────────────────────────────────────────────
/**
 * Calcola la somma dei prezzi della lista e la mostra in pagina.
 * @param {Array} lista - array di prodotti
 */
function calcolaTotale(lista) {
  const parsePrezzo = str => parseFloat(str.replace("€", "").replace(",", ".").trim());
  const tot = lista.reduce((acc, p) => acc + parsePrezzo(p.prezzo), 0);
  document.getElementById("totale-catalogo").textContent =
    "Totale catalogo: € " + tot.toFixed(2).replace(".", ",");
}

// ── FILTRI con EVENT DELEGATION ──────────────────────────────────────────────
/**
 * Listener delegato sul div#filtri.
 * Al click su un bottone [data-categoria] filtra i prodotti e aggiorna l'active.
 */
const filtri = document.getElementById("filtri");

filtri.addEventListener("click", function(event) {
  // cerchiamo il bottone più vicino con data-categoria
  const bottone = event.target.closest("[data-categoria]");
  if (!bottone) return;

  // rimuoviamo "active" da tutti i bottoni filtro
  filtri.querySelectorAll(".btn").forEach(b => b.classList.remove("active"));

  // aggiungiamo "active" al bottone cliccato
  bottone.classList.add("active");

  // filtriamo i prodotti in base alla categoria selezionata
  const categoria = bottone.dataset.categoria;
  const filtrati  = categoria === "tutti" ? prodotti : prodotti.filter(p => p.categoria === categoria);

  renderProdotti(filtrati);
});

// ── EVENT LISTENERS ───────────────────────────────────────────────────────────

// click su "Aggiungi al carrello" in qualsiasi modal
document.addEventListener("click", e => {
  const btn = e.target.closest(".btn-aggiungi");
  if (btn) carrello.aggiungi(btn.dataset.nome, btn.dataset.prezzo);
});

// click sui controlli +/−/✕ nella lista del carrello
document.getElementById("carrello-lista").addEventListener("click", e => {
  const btn = e.target.closest("[data-op]");
  if (btn) carrello.modifica(Number(btn.dataset.idx), btn.dataset.op);
});

// svuota carrello
document.getElementById("btn-svuota").addEventListener("click", () => carrello.svuota());

// ── INIT ──────────────────────────────────────────────────────────────────────
// prima chiamata al caricamento: mostriamo tutti i prodotti
renderProdotti(prodotti);