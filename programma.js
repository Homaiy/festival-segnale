const listaEventi = document.querySelector("#lista-eventi");
const stato = document.querySelector("#programma-stato");
const modello = document.querySelector("#modello-evento");

const formatoData = new Intl.DateTimeFormat("it-IT", {
  weekday: "long",
  day: "numeric",
  month: "long",
  timeZone: "UTC",
});

async function leggiCSV(indirizzo, campiRichiesti) {
  const risposta = await fetch(indirizzo);

  if (!risposta.ok) {
    throw new Error(`Impossibile leggere il CSV (${risposta.status}).`);
  }

  const risultato = Papa.parse(await risposta.text(), {
    header: true,
    delimiter: ",",
    skipEmptyLines: "greedy",
  });

  if (risultato.errors.length || !campiRichiesti.every((campo) => risultato.meta.fields?.includes(campo))) {
    throw new Error("Il CSV non contiene i dati previsti.");
  }

  return risultato.data;
}

async function caricaProgramma() {
  try {
    const [eventi, sedi] = await Promise.all([
      leggiCSV("https://docs.google.com/spreadsheets/d/e/2PACX-1vSQ4LBYVCsq1-7zj45w2lupKTBL6UHPYloELxlm_LAbLs4YmJVyJXPTjx0-2oEHzMKc8ydVnb5jhabE/pub?gid=409357966&single=true&output=csv", ["id", "titolo", "data", "orario", "categoria", "descrizione", "immagine", "immagine_alt", "sede_id"]),
      leggiCSV("https://docs.google.com/spreadsheets/d/e/2PACX-1vSQ4LBYVCsq1-7zj45w2lupKTBL6UHPYloELxlm_LAbLs4YmJVyJXPTjx0-2oEHzMKc8ydVnb5jhabE/pub?gid=12902397&single=true&output=csv", ["id", "nome", "indirizzo"]),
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