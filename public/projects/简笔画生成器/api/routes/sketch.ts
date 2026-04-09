import express, { Request, Response } from 'express';
import axios from 'axios';

const router = express.Router();

router.post('/generate-sketch', async (req: Request, res: Response) => {
  const { image } = req.body;

  if (!image) {
    return res.status(400).json({ success: false, error: 'No image provided' });
  }

  try {
    const apiKey = process.env.OPENROUTER_API_KEY;
    
    console.log('Calling OpenRouter with Seedream-4.5...');
    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'bytedance-seed/seedream-4.5',
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: 'Convert this photo into a minimalist line art portrait. Use single continuous thin black lines on a pure white background. Focus on the main facial features and hair outline. The style should be elegant, artistic, and modern, like a high-end fashion illustration.'
              },
              {
                type: 'image_url',
                image_url: {
                  url: image // 前端传来的 base64
                }
              }
            ]
          }
        ],
        modalities: ["image"]
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'http://localhost:3000',
          'X-Title': 'Sketch.Me'
        }
      }
    );

    console.log('OpenRouter Response:', JSON.stringify(response.data, null, 2));
    const message = response.data.choices[0].message;
    
    if (message.images && message.images.length > 0) {
      const imageUrl = message.images[0].image_url.url;
      res.json({ success: true, imageUrl });
    } else if (message.content) {
      // 兜底逻辑：如果模型返回了文本内容
      const urlMatch = message.content.match(/https?:\/\/[^\s)]+/);
      const imageUrl = urlMatch ? urlMatch[0] : null;
      if (imageUrl) {
        res.json({ success: true, imageUrl });
      } else {
        res.json({ success: true, content: message.content });
      }
    } else {
      res.status(500).json({ success: false, error: 'No image generated' });
    }
  } catch (error: any) {
    console.error('AI Generation Error:', error.response?.data || error.message);
    res.status(500).json({ 
      success: false, 
      error: 'AI generation failed', 
      details: error.response?.data || error.message 
    });
  }
});

export default router;
