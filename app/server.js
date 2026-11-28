const app = require('./app');

// Config comes from the environment, so the same code runs on your Mac, EC2 and Docker
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`API listening on port ${PORT}`);
});