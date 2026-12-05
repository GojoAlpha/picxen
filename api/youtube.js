// Vercel serverless function. The key lives in the YOUTUBE_API_KEY environment variable.
module.exports = async (req, res) => {
  const key = process.env.AIzaSyCbcJF_H7l3EqhVAh5EkGPSmef4fg5sRuM;
  if (!key) return res.status(500).json({ error: { message: 'Server key is not set' } });
  const q = String(req.query.q || 'viral shorts').slice(0, 100);
  const p = new URLSearchParams({
    part: 'snippet', type: 'video', videoDuration: 'short', videoEmbeddable: 'true',
    regionCode: 'IN', maxResults: '50', q, key
  });
  if (req.query.pageToken) p.set('pageToken', String(req.query.pageToken));
  const r = await fetch('https://www.googleapis.com/youtube/v3/search?' + p);
  const j = await r.json();
  res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=1200');
  res.status(r.status).json(j);
};
