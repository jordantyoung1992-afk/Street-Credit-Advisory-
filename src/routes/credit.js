const { CreditProfile } = require('../models/profile');
const { parseBody } = require('../utils/scoring');

const profiles = new Map();
let nextId = 1;

function handleCreditRoutes(req, res) {
  if (req.method === 'GET') {
    const allProfiles = Array.from(profiles.values()).map(p => p.toJSON());
    res.writeHead(200);
    res.end(JSON.stringify({ profiles: allProfiles }));
    return;
  }

  if (req.method === 'POST') {
    parseBody(req, (err, body) => {
      if (err) {
        res.writeHead(400);
        res.end(JSON.stringify({ error: 'Invalid request body' }));
        return;
      }

      const profile = new CreditProfile({ ...body, id: String(nextId++) });
      const errors = profile.validate();

      if (errors.length > 0) {
        res.writeHead(400);
        res.end(JSON.stringify({ errors }));
        return;
      }

      profiles.set(profile.id, profile);
      res.writeHead(201);
      res.end(JSON.stringify(profile.toJSON()));
    });
    return;
  }

  res.writeHead(405);
  res.end(JSON.stringify({ error: 'Method not allowed' }));
}

module.exports = { handleCreditRoutes };
