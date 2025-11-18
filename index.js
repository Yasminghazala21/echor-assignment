const express = require('express');
const app = express();

app.use(express.json());

function convertSentence(sentence) {
    // Split the sentence into words
    const words = sentence.trim().split(/\s+/).filter(word => word.length > 0);

    // Calculate Word Count
    const wordCount = words.length;

    // Calculate Unique Words 
    const uniqueWordsSet = new Set();
    const uniqueWords = [];

    words.forEach(word => {
        const lowerCaseWord = word.toLowerCase();

        if (!uniqueWordsSet.has(lowerCaseWord)) {
            uniqueWordsSet.add(lowerCaseWord);
            uniqueWords.push(lowerCaseWord);
        }
    });

    // Reverse Sentence
    const reversedSentence = [...words].reverse().join(' ');

    // Return the output
    return {
        word_count: wordCount,
        unique_words: uniqueWords,
        reversed_sentence: reversedSentence
    };
}

app.post('/api/transform', (req, res) => {
    const { sentence } = req.body;

    if (!sentence || typeof sentence !== 'string') {
        return res.status(400).json({ error: 'Invalid input' });
    }

    try {
        const result = convertSentence(sentence);
        res.json(result);
    } catch (error) {
        console.log("Conversion Error:", error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.listen(3000, () => {
    console.log('Server is running at http://localhost:3000');
});

module.exports = {convertSentence};