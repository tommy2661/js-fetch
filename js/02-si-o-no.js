// Traccia 02 · Sì o no?
// La consegna è nel README, alla voce "02 · Sì o no?".

// # L'endpoint: è già pronto. Aprilo nella barra degli indirizzi prima di scrivere codice.
const indirizzoRisposta = 'https://yesno.wtf/api';

/*
  STEPS
  1 - Preparazione: quali elementi della pagina mi servono?
  2 -
  3 -
*/

// # Il tuo codice

const moduloDomanda = document.getElementById("modulo-domanda");
const campoDomanda = document.getElementById("campo-domanda");
const testoRisposta = document.getElementById("testo-risposta");
const gifRisposta = document.getElementById("gif-risposta");

moduloDomanda.addEventListener('submit', (evento) => {
  evento.preventDefault();
  if(campoDomanda.value.trim() === '') {
  testoRisposta.innerText = "Scrivi una domanda";
  testoRisposta.classList.add('errore');
  }else{
    testoRisposta.innerText = "Ci penso ...";
    testoRisposta.classList.remove('errore');

    fetch(indirizzoRisposta)
    .then((risposta) => risposta.json())
    .then((dati) => {
      console.log(dati)

      function translate(dati) {
        if(dati.answer === 'yes')
          return 'Sì!'
        else if(dati.answer === 'no')
          return 'No!'
        else
          return 'Forse!'
      }

      const datiTradotti = translate(dati)
      console.log(datiTradotti)

      testoRisposta.innerText = `${campoDomanda.value} ${datiTradotti}`

      gifRisposta.hidden = false
      gifRisposta.src = dati.image
    })
  }
});

