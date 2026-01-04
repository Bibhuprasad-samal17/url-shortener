const shortid = require('shortid');
const URL = require('../models/url')

async function handleGenerateNewShortURL(req, res) {
    const body = req.body;

    if(!body.url) return res.status(400).json({ error: 'URL is required' });
    
    const shortId = shortid.generate().slice(0, 8);

    await URL.create({
        shortId,
        redirectUrl: body.url,
        visitHistory: [],
    })

    return res.json({ id: shortId });

}
module.exports = {
    handleGenerateNewShortURL,
}