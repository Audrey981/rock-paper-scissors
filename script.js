       function getHumanChoice() { //fonction qui sert à récupérer le choix de l'humain
        const humanChoice = prompt("Rock, paper or scissors?");
        return humanChoice; //fonction créée, prompt utilisé et valeur retournée
       }

       function getComputerChoice() { //fonction qui sert à récupérer le choix de l'ordinateur
        const choices = ["rock", "paper", "scissors"];//tableau des trois options
        const randomIndex = Math.floor(Math.random() * choices.length); //nombre aléatoire entre 0 et 3
        return choices[randomIndex]; //renvoie rock, paper ou scissors
       }

    
       let humanScore = 0; //variables crées pour générer les scores
       let computerScore = 0; //idem

       function playRound(humanChoice, computerChoice) {
        humanChoice = humanChoice.toLowerCase(); //rend la saisie insensible à la casse

        if (humanChoice === computerChoice) {
          document.getElementById('result').textContent = "It's a tie!";
        } else if (
                (humanChoice === "rock" && computerChoice === "scissors") || //||permet de gérer toutes les conditions de victoire pour l'humain
                (humanChoice === "paper" && computerChoice === "rock") ||
                (humanChoice === "scissors" && computerChoice === "paper")       
          ) {
       
          document.getElementById('result').textContent = `You win! ${humanChoice} beats ${computerChoice}`;
       humanScore++; //le score humain augmente
          } else {
          document.getElementById('result').textContent = `You lose! ${computerChoice} beats ${humanChoice}`;

        computerScore++; //le score ordinateur augmente
          }
        
       
        document.getElementById('score').textContent = `Score: Human ${humanScore} - Computer ${computerScore}`;
       
      if (humanScore === 5) {
          document.getElementById('result').textContent = "🎉You win the game!";
          document.getElementById('rock').disabled = true;
          document.getElementById('paper').disabled = true;
          document.getElementById('scissors').disabled = true;
          setTimeout(resetGame, 3000);

      } else if (computerScore === 5) {
        document.getElementById('result').textContent = "😢Computer wins the game!";
        document.getElementById('rock').disabled = true;
        document.getElementById('paper').disabled = true;
        document.getElementById('scissors').disabled = true;
    
        setTimeout(resetGame, 3000);
      }
      
      }
       
        document.addEventListener('DOMContentLoaded', function() {
    // Récupère les boutons
    const rockBtn = document.getElementById('rock');
    const paperBtn = document.getElementById('paper');
    const scissorsBtn = document.getElementById('scissors');

    // Event listener pour chaque bouton
    rockBtn.addEventListener('click', function() {
        playRound('rock', getComputerChoice());
    });

    paperBtn.addEventListener('click', function() {
        playRound('paper', getComputerChoice());
    });

    scissorsBtn.addEventListener('click', function() {
        playRound('scissors', getComputerChoice());
    });
});
       function resetGame() {
    humanScore = 0;
    computerScore = 0;
    document.getElementById('score').textContent = "Score: Human 0 - Computer 0";
    document.getElementById('result').textContent = "Nouvelle partie !";
    
    // Réactive boutons
    document.getElementById('rock').disabled = false;
    document.getElementById('paper').disabled = false;
    document.getElementById('scissors').disabled = false;
}

      // console.log(getHumanChoice()); //ici j'appelle une fonction donc ()
     //  console.log(humanScore); //ici c'est une variable donc pas (), juste les valeurs
      // console.log(computerScore);

