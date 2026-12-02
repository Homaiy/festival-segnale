const indirizzoNotizie = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSQ4LBYVCsq1-7zj45w2lupKTBL6UHPYloELxlm_LAbLs4YmJVyJXPTjx0-2oEHzMKc8ydVnb5jhabE/pub?gid=0&single=true&output=csv";
const listaNotizie = document.querySelector("#lista-notizie");
const statoNotizie = document.querySelector("#notizie-stato");

const formatoNotizie = new Intl.DateTimeFormat("it-IT", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Europe/Rome",
});

async function caricaNotizie() {
  try {
    const risposta = await fetch(indirizzoNotizie);
    if (!risposta.ok) throw new Error(`HTTP ${risposta.status}`);

    const risultato = Papa.parse(await risposta.text(), {
      header: true,
      delimiter: ",",
      skipEmptyLines: "greedy",
    });

    const campi = risultato.meta.fields ?? [];
    if (risultato.errors.length || !["titolo", "link", "data"].every(campo => campi.includes(campo))) {
      throw new Error("CSV delle notizie non valido");
    }

    for (const notizia of risultato.data) {
      const titolo = notizia.titolo.trim();
      const link = notizia.link.trim();
      const data = new Date(notizia.data.trim());

      if (!titolo || !URL.canParse(link) || Number.isNaN(data.getTime())) {
        continue;
      }

      const url = new URL(link);
      if (url.protocol !== "https:" && url.protocol !== "http:") continue;

      const voce = document.createElement("li");
      const articolo = document.createElement("a");
      articolo.href = url.href;
      articolo.textContent = titolo;
      voce.append(articolo, ` — ${formatoNotizie.format(data)}`);
      listaNotizie.append(voce);

      if (listaNotizie.children.length === 5) break;
    }

    statoNotizie.textContent = "Nessuna notizia disponibile.";
    statoNotizie.hidden = listaNotizie.children.length > 0;
  } catch (errore) {
    statoNotizie.textContent = "Le notizie non sono disponibili. Riprova più tardi.";
    console.error(errore);
  }
}

caricaNotizie();