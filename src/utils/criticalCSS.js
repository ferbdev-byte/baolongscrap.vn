// Critical CSS extraction utility
export const criticalStyles = `
/* Critical above-the-fold styles */
*,*::before,*::after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}
html{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,"Noto Sans",sans-serif}
body{margin:0;line-height:inherit;font-family:Inter,sans-serif}
h1,h2,h3{margin:0;font-size:inherit;font-weight:inherit}
p{margin:0}
button{font-family:inherit;font-size:100%;font-weight:inherit;line-height:inherit;color:inherit;margin:0;padding:0;background-color:transparent;background-image:none;border:0;cursor:pointer}
img,svg{display:block;vertical-align:middle;max-width:100%;height:auto}
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}
.container{width:100%;margin-left:auto;margin-right:auto;padding-left:1rem;padding-right:1rem}
@media (min-width:640px){.container{max-width:640px}}
@media (min-width:768px){.container{max-width:768px;padding-left:2rem;padding-right:2rem}}
@media (min-width:1024px){.container{max-width:1024px}}
@media (min-width:1280px){.container{max-width:1280px}}
.hero-section{min-height:100vh;background:linear-gradient(135deg,#667eea 0%,#764ba2 100%);display:flex;align-items:center;color:white}
.hero-content{text-align:center;max-width:42rem;margin:0 auto}
.hero-title{font-size:3rem;font-weight:bold;margin-bottom:1.5rem;line-height:1.1}
@media (max-width:768px){.hero-title{font-size:2rem}}
.hero-description{font-size:1.25rem;margin-bottom:2rem;opacity:0.9}
@media (max-width:768px){.hero-description{font-size:1rem}}
.btn-primary{background:#4f46e5;color:white;padding:0.75rem 2rem;border-radius:0.5rem;font-weight:600;text-decoration:none;display:inline-block;transition:all 0.2s ease}
.btn-primary:hover{background:#4338ca;transform:translateY(-1px)}
.dark{background-color:#1f2937;color:#f9fafb}
`;

export const injectCriticalCSS = () => {
  if (typeof document !== 'undefined') {
    const style = document.createElement('style');
    style.textContent = criticalStyles;
    style.setAttribute('data-critical-css', '');
    document.head.insertBefore(style, document.head.firstChild);
  }
};

export const loadNonCriticalCSS = () => {
  if (typeof document !== 'undefined') {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.href = '/_next/static/css/app.css';
    link.as = 'style';
    link.onload = function () {
      this.onload = null;
      this.rel = 'stylesheet';
    };
    document.head.appendChild(link);
  }
};
