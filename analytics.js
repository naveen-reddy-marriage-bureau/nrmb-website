(() => {
  const measurementId = 'G-6NZ5WK86J4';
  const consentKey = 'nrmbAnalyticsConsent';
  const preferences = document.createElement('button');
  preferences.type = 'button';
  preferences.textContent = 'Analytics preferences';
  preferences.style.cssText = 'background:none;border:0;padding:10px;color:inherit;text-decoration:underline;cursor:pointer;font:inherit';

  const readConsent = () => {
    try { return localStorage.getItem(consentKey); } catch { return null; }
  };

  function startAnalytics() {
    if (window.location.hostname !== 'www.naveenreddymarriagebureau.com') return;
    // Google also reads the document URL directly. Allow the homepage's fixed section IDs.
    const publicSection = window.location.pathname === '/' &&
      /^#pg(Home|About|Membership|Stories|Contact|Branches)$/.test(window.location.hash);
    if (window.location.search || (window.location.hash && !publicSection)) return;
    if (document.getElementById('nrmb-google-tag')) return;

    window[`ga-disable-${measurementId}`] = false;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    const pageContext = {
      page_location: window.location.origin + window.location.pathname,
      page_referrer: document.referrer ? new URL(document.referrer).origin : '',
      page_title: document.title,
    };
    gtag('js', new Date());
    gtag('set', pageContext);
    gtag('config', measurementId, {
      ...pageContext,
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    gtag('event', 'page_view', pageContext);

    const tag = document.createElement('script');
    tag.id = 'nrmb-google-tag';
    tag.async = true;
    tag.referrerPolicy = 'origin';
    tag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    document.head.append(tag);
  }

  const notice = document.createElement('aside');
  notice.hidden = true;
  notice.setAttribute('aria-label', 'Website analytics preferences');
  notice.style.cssText = 'position:fixed;bottom:24px;left:50%;transform:translateX(-50%);z-index:10001;width:min(92vw,560px);padding:18px 20px;border:1px solid #B8892A;border-radius:16px;background:#FFF8EA;color:#3D1C0E;box-shadow:0 6px 28px #3D1C0E26';
  notice.innerHTML = '<strong>Optional website analytics</strong><p style="margin:8px 0 12px">Allow Google Analytics to measure public page visits so we can improve this website. You can change your choice under Analytics preferences.</p><button type="button" data-choice="declined">Decline</button> <button type="button" data-choice="accepted">Allow analytics</button>';
  notice.querySelectorAll('button').forEach(button => {
    button.style.cssText = 'min-height:44px;padding:7px 15px;border:1px solid #7B1F2E;border-radius:24px;background:#7B1F2E;color:white;cursor:pointer';
  });
  function applyConsent(choice) {
    try { localStorage.setItem(consentKey, choice); } catch { /* The choice applies to this page. */ }
    notice.hidden = true;
    if (choice === 'accepted') {
      if (window[`ga-disable-${measurementId}`] && document.getElementById('nrmb-google-tag')) window.location.reload();
      else startAnalytics();
      return;
    }
    window[`ga-disable-${measurementId}`] = true;
    document.cookie = '_ga=; Max-Age=0; Path=/; Domain=naveenreddymarriagebureau.com';
    document.cookie = '_ga_6NZ5WK86J4=; Max-Age=0; Path=/; Domain=naveenreddymarriagebureau.com';
  }
  notice.addEventListener('click', event => {
    const choice = event.target.dataset.choice;
    if (choice) applyConsent(choice);
  });
  preferences.addEventListener('click', () => { notice.hidden = !notice.hidden; });
  document.body.append(notice);
  (document.querySelector('.site-footer') || document.querySelector('footer') || document.body).append(preferences);

  const choice = readConsent();
  const siteNotice = document.getElementById('cookieConsent');
  if (choice === 'accepted') startAnalytics();
  else if (!choice) {
    if (!siteNotice || siteNotice.style.display === 'none') notice.hidden = false;
  }
  siteNotice?.addEventListener('click', event => {
    const choice = event.target.closest('button')?.dataset.analyticsChoice;
    if (choice) applyConsent(choice);
  });
})();
