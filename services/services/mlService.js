async function runMlModel({ input }) {
  return {
    prediction: 'unknown',
    confidence: 0.5,
    summary: 'ML service not configured; returning placeholder response.',
    inputEcho: input,
  };
}

module.exports = { runMlModel };

