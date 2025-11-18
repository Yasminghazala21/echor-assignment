# Transform API – Node.js Express

This project is a simple Node.js Express API built for an assignment.  
It contains a single POST endpoint that accepts a sentence and returns the word count, unique words, and the reversed sentence.

## Endpoint

**POST** `/api/transform`

### Request Body
```
{
  "sentence": "I love working with JavaScript and Node.js"
}
```

### Response
```
{
  "word_count": 7,
  "unique_words": [
    "i",
    "love",
    "working",
    "with",
    "javascript",
    "and",
    "node.js"
  ],
  "reversed_sentence": "Node.js and JavaScript with working love I"
}
```

## Setup Instructions

1. **Clone the repository**
   ```
   git clone <your-repository-url>
   cd <project-folder>
   ```

2. **Install dependencies**
   ```
   npm install
   ```

3. **Start the server**
   ```
   node index.js
   ```

The server will start at:  
[http://localhost:3000](http://localhost:3000)

## Testing the API

### Using VS Code REST Client (`index.http`)
Create a file named `index.http` and add:
```
POST http://localhost:3000/api/transform
Content-Type: application/json

{
  "sentence": "I love working with JavaScript and Node.js"
}
```
Then click “Send Request” inside VS Code.

### Using Postman (VS Code Extension)

1. Open the Postman extension in VS Code.  
2. Create a new request.  
   - **Method:** POST  
   - **URL:** [http://localhost:3000/api/transform](http://localhost:3000/api/transform)  
3. Add headers:  
   ```
   Content-Type: application/json
   ```
4. Go to **Body → raw → JSON**.  
5. Paste the request body and click **Send**.

## Project Structure
```
.
├── index.js
├── package.json
├── index.http
└── README.md
```

## Function Logic

The API processes the sentence as follows:
- Splits the sentence into words.
- Counts the total number of words.
- Converts words to lowercase and extracts unique words.
- Reverses the sentence while keeping original word casing.
- Returns the result as JSON.

```