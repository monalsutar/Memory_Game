const emojis = ["🍎","🍌","🍇","🍉","🍒","🍓","🥝","🍍"];
    let cards = [];
    let flipped = [];
    let matchedCount = 0;
    let score = 0;
    let timerStarted = false;
    let timeLeft = 50;
    let timerInterval;

    const gameBoard = document.getElementById("gameBoard");
    const overlay = document.getElementById("overlay");
    const message = document.getElementById("message");
    const timerDisplay = document.getElementById("timer");
    const scoreDisplay = document.getElementById("score");

    function initGame() {
      // reset values
      cards = [...emojis, ...emojis];
      cards.sort(() => Math.random() - 0.5);
      gameBoard.innerHTML = "";
      flipped = [];
      matchedCount = 0;
      score = 0;
      scoreDisplay.textContent = score;
      timeLeft = 50;
      timerDisplay.textContent = timeLeft;
      timerStarted = false;
      clearInterval(timerInterval);

      // create cards
      cards.forEach((emoji) => {
        const card = document.createElement("div");
        card.classList.add("card");

        const front = document.createElement("div");
        front.classList.add("front");
        front.textContent = emoji;

        const back = document.createElement("div");
        back.classList.add("back");
        back.textContent = "❓";

        card.appendChild(front);
        card.appendChild(back);

        card.addEventListener("click", () => flipCard(card, emoji));
        gameBoard.appendChild(card);
      });

      overlay.classList.remove("show");
    }

    function flipCard(card, emoji) {
      if (!timerStarted) {
        startTimer();
        timerStarted = true;
      }

      if (flipped.length < 2 && !card.classList.contains("flipped") && !card.classList.contains("matched")) {
        card.classList.add("flipped");
        flipped.push({card, emoji});
      }

      if (flipped.length === 2) {
        setTimeout(checkMatch, 600);
      }
    }

    function checkMatch() {
      const [first, second] = flipped;
      if (first.emoji === second.emoji) {
        first.card.classList.add("matched");
        second.card.classList.add("matched");
        matchedCount += 2;
        score += 10;
        scoreDisplay.textContent = score;
      } else {
        first.card.classList.remove("flipped");
        second.card.classList.remove("flipped");
      }
      flipped = [];

      if (matchedCount === cards.length) {
        showMessage("🎉 You Win! 🎉");
        clearInterval(timerInterval);
      }
    }

    function startTimer() {
      timerInterval = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = timeLeft;
        if (timeLeft <= 0) {
          clearInterval(timerInterval);
          showMessage("⏰ Time’s up! Game Over!");
        }
      }, 1000);
    }

    function showMessage(text) {
      message.textContent = text;
      overlay.classList.add("show");
    }

    function restartGame() {
      initGame();
    }

    // Start game when page loads
    initGame();