const button = document.getElementById('new-quote');
const displayQuote = document.getElementById('displayQuote');

const quotes = [
    "The best way to predict the future is to invent it. - Alan Kay",
    "Life is 10% what happens to us and 90% how we react to it. - Charles R. Swindoll",
    "The only way to do great work is to love what you do. - Steve Jobs",
    "If you can dream it, you can achieve it. - Zig Ziglar",
    "Success is not final, failure is not fatal: It is the courage to continue that counts. - Winston Churchill",
    "Believe you can and you're halfway there. - Theodore Roosevelt",
    "Act as if what you do makes a difference. It does. - William James",
    "What lies behind us and what lies before us are tiny matters compared to what lies within us. - Ralph Waldo Emerson"
];

button.addEventListener('click', () => {
    displayQuote.classList.add('fade');
    displayQuote.classList.add('slide-fade');
    
    setTimeout(() => {
        const randomIndex = Math.floor(Math.random() * quotes.length);
        const randomQuote = quotes[randomIndex];
        const quoteBox = document.getElementById('quote-box');

        const borderColors = [
            {bg: '#f0f0f0', border: '#6c63ff'},
            {bg: '#fff3e0', border: '#ff9800'},
            {bg: '#e0f7fa', border: '#00bcd4'},
            {bg: '#fce4ec', border: '#e91e63'},
            {bg: '#e8f5e9', border: '#4caf50'}
        ];
        const outerColor = borderColors[Math.floor(Math.random() * borderColors.length)];
        quoteBox.style.borderLeftColor = outerColor.border;

        quoteBox.style.backgroundColor = outerColor.bg;
        
        displayQuote.textContent = randomQuote;

        displayQuote.classList.remove('fade');
        displayQuote.classList.remove('slide-fade');
    }, 500);
});


/*       const colors = ['#f0f0f0', '#fff3e0', '#e0f7fa', '#fce4ec', '#e8f5e9'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        document.getElementById('quote-box').style.backgroundColor = randomColor;
        */