import React,{useState,useEffect,useMemo} from "react";
import {createRoot} from "react-dom/client";
import htm from "htm";
import "./styles.css";
const html=htm.bind(React.createElement);
const LKR=n=>"Rs. "+n.toLocaleString("en-LK");
const CATS=[["fv","Fruits & Vegetables","🥬"],["mf","Meat & Fish","🐟"],["dy","Dairy & Eggs","🥛"],["bk","Bakery","🍞"],["rg","Rice & Grains","🌾"],["bv","Beverages","🍵"],["sn","Snacks","🍪"],["sp","Spices & Cooking","🌶️"],["hh","Household","🧴"],["bb","Baby & Care","🍼"]];
const PRODUCT_PHOTOS=["red-onion.jpg","carrots.jpg","bananas.jpg","king-coconut.jpg","papaya.jpg","tomatoes.jpg","sprats.jpg","chicken.jpg","tuna.jpg","milk.jpg","eggs.jpg","curd.jpg","cheddar.jpg","bread.jpg","cake.jpg","rice.jpg","lentils.jpg","millet-flour.jpg","ceylon-tea.jpg","orange-juice.jpg","ginger-beer.jpg","mixture-snack.jpg","biscuits.jpg","curry-powder.jpg","coconut-oil.jpg","cinnamon.jpg","dish-wash.jpg","laundry.jpg","diapers.jpg","herbal-soap.jpg"];
const P=[
[1,"Red Onion (Big)","fv",420,480,"1 kg","🧅",4.5],[2,"Fresh Carrots","fv",360,0,"500 g","🥕",4.4],[3,"Bananas (Seeni)","fv",290,350,"1 kg","🍌",4.7],[4,"King Coconut","fv",120,0,"each","🥥",4.8],[5,"Papaya (Red Lady)","fv",340,0,"1 kg","🍈",4.3],[6,"Fresh Tomatoes","fv",380,0,"500 g","🍅",4.2],
[7,"Sprats (Halmasso)","mf",890,950,"250 g","🐟",4.5],[8,"Chicken Curry Cut","mf",1290,1390,"1 kg","🍗",4.6],[9,"Tuna Steak (Balaya)","mf",1850,0,"500 g","🐠",4.4],
[10,"Fresh Milk","dy",480,0,"1 L","🥛",4.6],[11,"Farm Eggs","dy",760,820,"10 pack","🥚",4.7],[12,"Curd (Buffalo)","dy",360,0,"Pot","🍯",4.9],[13,"Cheddar Cheese","dy",1250,0,"200 g","🧀",4.3],
[14,"Sandwich Bread","bk",190,0,"450 g","🍞",4.2],[15,"Butter Cake Slice","bk",150,180,"each","🍰",4.1],
[16,"Samba Rice","rg",295,330,"1 kg","🍚",4.6],[17,"Red Dhal","rg",410,0,"500 g","🫘",4.4],[18,"Kurakkan Flour","rg",260,0,"500 g","🌾",4.2],
[19,"Ceylon Black Tea","bv",650,720,"200 g","🍵",4.9],[20,"Orange Juice","bv",430,0,"1 L","🧃",4.1],[21,"Ginger Beer","bv",220,0,"500 ml","🥤",4.3],
[22,"Mixture Snack","sn",240,0,"150 g","🥨",4.2],[23,"Chocolate Biscuits","sn",210,250,"200 g","🍪",4.5],
[24,"Roasted Curry Powder","sp",320,0,"100 g","🌶️",4.8],[25,"Coconut Oil","sp",980,1090,"750 ml","🫒",4.6],[26,"Cinnamon Sticks","sp",540,0,"50 g","🪵",4.9],
[27,"Dish Wash Liquid","hh",390,0,"500 ml","🧴",4.2],[28,"Laundry Powder","hh",880,950,"1 kg","🧺",4.3],
[29,"Baby Diapers (M)","bb",2450,2690,"40 pack","🍼",4.5],[30,"Herbal Soap","bb",180,0,"100 g","🧼",4.4]
].map(a=>({id:a[0],name:a[1],cat:a[2],price:a[3],old:a[4],unit:a[5],e:a[6],rate:a[7],img:"/products/"+PRODUCT_PHOTOS[a[0]-1]}));
const SLIDES=[["Fresh from the farm to your door","Vegetables and fruit picked this morning. Delivered in 2 hours.","linear-gradient(120deg,#14532d,#1f7a45)","🥭"],["Tea time, Ceylon style","Up to 25% off single-estate teas and spices.","linear-gradient(120deg,#8a3b12,#c8561f)","🍵"],["Free delivery over Rs. 5,000","Stock up the pantry and skip the delivery fee.","linear-gradient(120deg,#17405e,#2272a3)","🛒"]];
const SLOTS=["Today 4 PM – 6 PM","Today 7 PM – 9 PM","Tomorrow 8 AM – 10 AM","Tomorrow 12 PM – 2 PM"];
const safe=(f,d)=>{try{return f()}catch(e){return d}};

function Stars({r}){return html`<span class="stars" aria-label=${r+" out of 5"}>${"★".repeat(Math.round(r))}${"☆".repeat(5-Math.round(r))} <span class="unit">${r}</span></span>`}

function Qty({q,set}){return html`<div class="qty"><button aria-label="Decrease" onClick=${()=>set(q-1)}>−</button><b>${q}</b><button aria-label="Increase" onClick=${()=>set(q+1)}>+</button></div>`}

function ProductPhoto({p,className="pic",onClick}){
  const [failed,setFailed]=useState(false);
  return html`<div className=${className} role="img" aria-label=${p.name} onClick=${onClick}>
    ${failed?html`<span aria-hidden="true">${p.e}</span>`:html`<img src=${p.img} alt="" loading="lazy" decoding="async" onError=${()=>setFailed(true)}/>`}
  </div>`;
}

function Card({p,cart,setQ,wish,tw,open}){
  const q=cart[p.id]||0,off=p.old?Math.round((1-p.price/p.old)*100):0;
  return html`<article class="card" itemScope itemType="https://schema.org/Product">
    ${off?html`<span class="off">-${off}% OFF</span>`:null}
    <button class="heart" aria-label="Save to wishlist" onClick=${()=>tw(p.id)}>${wish[p.id]?"❤️":"🤍"}</button>
    <${ProductPhoto} p=${p} onClick=${()=>open(p)}/>
    <h3 itemProp="name">${p.name}</h3>
    <div class="unit">${p.unit}</div><${Stars} r=${p.rate}/>
    <div class="price" itemProp="offers" itemScope itemType="https://schema.org/Offer">${LKR(p.price)}${p.old?html`<s>${LKR(p.old)}</s>`:null}</div>
    ${q?html`<${Qty} q=${q} set=${n=>setQ(p.id,n)}/>`:html`<button class="add" onClick=${()=>setQ(p.id,1)}>Add to cart</button>`}
  </article>`}

function Countdown(){
  const [s,setS]=useState(5*3600+23*60+9);
  useEffect(()=>{const t=setInterval(()=>setS(x=>x>0?x-1:86399),1000);return()=>clearInterval(t)},[]);
  const f=n=>String(n).padStart(2,"0");
  return html`<div class="cd" aria-label="Time left"><span>${f(Math.floor(s/3600))}h</span><span>${f(Math.floor(s%3600/60))}m</span><span>${f(s%60)}s</span></div>`}

function Checkout({lines,tot,onDone,back,customer}){
  const [f,setF]=useState(()=>({name:customer.name||"",phone:"",addr:"",city:"Colombo",slot:SLOTS[0],pay:"cod"}));
  const [er,setEr]=useState({});
  const set=k=>e=>setF({...f,[k]:e.target.value});
  const go=()=>{const e={};
    if(f.name.trim().length<2)e.name="Enter your full name";
    if(!/^(0|\+94)?7\d{8}$/.test(f.phone.replace(/\s/g,"")))e.phone="Enter a valid mobile number, e.g. 0771234567";
    if(f.addr.trim().length<6)e.addr="Enter your delivery address";
    setEr(e);if(!Object.keys(e).length)onDone(f)};
  const fld=(k,l,t="text")=>html`<label class="f">${l}<input type=${t} value=${f[k]} onChange=${set(k)} class=${er[k]?"bad":""}/>${er[k]?html`<span class="err">${er[k]}</span>`:null}</label>`;
  return html`<main class="wrap"><button onClick=${back} style=${{marginTop:"16px",color:"var(--g)",fontWeight:700}}>‹ Continue shopping</button>
  <h1 style=${{marginTop:"8px"}}>Checkout</h1><p class="auth-signed">Signed in as <b>${customer.email}</b></p>
  <div class="ck"><div>
    <div class="box"><h3>Delivery details</h3>${fld("name","Full name")}${fld("phone","Mobile number","tel")}${fld("addr","Address")}
      <label class="f">City<select value=${f.city} onChange=${set("city")}>${["Colombo","Kandy","Galle","Jaffna","Kilinochchi","Negombo","Kurunegala"].map(c=>html`<option key=${c}>${c}</option>`)}</select></label>
      <label class="f">Delivery slot<select value=${f.slot} onChange=${set("slot")}>${SLOTS.map(c=>html`<option key=${c}>${c}</option>`)}</select></label></div>
    <div class="box" style=${{marginTop:"14px"}}><h3>Payment</h3><div class="pay">
      ${[["cod","💵 Cash on delivery"],["card","💳 Credit / debit card"],["bank","🏦 Bank transfer"]].map(([v,l])=>html`<label key=${v}><input type="radio" name="pay" checked=${f.pay===v} onChange=${()=>setF({...f,pay:v})}/>${l}</label>`)}
    </div></div></div>
  <aside class="box" style=${{alignSelf:"start"}}><h3>Order summary</h3>
    ${lines.map(({p,q})=>html`<div class="sum" key=${p.id}><span>${q} × ${p.name}</span><span>${LKR(p.price*q)}</span></div>`)}
    <hr style=${{border:0,borderTop:"1px solid var(--line)"}}/>
    <div class="sum"><span>Subtotal</span><span>${LKR(tot.sub)}</span></div>
    ${tot.disc?html`<div class="sum"><span>Discount</span><span>− ${LKR(tot.disc)}</span></div>`:null}
    <div class="sum"><span>Delivery</span><span>${tot.fee?LKR(tot.fee):"Free"}</span></div>
    <div class="sum" style=${{fontSize:"20px",fontWeight:700,margin:"8px 0 12px"}}><span>Total</span><span>${LKR(tot.total)}</span></div>
    <button class="btn g w" onClick=${go}>Place order</button></aside></div></main>`}

function Auth({onSuccess,onBack}){
  const [mode,setMode]=useState("login"),[name,setName]=useState(""),[email,setEmail]=useState(""),[password,setPassword]=useState(""),[confirm,setConfirm]=useState(""),[error,setError]=useState("");
  const signup=mode==="signup";
  const submit=e=>{
    e.preventDefault();
    const cleanEmail=email.trim().toLowerCase();
    if(signup&&name.trim().length<2){setError("Enter your full name.");return}
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)){setError("Enter a valid email address.");return}
    if(password.length<8){setError("Use a password with at least 8 characters.");return}
    if(signup&&password!==confirm){setError("Your passwords do not match.");return}
    const displayName=signup?name.trim():cleanEmail.split("@")[0].replace(/[._-]+/g," ");
    onSuccess({name:displayName,email:cleanEmail});
  };
  const changeMode=next=>{setMode(next);setError("")};
  return html`<main class="wrap auth-wrap">
    <button class="auth-back" onClick=${onBack}>‹ Return to cart</button>
    <section class="auth-panel">
      <aside class="auth-story"><span class="auth-basket">🧺</span><p class="auth-eyebrow">CEYLON BASKET</p><h2>Good food, delivered with care.</h2><p>Sign in to continue your order and get your groceries delivered fresh.</p><ul><li>Fresh picks from local suppliers</li><li>Convenient delivery slots</li><li>Fast, simple checkout</li></ul></aside>
      <div class="auth-content"><p class="auth-kicker">${signup?"NEW TO CEYLON BASKET?":"WELCOME BACK"}</p><h1>${signup?"Create your account":"Sign in to continue"}</h1><p class="auth-intro">Your cart is saved while you sign in.</p>
        <div class="auth-tabs" role="tablist" aria-label="Account options"><button type="button" role="tab" aria-selected=${!signup} className=${!signup?"active":""} onClick=${()=>changeMode("login")}>Sign in</button><button type="button" role="tab" aria-selected=${signup} className=${signup?"active":""} onClick=${()=>changeMode("signup")}>Create account</button></div>
        <form class="auth-form" onSubmit=${submit}>
          ${signup?html`<label class="f">Full name<input type="text" value=${name} onChange=${e=>setName(e.target.value)} autoComplete="name" required/></label>`:null}
          <label class="f">Email address<input type="email" value=${email} onChange=${e=>setEmail(e.target.value)} autoComplete=${signup?"email":"username"} required/></label>
          <label class="f">Password<input type="password" value=${password} onChange=${e=>setPassword(e.target.value)} autoComplete=${signup?"new-password":"current-password"} minLength=${8} required/></label>
          ${signup?html`<label class="f">Confirm password<input type="password" value=${confirm} onChange=${e=>setConfirm(e.target.value)} autoComplete="new-password" minLength=${8} required/></label>`:null}
          ${error?html`<p class="auth-error" role="alert">${error}</p>`:null}
          <button class="btn g w auth-submit" type="submit">${signup?"Create account and continue":"Sign in and continue"}</button>
        </form>
        <p class="auth-demo"><b>Demo mode:</b> any valid email and 8+ character password will continue. Credentials are not verified, sent to a server, or saved. Do not use a real password.</p>
      </div>
    </section>
  </main>`;
}

function App(){
  const [cat,setCat]=useState("all"),[q,setQ0]=useState(""),[sort,setSort]=useState("pop"),[max,setMax]=useState(3000),[onlyDeal,setOD]=useState(false);
  const [cart,setCart]=useState(()=>safe(()=>JSON.parse(localStorage.getItem("cb-cart")||"{}"),{}));
  const [wish,setWish]=useState({}),[drawer,setDrawer]=useState(false),[view,setView]=useState("shop"),[quick,setQuick]=useState(null);
  const [promo,setPromo]=useState(""),[code,setCode]=useState(""),[toast,setToast]=useState(""),[sl,setSl]=useState(0),[fo,setFo]=useState(false),[sg,setSg]=useState(false),[order,setOrder]=useState(null),[dark,setDark]=useState(null),[session,setSession]=useState(null);
  const isDark=dark==="dark"||(dark===null&&window.matchMedia("(prefers-color-scheme: dark)").matches);
  useEffect(()=>{safe(()=>localStorage.setItem("cb-cart",JSON.stringify(cart)))},[cart]);
  useEffect(()=>{const t=setInterval(()=>setSl(s=>(s+1)%SLIDES.length),5000);return()=>clearInterval(t)},[]);
  useEffect(()=>{if(dark)document.documentElement.dataset.theme=dark},[dark]);
  useEffect(()=>{const u=new URLSearchParams(location.search).get("q");if(u)setQ0(u)},[]);
  const say=m=>{setToast(m);setTimeout(()=>setToast(""),1800)};
  const setQty=(id,n)=>setCart(c=>{const x={...c};if(n<=0)delete x[id];else x[id]=Math.min(n,20);return x});
  const tw=id=>setWish(w=>({...w,[id]:!w[id]}));
  const lines=useMemo(()=>Object.keys(cart).map(id=>({p:P.find(x=>x.id==id),q:cart[id]})),[cart]);
  const count=lines.reduce((a,l)=>a+l.q,0);
  const sub=lines.reduce((a,l)=>a+l.p.price*l.q,0);
  const disc=code==="CEYLON10"?Math.round(sub*.1):0;
  const fee=sub-disc>=5000||!sub?0:350;
  const tot={sub,disc,fee,total:sub-disc+fee};
  const list=useMemo(()=>{let l=P.filter(p=>(cat==="all"||p.cat===cat)&&p.price<=max&&(!onlyDeal||p.old)&&p.name.toLowerCase().includes(q.toLowerCase()));
    if(sort==="lo")l=[...l].sort((a,b)=>a.price-b.price);if(sort==="hi")l=[...l].sort((a,b)=>b.price-a.price);if(sort==="rate")l=[...l].sort((a,b)=>b.rate-a.rate);return l},[cat,q,sort,max,onlyDeal]);
  const sugs=q.length>0?P.filter(p=>p.name.toLowerCase().includes(q.toLowerCase())).slice(0,5):[];
  const cp={cart,setQ:setQty,wish,tw,open:setQuick};
  const applyPromo=()=>{if(promo.trim().toUpperCase()==="CEYLON10"){setCode("CEYLON10");say("10% discount applied")}else say("Promo code not valid. Try CEYLON10.")};
  const go=c=>{setCat(c);setView("shop");setTimeout(()=>document.getElementById("shop")&&document.getElementById("shop").scrollIntoView({behavior:"smooth"}),50)};
  const ck=f=>{if(!session){setView("auth");return}setOrder({no:"CB"+Math.floor(100000+Math.random()*899999),f,total:tot.total});setCart({});setView("done");setDrawer(false);window.scrollTo(0,0)};
  const backToCart=()=>{setView("shop");setDrawer(true);window.scrollTo(0,0)};

  const header=html`<div className="top"><div className="wrap"><span className="top-delivery"><span aria-hidden="true">📍</span><span>Delivering to</span><button className="top-location" onClick=${()=>say("Delivery area selection coming soon")}>Colombo 03 <span aria-hidden="true">⌄</span></button></span><span className="hide-s">Hotline 011 200 0000 · Free delivery over Rs. 5,000</span><button className="top-theme" aria-label=${isDark?"Switch to light mode":"Switch to dark mode"} title=${isDark?"Switch to light mode":"Switch to dark mode"} onClick=${()=>setDark(isDark?"light":"dark")}>${isDark?"☀":"☾"}</button></div></div>
  <header class="main"><div class="wrap row">
    <a class="brand" href="/" onClick=${e=>{e.preventDefault();setView("shop");setCat("all");setQ0("")}} style=${{textDecoration:"none"}}><span>🧺</span><span>Ceylon Basket<small>Fresh. Local. Delivered.</small></span></a>
    <div class="search" role="search"><input type="search" aria-label="Search products" placeholder="Search rice, milk, tea…" value=${q} onChange=${()=>{}} onInput=${e=>{setQ0(e.target.value);setSg(true);setView("shop")}} onBlur=${()=>setTimeout(()=>setSg(false),150)}/>
      ${sg&&sugs.length?html`<div class="sug">${sugs.map(s=>html`<button key=${s.id} onClick=${()=>{setQ0(s.name);setSg(false)}}>${s.e} ${s.name}</button>`)}</div>`:null}</div>
    ${session?html`<button class="ic" aria-label=${"Sign out "+session.email} title="Sign out" onClick=${()=>{setSession(null);if(view==="checkout")setView("auth");say("Signed out")}}>👤</button>`:null}
    <button class="ic" aria-label="Wishlist" onClick=${()=>say(Object.values(wish).filter(Boolean).length+" saved items")}>❤️</button>
    <button class="ic" aria-label=${"Cart, "+count+" items"} onClick=${()=>setDrawer(true)}>🛒${count?html`<span class="badge">${count}</span>`:null}</button>
  </div>
  <nav class="cats" aria-label="Categories"><div class="wrap"><button class=${"chip "+(cat==="all"?"on":"")} onClick=${()=>go("all")}>All</button>${CATS.map(c=>html`<button key=${c[0]} class=${"chip "+(cat===c[0]?"on":"")} onClick=${()=>go(c[0])}>${c[2]} ${c[1]}</button>`)}</div></nav></header>`;

  let body;
  if(view==="auth"||view==="checkout"&&!session)body=html`<${Auth} onSuccess=${user=>{setSession(user);setView("checkout");window.scrollTo(0,0)}} onBack=${backToCart}/>`;
  else if(view==="checkout")body=html`<${Checkout} lines=${lines} tot=${tot} customer=${session} back=${backToCart} onDone=${ck}/>`;
  else if(view==="done")body=html`<main class="wrap done"><div class="e">🎉</div><h1>Thank you, ${order.f.name.split(" ")[0]}!</h1><p>Order <b>${order.no}</b> is confirmed. We will deliver to ${order.f.addr}, ${order.f.city} during <b>${order.f.slot}</b>.</p><p>Total to pay: <b>${LKR(order.total)}</b> (${order.f.pay==="cod"?"cash on delivery":order.f.pay==="card"?"card":"bank transfer"})</p><button class="btn g" onClick=${()=>setView("shop")}>Keep shopping</button></main>`;
  else{const s=SLIDES[sl];body=html`<main class="wrap">
    ${!q&&cat==="all"?html`<section class="hero" aria-label="Offers"><div class="slide" style=${{background:s[2]}}><h1>${s[0]}</h1><p>${s[1]}</p><button class="btn" onClick=${()=>document.getElementById("shop").scrollIntoView({behavior:"smooth"})}>Shop now</button><span class="big" aria-hidden="true">${s[3]}</span><div class="dots">${SLIDES.map((_,i)=>html`<i key=${i} class=${i===sl?"on":""} onClick=${()=>setSl(i)}/>`)}</div></div>
      <div class="side"><div class="promo"><b>Use code CEYLON10</b><span>10% off your first order</span></div><div class="promo" style=${{background:"#fdf1c7",color:"#3a2e00"}}><b>Fresh Fridays</b><span>Fish and vegetables at market price</span></div></div></section>
      <section class="trust"><div><span>🚚</span>2-hour express delivery</div><div><span>🌿</span>Fresh quality guarantee</div><div><span>🔒</span>Secure payments</div><div><span>↩️</span>Easy returns</div></section>
      <h2 class="sec">Shop by category</h2><div class="tiles">${CATS.map(c=>html`<button class="tile" key=${c[0]} onClick=${()=>go(c[0])}><span>${c[2]}</span>${c[1]}</button>`)}</div>
      <div class="deal"><div><b>Flash deals</b><div>Prices drop for a limited time</div></div><${Countdown}/><button class="btn" onClick=${()=>{setOD(true);document.getElementById("shop").scrollIntoView({behavior:"smooth"})}}>View deals</button></div>`:null}
    <h2 class="sec" id="shop">${q?"Results for “"+q+"”":cat==="all"?"All products":CATS.find(c=>c[0]===cat)[1]}<small>${list.length} items</small></h2>
    <div class="layout"><aside class=${"filters "+(fo?"open":"")} aria-label="Filters"><h3>Price up to ${LKR(max)}</h3><input type="range" min="100" max="3000" step="50" value=${max} onInput=${e=>setMax(+e.target.value)} aria-label="Maximum price"/>
      <h3 style=${{marginTop:"14px"}}>Offers</h3><label><input type="checkbox" checked=${onlyDeal} onChange=${e=>setOD(e.target.checked)}/>On sale only</label>
      <h3 style=${{marginTop:"14px"}}>Category</h3>${[["all","All"],...CATS.map(c=>[c[0],c[1]])].map(c=>html`<label key=${c[0]}><input type="radio" name="cat" checked=${cat===c[0]} onChange=${()=>setCat(c[0])}/>${c[1]}</label>`)}</aside>
    <section><div class="bar"><button class="chip fbtn" onClick=${()=>setFo(!fo)}>Filters</button><label>Sort by <select value=${sort} onChange=${e=>setSort(e.target.value)}><option value="pop">Popular</option><option value="lo">Price: low to high</option><option value="hi">Price: high to low</option><option value="rate">Top rated</option></select></label></div>
      ${list.length?html`<div class="grid">${list.map(p=>html`<${Card} key=${p.id} p=${p} ...${cp}/>`)}</div>`:html`<div class="box">No products match. Clear a filter or search for something else.</div>`}</section></div>
    <section class="news"><div><h2>Get weekly offers</h2><span>Join 20,000 shoppers. No spam.</span></div><div style=${{display:"flex",gap:"8px",flexWrap:"wrap"}}><input type="email" aria-label="Email address" placeholder="you@example.com"/><button class="btn" onClick=${()=>say("Subscribed. Thank you!")}>Subscribe</button></div></section></main>`}

  return html`<div>${header}${body}
  <footer><div class="wrap cols"><div><h4>Ceylon Basket</h4><p>Sri Lanka’s fresh online supermarket. Local farmers, trusted brands, delivered to your door.</p><p>No 19/2 Pagoda Rd, Nugegoda<br/>hello@ceylonbasket.lk</p></div>
  <div><h4>Shop</h4>${CATS.slice(0,4).map(c=>html`<a href="#shop" key=${c[0]} onClick=${()=>go(c[0])}>${c[1]}</a>`)}</div><div><h4>Help</h4><a href="#">Delivery areas</a><a href="#">Returns policy</a><a href="#">FAQs</a><a href="#">Contact us</a></div><div><h4>Pay with</h4><a>Visa · Mastercard</a><a>Cash on delivery</a><a>Bank transfer</a></div></div>
  <div class="wrap" style=${{marginTop:"18px",opacity:.7}}>© 2026 Ceylon Basket (Pvt) Ltd. All rights reserved.</div></footer>
  ${drawer?html`<div class="ov" onClick=${()=>setDrawer(false)}><aside class="drawer" role="dialog" aria-label="Shopping cart" onClick=${e=>e.stopPropagation()}>
    <div class="dh"><h2>Your cart (${count})</h2><button class="ic" aria-label="Close cart" onClick=${()=>setDrawer(false)}>✕</button></div>
    <div class="db">${lines.length?lines.map(({p,q})=>html`<div class="li" key=${p.id}><${ProductPhoto} p=${p} className="cart-photo"/><div><b>${p.name}</b><div class="unit">${LKR(p.price)} · ${p.unit}</div></div><div><${Qty} q=${q} set=${n=>setQty(p.id,n)}/></div></div>`):html`<p>Your cart is empty. Add fresh groceries to get started.</p>`}</div>
    ${lines.length?html`<div class="df">
      ${sub-disc<5000?html`<div class="unit">Add ${LKR(5000-sub+disc)} more for free delivery</div>`:html`<div class="unit">🎉 You get free delivery</div>`}
      <div style=${{display:"flex",gap:"6px"}}><input class="f" style=${{flex:1,padding:"9px 12px",border:"1px solid var(--line)",borderRadius:"10px",background:"var(--bg)"}} placeholder="Promo code" aria-label="Promo code" value=${promo} onInput=${e=>setPromo(e.target.value)}/><button class="chip" onClick=${applyPromo}>Apply</button></div>
      <div class="sum"><span>Subtotal</span><span>${LKR(sub)}</span></div>${disc?html`<div class="sum"><span>Discount</span><span>− ${LKR(disc)}</span></div>`:null}
      <div class="sum"><span>Delivery</span><span>${fee?LKR(fee):"Free"}</span></div><div class="sum" style=${{fontWeight:700,fontSize:"18px"}}><span>Total</span><span>${LKR(tot.total)}</span></div>
      <button class="btn g w" onClick=${()=>{setDrawer(false);setView(session?"checkout":"auth");window.scrollTo(0,0)}}>${session?"Continue to checkout":"Sign in to checkout"}</button></div>`:null}</aside></div>`:null}
  ${quick?html`<div class="ov c" onClick=${()=>setQuick(null)}><div class="modal" role="dialog" aria-label=${quick.name} onClick=${e=>e.stopPropagation()}><${ProductPhoto} p=${quick}/><div style=${{display:"grid",gap:"8px",alignContent:"start"}}><h2>${quick.name}</h2><${Stars} r=${quick.rate}/><div class="price">${LKR(quick.price)}${quick.old?html`<s>${LKR(quick.old)}</s>`:null}</div><div class="unit">Pack size: ${quick.unit}</div><p>Sourced fresh from trusted Sri Lankan suppliers and packed on the day of delivery. Free replacement if you are not satisfied.</p>
    ${cart[quick.id]?html`<${Qty} q=${cart[quick.id]} set=${n=>setQty(quick.id,n)}/>`:html`<button class="btn g" onClick=${()=>{setQty(quick.id,1);say("Added to cart")}}>Add to cart</button>`}<button class="chip" onClick=${()=>setQuick(null)}>Close</button></div></div></div>`:null}
  ${toast?html`<div class="toast" role="status">${toast}</div>`:null}</div>`}
createRoot(document.getElementById("root")).render(html`<${App}/>`);
