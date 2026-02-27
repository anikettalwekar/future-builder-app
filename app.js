const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>Future Builder App</title>
        <style>
            body {
                margin: 0;
                padding: 0;
                height: 100vh;
                display: flex;
                justify-content: center;
                align-items: center;
                background: linear-gradient(to right, #141E30, #243B55);
                font-family: Arial, sans-serif;
                color: white;
                text-align: center;
            }
            .container {
                max-width: 800px;
            }
            h1 {
                font-size: 40px;
                margin-bottom: 20px;
            }
            p.quote {
                font-size: 24px;
                font-style: italic;
            }
            p.author {
                margin-top: 20px;
                font-size: 20px;
                font-weight: bold;
                color: #FFD700;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>Future Builder</h1>
            <p class="quote">"The best way to predict the future is to invent it."</p>
            <p class="author">— Alan Kay</p>
        </div>
    </body>
    </html>
  `);
});

app.listen(port, () => {
  console.log(`App running on port ${port}`);
});
