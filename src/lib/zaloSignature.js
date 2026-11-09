import crypto from 'crypto';

// Zalo Mini App webhook signature: sha256 of the payload's values in A-Z key order, then the API key.
// https://docs.zaloplatforms.com/docs/MA/openApis/open/webhook/verifysignature
export function generateZaloSignature(data, apiKey) {
  const content = Object.keys(data)
    .sort()
    .map(k => (typeof data[k] === 'object' ? JSON.stringify(data[k]) : data[k]))
    .join('');
  return crypto.createHash('sha256').update(`${content}${apiKey}`).digest('hex');
}

export function isValidZaloSignature(data, signature, apiKey) {
  if (!signature || !apiKey) return false;
  const expected = Buffer.from(generateZaloSignature(data, apiKey));
  const given = Buffer.from(String(signature));
  return expected.length === given.length && crypto.timingSafeEqual(expected, given);
}
