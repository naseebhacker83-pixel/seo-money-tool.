const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>SEO Money Tool - Free Website Audit</title>
        <style>
            body { font-family: sans-serif; text-align: center; background-color: #f0f2f5; padding: 20px; color: #333; }
            .card { background: white; padding: 30px; border-radius: 12px; box-shadow: 0 4px 10px rgba(0,0,0,0.1); max-width: 450px; margin: auto; }
            h1 { color: #1a73e8; font-size: 24px; }
            input { width: 90%; padding: 12px; margin: 15px 0; border: 1px solid #ddd; border-radius: 8px; outline: none; }
            button { background-color: #1a73e8; color: white; border: none; padding: 12px 25px; border-radius: 8px; cursor: pointer; font-weight: bold; width: 100%; }
            .ad-container { margin: 20px 0; min-height: 100px; display: flex; justify-content: center; align-items: center; }
        </style>
    </head>
    <body>
        <div class="card">
            <h1>🔍 SEO Money Tool</h1>
            
            <div class="ad-container">
                <script async="async" data-cfasync="false" src="https://pl28795612.effectivegatecpm.com/db661711988f70dfce89fd3e5e35d9e8/invoke.js"></script>
                <div id="container-db661711988f70dfce89fd3e5e35d9e8"></div>
            </div>

            <p>Analyze any website's SEO for free!</p>
            <input type="text" id="url" placeholder="https://www.example.com">
            <button onclick="alert('Analysis in progress... Check back in 5 seconds!')">ANALYZE NOW</button>

            <div class="ad-container" style="margin-top: 30px; border-top: 1px solid #eee; padding-top: 10px;">
                <p style="font-size: 11px; color: #888;">Sponsored Links</p>
            </div>
        </div>
        <p style="margin-top: 20px; font-size: 12px;">© 2026 SEO Tool Pro</p>
    </body>
    </html>
  `);
});

app.listen(port, () => {
  console.log('Server is running on port ' + port);
});
