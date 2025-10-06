# Security Policy

## 🔒 Reporting Security Vulnerabilities

We take the security of Bảo Long Scrap website seriously. If you discover a security vulnerability, please follow these guidelines:

### ⚠️ DO NOT

- ❌ Create public GitHub issues for security vulnerabilities
- ❌ Disclose the vulnerability publicly before it's fixed
- ❌ Exploit the vulnerability for malicious purposes

### ✅ DO

1. **Email us privately** at: **security@baolongscrap.vn** (or info@baolongscrap.vn)
2. Include detailed information:
   - Description of the vulnerability
   - Steps to reproduce
   - Potential impact
   - Suggested fix (if any)
3. Allow us **reasonable time** to fix the issue before public disclosure

---

## 🛡️ Security Measures Implemented

### 1. **Security Headers**

- ✅ Strict-Transport-Security (HSTS)
- ✅ X-Frame-Options (Clickjacking protection)
- ✅ X-Content-Type-Options (MIME sniffing protection)
- ✅ Content-Security-Policy (XSS protection)
- ✅ X-XSS-Protection
- ✅ Referrer-Policy
- ✅ Permissions-Policy

### 2. **API Protection**

- ✅ Rate limiting on all API routes
- ✅ Input validation with Zod schemas
- ✅ SQL injection prevention (Supabase parameterized queries)
- ✅ XSS protection (input sanitization)
- ✅ CSRF protection

### 3. **Authentication & Authorization**

- ✅ Supabase Row Level Security (RLS)
- ✅ Secure session management
- ✅ API key rotation policy

### 4. **Data Protection**

- ✅ HTTPS encryption (SSL/TLS)
- ✅ Secure environment variable management
- ✅ No sensitive data in client-side code
- ✅ Database encryption at rest (Supabase)

### 5. **Dependencies**

- ✅ Regular npm audit checks
- ✅ Automated dependency updates (Dependabot)
- ✅ No known critical vulnerabilities

---

## 🔐 Security Best Practices

### For Developers

1. **Never commit sensitive data**

   ```bash
   # ❌ Never commit
   .env.local
   .env.production

   # ✅ Use environment variables
   NEXT_PUBLIC_API_KEY (for public keys only)
   API_SECRET_KEY (server-side only)
   ```

2. **Validate all inputs**

   ```javascript
   // Use Zod schemas
   import { contactFormSchema } from '@/lib/validations';

   const result = contactFormSchema.safeParse(data);
   if (!result.success) {
     // Handle validation error
   }
   ```

3. **Sanitize user input**

   ```javascript
   import { sanitizeString } from '@/lib/validations';

   const clean = sanitizeString(userInput);
   ```

4. **Use parameterized queries**

   ```javascript
   // ✅ Good
   const { data } = await supabase.from('contacts').select().eq('email', email);

   // ❌ Bad - SQL injection risk
   const query = `SELECT * FROM contacts WHERE email = '${email}'`;
   ```

5. **Handle errors securely**

   ```javascript
   // ❌ Don't expose internal errors
   res.status(500).json({ error: error.stack });

   // ✅ Generic error messages
   res.status(500).json({ error: 'Internal server error' });
   ```

---

## 🚨 Known Security Considerations

### Current Limitations

1. **Rate Limiting**: In-memory (resets on server restart)
   - **Solution**: Consider Redis for production
2. **CAPTCHA**: Not implemented yet
   - **Risk**: Potential bot spam
   - **Mitigation**: Honeypot fields, rate limiting
3. **File Upload**: Limited validation
   - **Risk**: Malicious file uploads
   - **Mitigation**: File type validation, size limits

---

## 📋 Security Checklist

### Before Deployment

- [ ] All environment variables secured
- [ ] API keys rotated
- [ ] SSL certificate valid
- [ ] Security headers configured
- [ ] Rate limiting enabled
- [ ] Input validation implemented
- [ ] Error messages don't expose sensitive data
- [ ] Dependencies updated (no critical vulnerabilities)
- [ ] Database RLS policies configured
- [ ] Backup strategy in place

### Regular Maintenance

- [ ] Weekly: `npm audit`
- [ ] Monthly: Dependency updates
- [ ] Quarterly: Security review
- [ ] Yearly: Penetration testing

---

## 🔄 Incident Response Plan

### If a Security Breach Occurs

1. **Immediate Actions** (within 1 hour)
   - Isolate affected systems
   - Preserve evidence
   - Notify team leads

2. **Assessment** (within 4 hours)
   - Determine scope of breach
   - Identify affected users
   - Document incident

3. **Containment** (within 24 hours)
   - Patch vulnerability
   - Rotate compromised credentials
   - Deploy fixes

4. **Notification** (within 72 hours)
   - Notify affected users
   - Report to authorities (if required)
   - Public disclosure (if necessary)

5. **Post-Incident**
   - Root cause analysis
   - Improve security measures
   - Update policies

---

## 📊 Vulnerability Disclosure Timeline

1. **Day 0**: Vulnerability reported
2. **Day 1**: Acknowledgment sent to reporter
3. **Day 7**: Initial assessment completed
4. **Day 30**: Fix developed and tested
5. **Day 45**: Fix deployed to production
6. **Day 60**: Public disclosure (if appropriate)

---

## 🏆 Security Hall of Fame

We appreciate security researchers who responsibly disclose vulnerabilities:

<!-- Contributors will be listed here -->

- _Be the first to contribute!_

---

## 📞 Contact

**Security Team**

- 📧 Email: security@baolongscrap.vn (or info@baolongscrap.vn)
- 🔗 GitHub: [@cuongvongocfe](https://github.com/cuongvongocfe)

**Business Hours**: Monday - Friday, 9:00 AM - 6:00 PM (GMT+7)

**Emergency Contact**: Available 24/7 for critical vulnerabilities

---

## 📜 Responsible Disclosure

We follow industry-standard responsible disclosure practices and appreciate the security community's efforts to keep our users safe.

### Rewards

While we don't currently offer a bug bounty program, we:

- ✅ Acknowledge your contribution
- ✅ List you in our Security Hall of Fame (with permission)
- ✅ Provide official recognition letter (upon request)

---

## 📚 Additional Resources

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Next.js Security Best Practices](https://nextjs.org/docs/advanced-features/security-headers)
- [Web Security Guidelines](https://infosec.mozilla.org/guidelines/web_security)

---

**Last Updated**: October 6, 2025

Thank you for helping keep Bảo Long Scrap secure! 🙏
