function handleAdvisoryRoutes(req, res) {
  if (req.method === 'GET') {
    res.writeHead(200);
    res.end(JSON.stringify({
      services: [
        { name: 'Credit Analysis', description: 'Comprehensive credit profile review' },
        { name: 'Improvement Plan', description: 'Personalized credit improvement strategy' },
        { name: 'Dispute Assistance', description: 'Help with credit report disputes' },
      ],
    }));
    return;
  }

  res.writeHead(405);
  res.end(JSON.stringify({ error: 'Method not allowed' }));
}

module.exports = { handleAdvisoryRoutes };
