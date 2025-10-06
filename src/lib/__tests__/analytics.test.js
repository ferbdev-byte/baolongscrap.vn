import {
  trackEvent,
  trackPageView,
  trackButtonClick,
  trackPhoneClick,
  trackEmailClick,
  trackFormSubmission,
} from '../analytics.ts';

describe('Analytics Utility Functions', () => {
  beforeEach(() => {
    // Reset gtag mock before each test
    window.gtag = jest.fn();
  });

  describe('trackEvent', () => {
    it('should call gtag with correct parameters', () => {
      const eventName = 'test_event';
      const eventParams = { test_param: 'value' };

      trackEvent(eventName, eventParams);

      expect(window.gtag).toHaveBeenCalledWith(
        'event',
        eventName,
        expect.objectContaining({
          test_param: 'value',
          timestamp: expect.any(String),
        })
      );
    });

    it('should handle empty event params', () => {
      trackEvent('test_event');

      expect(window.gtag).toHaveBeenCalledWith(
        'event',
        'test_event',
        expect.objectContaining({
          timestamp: expect.any(String),
        })
      );
    });

    it('should not call gtag if window.gtag is undefined', () => {
      delete window.gtag;

      trackEvent('test_event');

      // Should not throw error
      expect(true).toBe(true);
    });
  });

  describe('trackPageView', () => {
    it('should track page view with url and title', () => {
      trackPageView('/test-page', 'Test Page');

      expect(window.gtag).toHaveBeenCalledWith('event', 'page_view', {
        page_path: '/test-page',
        page_title: 'Test Page',
      });
    });
  });

  describe('trackButtonClick', () => {
    it('should track button click with button name', () => {
      trackButtonClick('contact_button', { location: 'homepage' });

      expect(window.gtag).toHaveBeenCalledWith(
        'event',
        'button_click',
        expect.objectContaining({
          button_name: 'contact_button',
          location: 'homepage',
          timestamp: expect.any(String),
        })
      );
    });
  });

  describe('trackPhoneClick', () => {
    it('should track phone click', () => {
      trackPhoneClick('+84876789252', 'header');

      expect(window.gtag).toHaveBeenCalledWith(
        'event',
        'phone_click',
        expect.objectContaining({
          phone_number: '+84876789252',
          location: 'header',
          timestamp: expect.any(String),
        })
      );
    });
  });

  describe('trackEmailClick', () => {
    it('should track email click', () => {
      trackEmailClick('info@baolongscrap.vn', 'footer');

      expect(window.gtag).toHaveBeenCalledWith(
        'event',
        'email_click',
        expect.objectContaining({
          email: 'info@baolongscrap.vn',
          location: 'footer',
          timestamp: expect.any(String),
        })
      );
    });
  });

  describe('trackFormSubmission', () => {
    it('should track form submission', () => {
      trackFormSubmission('contact', { has_phone: true });

      expect(window.gtag).toHaveBeenCalledWith(
        'event',
        'form_submission',
        expect.objectContaining({
          form_type: 'contact',
          has_phone: true,
          timestamp: expect.any(String),
        })
      );
    });
  });
});
