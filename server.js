import express from 'express';

const app = express();

const hostname = 'localhost';
const port = 1011;

app.get('/', (req, res) => {
    res.send('<h1>Test server with Jeemzz</h1>')
})

app.listen(port, hostname, () => {
    console.log(`Server running at http://${hostname}:${port}/`);
})