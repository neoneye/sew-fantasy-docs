// Google Analytics, only on the published site. Not with `zensical serve` on localhost, a copy published by someone
// else, or in a browser driven by a test or a script. The page itself (index.html in neoneye/sew-fantasy) has the same check.
if (location.hostname === 'neoneye.github.io' && !navigator.webdriver) {
  const ga = document.createElement('script');
  ga.async = true;
  ga.src = 'https://www.googletagmanager.com/gtag/js?id=G-2F6NE7JWTR';
  document.head.appendChild(ga);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', 'G-2F6NE7JWTR');
}
