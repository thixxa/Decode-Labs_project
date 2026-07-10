const http = require('http');
const app = require('../server');

const server = app.listen(4000, () => {
  http.get('http://localhost:4000/health', (res) => {
    if (res.statusCode === 200) {
      console.log('✅ Health check passed');
      server.close(() => process.exit(0));
    } else {
      console.error('❌ Health check failed');
      server.close(() => process.exit(1));
    }
  });
});