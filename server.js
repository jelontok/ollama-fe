const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const OLLAMA_URL = 'http://localhost:11434';

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Serve the main page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API endpoint to communicate with Ollama
app.post('/api/chat', async (req, res) => {
  try {
    const { prompt, model = 'llama2' } = req.body;
    
    const response = await axios.post(`${OLLAMA_URL}/api/generate`, {
      model: model,
      prompt: prompt,
      stream: false
    });
    
    res.json({ response: response.data.response });
  } catch (error) {
    console.error('Error calling Ollama:', error.message);
    res.status(500).json({ 
      error: 'Failed to get response from Ollama. Make sure Ollama is running on port 11434.' 
    });
  }
});

// Get available models
app.get('/api/models', async (req, res) => {
  try {
    const response = await axios.get(`${OLLAMA_URL}/api/tags`);
    res.json(response.data);
  } catch (error) {
    console.error('Error getting models:', error.message);
    res.status(500).json({ error: 'Failed to get models from Ollama' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log('Make sure Ollama is running on http://localhost:11434');
});