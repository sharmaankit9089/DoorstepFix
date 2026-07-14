const axios = require('axios');

module.exports = async (req, res) => {
  // Use the backend URL from environment variables
  const backendUrl = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8000';
  
  try {
    const response = await axios.get(`${backendUrl.replace(/\/$/, '')}/api/sitemap.xml`);
    
    // Set the correct XML header
    res.setHeader('Content-Type', 'application/xml');
    res.status(200).send(response.data);
  } catch (error) {
    console.error('Sitemap proxy error:', error.message);
    res.status(500).send('Error fetching dynamic sitemap from backend.');
  }
};
