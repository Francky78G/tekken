// Sélectionner toutes les div contenant les personnages
const characters = document.querySelectorAll('.character');

// Fonction pour choisir un personnage au hasard pour l'ordinateur
function getComputerChoice() {
    const randomIndex = Math.floor(Math.random() * charactersData.length);
    return charactersData[randomIndex];
}

// Fonction pour comparer les points et afficher le résultat
function checkWinner(userChoice, computerChoice) {
    const userPoints = userChoice.points;
    const computerPoints = computerChoice.points;

    if (userPoints > computerPoints) {
        document.getElementById('result').textContent = ' Félicitations, tu as gagné !';
    } else if (userPoints < computerPoints) {
        document.getElementById('result').textContent = ' Désolé, tu as perdu. Recommence !';
    } else {
        document.getElementById('result').textContent = ' Égalité !';
    }     

    document.getElementById('computer-choice').textContent = `L'ordinateur a choisi: ${computerChoice.name}`;    
    document.getElementById('versus').textContent = "VERSUS"
    document.querySelector('.cadre-combat').style.display = 'block';
}

// Ajouter un événement de clic à chaque personnage
characters.forEach(character => {
    character.addEventListener('click', () => {
        const characterId = character.getAttribute('data-id');
        const userChoice = charactersData[characterId];  // Récupère les données du personnage de l'utilisateur
        const computerChoice = getComputerChoice();  // Choisit un personnage au hasard pour l'ordinateur
        checkWinner(userChoice, computerChoice);  // Compare les points

        // Ajoute l'image du personnage de l'utilisateur
        const userChoiceImage = document.querySelector('#user-choice-image');
        userChoiceImage.innerHTML = ''; // Réinitialise l'image précédente (si présente)
        let userImage = document.createElement("img");
        userImage.src = userChoice.imageUrl;  // Assurez-vous que `userChoice` a une propriété `imageUrl`
        userChoiceImage.appendChild(userImage);

        // Ajoute l'image du personnage de l'ordinateur
        const computerChoiceImage = document.querySelector('#computer-choice-image');
        computerChoiceImage.innerHTML = ''; // Réinitialise l'image précédente (si présente)
        let computerImage = document.createElement("img");
        computerImage.src = computerChoice.imageUrl;  // Assurez-vous que `computerChoice` a une propriété `imageUrl`
        computerChoiceImage.appendChild(computerImage);
     
    });
});



