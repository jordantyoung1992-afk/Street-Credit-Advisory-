const { describe, it } = require('node:test');
const assert = require('node:assert');
const { CreditProfile } = require('./profile');

describe('CreditProfile', () => {
  it('should create a valid profile', () => {
    const profile = new CreditProfile({
      id: '1',
      userId: 'user-1',
      score: 720,
    });

    assert.strictEqual(profile.userId, 'user-1');
    assert.strictEqual(profile.score, 720);
  });

  it('should return correct rating', () => {
    assert.strictEqual(new CreditProfile({ id: '1', userId: 'u', score: 800 }).getRating(), 'Excellent');
    assert.strictEqual(new CreditProfile({ id: '1', userId: 'u', score: 720 }).getRating(), 'Good');
    assert.strictEqual(new CreditProfile({ id: '1', userId: 'u', score: 660 }).getRating(), 'Fair');
    assert.strictEqual(new CreditProfile({ id: '1', userId: 'u', score: 610 }).getRating(), 'Poor');
    assert.strictEqual(new CreditProfile({ id: '1', userId: 'u', score: 500 }).getRating(), 'Very Poor');
  });

  it('should validate score range', () => {
    const profile = new CreditProfile({ id: '1', userId: 'user-1', score: 900 });
    const errors = profile.validate();

    assert.ok(errors.includes('Score must be between 300 and 850'));
  });

  it('should validate required fields', () => {
    const profile = new CreditProfile({ id: '1', score: 700 });
    const errors = profile.validate();

    assert.ok(errors.includes('User ID is required'));
  });

  it('should serialize to JSON with rating', () => {
    const profile = new CreditProfile({ id: '1', userId: 'user-1', score: 750 });
    const json = profile.toJSON();

    assert.strictEqual(json.rating, 'Excellent');
    assert.ok(json.updatedAt);
  });
});
