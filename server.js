const express = require('express');
const path = require('path');

const app = express();
const port = process.env.PORT || 8080; 
// O Azure vai usar a porta que ele bem entender via process.env.PORT
server.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}`);
});

// Serve static files (if any)
app.use(express.static(path.join(__dirname)));

// Serve index.html on root
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
