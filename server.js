const express = require('express');
const webpush = require('web-push');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
// Enable CORS so your GitHub Pages frontend can send data here
app.use(cors());
app.use(bodyParser.json());

// You will generate and replace these shortly
const publicVapidKey = 'REPLACE_ME_PUBLIC';
const privateVapidKey = 'REPLACE_ME_PRIVATE';

webpush.setVapidDetails('mailto:test@yourdomain.com', publicVapidKey, privateVapidKey);

let subscriptions = [];

app.post('/subscribe', (req, res) => {
    const subscription = req.body;
    subscriptions.push(subscription);
    res.status(201).json({});
    console.log('New device subscribed!');
});

// A test route so we know the server is awake
app.get('/', (req, res) => {
    res.send('Score Server is running.');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
