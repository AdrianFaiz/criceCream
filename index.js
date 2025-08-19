
const genText = document.getElementById("gen-text")

var myMusic =
  document.getElementById("music");

genText.addEventListener("click", function () {
  let messages = [
  "Talking to you always puts me in the best mood",
  "Para kang WiFi—hindi kita kayang i-disconnect.", // new
  "Perfect attendance ka sa’kin, lagi ka pumapasok sa isip ko.", // new
  "I can’t get enough of your smile",
  "Pizza ka ba? ‘Crust’ kasi kita hehe.", // new 
  "Utang ka ba? Kasi habang tumatagal, lumalaki interes ko sa’yo.", // new
  "I bet the stars are jealous of how much you shine",
  "You must be a dream, because you’re too perfect to be real",
  "Can you just stop being so cute? It’s making it hard to focus",
  "May lahi ka bang keyboard? Kasi type na type talaga kita (heavy on this hehe).", // new
  "You’re my favorite distraction",
  "Kung hirap ako mag‑type, pwede ba ikaw nalang aking type?", // new`
  "You have this way of making everything feel more beautiful",
  "You make my heart skip a beat every time you smile",
  "I’m pretty sure I could get lost in your eyes forever",
  "I always get excited when I see your name pop up",
  "Can’t stop thinking about how cute you are",
  "You’ve definitely got my full attention",
  "Your smile is my new favorite thing in the world",
  "Talking to you makes my day a hundred times better",
  "You make my heart race in the best way possible",
  "Gusto kitang gawing deadline? Kasi sa’yo lang ako motivated.", // new
  "I don’t know how you manage to look so good every day",
  "I still can’t believe someone as amazing as you exists",
  "I could stare at your picture all day and never get bored",
  "You’ve got this charm that I can’t quite explain",
  "Can’t stop thinking about how cute you are",
  "You’ve officially become my favorite notification.",
  "Talking to you feels like getting a surprise gift every time.",
  "You’re dangerously addictive, and I don’t even want a cure.",
  "It feels like my whole day waits for a single message from you.",
  "You’ve got me smiling at my phone like a boang every time.",
  "If I had a peso for every time I thought of you, I’d already be rich.",
  "Do you ever get tired of stealing the spotlight in my thoughts?",
  "My favorite part of the day is when you randomly cross my mind—so basically, all day.",
  "I should get a warning label for you: ‘Highly Distracting, Proceed with Caution.’",
  "my phone battery lasts longer when it’s waiting for your reply.",
  "I catch myself smiling for no reason… and then I realize the reason is you.",
  "You’re like a playlist on repeat—I just can’t get enough.",
  "You make even Mondays feel like Fridays.",
  "Every time my phone lights up, I secretly hope it’s you.",
  "Do you know you’re dangerously close to being my favorite person?",
  "I’m not sure what’s more addictive—coffee or you.",
  "You’ve turned overthinking into daydreaming, thanks to you.",
  "You’ve got me looking forward to conversations like they’re events."
]
  const textEl = document.querySelector(".textMessage")
  textEl.textContent = messages[Math.floor(Math.random() * messages.length)]
  myMusic.play();
})