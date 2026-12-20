// Traccia 01 · Il tuo indirizzo IP
// La consegna è nel README, alla voce "01 · Il tuo indirizzo IP".

// # L'endpoint: è già pronto. Aprilo nella barra degli indirizzi prima di scrivere codice.
const indirizzoIp = 'https://api.ipify.org?format=json';

/*
  STEPS
  1 - Preparazione: quale elemento della pagina mi serve?
  2 -
  3 -
*/

// # Il tuo codice

const testoIp = document.getElementById('testo-ip');
testoIp.innerText = 'Cerco il tuo indirizzo...';

fetch(indirizzoIp)
.then((risposta) => risposta.json())
.then((dati) => {
  console.log(dati)
  testoIp.innerText = `Il tuo indirizzo IP pubblico è ${dati.ip}`
})
.catch(() => {
  testoIp.innerText = 'Non riesco a trovare il tuo indirizzo: sei connesso?'
});

