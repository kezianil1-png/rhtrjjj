
console.log("Bravo Kezia-Nil, ton fichier JavaScript est bien relié !");

const liens = document.querySelectorAll('a');


liens.forEach(lien => {
    lien.addEventListener('click', function(evenement) {
        evenement.preventDefault();
        alert("Tu as cliqué sur un lien de ton portfolio !");
    });
});