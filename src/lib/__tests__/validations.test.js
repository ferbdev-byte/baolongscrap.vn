import { sanitizeString, sanitizeObject } from '../validations';

describe('Validation Helpers', () => {
  describe('sanitizeString', () => {
    it('should remove HTML tags', () => {
      expect(sanitizeString('<script>alert("xss")</script>')).toBe('scriptalert("xss")/script');
    });

    it('should remove javascript: protocol', () => {
      expect(sanitizeString('javascript:alert(1)')).toBe('alert(1)');
    });

    it('should remove inline event handlers', () => {
      expect(sanitizeString('onclick=alert(1)')).toBe('alert(1)');
    });

    it('should return non-string inputs as is', () => {
      expect(sanitizeString(123)).toBe(123);
      expect(sanitizeString(null)).toBe(null);
    });
  });

  describe('sanitizeObject', () => {
    it('should sanitize all string values in an object', () => {
      const input = {
        name: '<script>John</script>',
        age: 30,
        details: {
          bio: 'javascript:alert("hi")',
        },
      };

      const expected = {
        name: 'scriptJohn/script',
        age: 30,
        details: {
          bio: 'alert("hi")',
        },
      };

      expect(sanitizeObject(input)).toEqual(expected);
    });

    it('should return null if input is null', () => {
      expect(sanitizeObject(null)).toBe(null);
    });
  });
});
