const express = require('express');
const cors = require('cors');
const { execSync } = require('child_process');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

process.env.PATH = `${process.env.PATH};C:\\Users\\RAKSHITH.R.R\\AppData\\Local\\Programs\\Ollama`;
// Local Ollama endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const message = req.body.message;
    
    // Run Ollama locally
    const response = execSync(
       `ollama run gemma:2b "${req.body.message}" --nowordwrap`,
      { 
        stdio: 'pipe', 
        encoding: 'utf-8',
        env: process.env // Explicitly pass the environment
      }
    ).trim();
     
    res.json({
      choices: [{ message: { content: response,sender: 'bot'  } }]
    });
  } catch (error) {
    console.error("Ollama Error:", error.message);
    res.status(500).json({ 
      error: "Local LLM Error",
      details: error.message 
    });
  }
});

app.listen(5000, () => console.log("Local LLM server running on port 5000"));