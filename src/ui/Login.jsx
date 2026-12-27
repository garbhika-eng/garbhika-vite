import React from 'react'
import { UiTag,UiHead,css,routeHref,invoke,connectPage } from './runtime.jsx'
import { adapt,mountBridge,updateBridge,unmountBridge,captureField,finishLogin } from './bridge.js'
import AdminMfa from '../care/AdminMfa.jsx'
import { InlineBookingFields,AuthFields,UiSignOut } from './extras.jsx'
import Navigation from './Navigation.jsx'
import GoogleSignIn from './GoogleSignIn.jsx'
import './login.css'
class Component extends React.Component {
  state = { mode: (() => { try { return this.props.signup || new URLSearchParams(window.location.search).get('mode') === 'signup' ? 'signup' : 'login'; } catch (e) { return 'login'; } })(), form: { name: '', email: '', password: '' }, errors: {}, done: false, showPw: false };
  setMode(mode) { this.setState({ mode, errors: {}, done: false }); }
  renderVals() {
    const su = this.state.mode === 'signup';
    const on = { bg: '#fff', color: '#0f0014', shadow: '0 2px 8px rgba(51,13,59,0.1)' }, off = { bg: 'transparent', color: '#4d444c', shadow: 'none' };
    const f = this.state.form;
    return {
      isLogin: !su, isSignup: su, tabLogin: su ? off : on, tabSignup: su ? on : off,
      toLogin: () => this.setMode('login'), toSignup: () => this.setMode('signup'),
      title: su ? 'Begin Your Journey' : 'Welcome Back',
      sub: su ? 'Create your free Garbhika account — no credit card required.' : 'Log in to continue your journey with Garbhika.',
      cta: su ? 'Create Account' : 'Log In',
      pwPlaceholder: su ? 'At least 8 characters' : '••••••••',
      pwType: this.state.showPw ? 'text' : 'password', pwIcon: this.state.showPw ? 'visibility_off' : 'visibility',
      togglePw: () => this.setState(s => ({ showPw: !s.showPw })),
      switchText: su ? 'Already have an account?' : 'New to Garbhika?',
      switchLink: su ? 'Log in' : 'Create an account',
      switchMode: () => this.setMode(su ? 'login' : 'signup'),
      form: f, errors: this.state.errors, done: this.state.done,
      doneMsg: su ? `Welcome to Garbhika, ${f.name || 'friend'}!` : 'Welcome back.',
      change: e => { const { name, value } = e.target; this.setState(s => ({ form: { ...s.form, [name]: value } })); },
      submit: e => {
        e.preventDefault();
        const er = {};
        if (su && !f.name.trim()) er.name = 'Please enter your name.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) er.email = 'Please enter a valid email address.';
        if (su ? f.password.length < 8 : !f.password) er.password = su ? 'Password must be at least 8 characters.' : 'Please enter your password.';
        this.setState({ errors: er, done: Object.keys(er).length === 0 });
      },
    };
  }
}
class Connected extends Component {
 constructor(props){super(props);this.state=this.state||{}}
 componentDidMount(){super.componentDidMount?.();mountBridge(this,"Login")}
 componentDidUpdate(prevProps,prevState){updateBridge(this,"Login",prevProps,prevState)}
 componentWillUnmount(){unmountBridge(this);super.componentWillUnmount?.()}
 render(){if(this.state.mfa)return <AdminMfa {...this.state.mfa} onCancel={()=>this.setState({mfa:null,_error:''})} onDone={user=>finishLogin(this,user)}/>;const v=adapt(this,this.renderVals(),"Login");if(this.props.admin)return <div className="zip-ui zip-Login admin-login-only"><UiHead title={"Admin sign in — Garbhika"} css={"*{box-sizing:border-box}html,body,#root{min-height:100%;margin:0}body{background:#f8f3f8;color:#1e1a20;font-family:var(--garbhika-body-font);-webkit-font-smoothing:antialiased}"}/><main style={css("min-height:100vh;display:grid;place-items:center;padding:24px")}><section aria-labelledby="admin-login-title" style={css("width:min(100%,420px);padding:clamp(28px,6vw,44px);border:1px solid #e8dfe8;border-radius:24px;background:#fff;box-shadow:0 20px 60px rgba(51,13,59,.08)")}><h1 id="admin-login-title" style={css("margin:0 0 8px;font-family:var(--garbhika-heading-font);font-size:28px;font-weight:600;color:#0f0014")}>Admin login</h1><p style={css("margin:0 0 28px;color:#716873;font-size:14px")}>Sign in to the administration workspace.</p><form onSubmit={event=>invoke(this,v.submit,event)} noValidate style={css("display:grid;gap:18px")}><label style={css("display:grid;gap:7px;font-size:14px;font-weight:600")}>Username<input name="username" type="text" autoComplete="username" value={v.form.username||""} onChange={event=>invoke(this,v.change,event)} required style={css("width:100%;padding:14px 15px;border:1px solid #d7ccd7;border-radius:12px;background:#fff;font:inherit;font-weight:400;outline:none")}/></label><label style={css("display:grid;gap:7px;font-size:14px;font-weight:600")}>Password<input name="password" type={v.pwType||"password"} autoComplete="current-password" value={v.form.password||""} onChange={event=>invoke(this,v.change,event)} required style={css("width:100%;padding:14px 15px;border:1px solid #d7ccd7;border-radius:12px;background:#fff;font:inherit;font-weight:400;outline:none")}/></label>{Boolean(v.errors.password||this.state._error) && <p role="alert" style={css("margin:0;color:#9b2f42;font-size:13px")}>{v.errors.password||"Sign in failed. Check your username and password, then try again."}</p>}<button type="submit" disabled={Boolean(this.state._busy)} style={css("margin-top:4px;width:100%;padding:14px 18px;border:0;border-radius:999px;background:#18051d;color:#fff;font:inherit;font-weight:600;cursor:pointer;opacity:"+(this.state._busy?".7":"1"))}>{this.state._busy?"Signing in…":"Log in"}</button></form></section></main></div>;return <div className="zip-ui zip-Login"><><UiHead title={"Log In — Garbhika"} css={"*{box-sizing:border-box}body{margin:0;background:#fff7fd;color:#1e1a20;font-family:var(--garbhika-body-font);-webkit-font-smoothing:antialiased}a{color:#330d3b}a:hover{color:#7a4f80}::selection{background:#330d3b;color:#fff}"}/><Navigation active={""}/><UiTag tag="main" className="login-main"><UiTag tag="div" className="login-card"><UiTag tag="div" className="login-art"><UiTag tag="img" alt={"A mother-to-be standing in a sunlit home."} src={"/garbhika-home/new-photos/portrait-2x3/17-login-portrait.webp"} width="1024" height="1536"/></UiTag><UiTag tag="div" className="login-panel"><UiTag tag="div" role={"tablist"} className="login-tabs"><UiTag tag="button" type={"button"} role={"tab"} aria-selected={v.isLogin} onClick={event => invoke(this, v.toLogin, event)} style={css(("padding:10px 20px;border:0;border-radius:999px;background:" + String(v.tabLogin.bg ?? "") + ";color:" + String(v.tabLogin.color ?? "") + ";font:inherit;font-size:14px;font-weight:500;cursor:pointer;box-shadow:" + String(v.tabLogin.shadow ?? "")))}>{"Log In"}</UiTag><UiTag tag="button" type={"button"} role={"tab"} aria-selected={v.isSignup} onClick={event => invoke(this, v.toSignup, event)} style={css(("padding:10px 20px;border:0;border-radius:999px;background:" + String(v.tabSignup.bg ?? "") + ";color:" + String(v.tabSignup.color ?? "") + ";font:inherit;font-size:14px;font-weight:500;cursor:pointer;box-shadow:" + String(v.tabSignup.shadow ?? "")))}>{"Sign Up"}</UiTag></UiTag><UiTag tag="div" className="login-head"><UiTag tag="h1">{v.title}</UiTag><UiTag tag="p">{v.sub}</UiTag></UiTag>{Boolean(v.done) && <><UiTag tag="div" style={css("display:flex;gap:12px;align-items:center;padding:18px 20px;border-radius:18px;background:#e2ddf5;font-size:15px;color:#1e1a20")}><UiTag tag="span" className={"material-symbols-outlined"}>{"check_circle"}</UiTag>{v.doneMsg}</UiTag></>}<GoogleSignIn key={this.state.mode} mode={this.state.mode} onCredential={v.submitGoogle} /><UiTag tag="form" onSubmit={event => invoke(this, v.submit, event)} noValidate={true} className={'login-form' + (v.isSignup ? ' is-signup' : '')}>{Boolean(v.isSignup) && <><UiTag tag="label" className="login-field">{"Full Name\n            "}<UiTag tag="input" name={"name"} value={v.form.name} onChange={event => invoke(this, v.change, event)} placeholder={"Your name"}/>{Boolean(v.errors.name) && <><UiTag tag="span" style={css("font-weight:400;color:#ba1a1a")}>{v.errors.name}</UiTag></>}</UiTag></>}<UiTag tag="label" className="login-field">{(String(v.identityLabel ?? "") + "\n          ")}<UiTag tag="input" onChange={event => invoke(this, v.change, event)} placeholder={"you@example.com"} name={this.props.admin?"username":"email"} type={this.props.admin?"text":"email"} value={this.props.admin?(v.form.username||""):v.form.email}/>{Boolean(v.errors.email) && <><UiTag tag="span" style={css("font-weight:400;color:#ba1a1a")}>{v.errors.email}</UiTag></>}</UiTag><UiTag tag="label" className="login-field">{"Password\n          "}<UiTag tag="span" style={css("position:relative;display:flex")}><UiTag tag="input" name={"password"} type={v.pwType} value={v.form.password} onChange={event => invoke(this, v.change, event)} placeholder={v.pwPlaceholder}/><UiTag tag="button" type={"button"} onClick={event => invoke(this, v.togglePw, event)} aria-label={"Show password"} style={css("position:absolute;right:6px;top:50%;transform:translateY(-50%);display:grid;place-items:center;width:38px;height:38px;border:0;border-radius:999px;background:transparent;color:#7f747d;cursor:pointer")}><UiTag tag="span" className={"material-symbols-outlined"} style={css("font-size:20px")}>{v.pwIcon}</UiTag></UiTag></UiTag>{Boolean(v.errors.password) && <><UiTag tag="span" style={css("font-weight:400;color:#ba1a1a")}>{v.errors.password}</UiTag></>}</UiTag><AuthFields logic={this}/><UiTag tag="button" type={"submit"} className="login-submit">{v.cta}</UiTag></UiTag><UiTag tag="p" className="login-switch">{(String(v.switchText ?? "") + " ")}<UiTag tag="button" type={"button"} onClick={event => invoke(this, v.switchMode, event)} style={css("padding:0;border:0;background:none;font:inherit;font-weight:600;color:#330d3b;text-decoration:underline;cursor:pointer")}>{v.switchLink}</UiTag></UiTag></UiTag></UiTag></UiTag></><BridgeStatus logic={this}/></div>}
}
import { BridgeStatus } from './extras.jsx'
export default connectPage(Connected,"Login")
