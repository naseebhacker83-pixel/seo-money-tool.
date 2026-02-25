const express = require('express');
const axios = require('axios');
const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send(`
        <body style="font-family: sans-serif; background: #0f172a; color: white; padding: 20px; text-align: center;">
            <div style="max-width: 500px; margin: auto; background: #1e293b; padding: 30px; border-radius: 20px;">
                <h1 style="color: #38bdf8;">🚀 SEO Money Tool</h1>
                <p>Website URL check karein aur earning shuru karein!</p>
                <form action="/check" method="POST">
                    <input type="text" name="url" placeholder="https://google.com" required style="width:100%; padding:15px; border-radius:10px; border:none; margin-bottom:20px;">
                    <button style="width:100%; background: #2563eb; color: white; padding: 15px; border: none; border-radius: 10px; font-weight: bold; cursor: pointer;">CHECK NOW</button>
                </form>
            </div>
        </body>
    `);
});

app.post('/check', async (req, res) => {
    const siteUrl = req.body.url;
    const start = Date.now();
    try {
        await axios.get(siteUrl);
        const end = Date.now();
        res.send(`<body style="background:#0f172a; color:white; text-align:center; padding:50px;">
                    <h2>Site is Healthy! ✅</h2>
                    <p>Load Time: ${end - start}ms</p>
                    <a href="/" style="color:#38bdf8;">Back to Home</a>
                  </body>`);
    } catch (e) {
        res.send("Invalid URL. Use http:// or https://");
    }
});

app.listen(PORT, () => console.log('Server is running...'));
