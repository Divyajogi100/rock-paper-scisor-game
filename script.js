let userScore = 0
let compScore = 0

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userscorepara = document.querySelector("#user-score");
const compscorepara = document.querySelector("#comp-score")

const gencompchoice = () =>{
   const option = ["rock","paper","scissors"];
   const randIdx = Math.floor(Math.random() * 3);
   return option[randIdx];
};

const drawGame = () =>{
     msg.innerHTML = "Game was Draw./play again";
     msg.style.backgroundColor = "#081b31";
};

const showWinner =(userWin,userChoice,compchoice) =>{
  if(userWin){
   userScore++;
   userscorepara.innerHTML = userScore;
   msg.innerHTML = `you win! your ${userChoice} beats ${compchoice}`;
   msg.style.backgroundColor = "green";
  }else{
   compScore++;
   compscorepara.innerHTML = compScore;
   msg.innerHTML = `you lost! ${compchoice} beats your ${userChoice}`;
   msg.style.backgroundColor = "red";
  }
};

const playGame = (userChoice) => {
   //generate computer choice 
   const compchoice = gencompchoice();

   if(userChoice === compchoice){
      //draw game
      drawGame();
   }else{
      let userWin = true;
      if(userChoice === "rock"){
         // scissors , paper
         userWin =  compchoice === "paper" ? false : true;
      }else if(userChoice === "paper") {
          //rock , scissors
          userWin =  compchoice ==="rock" ? true : false ;
      } else {
         //rock paper
         userWin = compchoice === "rock" ? false : true;
      }
      showWinner(userWin,userChoice,compchoice);
   }
};
choices.forEach((choice) => {
   choice.addEventListener("click", () => {
      const userChoice = choice.getAttribute("id");
      playGame(userChoice);
   });
});