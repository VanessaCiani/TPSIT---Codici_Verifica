const express = require('express');
const fs = require('fs');
const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

// Home: Tabella esercizi
app.get('/', (req, res) => {
    const esercizi = [
        { nome: "Esercizio 1", difficolta: "Facile" },
        { nome: "Esercizio 2", difficolta: "Medio" }
    ];
    res.render('index', { esercizi });
});

//News: Pagina con modale a tutto schermo
app.get('/news', (req, res) => {
    res.render('news');
});

//Contatore: Scrittura su file
app.get('/contatore', (req, res) => {
    let accessi = 0;
    if (fs.existsSync('accessi.txt')) {
        accessi = parseInt(fs.readFileSync('accessi.txt', 'utf8')) || 0;
    }
    accessi++;
    fs.writeFileSync('accessi.txt', accessi.toString());
    res.send("accesso memorizzato");
});

//Ricetta: Somma e visualizzazione descrizione
app.get('/ricetta', (req, res) => {
    const passaggi = [10, 20, 30];
    const somma = passaggi.reduce((a, b) => a + b, 0);
    let desc = "Nessun dato.";
    if (fs.existsSync('dati.json')) {
        desc = JSON.parse(fs.readFileSync('dati.json', 'utf8')).descrizione;
    }
    res.send(`Somma: ${somma} | Descrizione registrata: ${desc}`);
});

//Form Registrazione
app.get('/RegistraDescrizione', (req, res) => {
    res.render('registra');
});

//Salvataggio dati
app.post('/registra', (req, res) => {
    fs.writeFileSync('dati.json', JSON.stringify(req.body));
    res.send("Dati salvati!");
});

app.listen(5000);