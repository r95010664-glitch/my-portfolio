const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.post('/contact', (req, res) => {
  const { name, email, message } = req.body;
  // Here you can handle the form data (e.g., save to DB, send email)
  res.send('Thank you for contacting me, ' + name + '!');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
