const database = window.supabase.createClient(
  "https://uusmqzdcpfevqtjduerv.supabase.co",
  "sb_publishable_G_MSVludkVvqjYEFt7Wlnw_lUaYyhUZ"
);

const listaEventi = document.querySelector("#lista-eventi");
const stato = document.querySelector("#programma-stato");
const modello = document.querySelector("#modello-evento");

const formatoData = new Intl.DateTimeFormat("it-IT", {
  weekday: "long",
  day: "numeric",
  month: "long",
  timeZone: "UTC",
});

async function leggiTabella(nomeTabella) {
  const { data, error } = await database
    .from(nomeTabella)
    .select("*")
    .order("id");

  if (error) throw error;

  return data;
}

async function caricaProgramma() {
  try {
    const [eventi, sedi] = await Promise.all([
      leggiTabella("eventi"),
      leggiTabella("sedi"),
    ]);

    if (eventi.length === 0) {
      stato.textContent = "Nessun evento in programma.";
      return;
    }

    const sediPerId = new Map(sedi.map((sede) => [sede.id, sede.nome]));

    eventi.sort((primo, secondo) => {
      return primo.data.localeCompare(secondo.data)
        || primo.orario.localeCompare(secondo.orario);
    });

    const schede = document.createDocumentFragment();

    for (const evento of eventi) {
      const scheda = modello.content.cloneNode(true);
      const immagine = scheda.querySelector("img");
      const data = formatoData.format(new Date(evento.data));
      const giorno = data.charAt(0).toUpperCase() + data.slice(1);
      const nomeSede = sediPerId.get(evento.sede_id) ?? "Sede da definire";

      immagine.src = evento.immagine;
      immagine.alt = evento.immagine_alt;
      scheda.querySelector(".event-meta").textContent =
        `${giorno} · ${evento.orario} · ${evento.categoria}`;
      scheda.querySelector("h3").textContent = evento.titolo;
      scheda.querySelector(".event-description").textContent = evento.descrizione;
      scheda.querySelector(".event-place span").textContent = nomeSede;

      schede.append(scheda);
    }

    listaEventi.append(schede);
    stato.hidden = true;
  } catch (errore) {
    stato.textContent = "Il programma non è disponibile. Riprova più tardi.";
    console.error(errore);
  }
}

caricaProgramma();