// let randomNumber = parseInt(Math.random() * 100 + 1)
// console.log(randomNumber);


// const userInput = document.querySelector("#guessField")
// const submit = document.querySelector("#subt")
// let guessSlot = document.querySelector(".guesses")
// let remainingGuess = document.querySelector(".lastResult")
// let lowOrHi = document.querySelector(".lowOrHi")
// let startOver = document.querySelector(".resultParas")

// let numGuess = 1
// let allGuess = []
// let playGame = true

// let p = document.createElement("p")

// if (true) {
//     submit.addEventListener("click", function (e) {
//         e.preventDefault()
//         let guess = parseInt(userInput.value)
//         validate(guess)
//     })
// }


// function validate(guess) {
//     if (isNaN(guess) || guess === '')
//         alert(("please enter a valid input"))
//     else if (guess < 1)
//         alert(("please enter a Number Greater than 1"))
//     else if (guess > 100)
//         alert(("please enter a Number Less than 100"))
//     else {
//         allGuess.push(guess)
//         if (numGuess === 11) {
//             displayGuess(guess)
//             displayMessage(`Game Over,the random number was ${randomNumber}`)
//             endGame()
//         } else {
//             checkGuess(guess)
//             displayGuess(guess)
//         }

//     }

// }
// function checkGuess(guess) {
//     if (guess === randomNumber) {
//         displayMessage(`Congratulation You Guessed it Right`);
//         endGame()
//     }
//     else if (guess < randomNumber)
//         displayMessage(`The Number is TOOO Low`);
//     else if (guess > randomNumber)
//         displayMessage(`The Number is TOOO High`);
// }
// function displayGuess(guess) {
//     userInput.value = ''
//     numGuess++;
//     guessSlot.innerHTML += `${guess} `
//     remainingGuess.innerHTML = `${11 - numGuess}`

// }
// function displayMessage(message) {
//     lowOrHi.innerHTML = `<h3>${message}</h3>`
// }
// function endGame() {
//     userInput.value = ''
//     userInput.setAttribute("disabled", '')
//     p.classList.add("button")
//     p.innerHTML = `<h3 id="newGame">start a new game<h3>`
//     startOver.appendChild(p)
//     startGame()
//     playGame = false
// }
// function startGame() {
//     const button = document.querySelector("#newGame")
//     button.addEventListener("click",function (e) {
//         randomNumber = parseInt(Math.random() * 100 + 1)
//         userInput.removeAttribute("disabled")
//         numGuess = 1
//         allGuess = []
//         guessSlot.innerHTML = '';
//         remainingGuess.innerHTML = `${11 - numGuess} `;
//         lowOrHi.innerHTML = ''
//         startOver.removeChild(p)
//         playGame = true
//     })
// }




let randomNumber = Math.floor(Math.random() * 100 + 1)
const userInput = document.querySelector("#guessField")
const submit = document.querySelector("#subt")
let guessSlot = document.querySelector(".guesses")
let remainingGuess = document.querySelector(".lastResult")
let lowOrHi = document.querySelector(".lowOrHi")
let result = document.querySelector(".resultParas")

let allGuess = []
let remainChance = 0

let p = document.createElement("p")

let playGame = true

if (playGame) {
    submit.addEventListener("click", function (e) {
        e.preventDefault()
        let guess = parseInt(userInput.value)
        validateGuess(guess)
    })
}

function validateGuess(guess) {
    if (guess < 1)
        alert(`Please Enter a Guess greater than 1`)
    else if (guess > 100)
        alert(`Please Enter a Guess less than 100`)
    else if (isNaN(guess) || guess === "")
        alert(`Please Enter a valid guess`)
    else {
        allGuess.push(guess)
        if (remainChance === 11) {
            displayGuess(guess)
            displayMessage(`Game Over, Well Played , The random Number Was ${randomNumber}`)
            endGame()
        }else{
            checkGuess(guess)
            displayGuess(guess)
        }
    }
}
function checkGuess(guess) {
    if (guess < randomNumber)
        displayMessage(`The Number is Tooo Low`)
    else if (guess > randomNumber)
        displayMessage(`The Number is Tooo Big`)
    else if (guess === randomNumber) {
        displayGuess(guess)
        displayMessage(`Congratulation You Guesed it Right`)
        endGame()
    }
}
function displayGuess(guess) {
    userInput.value = ""
    remainChance++
    guessSlot.innerHTML += `${guess },`
    remainingGuess.innerHTML = `${11 - remainChance}`
}
function displayMessage(message) {
    lowOrHi.innerHTML =`<h3>${message}</h3>`
}
function endGame() { 
    userInput.value=""
    userInput.setAttribute("disabled","")
    p.classList.add("button")
    p.innerHTML=`<h3 id="newGame">Start a new Game</h3>`
    result.appendChild(p)
    playGame=false
    startGame()
}
function startGame() { 
    const button=document.querySelector("#newGame")
    button.addEventListener("click",function(e){
        e.preventDefault()
        randomNumber=Math.floor(Math.random()*100+1)
        userInput.removeAttribute("disabled")
        result.removeChild("p")
        remainingGuess.innerHTML = `${11 - numGuess} `;
        remainChance=0
       allGuess=[]
       lowOrHi.innerHTML=""
       playGame=true

    })
}