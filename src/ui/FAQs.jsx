import PageContent from '../components/common/PageContent.jsx'
import PageExtras from '../redesign/PageExtras.jsx'
import { GroupedFaq } from '../components/common/PageFaq.jsx'
import React from 'react'
import { UiTag,UiHead,css,routeHref,invoke,connectPage } from './runtime.jsx'
import { adapt,mountBridge,updateBridge,unmountBridge,captureField } from './bridge.js'
import { InlineBookingFields,AuthFields,ExtraView,UiSignOut } from './extras.jsx'
import Footer from './Footer.jsx'
import Navigation from './Navigation.jsx'
class Component extends React.Component {
  renderVals() {
    return {};
  }
}
class Connected extends Component {
 constructor(props){super(props);this.state=this.state||{}}
 componentDidMount(){super.componentDidMount?.();mountBridge(this,"FAQs")}
 componentDidUpdate(prevProps,prevState){updateBridge(this,"FAQs",prevProps,prevState)}
 componentWillUnmount(){unmountBridge(this);super.componentWillUnmount?.()}
 render(){const v=adapt(this,this.renderVals(),"FAQs");return <div className="zip-ui zip-FAQs"><><UiHead title={"Frequently Asked Questions — Garbhika"} css={"*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:#fff7fd;color:#1e1a20;font-family:var(--garbhika-body-font);-webkit-font-smoothing:antialiased}a{color:#330d3b}a:hover{color:#7a4f80}::selection{background:#330d3b;color:#fff}"}/><Navigation active={""}/><UiTag tag="main" style={css("padding-top:96px;overflow:hidden")}><UiTag tag="section" style={css("max-width:1200px;margin:0 auto;padding:clamp(32px,4.5vw,60px) 24px 96px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:28px 72px;align-items:start")}><UiTag tag="div" style={css("position:sticky;top:120px;display:flex;flex-direction:column;gap:24px")}><UiTag tag="span" style={css("display:inline-flex;align-items:center;gap:8px;width:fit-content;padding:8px 14px;border-radius:999px;background:#efe5ee;font-size:12px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#4d444c")}><UiTag tag="span" style={css("width:6px;height:6px;border-radius:999px;background:#7a4f80")}></UiTag>{"FAQs"}</UiTag><UiTag tag="h1" style={css("margin:0;font-family:var(--garbhika-heading-font);font-weight:500;font-size:clamp(30px,3.8vw,46px);line-height:1.06;letter-spacing:-0.03em;color:#0f0014")}>{"Frequently Asked Questions"}</UiTag><UiTag tag="p" style={css("margin:0;font-size:18px;line-height:1.65;color:#4d444c")}>{"Answers to common questions about Garbhika's services, Garbh Sanskar, prenatal yoga, nutrition and how to get started."}</UiTag><UiTag tag="div" style={css("display:flex;flex-wrap:wrap;gap:10px")}><UiTag tag="a" href={routeHref("Services.dc.html")} style={css("display:inline-flex;align-items:center;gap:6px;flex:none;white-space:nowrap;padding:10px 18px;border-radius:999px;border:1px solid rgba(15,0,20,0.45);color:#0f0014;font-size:14px;text-decoration:none")} hover={css("background:#0f0014;color:#fff")}>{"Services "}<UiTag tag="span" className={"material-symbols-outlined"} style={css("font-size:16px")}>{"arrow_forward"}</UiTag></UiTag><UiTag tag="a" href={routeHref("Journey.dc.html")} style={css("display:inline-flex;align-items:center;gap:6px;flex:none;white-space:nowrap;padding:10px 18px;border-radius:999px;border:1px solid rgba(15,0,20,0.45);color:#0f0014;font-size:14px;text-decoration:none")} hover={css("background:#0f0014;color:#fff")}>{"Pregnancy Journey "}<UiTag tag="span" className={"material-symbols-outlined"} style={css("font-size:16px")}>{"arrow_forward"}</UiTag></UiTag><UiTag tag="a" href={routeHref("Book.dc.html")} style={css("display:inline-flex;align-items:center;gap:6px;flex:none;white-space:nowrap;padding:10px 18px;border-radius:999px;border:1px solid #0f0014;background:#0f0014;color:#fff;font-size:14px;text-decoration:none")} hover={css("background:#330d3b;color:#fff")}>{"Book a Consultation "}<UiTag tag="span" className={"material-symbols-outlined"} style={css("font-size:16px")}>{"arrow_forward"}</UiTag></UiTag></UiTag></UiTag><GroupedFaq /></UiTag></UiTag><PageContent /><PageExtras page="faqs" /><Footer /></><BridgeStatus logic={this}/></div>}
}
import { BridgeStatus } from './extras.jsx'
export default connectPage(Connected,"FAQs")
