import { useRef } from 'react';
import SiteHeader from './SiteHeader';
import SiteNav from './SiteNav';
import SiteFooter from './SiteFooter';

const SITE_NAME = 'The 30-Day Route';

// The frame every page shares: header, nav, main content and footer.
// title and tagline fill the header; tabTitle is the browser tab text
// (defaults to the title).
export default function PageLayout({ title, tagline, tabTitle, children }) {
  const mainRef = useRef(null);

  // A normal href="#main" would be read as a route by HashRouter, so the
  // skip link moves focus to <main> itself instead.
  function skipToMain(event) {
    event.preventDefault();
    mainRef.current.focus();
  }

  return (
    <>
      <title>{(tabTitle || title) + ' | ' + SITE_NAME}</title>
      <a className="skip-link" href="#main" onClick={skipToMain}>Skip to main content</a>
      <SiteHeader siteName={SITE_NAME} title={title} tagline={tagline} />
      <div className="layout">
        <SiteNav />
        <main id="main" ref={mainRef} tabIndex={-1}>{children}</main>
      </div>
      <SiteFooter />
    </>
  );
}
