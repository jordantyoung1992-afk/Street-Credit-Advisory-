class CreditProfile {
  constructor({ id, userId, score, factors = [], recommendations = [] }) {
    this.id = id;
    this.userId = userId;
    this.score = score;
    this.factors = factors;
    this.recommendations = recommendations;
    this.updatedAt = new Date().toISOString();
  }

  validate() {
    const errors = [];
    if (!this.userId) errors.push('User ID is required');
    if (typeof this.score !== 'number' || this.score < 300 || this.score > 850) {
      errors.push('Score must be between 300 and 850');
    }
    return errors;
  }

  getRating() {
    if (this.score >= 750) return 'Excellent';
    if (this.score >= 700) return 'Good';
    if (this.score >= 650) return 'Fair';
    if (this.score >= 600) return 'Poor';
    return 'Very Poor';
  }

  toJSON() {
    return {
      id: this.id,
      userId: this.userId,
      score: this.score,
      rating: this.getRating(),
      factors: this.factors,
      recommendations: this.recommendations,
      updatedAt: this.updatedAt,
    };
  }
}

module.exports = { CreditProfile };
