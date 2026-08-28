let score = 0;
let answered = 0;

function checkAnswer(question, answer) {

    if (answer === "correct") {
        score++;
    }

    answered++;

    if (answered === 3) {
        document.getElementById("quiz-result").innerHTML =
            "🎉 Your Score: " + score + "/3 💙<br>" +
            "You know your brother very well!";
    }
}
function showMessage() {
    document.getElementById("secret").innerHTML =
        "✨ You will always be my favorite brother! ❤️<br>" +
        "No matter where life takes us, our bond will never change. 💙";
}
function openGift() {
    document.getElementById("gift-message").style.display = "block";
}