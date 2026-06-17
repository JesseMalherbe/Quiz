let vragen = [
    "Hoeveel rondes duurt een professioneel titelgevecht meestal?",
    "Hoe lang duurt één ronde bij het boksen?",
    "Hoeveel seconden heeft een bokser om weer op te staan na een knock-down?",
    "Hoe heet het als de scheidsrechter een gevecht stopt omdat een bokser niet meer veilig verder kan?",
    "Hoe heet het als een bokser zich beschermt met zijn armen en handschoenen?",
    "Welke term verwijst naar de categorie van het gewicht van een bokser?",
    "Hoeveel punten kan een bokser maximaal per ronde krijgen van een jurylid?",
    "Wie staat er in de hoek van de bokser om advies te geven en wonden te verzorgen?",
    "Welke bokser werd wereldberoemd als “The Greatest” en heette oorspronkelijk Cassius Clay?",
    "Hoe heet het wanneer beide boksers het einde van de laatste ronde halen en de jury de winnaar aanwijst?",
];

let antwoorden = [
    "12",
    "3 minuten",
    "10 seconden",
    "Technical Knockout (TKO)",
    "dekking",
    "gewichtsklasse",
    "10 punten",
    "trainer",
    "Muhammad Ali",
    "Beslissing op punten",
    ];
    let score = 0;
    let vraagIndex = 0;

    function toonVraag() {
    document.querySelector("#vraag").innerText = vragen[vraagIndex];
    document.querySelector("#antwoordGeven").value = "";
    document.querySelector("#reactie").innerText = "";
}

    function checkAntwoord() {
    let persoonAntwoord = document.querySelector("#antwoordGeven").value.toLowerCase();
    if (persoonAntwoord === antwoorden[vraagIndex]) {
    score++;
    document.querySelector("#reactie").innerText = "Goed zo!";
} else {
    document.querySelector("#reactie").innerText = "Fout! Het goede antwoord was: " + antwoorden[vraagIndex];
}
vraagIndex++;
if (vraagIndex < vragen.length) {
    setTimeout(() => { toonVraag(); }, 1000); //=> is functie die toonvraag aanroept na 1 sec
 } else{
    document.querySelector("#vraag").innerText = "Klaar!";
    document.querySelector("#score").innerText = "Je score is: " + score + " / " + vragen.length;
    document.querySelector("#antwoordGeven").classList.add("verberg");
    document.querySelector("#okBtn").classList.add("verberg");
    document.querySelector("#resetBtn").classList.remove("verberg");

}

}

function resetQuiz() {
    score = 0;
    vraagIndex = 0;
    document.querySelector("#antwoordGeven").classList.remove("verberg");
    document.querySelector("#okBtn").classList.remove("verberg");
    document.querySelector("#resetBtn").classList.add("verberg");
    document.querySelector("#reactie").innerText = "";
    toonVraag();
}

toonVraag();
