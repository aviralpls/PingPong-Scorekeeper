const add1 = document.querySelector("#add1");
const add2 = document.querySelector("#add2");
const reset = document.querySelector("#reset");
const p1 = document.querySelectorAll("#p1");
const p2 = document.querySelectorAll("#p2");

let player1score = 0;
let player2score = 0;
let isGameOver = false;

let upto = document.querySelector("#upto");


add1.addEventListener('click', function(e) {
    e.preventDefault();
    if (!isGameOver) {
         player1score++;
         let winningScore = Number(upto.value);
    if (player1score === winningScore) {
         isGameOver = true; 
    }
    p1[0].textContent = player1score;
}
})

add2.addEventListener('click', function(e) {
    e.preventDefault();
    if(!isGameOver) {
        player2score++;
        let winningScore = Number(upto.value);
    if (player2score === winningScore) {
        isGameOver = true;
    }
    p2[0].textContent = player2score;
    
}
})

reset.addEventListener('click', function(e) {
    e.preventDefault();
    isGameOver = false;
    player1score = 0;
    player2score = 0;
    p1[0].textContent = 0;
    p2[0].textContent = 0;
})

