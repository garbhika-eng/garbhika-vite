import React from 'react'
import { UiTag, routeHref, invoke, connectPage } from './runtime.jsx'
import { adapt, mountBridge, unmountBridge } from './bridge.js'
import { BridgeStatus } from './BridgeStatus.jsx'
import { LanguageControl } from '../i18n/Locale.jsx'

const columns = [
  { heading: 'Explore', links: [['About Us', '/about-us/'], ['Services', '/services/'], ['Pregnancy Journey', '/pregnancy-journey/'], ['Our Experts', '/experts/']] },
  { heading: 'Resources', links: [['Community', '/community/'], ['Articles & Guides', '/resources/'], ['Success Stories', '/success-stories/'], ['FAQs', '/faqs/']] },
  { heading: 'Company', links: [['Founder', 'Experts.dc.html#founder'], ['Contact Us', '/contact-us/'], ['Become an Expert', '/join-as-expert']] },
  { heading: 'Account', links: [['Log In', '/login'], ['Sign Up', '/signup']] },
  { heading: 'Legal', links: [['Privacy Policy', '/privacy-policy/'], ['Terms of Service', '/terms-of-service/']] },
]

class Footer extends React.Component {
  state = { email: '', err: '', done: false }

  componentDidMount() { mountBridge(this, 'Footer') }

  componentWillUnmount() { unmountBridge(this) }

  render() {
    const { email, err, done, _busy } = this.state
    const { submit } = adapt(this, {}, 'Footer')
    return <div className="zip-ui zip-Footer">
      <footer className="site-footer">
        <div className="site-footer-inner">
          <section className="site-newsletter" aria-labelledby="site-newsletter-title">
            <div>
              <UiTag tag="h2" id="site-newsletter-title">Join the Sanctuary Newsletter</UiTag>
              <UiTag tag="p">One thoughtful email a month with new resources, expert insights and community highlights.</UiTag>
            </div>
            {done ? <UiTag tag="p" role="status">You’re on the list — welcome to the sanctuary newsletter.</UiTag> :
              <form onSubmit={event => invoke(this, submit, event)}>
                <div className="site-newsletter-field">
                  <UiTag tag="label" htmlFor="site-newsletter-email">Email address</UiTag>
                  <UiTag tag="input" id="site-newsletter-email" type="email" autoComplete="email"
                    placeholder="you@example.com" value={email} required
                    aria-invalid={Boolean(err)} aria-describedby={err ? 'site-newsletter-error' : undefined}
                    onChange={event => this.setState({ email: event.target.value, err: '' })} />
                  {err && <UiTag tag="p" id="site-newsletter-error" role="alert">{err}</UiTag>}
                </div>
                <UiTag tag="button" type="submit" disabled={_busy} className="site-book-action">Subscribe</UiTag>
              </form>}
          </section>
          <div className="site-footer-links">
            <div className="site-footer-brand">
              <UiTag tag="h2">Garbhika</UiTag>
              <UiTag tag="p">Holistic care for the modern South Asian mother, from preparation through postpartum.</UiTag>
              <UiTag tag="a" href="/book-consultation/" className="site-book-action">Book a Consultation</UiTag>
              <LanguageControl placement="footer" />
            </div>
            <UiTag tag="nav" aria-label="Footer navigation" className="site-footer-groups">
              {columns.map(column => <div key={column.heading}>
                <UiTag tag="h3">{column.heading}</UiTag>
                <ul>{column.links.map(([label, href]) =>
                  <li key={href}><UiTag tag="a" href={routeHref(href)}>{label}</UiTag></li>)}</ul>
              </div>)}
            </UiTag>
          </div>
          <div className="site-footer-fineprint">
            <UiTag tag="p">© {new Date().getFullYear()} Garbhika. All rights reserved. Our support is complementary to clinical care and does not replace medical advice.</UiTag>
            <UiTag tag="nav" aria-label="Social and contact links">
              <UiTag tag="a" href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</UiTag>
              <UiTag tag="a" href="/community/">Community Forum</UiTag>
              <UiTag tag="a" href="mailto:hello@garbhika.com">Email</UiTag>
            </UiTag>
          </div>
        </div>
      </footer>
      <BridgeStatus logic={this} />
    </div>
  }
}

export default connectPage(Footer, 'Footer')
