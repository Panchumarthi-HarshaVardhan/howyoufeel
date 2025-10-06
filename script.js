// 1. Define your categorized quotes and their display properties (EMOJI and TEXT)
const QUOTES_AND_DETAILS = {
    // Quotes for generally positive or happy feelings
    positive: {
        emoji: "😊",
        label: "Positive Vibes",
        quotes: [
            "The best way to predict the future is to create it. - Peter Drucker",
            "Keep your face always toward the sunshine—and shadows will fall behind you. - Walt Whitman",
            "Believe you can and you're halfway there. - Theodore Roosevelt",
            "Happiness is a butterfly, which when pursued, is always just beyond your grasp, but which, if you will sit down quietly, may alight upon you. - Nathaniel Hawthorne"
        ]
    },
    // Quotes for generally negative or sad/stressed feelings
    negative: {
        emoji: "😟",
        label: "A Moment of Struggle",
        quotes: [
            "It's okay to not be okay, just don't give up. - Unknown",
            "The struggle you're in today is developing the strength you need for tomorrow. - Robert Tew",
            "This too shall pass. - Persian Adage",
            "Tough times never last, but tough people do. - Robert H. Schuller"
        ]
    },
    // Quotes for neutral, reflective, or confused feelings
    neutral: {
        emoji: "🤔",
        label: "Feeling Neutral/Pondering",
        quotes: [
            "Take a deep breath and let it go. - Unknown",
            "The mind is everything. What you think you become. - Buddha",
            "Listen to your heart, it knows the way. - Unknown",
            "Be present in all things and thankful for all things. - Maya Angelou"
        ]
    }
};

// 2. Simple keyword analysis function
function analyzeSentiment(text) {
    const lowerText = text.toLowerCase();
    
    // Keywords
    const positiveWords = ['happy', 'great', 'joy', 'love', 'good', 'excited', 'amazing', 'sunshine', 'well', 'fine', 'awesome', 'fantastic'];
    // Include 'not' to add a tiny bit of logic to counteract simple positive word detection
    const negativeWords = ['sad', 'bad', 'tired', 'stressed', 'anxious', 'awful', 'depressed', 'struggle', 'hate', 'not well', 'worried'];

    let score = 0;

    positiveWords.forEach(word => {
        if (lowerText.includes(word) && !lowerText.includes('not ' + word) && !lowerText.includes('no ' + word)) {
            score++;
        }
    });

    negativeWords.forEach(word => {
        if (lowerText.includes(word)) {
            score--;
        }
    });

    // Determine the category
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
    const quoteBoxElement = document.getElementById('quote-box');
    const labelElement = document.getElementById('emotion-label');
    
    const userText = inputElement.value.trim();

    // Reset previous classes
    quoteBoxElement.className = '';
    labelElement.innerText = '';

    if (userText.length === 0) {
        displayElement.innerText = "Please express your feelings first!";
        return;
    }
    
    // Show a temporary analyzing message
    displayElement.innerText = "Analyzing your feelings...";

    // --- Core Logic ---
    const emotionCategory = analyzeSentiment(userText);
    const details = QUOTES_AND_DETAILS[emotionCategory];
    
    // Select a random quote from that category
    const categoryQuotes = details.quotes;
    const randomIndex = Math.floor(Math.random() * categoryQuotes.length);
    const chosenQuote = categoryQuotes[randomIndex];

    // 4. Display the result and apply transitions/styles
    
    // Add the class for the CSS styling (this triggers the transition)
    quoteBoxElement.classList.add(emotionCategory);
    
    // Display the quote
    displayElement.innerText = chosenQuote;
    
    // Display the emotion label with emoji
    labelElement.innerText = `${details.emoji} ${details.label} ${details.emoji}`;
}

// 5. Event Listener: Connect the button to the function
document.getElementById('get-quote-btn').addEventListener('click', getQuote);
