const axios = require('axios');

module.exports = async (req, res) => {
  const backendUrl = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8000';
  
  try {
    const response = await axios.get(`${backendUrl.replace(/\/$/, '')}/api/robots.txt`);
    
    res.setHeader('Content-Type', 'text/plain');
    res.status(200).send(response.data);
  } catch (error) {
    console.error('Robots proxy error:', error.message);
    res.status(500).send('Error fetching dynamic robots.txt from backend.');
  }
};
