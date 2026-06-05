/* Updated algorithm for our project:
       when player clicks on a button:
       1)computer randomly selects a move.
       2)compare the moves to get the result.
       3)update a score.
       3)display the result and score in a popup.
      */

      /* const score = {
        //Create a constant variable named score and store an object in it. // this is a object. also note, we used const here, means variable score always points to the same object; this doesn't mean that we cannot change contens of the object. we can even if it is inside const, dont get confused. // also this is outside every function, so that can be used
        wins: 0,
        losses: 0,
        ties: 0,
      }; */

      /* const score = JSON.parse(localStorage.getItem('score'));
      if(score === null) { // here we are checking if there is no score stored in localStorage, which means that the user is playing the game for the first time or has reset the score. if score is null, we will initialize it with the default score object.
        score = {
          wins: 0,
          losses: 0,
          ties: 0,
        };
      } */

      /*const*/ let score = JSON.parse(localStorage.getItem("score")) || {
        // using let, becaus ewe are reassigning the value of score if there is no score stored in localStorage. if there is a score stored in localStorage, we will use that score. if there is no score stored in localStorage, we will use the default score object with wins, losses, and ties all set to 0. this works because of the logical OR operator (||) which returns the first truthy value it encounters. if JSON.parse(localStorage.getItem("score")) returns null (which is falsy), then the default score object will be used.
        // here we are using JSON.parse to convert the string stored in localStorage back into an object. if there is no score stored in localStorage, we will use the default score object with wins, losses, and ties all set to 0. this works same as above code, but it is more concise.
        wins: 0,
        losses: 0,
        ties: 0,
      }; // This code runs only when the page loads/reloads.because it is outside any function. it initializes the score variable with the value stored in localStorage or with the default score object if there is no score stored in localStorage. it runs only when the page loads/reloads because it is outside any function, so it is not executed when the user clicks on the buttons. it is executed only once when the page loads/reloads to initialize the score variable.
      updateScoreElement();

      function updateScoreElement() {
        document.querySelector(".js-score").innerHTML =
          `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;
      }

      function playGame(playerMove) {
        let computerMove = pickComputerMove(); // this will create it as a local variable, which is preferred. also this variable computerMove is different from the computerMove variable in the pickComputerMove function. This variable is only accessible in this onclick function, while the computerMove variable in the pickComputerMove function is only accessible in that function.
        let result = "";

        if (playerMove === "scissors") {
          if (computerMove === "rock") {
            result = "You lost.";
          } else if (computerMove === "paper") {
            result = "You won.";
          } else {
            result = "Tie.";
          }
        } else if (playerMove === "paper") {
          if (computerMove === "rock") {
            result = "You won.";
          } else if (computerMove === "paper") {
            result = "Tie.";
          } else {
            result = "You lost.";
          }
        } else if (playerMove === "rock") {
          if (computerMove === "rock") {
            result = "Tie.";
          } else if (computerMove === "paper") {
            result = "You lost.";
          } else {
            result = "You won.";
          }
        }

        if (result === "You won.") {
          score.wins += 1;
        } else if (result === "You lost.") {
          score.losses += 1;
        } else if (result === "Tie.") {
          score.ties += 1;
        }

        localStorage.setItem("score", JSON.stringify(score)); // here we are using localStorage to store the score object in the browser's local storage. we are using JSON.stringify to convert the score object into a string before storing it, because localStorage can only store strings. we can later retrieve this string and convert it back to an object using JSON.parse when we need to use the score again.

        updateScoreElement();

        document.querySelector(".js-result").innerHTML = result;

        document.querySelector(".js-moves").innerHTML =
          `You <img src="images/${playerMove}-emoji.png" class="move-icon" alt="" />
      <img src="images/${computerMove}-emoji.png" class="move-icon" alt="" /> Computer`;

        //         alert(
        //           `You picked ${playerMove}. Computer picked ${computerMove}. ${result}
        // Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`, // here we are using both Interpolation and Multi-line-strings property of backticks. refer javascript-notes.md .
        //         );
      }

      // let computerMove = ""; this will create it as a global variable, which is not preferred.

      function pickComputerMove() {
        const randomNumber = Math.random();

        if (randomNumber >= 0 && randomNumber < 1 / 3) {
          computerMove = "rock";
        } else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) {
          computerMove = "paper";
        } else {
          computerMove = "scissors";
        }
        return computerMove;
      }