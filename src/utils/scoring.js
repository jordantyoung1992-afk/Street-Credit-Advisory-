function parseBody(req, callback) {
  let body = '';
  req.on('data', chunk => { body += chunk; });
  req.on('end', () => {
    try {
      callback(null, JSON.parse(body));
    } catch (e) {
      callback(e, null);
    }
  });
}

function calculateScoreChange(actions) {
  let impact = 0;
  for (const action of actions) {
    switch (action.type) {
      case 'payment_on_time': impact += 5; break;
      case 'reduce_utilization': impact += 10; break;
      case 'new_account': impact -= 3; break;
      case 'hard_inquiry': impact -= 2; break;
      default: break;
    }
  }
  return impact;
}

module.exports = { parseBody, calculateScoreChange };
