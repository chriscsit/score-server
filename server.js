const express = require('express');
const webpush = require('web-push');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
// Enable CORS so your GitHub Pages frontend can send data here
app.use(cors());
app.use(bodyParser.json());

// You will generate and replace these shortly
const publicVapidKey = 'BG2qpZzherTlEzWal1RrdDR6vNe1Xt9JHptz3BoPLiYQhiMbUajepLFIP3oXZ6OqpqrTdDaqqYIz_nB7H9XqD8E';
const privateVapidKey = 'fTSoFLg-qo-OGX5a9RLQBQvQsEKh1E1w60VJBKH-WOs';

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
// Add this to your server.js
app.get('/api/matches', async (req, res) => {
    try {
        const response = await fetch('https://api.football-data.org/v4/competitions/PL/matches', {
            headers: { 'X-Auth-Token': '25c987f7e67e43bba95b2cb2631ed6c7' } // Put your key here
        });
        const data = await response.json();
        res.json(data);
    } catch (error) {
        res.status(500).send('Error fetching data');
    }
});

// --- TEST TRIGGER ROUTE ---
app.get('/test-goal', (req, res) => {
    const payload = JSON.stringify({
        title: '⚽ GOAL!',
        body: 'Real Madrid just scored! Current Score: 1-0'
    });

    // Send the notification to all subscribed devices
    let successCount = 0;
    subscriptions.forEach(sub => {
        webpush.sendNotification(sub, payload).catch(err => console.error('Push error:', err));
        successCount++;
    });

    res.send(`Fake goal alert sent to ${successCount} device(s)!`);
});
