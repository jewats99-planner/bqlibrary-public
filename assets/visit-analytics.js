(() => {
  if (location.hostname !== 'bqlibrary.org' || window.top !== window) return;
  // Explicit allowlist: interactive financial, inquiry and Scripture study
  // pages never load analytics, regardless of the saved preference.
  const path = location.pathname.replace(/index\.html$/,'');
  const eligible = new Set(['/', '/about/', '/articles/',
    '/articles/how-gold-premiums-reduce-metal/', '/articles/i-read-the-bible-but-dont-get-much-out-of-it/',
    '/contact/', '/gold-ira/examples.html', '/gold-ira/what-is-spot-price.html',
    '/library/', '/library/worksheet-previews.html']).has(path);
  const id = 'G-1J615V80KT';
  const key = 'bq-analytics-v1';
  const control = document.querySelector('[data-bq-choice]');
  if (!control) return;
  window['ga-disable-' + id] = true;
  let choice;
  try { choice = localStorage.getItem(key); } catch {}
  const panel = document.createElement('section');
  panel.setAttribute('aria-label','Optional analytics');
  panel.style.cssText = 'background:#eef6f3;color:#143633;padding:12px 5%;text-align:center;font:16px/1.5 system-ui';
  panel.innerHTML = (eligible
    ? 'Allow Google Analytics cookies on informational pages to measure visits, referrals, downloads and link clicks? All tools work either way. '
    : 'Analytics is disabled on this interactive tool page. Choose your preference for informational pages. ')
    + '<a style="color:inherit;text-decoration:underline" href="/about/#privacy">Privacy details</a> ';
  for (const value of ['yes','no']) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = value === 'yes' ? 'Allow analytics' : 'Decline';
    button.style.cssText = 'cursor:pointer;background:white;color:#143633;border:1px solid;border-radius:6px;padding:8px 14px;margin:4px;font:inherit';
    button.onclick = () => {
      try { localStorage.setItem(key,value); } catch {}
      panel.hidden = true;
      if (value === 'yes') start();
      else {
        window['ga-disable-' + id] = true;
        if (window.dataLayer) {
          const gtag=function(){window.dataLayer.push(arguments);};
          gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
        }
        const names = new Set(['_ga','_ga_' + id.slice(2)]);
        for (const cookie of document.cookie.split(';')) {
          const name=cookie.trim().split('=')[0];
          if (/^_ga_[A-Za-z0-9_]+$/.test(name)) names.add(name);
        }
        for (const name of names) {
          document.cookie=name+'=;Max-Age=0;Path=/;Domain=bqlibrary.org;Secure;SameSite=Lax';
          document.cookie=name+'=;Max-Age=0;Path=/;Secure;SameSite=Lax';
        }
      }
    };
    panel.append(button);
  }
  document.body.prepend(panel);
  control.hidden = false;
  control.onclick = () => {
    panel.hidden = false;
    panel.scrollIntoView();
    panel.querySelector('button').focus();
  };
  let started = false;
  function start() {
    if (!eligible) return;
    window['ga-disable-' + id] = false;
    if (started) {
      const gtag=function(){window.dataLayer.push(arguments);};
      gtag('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
      return;
    }
    started = true;
    window.dataLayer = window.dataLayer || [];
    function gtag(){ window.dataLayer.push(arguments); }
    gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('js',new Date());
    let source = '';
    try { source = new URL(document.referrer).origin + '/'; } catch {}
    gtag('config',id,{page_location:location.origin + location.pathname,page_referrer:source,
      allow_google_signals:false,allow_ad_personalization_signals:false,cookie_domain:'bqlibrary.org'});
    const tag = document.createElement('script');
    tag.async = true;
    tag.referrerPolicy = 'origin';
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(tag);
  }
  if (choice || !eligible) panel.hidden = true;
  if (choice === 'yes') start();
})();
