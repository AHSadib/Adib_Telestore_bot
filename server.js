require('dotenv').config();
const express = require('express');
const multer = require('multer');
const axios = require('axios');
const FormData = require('form-data');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const upload = multer({ dest: 'uploads/' });

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const BOT_TOKEN = process.env.BOT_TOKEN;
const CHAT_ID = process.env.CHAT_ID;
const TELEGRAM_API = `https://api.telegram.org/bot${BOT_TOKEN}`;

// Upload file to Telegram
app.post('/api/upload', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const formData = new FormData();
    formData.append('chat_id', CHAT_ID);
    formData.append('document', fs.createReadStream(req.file.path), {
      filename: req.file.originalname
    });
    formData.append('caption', req.body.caption || req.file.originalname);

    const response = await axios.post(`${TELEGRAM_API}/sendDocument`, formData, {
      headers: formData.getHeaders()
    });

    // Delete temporary file
    fs.unlinkSync(req.file.path);

    res.json({
      success: true,
      file: {
        file_id: response.data.result.document.file_id,
        file_name: response.data.result.document.file_name,
        file_size: response.data.result.document.file_size,
        message_id: response.data.result.message_id
      }
    });
  } catch (error) {
    console.error('Upload error:', error.response?.data || error.message);
    res.status(500).json({ error: 'Upload failed', details: error.message });
  }
});

// Get all files from chat
app.get('/api/files', async (req, res) => {
  try {
    const response = await axios.get(`${TELEGRAM_API}/getUpdates`);
    const messages = response.data.result
      .map(update => update.message)
      .filter(msg => msg && msg.document && msg.chat.id == CHAT_ID);

    const files = messages.map(msg => ({
      file_id: msg.document.file_id,
      file_name: msg.document.file_name,
      file_size: msg.document.file_size,
      mime_type: msg.document.mime_type,
      message_id: msg.message_id,
      date: msg.date
    }));

    res.json({ files });
  } catch (error) {
    console.error('Get files error:', error.message);
    res.status(500).json({ error: 'Failed to get files' });
  }
});

// Download file
app.get('/api/download/:file_id', async (req, res) => {
  try {
    const fileInfo = await axios.get(`${TELEGRAM_API}/getFile?file_id=${req.params.file_id}`);
    const filePath = fileInfo.data.result.file_path;
    const fileUrl = `https://api.telegram.org/file/bot${BOT_TOKEN}/${filePath}`;

    const response = await axios.get(fileUrl, { responseType: 'stream' });
    
    response.data.pipe(res);
  } catch (error) {
    console.error('Download error:', error.message);
    res.status(500).json({ error: 'Download failed' });
  }
});

// Delete file
app.delete('/api/delete/:message_id', async (req, res) => {
  try {
    await axios.post(`${TELEGRAM_API}/deleteMessage`, {
      chat_id: CHAT_ID,
      message_id: req.params.message_id
    });

    res.json({ success: true });
  } catch (error) {
    console.error('Delete error:', error.message);
    res.status(500).json({ error: 'Delete failed' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
