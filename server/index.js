const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Server Kho hàng đã sẵn sàng!');
});

app.listen(5000, () => console.log('🚀 Server chạy tại port 5000'));