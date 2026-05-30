let zufallsZahl;
let startZeit;

function generiereZahl() {
    zufallsZahl = Math.floor(Math.random() * 9) + 2;
    document.getElementById('zeit').textContent = zufallsZahl;
}

function zeitGefuehlSpiel() {
    const button = document.getElementById('zeit-button');
    const ergebnis = document.getElementById('ergebnis');

    if (button.textContent === 'Start') {
        generiereZahl();
        startZeit = Date.now();
        button.textContent = 'Stop';
        ergebnis.textContent = '';
    } else {
        const verstrichen = (Date.now() - startZeit) / 1000;
        const differenz = Math.abs(verstrichen - zufallsZahl);

        ergebnis.textContent = `Du hast ${verstrichen.toFixed(2)} Sekunden gebraucht.`;

        if (differenz <= 0.1 || differenz <= 0.05 * zufallsZahl) 
            { ergebnis.style.color = 'green'; confetti(); }

        else { ergebnis.style.color = 'red'; }

        button.textContent = 'Start';
    }
}

document.getElementById('zeit-button').addEventListener('click', zeitGefuehlSpiel);
document.getElementById('zeit').textContent = 'X';