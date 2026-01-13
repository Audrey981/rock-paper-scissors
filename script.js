       function getHumanChoice() { //fonction qui sert à récupérer le choix de l'humain
        const humanChoice = prompt("Rock, paper or scissors?");
        return humanChoice; //fonction créée, prompt utilisé et valeur retournée
       }

       function getComputerChoice() { //fonction qui sert à récupérer le choix de l'ordinateur
        const choices = ["rock", "paper", "scissors"];//tableau des trois options
        const randomIndex = Math.floor(Math.random() * choices.length); //nombre aléatoire entre 0 et 3
        return choices[randomIndex]; //renvoie rock, paper ou scissors
       }

       function playGame() {
       let humanScore = 0; //variables crées pour générer les scores
       let computerScore = 0; //idem

       function playRound(humanChoice, computerChoice) {
        humanChoice = humanChoice.toLowerCase(); //rend la saisie insensible à la casse

        if (humanChoice === computerChoice) {
                console.log("It's a tie!")
        } else if (
                (humanChoice === "rock" && computerChoice === "scissors") || //||permet de gérer toutes les conditions de victoire pour l'humain
                (humanChoice === "paper" && computerChoice === "rock") ||
                (humanChoice === "scissors" && computerChoice === "paper")       
          ) {
       
       console.log(`You win! ${humanChoice} beats ${computerChoice}`);
       humanScore++; //le score humain augmente
          } else {
                console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
                computerScore++; //le score ordinateur augmente
          }
        }
        playRound( getHumanChoice(), getComputerChoice());
        playRound( getHumanChoice(), getComputerChoice());
        playRound( getHumanChoice(), getComputerChoice());
        playRound( getHumanChoice(), getComputerChoice());
        playRound( getHumanChoice(), getComputerChoice());
        
      console.log("Final score: ");
      console.log("Human:", humanScore);
      console.log("Computer:", computerScore);
        }
        playGame()
       
       
      // console.log(getHumanChoice()); //ici j'appelle une fonction donc ()
     //  console.log(humanScore); //ici c'est une variable donc pas (), juste les valeurs
      // console.log(computerScore);

