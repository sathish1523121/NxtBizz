const words = {
  negative: ['angry', 'cancel', 'broken', 'refund', 'late', 'complaint', 'urgent', 'bad', 'issue', 'failed'],
  positive: ['thanks', 'great', 'love', 'happy', 'excellent', 'appreciate', 'renew'],
};

export function analyzeEmail(subject = '', body = '') {
  const text = `${subject} ${body}`.toLowerCase();
  const matches = (list) => list.filter((word) => text.includes(word)).length;
  const negative = matches(words.negative); const positive = matches(words.positive);
  const sentiment = negative > positive ? 'negative' : positive > negative ? 'positive' : 'neutral';
  const intent = /meeting|calendar|schedule/.test(text) ? 'schedule_meeting' : /invoice|payment|quote/.test(text) ? 'invoice_request' : /support|broken|issue|help/.test(text) ? 'support_request' : /demo|pricing|buy|proposal/.test(text) ? 'sales_opportunity' : 'general_inquiry';
  const urgency = /urgent|asap|immediately/.test(text) ? 'critical' : /soon|priority|late/.test(text) ? 'high' : negative ? 'medium' : 'low';
  return { sentiment, intent, urgency, confidence: 0.82, autoResponse: 'Thank you for contacting NxtBiz. Our operations team is reviewing your request.', recommendations: [`Route to ${intent.replaceAll('_', ' ')}`, urgency === 'critical' ? 'Escalate immediately' : 'Follow up during normal operating hours'] };
}
