var random_number = Math.trunc(Math.random() * 100 + 1);
var guesses = [];

function play_game() {
    const guess = Number(document.getElementById('number').value);
    guesses.push(guess);
    document.getElementById('guesses').innerText = `GUESSES: ${guesses}`;

    if (guess === random_number) return you_got_it();

    if (guesses.length === 5) hint();

    if (Math.abs(guess - random_number) < 10) super_close();
    else if (Math.abs(guess - random_number) > 50) far_away();
    else guess_again();

    console.log(random_number);
}

function you_got_it() {
    document.getElementById('message').innerText = "Horrayyy YOU GOT IT!!!🥳🥳🥳🥳";
    document.getElementById('gif').src = 'https://media3.giphy.com/media/JnVhGdcJaleNi/giphy.gif';
    document.getElementById('hint').innerText = 'Click RESET GAME to play again....';
}

function super_close() {
    document.getElementById('message').innerText = "YOU ARE SO CLOSE!!!🤗🤗🤗🤗";
    document.getElementById('gif').src = 'https://media1.giphy.com/media/26FmRCAX6ryFKar0A/giphy.gif';
}

function far_away() {
    document.getElementById('message').innerText = "You're so far away!!!😒😒😒😒";
    document.getElementById('gif').src = 'https://media4.giphy.com/media/cwTtbmUwzPqx2/giphy.gif';
}

function guess_again() {
    document.getElementById('message').innerText = "Try again !!!!😢😢😢😢";
    document.getElementById('gif').src = 'https://media2.giphy.com/media/SEp6Zq6ZkzUNW/giphy.gif';
}

function hint() {
    document.getElementById("hint").innerHTML = `HINT: the number is between ${random_number - 5} and ${random_number + 5}`;
    document.getElementById('gif').src = 'https://media0.giphy.com/media/nR4L10XlJcSeQ/giphy.gif';
}

function reset_game() {
    random_number = Math.trunc(Math.random() * 100 + 1); 
    guesses = []; 
    document.getElementById('number').value = ""; 
    document.getElementById('guesses').innerText = "GUESSES: "; 
    document.getElementById('message').innerText = "Game reset! Start guessing...";
    document.getElementById('hint').innerText = "";
    document.getElementById('gif').src = ""; 
    console.log("New random number: ", random_number);
}
