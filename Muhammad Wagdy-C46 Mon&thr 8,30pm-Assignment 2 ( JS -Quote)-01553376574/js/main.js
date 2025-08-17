var quotes = [
  {
    quote : "So many books, so little time.",
    author : "― Frank Zappa" 
  },
  {
    quote : "Man's knowledge of his ignorance is a path to knowledge.",
    author : "_Ibn Khaldoon"
  },
  {
    quote : "Whoever is attached to something will be tormented by it.",
    author : "_Ibn Al-Qayyim"
  },
  {
    quote : "A person's true value is not how much he gives up, but how much he commits. Everyone is good at passing the buck, only heroes can bear it..",
    author : "_Adham Sharkawi"
  },
  {
    quote : "We are a people whom God has honored with Islam. If we seek honor in anything other than Islam, God will humiliate us.",
    author : "_Omar Ibn Al-Khattab"
  },
]

var lastQuote = -3

function makeQuote() {
  var randomQuote = Math.floor(Math.random() * quotes.length);
  if(lastQuote === randomQuote){
    randomQuote = (randomQuote + 1) % quotes.length
  }
  lastQuote = randomQuote

  var quoteDesc = quotes[randomQuote];

  document.getElementById('quote').textContent = `"${quoteDesc.quote}"`
  document.getElementById('author').textContent =`${quoteDesc.author}`
}