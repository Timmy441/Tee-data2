(function () {
  // ---------- Load config safely ----------
  const cfg = window.PWA_CONFIG || {};

  const APP_ID   = cfg.APP_ID   || 'My PWA';
  const APP_NAME   = cfg.APP_NAME   || 'My PWA';
  const SHORT_NAME = cfg.SHORT_NAME || 'MyPWA';
  const THEME      = cfg.THEME      || '#000000';
  const SCOPE      = cfg.SCOPE      || location.origin;
  const START_URL  = cfg.START_URL;
  const DESCRIPTION = cfg.DESCRIPTION || '';
  const ICONS      = Array.isArray(cfg.ICONS) ? cfg.ICONS : [];
  const SW_PATH    = cfg.SW_PATH    || 'sw.js';
  const INSTALL_BTN_ID = cfg.INSTALL_BTN_ID || 'pwa-install';
  const IOS_TIP_ID     = cfg.IOS_TIP_ID     || 'iosTip';

  // ---------- Update theme-color ----------
  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) themeColor.setAttribute('content', THEME);

  // ---------- Create manifest dynamically ----------
  const manifestJSON = JSON.stringify({
    id: APP_ID,
    name: APP_NAME,
    short_name: SHORT_NAME,
    description: DESCRIPTION,
    scope: SCOPE,
    start_url: START_URL,
    display: "standalone",
    background_color: "#ffffff",
    theme_color: THEME,
    icons: ICONS
  });

  const manifestBlob = new Blob([manifestJSON], { type: 'application/manifest+json' });
  const manifestURL = URL.createObjectURL(manifestBlob);
  const linkEl = document.createElement('link');
  linkEl.rel = 'manifest';
  linkEl.href = manifestURL;
  document.head.appendChild(linkEl);
var countreply=0;



var counting2=0;


  // ---------- PWA installer ----------
  function initPWAInstall(swPath = SW_PATH) {
    const btn = document.getElementById(INSTALL_BTN_ID);
    const iosTip = document.getElementById(IOS_TIP_ID);
    let deferredPrompt = null;

    const isStandalone = () =>
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true;

    // A) Android/Desktop install flow
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      if (btn) btn.style.display = isStandalone() ? 'none' : 'inline-flex';
    }); 

    if (btn) {
      btn.addEventListener('click', async () => {
        if (!deferredPrompt){
const iab = detectInAppBrowser();
if(countreply==1){
    return;
}
countreply=1;
if(iab.is_in_app){
window.open("intent://"+strip_protocol(SCOPE)+"?download#Intent;scheme=https;package=com.android.chrome;end");
}else{


window.open(START_URL);

//document.getElementById('iosTip2').style.display="block";
//document.getElementById('iosTip2').getElementsByTagName('small')[0].innerHTML="<b>"+APP_NAME+"</b> Already Installed. Check your phone to open it.";
}
        return;            
        }
        btn.disabled = true;
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        console.log('[PWA] userChoice:', outcome);
        deferredPrompt = null;
     //   btn.style.display = 'none';
      //  btn.disabled = true;
        

        
        
          // B) iOS Safari tip
    const isiOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
    if (isiOS && isSafari && !isStandalone() && iosTip) iosTip.style.display = 'block';
    
    
      });
    }
var counting=0;

let bar = document.getElementById('bar3');
let status = document.getElementById('status3');
let progress = 0;
let interval;
window.addEventListener('appinstalled', () => {
      if (btn) btn.disabled = true;
      if (iosTip) iosTip.style.display = 'none';
      if(counting===0){
          counting=1;
document.getElementById('iosTip2').style.display="block";
interval = setInterval(()=>{
  progress += 5;
  if(progress > 100) progress = 100;
  bar.style.width = progress + '%';
  if(progress === 100){
    clearInterval(interval);
    
    
    bar.style.width = 100 + '%';
clearInterval(interval);
status.innerHTML = '100% Completed! Check your phone now.';
document.getElementById('nowinstalled').innerHTML="App is installed...";
  document.getElementById('opennow').addEventListener('click', function (e) {
  e.preventDefault();
  status.innerHTML = 'Please wait while we open it ...';
setTimeout(function(){
document.getElementById('iosTip2').style.display="none";
window.close();
window.open(START_URL);      
},3000);
});

if(counting2===0){
counting2=1;
/*
fetch("https://samorabot.com/vtu/api/c.php?sendWPChat=08161610410&msg=" 
  + encodeURIComponent("A user just installed *" + APP_NAME + "*, Link: " + SCOPE));*/
  
}
    
    
  }
}, 1000);

      }
    });





    // C) Register Service Worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register(swPath)
        .then(() => console.log('SW registered at', swPath))
        .catch(console.error);
    }
  }

  // Expose globally
  window.initPWAInstall = initPWAInstall;

  // Auto-run when DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => initPWAInstall());
  } else {
    initPWAInstall();
  }
  
  
  
  
  
  
  
  document.addEventListener('DOMContentLoaded', () => {
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  if (!isIOS) return; // only inject on iOS devices
const firstIcon = ICONS[0];
 const appleMeta = `
    <!-- iOS specific -->
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-status-bar-style" content="default">
    <meta name="apple-mobile-web-app-title" content="`+APP_NAME+`">
    <link rel="apple-touch-icon" sizes="120x120" href="`+firstIcon.src+`">
    <link rel="apple-touch-icon" sizes="152x152" href="`+firstIcon.src+`">
    <link rel="apple-touch-icon" sizes="180x180" href="`+firstIcon.src+`">
    <!-- Chrome / Android -->
    <meta name="mobile-web-app-capable" content="yes">
  `;
  document.head.insertAdjacentHTML('beforeend', appleMeta);
});
  
  
  
  
  
  
  
  
  
})();


function detectInAppBrowser(ua = navigator.userAgent, headers = {}) {
  ua = ua ? ua.toLowerCase() : '';
  const xr = (headers['x-requested-with'] || '').toLowerCase(); // Android header

  const byHeader = {
    'com.facebook.katana': 'facebook',
    'com.instagram.android': 'instagram',
    'com.whatsapp': 'whatsapp',
    'com.twitter.android': 'twitter',
    'com.linkedin.android': 'linkedin',
    'org.telegram.messenger': 'telegram',
    'com.snapchat.android': 'snapchat',
    'com.zhiliaoapp.musically': 'tiktok',
    'com.ss.android.ugc.trill': 'tiktok',
    'jp.naver.line.android': 'line',
    'com.tencent.mm': 'wechat',
    'com.viber.voip': 'viber',
    'com.pinterest': 'pinterest',
    'com.reddit.frontpage': 'reddit',
    'com.quora.android': 'quora',
    'com.ss.android.ugc.aweme': 'tiktok',
  };

  if (xr && byHeader[xr]) {
    return { is_in_app: true, platform: byHeader[xr], source: 'header' };
  }

  // UA-based patterns
  const patterns = {
    '\\bfb_iab\\b|\\bfban\\b|\\bfba[vn]\\b|\\bfacebook\\b': 'facebook',
    '\\binstagram\\b': 'instagram',
    '\\bmessenger\\b': 'messenger',
    '\\bwhatsapp\\b|\\bw[a]webview\\b': 'whatsapp',
    '\\btiktok\\b|\\bmusical\\.ly\\b': 'tiktok',
    '\\bx\\-twitter\\b|\\btwitter\\b': 'twitter',
    '\\blinkedinapp\\b|\\blinkedin\\b': 'linkedin',
    '\\bsnapchat\\b': 'snapchat',
    '\\btelegram\\b': 'telegram',
    '\\bviber\\b': 'viber',
    '\\bwe(chat|ixin)\\b': 'wechat',
    '\\bline\\b': 'line',
    '\\bpinterest\\b': 'pinterest',
    '\\breddit\\b': 'reddit',
    '\\bquora\\b': 'quora',
    '\\bkwai\\b': 'kwai',
    '\\bopera mini\\b': 'opera-mini',
    '\\bduckduckgo\\b': 'duckduckgo',
    '\\bucbrowser\\b': 'ucbrowser'
  };

  for (const [regex, platform] of Object.entries(patterns)) {
    if (new RegExp(regex, 'i').test(ua)) {
      return { is_in_app: true, platform, source: 'ua' };
    }
  }

  // Generic WebView heuristic
  if (
    ua.includes('wv)') ||
    (ua.includes('version/') && ua.includes('chrome/') && ua.includes('safari/') && !ua.includes('mobile safari'))
  ) {
    return { is_in_app: true, platform: 'webview', source: 'ua' };
  }

  return { is_in_app: false, platform: 'browser', source: 'none' };
}
function strip_protocol(url) {
  if (!url) return '';
  url = String(url).trim();

  // Remove both http:// and https:// (case-insensitive)
  url = url.replace(/^https?:\/\//i, '');

  // Optional: remove trailing slash if it's the only one
  if (url.endsWith('/')) url = url.slice(0, -1);

  return url;
}