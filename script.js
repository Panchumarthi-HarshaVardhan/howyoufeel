// 1. Define your categorized quotes
const QUOTES = {
    // Quotes for generally positive or happy feelings
    positive: [
        "The best way to predict the future is to create it. - Peter Drucker",
        "Keep your face always toward the sunshine—and shadows will fall behind you. - Walt Whitman",
        "Believe you can and you're halfway there. - Theodore Roosevelt"
    ],
    // Quotes for generally negative or sad/stressed feelings
    negative: [
        "It's okay to not be okay, just don't give up. - Unknown",
        "The struggle you're in today is developing the strength you need for tomorrow. - Robert Tew",
        "This too shall pass. - Persian Adage"
    ],
    // Quotes for neutral, reflective, or confused feelings
    neutral: [
        "Take a deep breath and let it go. - Unknown",
        "The mind is everything. What you think you become. - Buddha",
        "Listen to your heart, it knows the way. - Unknown"
    ]
};

// 2. Simple keyword analysis function
function analyzeSentiment(text) {
    const lowerText = text.toLowerCase();
    
    // Simple checks for Positive keywords
    const positiveWords = ['happy', 'great', 'joy', 'love', 'good', 'excited', 'amazing', 'sunshine'];
    // Simple checks for Negative keywords
    const negativeWords = ['sad', 'bad', 'tired', 'stressed', 'anxious', 'awful', 'depressed', 'struggle'];

    let score = 0;

    // Count positive matches
    positiveWords.forEach(word => {
        if (lowerText.includes(word)) {
            score++;
        }
    });

    // Count negative matches
    negativeWords.forEach(word => {
        if (lowerText.includes(word)) {
            score--;
        }
    });

    // Determine the category based on the score
    if (score > 0) {
        return 'positive';
    } else if (score < 0) {
        return 'negative';
    } else {
        return 'neutral';
    }
}

// 3. The main function to run when the button is clicked
function getQuote() {
    const inputElement = document.getElementById('emotion-input');
    const displayElement = document.getElementById('quote-display');
    
    const userText = inputElement.value.trim();

    if (userText.length === 0) {
        displayElement.innerText = "Please express your feelings first!";
        return; // Stop if the textbox is empty
    }

    // 4. Determine the emotion category
    const emotionCategory = analyzeSentiment(userText);
    
    // 5. Select a random quote from that category
    const categoryQuotes = QUOTES[emotionCategory];
    const randomIndex = Math.floor(Math.random() * categoryQuotes.length);
    const chosenQuote = categoryQuotes[randomIndex];

    // 6. Display the result
    displayElement.innerText = chosenQuote;
}

// 7. Event Listener: Connect the button to the function
document.getElementById('get-quote-btn').addEventListener('click', getQuote);