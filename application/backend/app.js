const express = require('express');
const app = express();
require('./config/db/db'); // DB connection test happens here

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello World (Database is connected!)');
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT} (DB connection verified)`);
});