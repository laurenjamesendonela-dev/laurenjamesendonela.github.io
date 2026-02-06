const title = document.getElementById("title");
const message = document.getElementById("message");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

yesBtn.addEventListener("click", () => {
  // Fade out everything
  title.classList.add("fade");
  message.classList.add("fade");
  noBtn.classList.add("fade");
  yesBtn.classList.add("fade");

  setTimeout(() => {
    // Replace content with long paragraph
    title.innerText = "Happy Valentine’s Day loveloveeee❤️";
    message.innerText = "Thanks for clicking yes, lovelovee, I just want you to know that you're my one and only po, and you're the person I want to spend my life forever hihi(if hindi ka gagawa ng kalokohan) anddd I'm sorry if I overthink sometime, and sorry din if there are moments when I doubt youT-T Hindi dahil Wala akong tiwala sayo or kung ano man, but because I'm scared and feel something bad everytime na cold ka tas pag Hindi tayo okay, lalo na pag di ka namamansinT-T please always remember that my heart is always choosing you po, even in those moments. I'm still learning lovelove, and I promise I'll be better for you, for us. Thank you for staying, for understanding me, and for loving me the way you do. I appreciate you moreee than words can say, and I hope you always remember how deeply loved and for you are, especially by me😁😁 I loveeee youuu soooo sooo muchhh, always and forever lovelove. Take care always my love, and know that I'm always here for you. I loveee youu sooo muchhh loveloveee mwamwaaa!!";
    
    // Hide buttons
    yesBtn.classList.add("hide");
    noBtn.classList.add("hide");

    // Fade in new message
    title.classList.remove("fade");
    message.classList.remove("fade");
  }, 600);
});

noBtn.addEventListener("click", () => {
  // Fade out everything
  title.classList.add("fade");
  message.classList.add("fade");
  yesBtn.classList.add("fade");
  noBtn.classList.add("fade");

  setTimeout(() => {
    // Replace content with fun message
    title.innerText = "AHH GANON?";
    message.innerText = "Bakit? May nauna na ba? Hahahaha ok";

    // Hide buttons
    yesBtn.classList.add("hide");
    noBtn.classList.add("hide");

    // Fade in new message
    title.classList.remove("fade");
    message.classList.remove("fade");
  }, 600);
});
