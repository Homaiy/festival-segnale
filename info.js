const SUPABASE_URL = "https://uusmqzdcpfevqtjduerv.supabase.co";
const SUPABASE_KEY = "sb_publishable_G_MSVludkVvqjYEFt7Wlnw_lUaYyhUZ";
const database = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const galleria = document.querySelector("#galleria-sedi-slides");
const listaSedi = document.querySelector("#lista-sedi");
const stato = document.querySelector("#sedi-stato");

async function leggiTabella(nome) {
  const { data, error } = await database.from(nome).select("*").order("id");
  if (error) throw error;
  return data;
}

function aggiungiElemento(contenitore, tag, testo) {
  const elemento = document.createElement(tag);
  elemento.textContent = testo;
  contenitore.append(elemento);
  return elemento;
}

async function caricaSedi() {
  try {
    const [sedi, eventi] = await Promise.all([
      leggiTabella("sedi"),
      leggiTabella("eventi"),
    ]);

    if (sedi.length === 0) {
      stato.textContent = "Nessuna sede disponibile.";
      return;
    }

    for (const sede of sedi) {
      const slide = aggiungiElemento(galleria, "div", "");
      slide.className = "swiper-slide";

      const figura = aggiungiElemento(slide, "figure", "");
      const foto = aggiungiElemento(figura, "img", "");
      foto.src = sede.immagine;
      foto.alt = sede.immagine_alt ?? "";
      aggiungiElemento(figura, "figcaption",
        `${sede.nome} — ${sede.indirizzo} — ${sede.luogo}`);

      const scheda = aggiungiElemento(listaSedi, "div", "");
      scheda.className = "sede";
      aggiungiElemento(scheda, "h4", sede.nome);
      aggiungiElemento(scheda, "p", sede.luogo);
      aggiungiElemento(scheda, "p", sede.indirizzo);

      const indicazioni = aggiungiElemento(scheda, "a", "Indicazioni stradali");
      indicazioni.href = "https://www.google.com/maps/dir/?api=1&destination="
        + encodeURIComponent(`${sede.indirizzo}, Torino`);
      indicazioni.target = "_blank";
      indicazioni.rel = "noopener noreferrer";

      const eventiDellaSede = eventi.filter(evento => evento.sede_id === sede.id);
      if (eventiDellaSede.length === 0) {
        aggiungiElemento(scheda, "p", "Nessun evento");
      } else {
        const elenco = aggiungiElemento(scheda, "ul", "");
        for (const evento of eventiDellaSede) {
          aggiungiElemento(elenco, "li", evento.titolo);
        }
      }
    }

    new Swiper(".galleria-sedi", {
      slidesPerView: 1,
      keyboard: { enabled: true, onlyInViewport: true },
      navigation: {
        nextEl: ".galleria-sedi .swiper-button-next",
        prevEl: ".galleria-sedi .swiper-button-prev",
      },
    });

    stato.hidden = true;
  } catch (errore) {
    stato.textContent = "Impossibile caricare le sedi. Riprova più tardi.";
    console.error(errore);
  }
}

caricaSedi();