import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import api, { getErrorMessage } from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";
import { CostumeCard, Loading, Notice, SectionHeading } from "../components/Shared.jsx";

const categories = ["All pieces", "Traditional Costumes", "Western Wear", "Party Wear", "Wedding Costumes", "Dance Costumes", "Custom Costumes"];
const fallbackImage = "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=85";

function useCostumes() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    api.get("/costumes").then(({ data }) => setItems(data)).catch((reason) => setError(getErrorMessage(reason))).finally(() => setLoading(false));
  }, []);
  return { items, loading, error };
}

export function HomePage() {
  const { items, loading, error } = useCostumes();
  return <>
    <section className="hero">
      <img className="hero-image" src={fallbackImage} alt="A modern fashion look in a sunlit studio" />
      <div className="hero-shade"></div>
      <div className="hero-content">
        <span className="eyebrow gold">THE ART OF BEING YOU · EST. 2018</span>
        <h1>DESIGN YOUR STYLE.<br /><em>DEFINE YOUR IDENTITY.</em></h1>
        <p>Thoughtful costumes, tailored to your story.<br />Made by hand. Made for you.</p>
        <div className="hero-actions"><Link className="button button-gold" to="/collections">Explore collection <span>↗</span></Link><Link className="button button-outline" to="/custom-design">Create your own</Link></div>
      </div>
      <div className="hero-caption"><span>01 — 06</span><span>CONSIDERED DESIGN, PERSONAL EXPRESSION</span></div>
      <div className="hero-vertical">SURIYA CUSTOM STUDIO · CHENNAI</div>
    </section>
    <section className="intro section-wrap">
      <span className="intro-symbol">✳</span><span className="eyebrow">A DIFFERENT KIND OF DRESSING</span>
      <p>Style isn't simply what you wear.<br />It's the <em>feeling</em> you carry into the room.</p>
      <span className="intro-bottom">We design for the moments that become memories.</span>
    </section>
    <section className="section-wrap featured">
      <SectionHeading eyebrow="THE STUDIO EDIT · 01" title="Pieces with a point of view." copy="From heirloom craft to fresh silhouettes, meet the looks we can't stop thinking about." link="/collections" linkText="View all pieces" />
      <Notice>{error}</Notice>
      {loading ? <Loading /> : <div className="costume-grid">{items.slice(0, 3).map((item, index) => <CostumeCard key={item._id} item={item} index={index} />)}</div>}
      {!loading && items.length === 0 && <p className="muted">Our edit is being prepared. Please check back soon.</p>}
    </section>
    <section className="custom-banner">
      <div className="custom-banner-image" style={{ backgroundImage: `url("${fallbackImage}")` }}></div>
      <div className="custom-banner-copy"><span className="eyebrow gold">YOUR IDEA, OUR CRAFT</span><h2>Some things are<br /><em>made to be yours.</em></h2><p>Tell us the feeling, the color, the occasion. We’ll shape the rest together.</p><Link className="button button-gold" to="/custom-design">Start a custom design <span>↗</span></Link></div>
      <span className="banner-number">SC—01</span>
    </section>
    <section className="quote-section section-wrap"><span className="eyebrow">KIND WORDS, WORN WELL</span><blockquote>“The moment I put it on, it felt like it had always been mine.”</blockquote><span className="quote-credit">ANANYA R. &nbsp;·&nbsp; CUSTOM BRIDAL CLIENT</span><div className="quote-stars">★★★★★</div></section>
    <section className="studio-note"><span className="eyebrow gold">MADE SLOW. WORN FOREVER.</span><p>Good design is personal.<br /><em>Great design remembers you.</em></p><Link className="text-link light" to="/about">Meet the studio <span>↗</span></Link></section>
  </>;
}

export function CollectionsPage() {
  const { items, loading, error } = useCostumes();
  const [active, setActive] = useState("All pieces");
  const filtered = active === "All pieces" ? items : items.filter((item) => item.category === active);
  return <div className="page-wrap">
    <div className="page-heading"><span className="eyebrow gold">CURATED FOR YOUR MOMENT</span><h1>The collection<span>.</span></h1><p>Wearable stories, designed to feel entirely your own.</p></div>
    <div className="filter-row">{categories.map((category) => <button key={category} className={active === category ? "filter-chip active" : "filter-chip"} onClick={() => setActive(category)}>{category}</button>)}</div>
    {error && <Notice>{error}</Notice>}
    {loading ? <Loading /> : filtered.length ? <div className="costume-grid collection-grid">{filtered.map((item, index) => <CostumeCard key={item._id} item={item} index={index} />)}</div> : <div className="empty-state"><span>✳</span><h2>No pieces here just yet.</h2><p>Try another edit or tell us what you're looking for.</p><Link className="text-link" to="/custom-design">Create something custom ↗</Link></div>}
  </div>;
}

export function CollectionDetailPage() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => { api.get(`/costumes/${id}`).then(({ data }) => setItem(data)).catch((reason) => setError(getErrorMessage(reason))); }, [id]);
  if (error) return <div className="page-wrap"><Notice>{error}</Notice><Link className="text-link" to="/collections">← Back to collection</Link></div>;
  if (!item) return <Loading />;
  return <div className="detail-layout page-wrap">
    <img className="detail-image" src={item.image} alt={item.costumeName} />
    <div className="detail-copy"><span className="eyebrow gold">{item.category}</span><h1>{item.costumeName}<span>.</span></h1><p>{item.description}</p><div className="detail-price">${Number(item.price).toFixed(2)}</div><span className="eyebrow">AVAILABLE SIZES</span><p>{(item.size || []).join(" · ")}</p><span className="eyebrow">COLOR STORY</span><p>{(item.color || []).join(" · ") || "Made to order"}</p><Link className="button button-gold" to="/custom-design">Make it yours <span>↗</span></Link><Link className="text-link detail-back" to="/collections">← Back to collection</Link></div>
  </div>;
}

export function CustomDesignPage() {
  const { user } = useAuth();
  const [form, setForm] = useState({ customerName: user?.username || "", email: user?.email || "", category: "", size: "", color: "", designDescription: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });
  async function submit(event) {
    event.preventDefault(); setMessage(""); setError("");
    if (!form.customerName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || !form.category || !form.size || !form.color.trim() || form.designDescription.trim().length < 10) {
      setError("Please complete each field. Your design notes should be at least 10 characters."); return;
    }
    setBusy(true);
    try {
      const { data } = await api.post("/designs", form);
      setMessage(data.message);
      setForm({ ...form, category: "", size: "", color: "", designDescription: "" });
    } catch (reason) { setError(getErrorMessage(reason)); }
    finally { setBusy(false); }
  }
  return <div className="custom-page">
    <div className="custom-intro"><span className="eyebrow gold">THE MADE-TO-MEASURE EXPERIENCE</span><h1>Let's make it<br /><em>mean something.</em></h1><p>Every great piece starts with a conversation. Share what you're imagining and our design team will be in touch within two working days.</p><div className="custom-aside">01 — TELL US<br />02 — WE SKETCH<br />03 — MADE FOR YOU</div></div>
    <form className="form-panel custom-form" onSubmit={submit} noValidate>
      <span className="eyebrow">YOUR DESIGN BRIEF</span><h2>A few details to begin.</h2>
      <Notice type="success">{message}</Notice><Notice>{error}</Notice>
      <div className="field-grid"><label>Your name<input name="customerName" value={form.customerName} onChange={update} placeholder="How should we address you?" required /></label><label>Email address<input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" required /></label></div>
      <div className="field-grid"><label>Costume category<select name="category" value={form.category} onChange={update} required><option value="">Choose a category</option>{categories.slice(1).map((item) => <option key={item}>{item}</option>)}</select></label><label>Size<select name="size" value={form.size} onChange={update} required><option value="">Choose a size</option>{["XS", "S", "M", "L", "XL", "XXL", "Custom measurements"].map((size) => <option key={size}>{size}</option>)}</select></label></div>
      <label>Color direction<input name="color" value={form.color} onChange={update} placeholder="e.g. deep indigo, soft gold" required /></label>
      <label>Tell us what you're imagining<textarea name="designDescription" value={form.designDescription} onChange={update} placeholder="The occasion, the feeling, details you love..." rows="5" minLength="10" maxLength="2000" required /><span className="field-help">At least 10 characters · {form.designDescription.length}/2000</span></label>
      <button className="button button-gold form-submit" disabled={busy}>{busy ? "Sending your brief..." : "Send your design brief"} <span>↗</span></button>
      <p className="form-privacy">Your details are only used to respond to your request.</p>
    </form>
  </div>;
}

export function AboutPage() {
  return <div className="about-page">
    <section className="about-hero"><span className="eyebrow gold">A STUDIO WITH A POINT OF VIEW</span><h1>Clothes are objects.<br /><em>Feeling is the art.</em></h1><p>SURIYA CUSTOM is a costume and design studio for people who want to feel like themselves — only more so.</p></section>
    <section className="about-split"><img src={fallbackImage} alt="Fashion studio inspiration" /><div><span className="eyebrow">THE WAY WE SEE IT</span><h2>Made with intention.<br /><em>Worn with feeling.</em></h2><p>We bring thoughtful design and skilled making together to create costumes for life's most expressive moments. Every piece begins with listening: to your idea, your movement, and the way you want to feel.</p><p>From traditional craft to unexpected silhouettes, our work is rooted in detail, made in Chennai, and always personal.</p><Link className="button button-gold" to="/custom-design">Let's create together <span>↗</span></Link></div></section>
    <section className="values-row"><div><span>01</span><h3>Considered craft</h3><p>Good work takes care, time, and hands that know their art.</p></div><div><span>02</span><h3>Personal by nature</h3><p>Your point of view is the starting point, never an afterthought.</p></div><div><span>03</span><h3>Made to matter</h3><p>Pieces for the stories you remember long after the occasion.</p></div></section>
  </div>;
}

export function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  async function submit(event) {
    event.preventDefault(); setNotice(""); setError("");
    if (!form.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || form.message.trim().length < 10) {
      setError("Please enter your name, a valid email, and a message of at least 10 characters."); return;
    }
    try {
      const { data } = await api.post("/contact", form);
      setNotice(data.message); setForm({ name: "", email: "", message: "" });
    } catch (reason) {
      if (reason.response?.status === 404) setError("Our contact form is being refreshed. Please email hello@suriyacustom.com and we'll be happy to help.");
      else setError(getErrorMessage(reason));
    }
  }
  return <div className="contact-page page-wrap"><div className="contact-info"><span className="eyebrow gold">WE'D LOVE TO HEAR FROM YOU</span><h1>Let's start<br /><em>a conversation.</em></h1><p>Questions, ideas, a spark of inspiration — our studio door is always open.</p><div className="contact-detail"><span className="eyebrow">EMAIL</span><a href="mailto:hello@suriyacustom.com">hello@suriyacustom.com</a></div><div className="contact-detail"><span className="eyebrow">CALL</span><a href="tel:+919876543210">+91 98765 43210</a></div><div className="contact-detail"><span className="eyebrow">VISIT THE STUDIO</span><span>Chennai, Tamil Nadu, India</span></div></div>
    <form className="form-panel contact-form" onSubmit={submit} noValidate><span className="eyebrow">WRITE US A NOTE</span><h2>What’s on your mind?</h2><Notice type="success">{notice}</Notice><Notice>{error}</Notice><label>Your name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" required /></label><label>Email address<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" required /></label><label>Your message<textarea rows="5" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell us a little more..." required /></label><button className="button button-gold">Send your note <span>↗</span></button></form>
  </div>;
}

function AuthPage({ mode }) {
  const isRegister = mode === "register";
  const [form, setForm] = useState({ username: "", email: "", password: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { login, register } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  async function submit(event) {
    event.preventDefault(); setError("");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { setError("Enter a valid email address."); return; }
    if (!/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(form.password)) { setError("Use at least 8 characters, including a letter and a number."); return; }
    if (isRegister && form.username.trim().length < 2) { setError("Please enter a name with at least 2 characters."); return; }
    if (isRegister && form.password !== form.confirmPassword) { setError("Your passwords don't match."); return; }
    setBusy(true);
    try {
      if (isRegister) await register({ username: form.username, email: form.email, password: form.password });
      else await login({ email: form.email, password: form.password });
      navigate(location.state?.from || "/my-designs", { replace: true });
    } catch (reason) { setError(getErrorMessage(reason)); }
    finally { setBusy(false); }
  }
  return <div className="auth-page"><div className="auth-image" style={{ backgroundImage: `url("${fallbackImage}")` }}><span className="eyebrow gold">SURIYA CUSTOM · CHENNAI</span><p>Wear the feeling.<br /><em>Made personal.</em></p></div><form className="auth-form" onSubmit={submit} noValidate><span className="eyebrow">{isRegister ? "JOIN THE STUDIO" : "WELCOME BACK"}</span><h1>{isRegister ? "Create your account." : "Good to see you."}</h1><p>{isRegister ? "Save your ideas and keep your custom designs close." : "Sign in to pick up right where you left off."}</p><Notice>{error}</Notice>{isRegister && <label>Your name<input value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} autoComplete="name" required /></label>}<label>Email address<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" required /></label><label>Password<input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} autoComplete={isRegister ? "new-password" : "current-password"} minLength="8" required /><span className="field-help">At least 8 characters, including a letter and number</span></label>{isRegister && <label>Confirm password<input type="password" value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} autoComplete="new-password" required /></label>}<button className="button button-gold" disabled={busy}>{busy ? "One moment..." : isRegister ? "Create account" : "Sign in"} <span>↗</span></button><span className="auth-switch">{isRegister ? "Already a member?" : "New to the studio?"} <Link to={isRegister ? "/login" : "/register"}>{isRegister ? "Sign in" : "Create account"}</Link></span></form></div>;
}

export function LoginPage() { return <AuthPage mode="login" />; }
export function RegisterPage() { return <AuthPage mode="register" />; }

export function MyDesignsPage() {
  const [designs, setDesigns] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => { api.get("/designs/mine").then(({ data }) => setDesigns(data)).catch((reason) => setError(getErrorMessage(reason))); }, []);
  return <div className="page-wrap"><div className="page-heading"><span className="eyebrow gold">YOUR STUDIO SPACE</span><h1>My design briefs<span>.</span></h1><p>A little archive of what we're dreaming up together.</p></div><Notice>{error}</Notice>{designs.length ? <div className="design-list">{designs.map((design) => <article key={design._id}><span className="eyebrow">{design.category} · {design.size}</span><h2>{design.color}</h2><p>{design.designDescription}</p><small>Sent {new Date(design.createdAt).toLocaleDateString()}</small></article>)}</div> : !error && <div className="empty-state"><span>✳</span><h2>Your next idea starts here.</h2><p>Your submitted custom design briefs will appear here.</p><Link className="button button-gold" to="/custom-design">Start a design <span>↗</span></Link></div>}</div>;
}

export function NotFoundPage() {
  return <div className="empty-state page-wrap"><span>404</span><h1>This page took a different turn.</h1><p>Let's get you back to something beautiful.</p><Link className="button button-gold" to="/">Back to home <span>↗</span></Link></div>;
}
