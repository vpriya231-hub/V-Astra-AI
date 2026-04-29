const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

app.post('/api/chat', async (req, res) => {
  const userMessage = req.body.message;
  const aiReply = `നീ ചോദിച്ചത്: "${userMessage}". ഞാൻ V-Astra AI ആണ്! 😊`;
  res.json({ reply: aiReply });
});

app.listen(port, () => {
  console.log(`V-Astra AI running on port ${port}`);
});
