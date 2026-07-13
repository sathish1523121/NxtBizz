export function calculateBusinessHealth({ customerSatisfaction = 0, responseTime = 0, invoiceCollection = 0, ticketResolution = 0, leadConversion = 0, meetingMomentum = 0 } = {}) {
  const score = customerSatisfaction * .28 + responseTime * .16 + invoiceCollection * .20 + ticketResolution * .20 + leadConversion * .16;
  return { score: Math.round(score), factors: { customerSatisfaction, responseTime, invoiceCollection, leadConversion, ticketResolution, meetingMomentum } };
}
