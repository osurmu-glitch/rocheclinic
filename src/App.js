import { useState, useEffect, useRef } from "react";

const NAVY = "#0A1628";
const NAVY_MID = "#152640";
const NAVY_LIGHT = "#1E3A5F";
const GOLD = "#C9A84C";
const GOLD_LIGHT = "#E2C46A";
const CREAM = "#F2F2F2";
const CREAM_DARK = "#E0E0E0";
const WHITE = "#FFFFFF";
const TEXT_MUTED = "#8A9BB0";

const fonts = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Raleway:wght@300;400;500;600&display=swap');
  *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body { font-family: 'Raleway', sans-serif; background: #EDEAE6; color: #0A1628; }
  .fade-in { opacity: 0; transform: translateY(28px); transition: opacity 0.7s ease, transform 0.7s ease; }
  .fade-in.visible { opacity: 1; transform: translateY(0); }
  .cart-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(10,22,40,0.6); z-index: 200; }
  .cart-panel { position: fixed; top: 0; right: 0; bottom: 0; width: 380px; background: #EDEAE6; z-index: 201; display: flex; flex-direction: column; box-shadow: -8px 0 40px rgba(10,22,40,0.2); }
`;

const ServiceIcon = ({ type }) => {
  const s = { width: 38, height: 38, fill: "none", stroke: "#C9A84C", strokeWidth: 1.3, strokeLinecap: "round", strokeLinejoin: "round" };
  if (type === "derm") return <svg viewBox="0 0 24 24" style={s}><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12"/></svg>;
  if (type === "hair") return <svg viewBox="0 0 24 24" style={s}><path d="M12 2C8 2 5 5 5 9c0 2.5 1.2 4.7 3 6.1V20a1 1 0 001 1h6a1 1 0 001-1v-4.9c1.8-1.4 3-3.6 3-6.1 0-4-3-7-7-7z"/><path d="M9 9h.01M15 9h.01M9.5 13.5s1 1.5 2.5 1.5 2.5-1.5 2.5-1.5"/></svg>;
  if (type === "estet") return <svg viewBox="0 0 24 24" style={s}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>;
  if (type === "prev") return <svg viewBox="0 0 24 24" style={s}><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>;
  return null;
};

const services = [
  { icon: "derm", title: "Dermatología Médica", desc: "Diagnóstico y tratamiento de enfermedades cutáneas con el rigor de la medicina especializada. Psoriasis, eccema, acné, dermatitis y mucho más." },
  { icon: "hair", title: "Trasplante Capilar", desc: "Técnicas avanzadas FUE y DHI para la restauración natural del cabello. Resultados permanentes con la máxima precisión y naturalidad." },
  { icon: "estet", title: "Medicina Estética", desc: "Tratamientos faciales y corporales que combinan la ciencia médica con el arte del rejuvenecimiento. Bótox, ácido hialurónico, bioestimuladores y más." },
  { icon: "prev", title: "Consulta Preventiva", desc: "Revisión y seguimiento dermatológico integral. Detección precoz de lesiones cutáneas y mapeo de lunares con tecnología de última generación." },
];

const products = [
  { id: 1, name: "Sérum Vitamina C Pura", category: "Antiedad", price: 58, emoji: "🌟", desc: "Concentrado al 15% de vitamina C estabilizada. Ilumina, unifica y protege frente al daño oxidativo.", badge: "Más vendido" },
  { id: 2, name: "Crema FPS 50+ Mineral", category: "Fotoprotección", price: 42, emoji: "☀️", desc: "Protección solar mineral de amplio espectro. Textura ultraligera, no comedogénica, apta para pieles sensibles.", badge: "Recomendado" },
  { id: 3, name: "Ácido Hialurónico 3D", category: "Hidratación", price: 49, emoji: "💧", desc: "Fórmula con tres pesos moleculares de HA para hidratación en todas las capas de la piel. Efecto relleno visible.", badge: null },
  { id: 4, name: "Retinol Nocturno 0.5%", category: "Antiedad", price: 65, emoji: "🌙", desc: "Retinol encapsulado de liberación gradual. Estimula el colágeno y reduce arrugas con mínima irritación.", badge: "Nuevo" },
  { id: 5, name: "Sérum Despigmentante", category: "Manchas", price: 72, emoji: "✨", desc: "Combinación de ácido tranexámico, niacinamida y alfa-arbutina para tratar manchas y unificar el tono.", badge: null },
  { id: 6, name: "Sérum Melanyc", category: "Manchas", price: 72, emoji: "🫧", img: "data:image/jpeg;base64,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8Wzn1t2xWcfjRT/hs+hKWkFLXccYUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFZPiT/jyT/fFa1Y/iX/AI9E/wB6gDFXt9asxN81Vl+8asxDmtEJlscimnrSr90UHpSZJG9MPSpG61G3emgGHpVWXrVhj1qrLnmmBBLVG4+8auyfdqnLzms2WU5On41Tl6mrj9TVSTpWLLRQu/8AVmsC/wD6Vv3PQ1gX/espbG8TldU5JrsvgG3/ABV0g/6d2rj9U7113wE/5HOT/r2b+lZx0min/DZ9EUUUV3HGFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABWP4mOLNP8AerYrG8T/APHnH/vUAYqHLfhVuPgA1TQjf+FXEI2jmtEJlgHAFBakHSg9qTJEbio2OQTUj9KiP3aqIETnJqvJ0NTtwagekwK0vAxVObjNW5etVJ+hqGUilIcZqpKcCrUlVJqxZoijdH5SQM1g3xzn3reuTtjIrn70VkzdHMaocZrr/gIf+Kzk/wCvZv6Vx+q966/4B/8AI6P/ANezf0rNfGin8DPomikHSlruOMKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACsXxOcW8P+8a2qw/E5Hl26nuxoAxoxlm/Crca81Vh4HPerkXWtEJk6jAoPIoHSgmpJGSHIxUfSntTCasCKSq79D9KsOy96rv0JzQBXk+6apzfdNW5SMVUl5BqGUilIuATVSbrVyQ547VTl5JrJmiM68B29awb3hTW9dfdOTWBfDg1jI3RzGpLkGuu+A3HjZv+vZq5LUjjIFdZ8Czt8bH/AK4MKyXxop/Az6LoooruOMKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKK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ojgZgT9a9m+GmuSJ4btgIpISSSVYY61VNNMVTRWPelvFboalEoPcYrg7LVZX2kk810Nndu/U9q7DlN7IxS1WhclRVmgAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAEIyKgmg3CrFFAGTPpu9Tx1rMuNA83npjtXUYpGQH0oA4K98HpcA5jXp6Vzeo/CnTr9cTWEEmf78Yr18xA+lJ9nU9h+VFkO54Bd/ALQrkkHSrVSe6xgf0rIm/Zr0Rj8tltPqrbf5V9KNaq3YflTfsMf91fyosFz5kk/Zj0puiXMf/XO4Yf1qu/7MOndp75Ppdv/AI19R/Yo/wC6v5UhsU/ur+VKwXPldv2WLFhxfakfpduMfrVdv2T7FjzfamP+3x/8a+sfsMZ6gD6Ck/s+Ifwj8qLILnycP2TLE/8AL/qf/gY/+NO/4ZQsFODfakR6G6k/xr6w+wp/dX8qDaR9CBQ0hXZ8rxfsp6anJnv2/wC3t8/qatp+zBpEa/MLt/8AenY/1r6c+xRH+EfiKcLNB0AH4VPKg1PnCD9m3RI+Wst3++2a07T4AaHbnKaXbE5zkxgn9RXvn2NB2H5U4WyjsD+FPlQ02jyTTfhdZ2IUR2kaKPRFxXQWvg8IoATGOnGBXeC3Udh+VL5f0p2C76nM22gGLGVGa1rewCflWkFAGMClwPSmIjji2ipaKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACkJxRRQAmadRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAh4FJuoooAUciloooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA//9k=", desc: "Sérum despigmentante de alta eficacia. Reduce manchas, unifica el tono y aporta luminosidad con tecnología despigmentante avanzada.", badge: null },
  { id: 7, name: "Contorno de Ojos Premium", category: "Antiedad", price: 55, emoji: "👁️", desc: "Fórmula específica para el contorno ocular con cafeína y péptidos tensores. Reduce ojeras y bolsas.", badge: null },
  { id: 8, name: "Mascarilla AHA 10%", category: "Exfoliación", price: 38, emoji: "🍑", desc: "Mascarilla de ácidos de frutas al 10%. Renueva la textura, reduce poros y aporta luminosidad inmediata.", badge: null },
];

const categories = ["Todos", "Antiedad", "Fotoprotección", "Hidratación", "Manchas", "Limpieza", "Exfoliación"];

function useInView(ref) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return visible;
}

function AnimatedSection({ children, style }) {
  const ref = useRef(null);
  const visible = useInView(ref);
  return <div ref={ref} className={"fade-in" + (visible ? " visible" : "")} style={style}>{children}</div>;
}

const navMap = { "Inicio": "inicio", "Servicios": "servicios", "Tienda": "tienda", "Consulta Online": "consulta-online", "Sobre nosotros": "sobre-nosotros", "Contacto": "contacto" };

export default function RocheClinic() {
  const [scrolled, setScrolled] = useState(false);

  const [consultaForm, setConsultaForm] = useState({ nombre: "", telefono: "", email: "", motivo: "" });
  const [zoomedImg, setZoomedImg] = useState(null);
  const [consultaSent, setConsultaSent] = useState(false);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [addedId, setAddedId] = useState(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const scrollTo = (label) => {
    document.getElementById(navMap[label])?.scrollIntoView({ behavior: "smooth" });
  };

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1200);
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));
  const updateQty = (id, delta) => setCart(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i));
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const filteredProducts = activeCategory === "Todos" ? products : products.filter(p => p.category === activeCategory);

  const navLinks = ["Inicio", "Servicios", "Tienda", "Consulta Online", "Sobre nosotros", "Contacto"];
  const ral = { fontFamily: "'Raleway', sans-serif" };
  const cor = { fontFamily: "'Cormorant Garamond', serif" };

  return (
    <>
      <style>{fonts}</style>

      {/* ZOOM MODAL */}
      {zoomedImg && (
        <div onClick={() => setZoomedImg(null)} style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(10,22,40,0.92)", zIndex: 300, display: "flex", alignItems: "center", justifyContent: "center", cursor: "zoom-out" }}>
          <img src={zoomedImg} alt="Producto" style={{ maxWidth: "90vw", maxHeight: "90vh", objectFit: "contain", boxShadow: "0 30px 80px rgba(0,0,0,0.5)" }} />
          <button onClick={() => setZoomedImg(null)} style={{ position: "absolute", top: 24, right: 32, background: "none", border: "none", color: WHITE, fontSize: 36, cursor: "pointer", lineHeight: 1 }}>×</button>
        </div>
      )}

      {/* CART PANEL */}
      {cartOpen && (
        <>
          <div className="cart-overlay" onClick={() => setCartOpen(false)} />
          <div className="cart-panel">
            <div style={{ padding: "2rem", borderBottom: "1px solid " + CREAM_DARK, display: "flex", justifyContent: "space-between", alignItems: "center", background: "#E8E5E1" }}>
              <div style={{ ...cor, fontSize: 24, fontWeight: 400, color: NAVY }}>Tu cesta</div>
              <button onClick={() => setCartOpen(false)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 22, color: NAVY, lineHeight: 1 }}>×</button>
            </div>
            <div style={{ flex: 1, overflowY: "auto", padding: "1.5rem" }}>
              {cart.length === 0 ? (
                <div style={{ textAlign: "center", padding: "4rem 1rem" }}>
                  <div style={{ fontSize: 48, marginBottom: "1rem" }}>🛒</div>
                  <div style={{ ...cor, fontSize: 20, color: NAVY, marginBottom: "0.5rem" }}>Tu cesta está vacía</div>
                  <p style={{ ...ral, fontSize: 13, color: TEXT_MUTED }}>Añade productos de nuestra tienda</p>
                </div>
              ) : cart.map(item => (
                <div key={item.id} style={{ display: "flex", gap: 12, marginBottom: "1.25rem", paddingBottom: "1.25rem", borderBottom: "1px solid " + CREAM_DARK }}>
                  <div style={{ width: 60, height: 60, background: CREAM, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, flexShrink: 0 }}>{item.emoji}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ ...ral, fontSize: 13, fontWeight: 600, color: NAVY, marginBottom: 4 }}>{item.name}</div>
                    <div style={{ ...ral, fontSize: 12, color: GOLD, fontWeight: 600 }}>{item.price}€</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8 }}>
                      <button onClick={() => updateQty(item.id, -1)} style={{ width: 24, height: 24, background: CREAM, border: "1px solid " + CREAM_DARK, cursor: "pointer", fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center", ...ral }}>−</button>
                      <span style={{ ...ral, fontSize: 13, fontWeight: 600, color: NAVY, minWidth: 16, textAlign: "center" }}>{item.qty}</span>
                      <button onClick={() => updateQty(item.id, 1)} style={{ width: 24, height: 24, background: CREAM, border: "1px solid " + CREAM_DARK, cursor: "pointer", fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center", ...ral }}>+</button>
                    </div>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} style={{ background: "none", border: "none", cursor: "pointer", color: TEXT_MUTED, fontSize: 18, alignSelf: "flex-start" }}>×</button>
                </div>
              ))}
            </div>
            {cart.length > 0 && (
              <div style={{ padding: "1.5rem", borderTop: "1px solid " + CREAM_DARK, background: "#E8E5E1" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1.25rem" }}>
                  <span style={{ ...ral, fontSize: 13, color: TEXT_MUTED }}>Total</span>
                  <span style={{ ...cor, fontSize: 24, fontWeight: 500, color: NAVY }}>{cartTotal.toFixed(2)}€</span>
                </div>
                <button style={{ ...ral, width: "100%", padding: "14px", background: GOLD, color: NAVY, border: "none", cursor: "pointer", fontWeight: 600, fontSize: 12, letterSpacing: 2, textTransform: "uppercase", marginBottom: 8, transition: "background 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.background = GOLD_LIGHT}
                  onMouseLeave={e => e.currentTarget.style.background = GOLD}>
                  Finalizar compra
                </button>
                <button onClick={() => setCartOpen(false)} style={{ ...ral, width: "100%", padding: "10px", background: "transparent", color: NAVY, border: "1px solid " + CREAM_DARK, cursor: "pointer", fontSize: 12, letterSpacing: 1, textTransform: "uppercase" }}>
                  Seguir comprando
                </button>
              </div>
            )}
          </div>
        </>
      )}

      {/* NAV */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: scrolled ? "rgba(10,22,40,0.97)" : "transparent", backdropFilter: scrolled ? "blur(12px)" : "none", transition: "background 0.4s ease", borderBottom: scrolled ? "1px solid rgba(201,168,76,0.2)" : "none", padding: "0 2rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
            <div style={{ display: "flex", alignItems: "center" }}>
              <span style={{ ...cor, fontSize: 26, fontWeight: 600, color: WHITE, letterSpacing: 2 }}>Roche</span>
              <span style={{ width: 5, height: 5, borderRadius: "50%", background: GOLD, margin: "0 8px", flexShrink: 0 }} />
              <span style={{ ...cor, fontSize: 26, fontWeight: 600, color: WHITE, letterSpacing: 2 }}>clinic</span>
            </div>
            <div style={{ ...ral, fontSize: 8, letterSpacing: 4, color: GOLD, textTransform: "uppercase", fontWeight: 300, opacity: 0.9 }}>Especialistas en tu piel</div>
          </div>
          <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
            {navLinks.map(link => (
              <button key={link} onClick={() => scrollTo(link)}
                style={{ ...ral, background: "none", border: "none", cursor: "pointer", color: WHITE, fontSize: 12, fontWeight: 500, letterSpacing: 1.5, textTransform: "uppercase", opacity: 0.85, transition: "opacity 0.2s, color 0.2s", padding: "4px 0" }}
                onMouseEnter={e => { e.currentTarget.style.color = GOLD; e.currentTarget.style.opacity = "1"; }}
                onMouseLeave={e => { e.currentTarget.style.color = WHITE; e.currentTarget.style.opacity = "0.85"; }}>
                {link}
              </button>
            ))}
            <button onClick={() => setCartOpen(true)} style={{ position: "relative", background: "none", border: "1px solid rgba(201,168,76,0.4)", cursor: "pointer", color: GOLD, padding: "8px 14px", display: "flex", alignItems: "center", gap: 6, transition: "border-color 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.borderColor = GOLD}
              onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(201,168,76,0.4)"}>
              <span style={{ fontSize: 16 }}>🛒</span>
              <span style={{ ...ral, fontSize: 12, fontWeight: 600, color: GOLD }}>{cartCount > 0 ? cartCount : ""}</span>
              {cartCount > 0 && <span style={{ position: "absolute", top: -6, right: -6, background: GOLD, color: NAVY, borderRadius: "50%", width: 18, height: 18, fontSize: 10, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", ...ral }}>{cartCount}</span>}
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section id="inicio" style={{ minHeight: "100vh", background: "linear-gradient(160deg, #0A1628 0%, #1E3A5F 100%)", display: "flex", alignItems: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "10%", right: "5%", width: 420, height: 420, borderRadius: "50%", border: "1px solid rgba(201,168,76,0.12)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", top: "15%", right: "8%", width: 300, height: 300, borderRadius: "50%", border: "1px solid rgba(201,168,76,0.08)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "-10%", left: "-5%", width: 500, height: 500, borderRadius: "50%", border: "1px solid rgba(201,168,76,0.06)", pointerEvents: "none" }} />
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "8rem 2rem 4rem", width: "100%" }}>
          <div style={{ maxWidth: 680 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: "2rem" }}>
              <div style={{ height: 1, width: 40, background: GOLD }} />
              <span style={{ ...ral, fontSize: 11, letterSpacing: 3, color: GOLD, textTransform: "uppercase", fontWeight: 500 }}>Medicina Dermatológica</span>
            </div>
            <h1 style={{ ...cor, fontSize: "clamp(3rem, 6vw, 5.5rem)", fontWeight: 300, color: WHITE, lineHeight: 1.1, marginBottom: "1.5rem" }}>
              Tu piel,<br /><span style={{ fontStyle: "italic", color: GOLD }}>nuestra ciencia.</span>
            </h1>
            <p style={{ ...ral, fontSize: 16, color: "rgba(255,255,255,0.65)", lineHeight: 1.8, marginBottom: "3rem", fontWeight: 300, maxWidth: 480 }}>
              Dermatología médica, trasplante capilar, medicina estética y cosmética dermatológica de la mano de la Dra. Elena Roche Gamón.
            </p>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <button onClick={() => scrollTo("Contacto")}
                style={{ ...ral, padding: "14px 36px", background: GOLD, color: NAVY, border: "none", cursor: "pointer", fontWeight: 600, fontSize: 12, letterSpacing: 2, textTransform: "uppercase", transition: "background 0.2s, transform 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.background = GOLD_LIGHT; e.currentTarget.style.transform = "translateY(-1px)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = GOLD; e.currentTarget.style.transform = "translateY(0)"; }}>
                Pedir cita
              </button>
              <button onClick={() => scrollTo("Tienda")}
                style={{ ...ral, padding: "14px 36px", background: "transparent", color: WHITE, border: "1px solid rgba(255,255,255,0.3)", cursor: "pointer", fontWeight: 400, fontSize: 12, letterSpacing: 2, textTransform: "uppercase", transition: "border-color 0.2s, color 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = GOLD; e.currentTarget.style.color = GOLD; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)"; e.currentTarget.style.color = WHITE; }}>
                Ver tienda
              </button>
              <button onClick={() => scrollTo("Consulta Online")}
                style={{ ...ral, padding: "14px 36px", background: GOLD, color: NAVY, border: "none", cursor: "pointer", fontWeight: 600, fontSize: 12, letterSpacing: 2, textTransform: "uppercase", transition: "background 0.2s, transform 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.background = GOLD_LIGHT; e.currentTarget.style.transform = "translateY(-1px)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = GOLD; e.currentTarget.style.transform = "translateY(0)"; }}>
                Consulta online
              </button>
            </div>
          </div>
        </div>
        <div style={{ position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, color: "rgba(255,255,255,0.4)", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", ...ral }}>
          <span>scroll</span>
          <div style={{ width: 1, height: 40, background: "linear-gradient(#C9A84C, transparent)" }} />
        </div>
      </section>

      {/* STATS */}
      <div style={{ background: NAVY_MID, borderTop: "1px solid rgba(201,168,76,0.2)", borderBottom: "1px solid rgba(201,168,76,0.2)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "2rem", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", textAlign: "center" }}>
          {[["+ 25 años", "de experiencia"], ["+ 10.000", "pacientes atendidos"], ["3 especialidades", "en un solo centro"], ["+20 productos", "cosméticos propios"]].map(([n, l], i) => (
            <div key={n} style={{ padding: "1rem", borderRight: i < 3 ? "1px solid rgba(201,168,76,0.15)" : "none" }}>
              <div style={{ ...cor, fontSize: 28, fontWeight: 400, color: GOLD, letterSpacing: 1 }}>{n}</div>
              <div style={{ ...ral, fontSize: 11, color: TEXT_MUTED, letterSpacing: 2, textTransform: "uppercase", marginTop: 4 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* SERVICIOS */}
      <section id="servicios" style={{ padding: "7rem 2rem", background: "#EDEAE6" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <AnimatedSection>
            <div style={{ textAlign: "center", marginBottom: "4rem" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: "1rem" }}>
                <div style={{ height: 1, width: 40, background: GOLD }} />
                <span style={{ ...ral, fontSize: 11, letterSpacing: 3, color: GOLD, textTransform: "uppercase", fontWeight: 500 }}>Lo que hacemos</span>
                <div style={{ height: 1, width: 40, background: GOLD }} />
              </div>
              <h2 style={{ ...cor, fontSize: "clamp(2.2rem, 4vw, 3.5rem)", fontWeight: 300, color: NAVY, lineHeight: 1.2 }}>
                Nuestros <span style={{ fontStyle: "italic" }}>servicios</span>
              </h2>
            </div>
          </AnimatedSection>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24 }}>
            {services.map((s, i) => (
              <AnimatedSection key={s.title} style={{ transitionDelay: i * 0.1 + "s" }}>
                <div style={{ background: "#E8E5E1", padding: "2.5rem 2rem", height: "100%", borderBottom: "3px solid " + GOLD, transition: "transform 0.3s, box-shadow 0.3s" }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "0 20px 40px rgba(10,22,40,0.12)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
                  <div style={{ marginBottom: "1.5rem" }}><ServiceIcon type={s.icon} /></div>
                  <h3 style={{ ...cor, fontSize: 22, fontWeight: 500, color: NAVY, marginBottom: "1rem", lineHeight: 1.3 }}>{s.title}</h3>
                  <p style={{ ...ral, fontSize: 14, color: "#5A6B80", lineHeight: 1.8, fontWeight: 300 }}>{s.desc}</p>
                  <div style={{ ...ral, marginTop: "1.5rem", display: "flex", alignItems: "center", gap: 8, color: GOLD, fontSize: 12, letterSpacing: 1, fontWeight: 500, cursor: "pointer" }} onClick={() => scrollTo("Contacto")}>
                    <span>Consultar</span><span>→</span>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* TIENDA */}
      <section id="tienda" style={{ padding: "7rem 2rem", background: "#EDEAE6" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <AnimatedSection>
            <div style={{ textAlign: "center", marginBottom: "3rem" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: "1rem" }}>
                <div style={{ height: 1, width: 40, background: GOLD }} />
                <span style={{ ...ral, fontSize: 11, letterSpacing: 3, color: GOLD, textTransform: "uppercase", fontWeight: 500 }}>Cosmética médica</span>
                <div style={{ height: 1, width: 40, background: GOLD }} />
              </div>
              <h2 style={{ ...cor, fontSize: "clamp(2.2rem, 4vw, 3.5rem)", fontWeight: 300, color: NAVY, lineHeight: 1.2, marginBottom: "1rem" }}>
                Nuestra <span style={{ fontStyle: "italic" }}>tienda</span>
              </h2>
              <p style={{ ...ral, fontSize: 15, color: TEXT_MUTED, fontWeight: 300, maxWidth: 500, margin: "0 auto" }}>
                Productos cosméticos seleccionados y avalados por la Dra. Roche Gamón para el cuidado diario de tu piel.
              </p>
            </div>
          </AnimatedSection>

          {/* Filtros */}
          <AnimatedSection>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center", marginBottom: "3rem" }}>
              {categories.map(cat => (
                <button key={cat} onClick={() => setActiveCategory(cat)}
                  style={{ ...ral, padding: "8px 20px", border: "1px solid " + (activeCategory === cat ? GOLD : CREAM_DARK), background: activeCategory === cat ? GOLD : "transparent", color: activeCategory === cat ? NAVY : TEXT_MUTED, fontSize: 12, letterSpacing: 1, textTransform: "uppercase", cursor: "pointer", transition: "all 0.2s", fontWeight: activeCategory === cat ? 600 : 400 }}>
                  {cat}
                </button>
              ))}
            </div>
          </AnimatedSection>

          {/* Productos */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 24 }}>
            {filteredProducts.map((p, i) => (
              <AnimatedSection key={p.id} style={{ transitionDelay: i * 0.07 + "s" }}>
                <div style={{ background: CREAM, display: "flex", flexDirection: "column", height: "100%", transition: "transform 0.3s, box-shadow 0.3s", position: "relative", overflow: "hidden" }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 16px 40px rgba(10,22,40,0.10)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
                  {p.badge && (
                    <div style={{ position: "absolute", top: 16, left: 16, background: GOLD, color: NAVY, fontSize: 9, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", padding: "4px 10px", ...ral }}>{p.badge}</div>
                  )}
                  <div style={{ background: WHITE, height: 180, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 64, overflow: "hidden" }}>
                    {p.img
                      ? <img src={p.img} alt={p.name} onDoubleClick={(e) => { e.stopPropagation(); setZoomedImg(p.img); }} style={{ width: "100%", height: "100%", objectFit: "contain", padding: "16px", background: WHITE, cursor: "zoom-in" }} />
                      : p.emoji}
                  </div>
                  <div style={{ padding: "1.5rem", flex: 1, display: "flex", flexDirection: "column" }}>
                    <div style={{ ...ral, fontSize: 10, letterSpacing: 2, color: GOLD, textTransform: "uppercase", fontWeight: 600, marginBottom: 6 }}>{p.category}</div>
                    <h3 style={{ ...cor, fontSize: 20, fontWeight: 500, color: NAVY, marginBottom: "0.75rem", lineHeight: 1.3 }}>{p.name}</h3>
                    <p style={{ ...ral, fontSize: 13, color: "#5A6B80", lineHeight: 1.7, fontWeight: 300, flex: 1 }}>{p.desc}</p>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "1.5rem" }}>
                      <span style={{ ...cor, fontSize: 26, fontWeight: 500, color: NAVY }}>{p.price}€</span>
                      <button onClick={() => addToCart(p)}
                        style={{ ...ral, padding: "10px 20px", background: addedId === p.id ? GOLD_LIGHT : NAVY, color: WHITE, border: "none", cursor: "pointer", fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", fontWeight: 600, transition: "background 0.2s" }}
                        onMouseEnter={e => { if (addedId !== p.id) e.currentTarget.style.background = GOLD; }}
                        onMouseLeave={e => { if (addedId !== p.id) e.currentTarget.style.background = NAVY; }}>
                        {addedId === p.id ? "✓ Añadido" : "Añadir"}
                      </button>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CONSULTA ONLINE */}
      <section id="consulta-online" style={{ padding: "7rem 2rem", background: NAVY }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <AnimatedSection>
            <div style={{ textAlign: "center", marginBottom: "4rem" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: "1rem" }}>
                <div style={{ height: 1, width: 40, background: GOLD }} />
                <span style={{ ...ral, fontSize: 11, letterSpacing: 3, color: GOLD, textTransform: "uppercase", fontWeight: 500 }}>A distancia</span>
                <div style={{ height: 1, width: 40, background: GOLD }} />
              </div>
              <h2 style={{ ...cor, fontSize: "clamp(2.2rem, 4vw, 3.5rem)", fontWeight: 300, color: WHITE, lineHeight: 1.2, marginBottom: "1rem" }}>
                Consulta <span style={{ fontStyle: "italic" }}>online</span>
              </h2>
              <p style={{ ...ral, fontSize: 15, color: "rgba(255,255,255,0.55)", fontWeight: 300, maxWidth: 540, margin: "0 auto", lineHeight: 1.8 }}>
                Resuelve tus dudas dermatológicas desde casa con la Dra. Elena Roche Gamón. Recibirás una respuesta personalizada por correo electrónico.
              </p>
            </div>
          </AnimatedSection>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: "4rem", alignItems: "start" }}>
            <AnimatedSection>
              <div style={{ background: NAVY_LIGHT, padding: "2.5rem", position: "relative" }}>
                <div style={{ position: "absolute", top: -8, left: -8, width: "100%", height: "100%", border: "1px solid rgba(201,168,76,0.2)", pointerEvents: "none" }} />
                <div style={{ ...cor, fontSize: 22, fontWeight: 400, color: WHITE, marginBottom: "2rem" }}>¿Cómo funciona?</div>
                {[
                  ["1", "Rellena el formulario con tu consulta"],
                  ["2", "Realiza el pago de 50€ por Bizum"],
                  ["3", "Confirma el pago en el formulario"],
                  ["4", "Recibirás la respuesta por email"],
                ].map(([n, t]) => (
                  <div key={n} style={{ display: "flex", gap: 16, marginBottom: "1.5rem", alignItems: "flex-start" }}>
                    <div style={{ width: 28, height: 28, borderRadius: "50%", background: "rgba(201,168,76,0.15)", border: "1px solid rgba(201,168,76,0.4)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <span style={{ ...cor, fontSize: 14, color: GOLD, fontWeight: 600 }}>{n}</span>
                    </div>
                    <p style={{ ...ral, fontSize: 14, color: "rgba(255,255,255,0.65)", lineHeight: 1.7, fontWeight: 300, paddingTop: 4 }}>{t}</p>
                  </div>
                ))}
                <div style={{ marginTop: "2rem", padding: "1.25rem", background: "rgba(201,168,76,0.08)", border: "1px solid rgba(201,168,76,0.25)" }}>
                  <div style={{ ...ral, fontSize: 10, letterSpacing: 2, color: GOLD, textTransform: "uppercase", fontWeight: 500, marginBottom: 8 }}>Pago por Bizum</div>
                  <div style={{ ...cor, fontSize: 28, color: WHITE, fontWeight: 400, letterSpacing: 1 }}>666 XXX XXX</div>
                  <div style={{ ...ral, fontSize: 12, color: "rgba(255,255,255,0.4)", marginTop: 4 }}>Importe: 50,00 €</div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection>
              {consultaSent ? (
                <div style={{ background: NAVY_LIGHT, padding: "3rem", textAlign: "center", borderBottom: "3px solid " + GOLD }}>
                  <div style={{ fontSize: 40, marginBottom: "1rem" }}>✅</div>
                  <div style={{ ...cor, fontSize: 26, color: WHITE, marginBottom: "1rem" }}>¡Consulta enviada!</div>
                  <p style={{ ...ral, fontSize: 14, color: "rgba(255,255,255,0.6)", lineHeight: 1.8 }}>
                    Hemos recibido tu consulta. En cuanto confirmemos el pago te responderemos lo antes posible.
                  </p>
                  <button onClick={() => setConsultaSent(false)} style={{ ...ral, marginTop: "1.5rem", background: "none", border: "none", color: GOLD, fontSize: 12, letterSpacing: 2, cursor: "pointer", textTransform: "uppercase" }}>Nueva consulta →</button>
                </div>
              ) : (
                <div style={{ background: NAVY_LIGHT, padding: "3rem", borderBottom: "3px solid " + GOLD }}>
                  {[
                    ["nombre", "text", "Nombre completo"],
                    ["telefono", "tel", "Teléfono"],
                    ["email", "email", "Correo electrónico"],
                  ].map(([field, type, ph]) => (
                    <div key={field} style={{ marginBottom: "1.25rem" }}>
                      <input type={type} placeholder={ph} value={consultaForm[field]}
                        onChange={e => setConsultaForm(p => ({ ...p, [field]: e.target.value }))}
                        style={{ ...ral, width: "100%", padding: "14px 16px", border: "1px solid rgba(201,168,76,0.2)", background: "rgba(255,255,255,0.05)", fontSize: 14, color: WHITE, outline: "none", transition: "border-color 0.2s" }}
                        onFocus={e => e.target.style.borderColor = GOLD}
                        onBlur={e => e.target.style.borderColor = "rgba(201,168,76,0.2)"} />
                    </div>
                  ))}
                  <div style={{ marginBottom: "1.25rem" }}>
                    <textarea placeholder="Describe tu consulta con el mayor detalle posible..." value={consultaForm.motivo}
                      onChange={e => setConsultaForm(p => ({ ...p, motivo: e.target.value }))}
                      rows={5} style={{ ...ral, width: "100%", padding: "14px 16px", border: "1px solid rgba(201,168,76,0.2)", background: "rgba(255,255,255,0.05)", fontSize: 14, color: WHITE, resize: "vertical", outline: "none", transition: "border-color 0.2s" }}
                      onFocus={e => e.target.style.borderColor = GOLD}
                      onBlur={e => e.target.style.borderColor = "rgba(201,168,76,0.2)"} />
                  </div>
                  <p style={{ ...ral, fontSize: 12, color: "rgba(255,255,255,0.4)", lineHeight: 1.7, marginBottom: "1.5rem" }}>
                    Al enviar este formulario confirmas haber realizado el pago de <strong style={{ color: GOLD }}>50€</strong> al Bizum <strong style={{ color: GOLD }}>666 XXX XXX</strong> antes de enviarlo.
                  </p>
                  <button onClick={() => setConsultaSent(true)}
                    style={{ ...ral, width: "100%", padding: "16px", background: GOLD, color: NAVY, border: "none", cursor: "pointer", fontWeight: 600, fontSize: 12, letterSpacing: 2, textTransform: "uppercase", transition: "background 0.2s" }}
                    onMouseEnter={e => e.currentTarget.style.background = GOLD_LIGHT}
                    onMouseLeave={e => e.currentTarget.style.background = GOLD}>
                    Enviar consulta
                  </button>
                </div>
              )}
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* SOBRE NOSOTROS */}
      <section id="sobre-nosotros" style={{ background: NAVY, padding: "7rem 2rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }}>
          <AnimatedSection>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: "1.5rem" }}>
              <div style={{ height: 1, width: 40, background: GOLD }} />
              <span style={{ ...ral, fontSize: 11, letterSpacing: 3, color: GOLD, textTransform: "uppercase", fontWeight: 500 }}>Quiénes somos</span>
            </div>
            <h2 style={{ ...cor, fontSize: "clamp(2rem, 3.5vw, 3rem)", fontWeight: 300, color: WHITE, lineHeight: 1.2, marginBottom: "2rem" }}>
              La excelencia médica que<br /><span style={{ fontStyle: "italic", color: GOLD }}>tu piel merece</span>
            </h2>
            <p style={{ ...ral, fontSize: 15, color: "rgba(255,255,255,0.65)", lineHeight: 1.9, marginBottom: "1.5rem", fontWeight: 300 }}>
              La <strong style={{ color: WHITE, fontWeight: 500 }}>Dra. Elena Roche Gamón</strong>, especialista en Dermatología, combina el rigor diagnóstico de la medicina con los avances más recientes en estética dermatológica y cirugía capilar.
            </p>
            <p style={{ ...ral, fontSize: 15, color: "rgba(255,255,255,0.65)", lineHeight: 1.9, marginBottom: "2.5rem", fontWeight: 300 }}>
              En Roche Clinic cada paciente recibe una atención personalizada y un plan de tratamiento adaptado a sus necesidades, con la garantía de una formación médica especializada y más de 15 años de experiencia clínica.
            </p>
            <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
              {[["Dermatología médica", "Máster especializado"], ["Trasplante capilar", "FUE & DHI"], ["Medicina estética", "Certificada"]].map(([t, s]) => (
                <div key={t}>
                  <div style={{ ...ral, color: GOLD, fontSize: 13, fontWeight: 600, letterSpacing: 0.5 }}>{t}</div>
                  <div style={{ ...ral, color: TEXT_MUTED, fontSize: 11, letterSpacing: 1, marginTop: 2 }}>{s}</div>
                </div>
              ))}
            </div>
          </AnimatedSection>
          <AnimatedSection>
            <div style={{ position: "relative" }}>
              <div style={{ background: NAVY_LIGHT, padding: "3rem", position: "relative" }}>
                <div style={{ position: "absolute", top: -12, left: -12, width: "100%", height: "100%", border: "1px solid rgba(201,168,76,0.3)", pointerEvents: "none" }} />
                <div style={{ width: 80, height: 80, borderRadius: "50%", background: "rgba(201,168,76,0.15)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "2rem", border: "1px solid rgba(201,168,76,0.3)" }}>
                  <span style={{ ...cor, fontSize: 28, color: GOLD, fontWeight: 500 }}>ER</span>
                </div>
                <div style={{ ...cor, fontSize: 22, color: WHITE, fontWeight: 400, marginBottom: "0.5rem" }}>Dra. Elena Roche Gamón</div>
                <div style={{ ...ral, fontSize: 11, color: GOLD, letterSpacing: 2, textTransform: "uppercase", marginBottom: "2rem" }}>Especialista en Dermatología</div>
                <div style={{ height: 1, background: "rgba(201,168,76,0.2)", marginBottom: "2rem" }} />
                <p style={{ ...cor, fontSize: 16, color: "rgba(255,255,255,0.6)", lineHeight: 1.8, fontStyle: "italic", fontWeight: 300 }}>
                  "Cada paciente es único. Mi misión es escuchar, diagnosticar con precisión y ofrecer el tratamiento más adecuado, ya sea médico o estético."
                </p>
                <div style={{ marginTop: "2rem", display: "flex", gap: 12, flexWrap: "wrap" }}>
                  {["Colegiada CV-12345", "MIR Dermatología", "Formación internacional"].map(tag => (
                    <span key={tag} style={{ ...ral, fontSize: 10, letterSpacing: 1, color: TEXT_MUTED, border: "1px solid rgba(201,168,76,0.2)", padding: "4px 10px" }}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" style={{ background: "#EDEAE6", padding: "7rem 2rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <AnimatedSection>
            <div style={{ textAlign: "center", marginBottom: "4rem" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: "1rem" }}>
                <div style={{ height: 1, width: 40, background: GOLD }} />
                <span style={{ ...ral, fontSize: 11, letterSpacing: 3, color: GOLD, textTransform: "uppercase", fontWeight: 500 }}>Contacto</span>
                <div style={{ height: 1, width: 40, background: GOLD }} />
              </div>
              <h2 style={{ ...cor, fontSize: "clamp(2.2rem, 4vw, 3.5rem)", fontWeight: 300, color: NAVY, lineHeight: 1.2 }}>
                Pide tu <span style={{ fontStyle: "italic" }}>cita</span>
              </h2>
            </div>
          </AnimatedSection>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: "4rem", alignItems: "start" }}>
            <AnimatedSection>
              <div>
                <h3 style={{ ...cor, fontSize: 24, fontWeight: 400, color: NAVY, marginBottom: "2rem" }}>Información de contacto</h3>
                {[["📍", "Dirección", "ADDR:Calle Emili Ferrer 2a bajo, Catarroja (Valencia)"], ["✉️", "Email", "clinicaroche@gmail.com"], ["🕐", "Horario", "Lun y Mié: 9:30–19:30\nMar y Jue: 9:30–14:30"]].map(([icon, label, val]) => (
                  <div key={label} style={{ display: "flex", gap: 16, marginBottom: "1.5rem", alignItems: "flex-start" }}>
                    <span style={{ fontSize: 18 }}>{icon}</span>
                    <div>
                      <div style={{ ...ral, fontSize: 10, letterSpacing: 2, color: GOLD, textTransform: "uppercase", fontWeight: 500, marginBottom: 2 }}>{label}</div>
                      <div style={{ ...ral, fontSize: 14, color: NAVY, fontWeight: 300, whiteSpace: "pre-line" }}>
                        {val.startsWith("ADDR:") ? (() => { const txt = val.slice(5); const m = txt.match(/^(.*?)(\d+)(.*)/); return m ? <>{m[1]}<span style={{ fontSize: 18 }}>{m[2]}</span>{m[3]}</> : txt; })() : val}
                      </div>
                      {val.startsWith("ADDR:") && (
                        <a href="https://www.google.com/maps/place/Cl%C3%ADnica+Roche/@39.407094,-0.404662,17z/data=!3m1!4b1!4m6!3m5!1s0xd604dd4624408bb:0x483c9b462341e84d!8m2!3d39.407094!4d-0.4020817!16s%2Fg%2F1hc0v4bx9" target="_blank" rel="noreferrer"
                          style={{ ...ral, fontSize: 12, color: GOLD, fontWeight: 500, letterSpacing: 1, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 4, marginTop: 6, borderBottom: "1px solid rgba(201,168,76,0.4)" }}>
                          Ver en Google Maps →
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
            <AnimatedSection>
              <div style={{ background: "#E8E5E1", padding: "3rem", borderBottom: "3px solid " + GOLD }}>
                <div style={{ marginBottom: "1.5rem" }}>
                  <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15.05 5A5 5 0 0119 8.95M15.05 1A9 9 0 0123 8.94M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.01 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.13.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0122 16.92z"/>
                  </svg>
                </div>
                <h3 style={{ ...cor, fontSize: 26, fontWeight: 400, color: NAVY, lineHeight: 1.3, marginBottom: "1rem" }}>
                  ¿Quieres pedir <span style={{ fontStyle: "italic" }}>cita?</span>
                </h3>
                <p style={{ ...ral, fontSize: 15, color: "#5A6B80", lineHeight: 1.8, fontWeight: 300, marginBottom: "2rem" }}>
                  Para concertar una cita, llámanos directamente a nuestros teléfonos. Estaremos encantados de atenderte.
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {["647 528 201", "960 914 274"].map(tel => (
                    <a key={tel} href={"tel:" + tel.replace(/ /g, "")}
                      style={{ ...ral, display: "flex", alignItems: "center", gap: 14, padding: "16px 20px", border: "1px solid " + CREAM_DARK, color: NAVY, textDecoration: "none", fontSize: 18, fontWeight: 500, letterSpacing: 1, transition: "border-color 0.2s, color 0.2s" }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = GOLD; e.currentTarget.style.color = GOLD; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = CREAM_DARK; e.currentTarget.style.color = NAVY; }}>
                      <span style={{ color: GOLD, fontSize: 16 }}>→</span>
                      {tel}
                    </a>
                  ))}
                </div>
                <p style={{ ...ral, fontSize: 15, color: TEXT_MUTED, marginTop: "1.5rem", lineHeight: 1.7, fontWeight: 300 }}>
                  Si no podemos atender tu llamada, te contactaremos lo antes posible.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: NAVY, borderTop: "1px solid rgba(201,168,76,0.2)", padding: "2.5rem 2rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", marginBottom: 2 }}>
              <span style={{ ...cor, fontSize: 20, fontWeight: 600, color: WHITE, letterSpacing: 2 }}>Roche</span>
              <span style={{ width: 5, height: 5, borderRadius: "50%", background: GOLD, margin: "0 7px", flexShrink: 0 }} />
              <span style={{ ...cor, fontSize: 20, fontWeight: 600, color: WHITE, letterSpacing: 2 }}>clinic</span>
            </div>
            <div style={{ ...ral, fontSize: 10, letterSpacing: 2, color: TEXT_MUTED, marginTop: 4 }}>© 2025 · Todos los derechos reservados</div>
          </div>
          <div style={{ display: "flex", gap: "2rem" }}>
            {navLinks.map(link => (
              <button key={link} onClick={() => scrollTo(link)}
                style={{ ...ral, background: "none", border: "none", cursor: "pointer", color: TEXT_MUTED, fontSize: 11, letterSpacing: 1, textTransform: "uppercase", transition: "color 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.color = GOLD}
                onMouseLeave={e => e.currentTarget.style.color = TEXT_MUTED}>
                {link}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
