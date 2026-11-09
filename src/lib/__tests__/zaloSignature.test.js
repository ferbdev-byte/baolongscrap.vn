import crypto from 'crypto';
import { generateZaloSignature, isValidZaloSignature } from '../zaloSignature';

const event = {
  userId: '4047671499938107249',
  event: 'user.revoke.consent',
  timestamp: 1670553442564,
  appId: '2646373759294038927',
};

describe('Zalo webhook signature', () => {
  it('hashes values in alphabetical key order followed by the API key', () => {
    // keys sorted: appId, event, timestamp, userId
    const expected = crypto
      .createHash('sha256')
      .update('2646373759294038927user.revoke.consent16705534425644047671499938107249KEY')
      .digest('hex');
    expect(generateZaloSignature(event, 'KEY')).toBe(expected);
  });

  it('accepts the matching signature and rejects others', () => {
    const sig = generateZaloSignature(event, 'KEY');
    expect(isValidZaloSignature(event, sig, 'KEY')).toBe(true);
    expect(isValidZaloSignature(event, sig, 'OTHER')).toBe(false);
    expect(isValidZaloSignature({ ...event, userId: '1' }, sig, 'KEY')).toBe(false);
    expect(isValidZaloSignature(event, undefined, 'KEY')).toBe(false);
    expect(isValidZaloSignature(event, sig, undefined)).toBe(false);
  });
});
