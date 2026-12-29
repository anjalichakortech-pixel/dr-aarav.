const {useState,useEffect,useRef}=React,{motion,AnimatePresence,useScroll,useInView,animate,MotionConfig}=Motion,h=htm.bind(React.createElement);
// Stock photo from Unsplash (Usman Yousaf). To use your own, set e.g. "doctor.jpg".
const PHOTO="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&crop=faces&w=800&h=900&q=80";
const NAV=[["about","About"],["specialties","Specialties"],["experience","Experience"],["services","Services"],["journey","Journey"],["testimonials","Stories"],["contact","Contact"]];
const tilt={onMouseMove:e=>{const r=e.currentTarget.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;e.currentTarget.style.transform=`perspective(800px) rotateX(${-y*10}deg) rotateY(${x*10}deg) translateY(-6px)`},onMouseLeave:e=>e.currentTarget.style.transform=""};
const R=({children,d=0,c=""})=>h`<${motion.div} className=${c} initial=${{opacity:0,y:40,rotateX:8}} whileInView=${{opacity:1,y:0,rotateX:0}} viewport=${{once:true,amount:.15}} transition=${{duration:.7,delay:d}}>${children}<//>`;
const Sec=({id,title,alt,children})=>h`<section id=${id} className="px-5 py-20 md:py-28" style=${{background:alt?"var(--alt)":"var(--bg)"}}><div className="max-w-6xl mx-auto"><${R}><h2>${title}</h2><//>${children}</div></section>`;
const Cards=({items,cols})=>h`<div className=${"grid gap-5 sm:grid-cols-2 "+cols}>${items.map(([i,t,d],n)=>h`<${R} key=${t} d=${n%3*.1} c="h-full"><article className="glass tilt rounded-3xl p-7 h-full" ...${tilt}><div className="text-4xl mb-5" aria-hidden="true">${i}</div><h3 className="text-xl mb-2">${t}</h3><p className="mute">${d}</p><a href="#contact" className="teal font-bold inline-block mt-4">Book a visit</a></article><//>`)}</div>`;

function Count({to,s,label}){const ref=useRef(),seen=useInView(ref,{once:true}),[v,set]=useState(0);useEffect(()=>{if(seen){const a=animate(0,to,{duration:2,onUpdate:x=>set(Math.round(x))});return()=>a.stop()}},[seen]);return h`<div ref=${ref} className="glass rounded-3xl p-6"><div className="serif teal text-4xl md:text-5xl">${v.toLocaleString("en-IN")}${s}</div><div className="mute">${label}</div></div>`}

function Portrait(){const [bad,setBad]=useState(false);return h`<div className="relative mx-auto w-full max-w-md aspect-square" style=${{perspective:900}}>
<div className="ring inset-0"></div><div className="ring inset-8" style=${{animationDirection:"reverse"}}></div>
<div className="tilt absolute inset-10 rounded-t-full rounded-b-3xl overflow-hidden border border-white/20" style=${{background:"linear-gradient(160deg,#8fd3ff,#12b5a5)"}} ...${tilt}>
${PHOTO&&!bad?h`<img src=${PHOTO} onError=${()=>setBad(true)} alt="Doctor in a white coat (stock photo)" className="w-full h-full object-cover object-top"/>`:h`<svg viewBox="0 0 300 340" className="w-full h-full" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Illustrated portrait of Dr. Aarav Mehta">
<path d="M30 340C35 250 80 225 150 220c70 5 115 30 120 120z" fill="#fff"/><path d="M118 222l32 75 32-75z" fill="#0d2b52"/><path d="M128 180h44v48l-22 20-22-20z" fill="#b97a56"/>
<ellipse cx="150" cy="137" rx="54" ry="66" fill="#c98b65"/><path d="M95 135C82 70 125 52 165 60c35 3 52 30 40 78-8-28-15-38-25-46-25 18-58 18-73 12-7 8-10 18-12 31z" fill="#111c2e"/>
<g stroke="#071a33" strokeWidth="3" fill="none"><rect x="111" y="128" width="32" height="22" rx="9"/><rect x="157" y="128" width="32" height="22" rx="9"/><path d="M143 136h14M132 172q18 13 36 0"/><path d="M118 224c-25 40-15 80 10 82M182 224c20 30 20 52 12 65"/></g>
<circle cx="132" cy="306" r="10" fill="#12b5a5"/><circle cx="194" cy="296" r="9" fill="#071a33"/></svg>`}</div>
<div className="glass absolute bottom-4 left-0 rounded-2xl px-5 py-3"><b>18+ years</b><div className="text-sm opacity-80">in clinical practice</div></div></div>`}

function Hero(){const words=["your heart","your health","your family"],[i,set]=useState(0);useEffect(()=>{const t=setInterval(()=>set(n=>(n+1)%3),2600);return()=>clearInterval(t)},[]);
return h`<header id="home" className="hero relative overflow-hidden px-5 pt-28 pb-20">
${["✚","♥","⬡","✚","⚕","⬡"].map((s,n)=>h`<span key=${n} aria-hidden="true" className="float" style=${{left:(n*17+4)+"%",top:(n*29%78+10)+"%",fontSize:22+n%3*16,animationDelay:-n+"s"}}>${s}</span>`)}
<div className="relative max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
<${motion.div} initial=${{opacity:0,x:-40}} animate=${{opacity:1,x:0}} transition=${{delay:1.6,duration:.8}}>
<p className="text-xl mb-3" style=${{color:"#8fd3ff"}}>Hello, I’m Dr. Aarav Mehta</p>
<h1 className="mb-6" style=${{fontSize:"clamp(2.5rem,6vw,4.4rem)"}}>Dedicated to Healing. Committed to Excellence.</h1>
<p className="max-w-lg opacity-85 mb-3">Senior consultant in cardiology and internal medicine, giving patients clear answers and unhurried care.</p>
<p className="mb-8 h-7">Looking after <${AnimatePresence} mode="wait"><${motion.b} key=${i} className="inline-block" style=${{color:"#3fd6c4"}} initial=${{opacity:0,y:12}} animate=${{opacity:1,y:0}} exit=${{opacity:0,y:-12}}>${words[i]}<//><//></p>
<div className="flex flex-wrap gap-4"><a className="btn pri" href="#contact">Book Appointment</a><a className="btn sec" href="#about">Explore My Profile</a></div><//>
<${Portrait}/></div>
<svg viewBox="0 0 1200 100" preserveAspectRatio="none" className="absolute bottom-0 left-0 w-full h-20" aria-hidden="true"><path className="ecg" d="M0 60H300l20-10 20 10h40l15 25 25-75 25 90 18-40h80l25-18 25 18H900l15 25 25-75 25 90 18-40h220" fill="none" stroke="#3fd6c4" strokeWidth="2"/></svg></header>`}

const QUOTES=[["Priya S.","He explained my heart condition with a simple drawing. For the first time I wasn’t afraid."],["Rohan K.","The preventive plan was realistic. My blood pressure has been steady at every review since."],["Meera D.","My father felt listened to. Nobody rushed him, and every question got an answer."],["Imran A.","Clear, honest and kind. He told me which tests I did not need."]];
function Stories(){const [i,set]=useState(0),[hold,setHold]=useState(false);useEffect(()=>{if(hold)return;const t=setInterval(()=>set(n=>(n+1)%4),5000);return()=>clearInterval(t)},[i,hold]);
return h`<div className="max-w-3xl mx-auto text-center" onMouseEnter=${()=>setHold(true)} onMouseLeave=${()=>setHold(false)}><${AnimatePresence} mode="wait"><${motion.figure} key=${i} className="glass rounded-3xl p-8 md:p-12 min-h-[18rem]" initial=${{opacity:0,x:60,rotateY:12}} animate=${{opacity:1,x:0,rotateY:0}} exit=${{opacity:0,x:-60,rotateY:-12}}><div className="text-2xl" style=${{color:"#f5b740"}} aria-label="5 out of 5 stars">★★★★★</div><blockquote className="serif text-2xl md:text-3xl my-5">“${QUOTES[i][1]}”</blockquote><figcaption className="mute">${QUOTES[i][0]}, sample testimonial</figcaption><//><//>
<div className="flex justify-center gap-3 mt-6">${QUOTES.map((q,n)=>h`<button key=${n} aria-label=${"Show testimonial "+(n+1)} onClick=${()=>set(n)} className="h-3 rounded-full transition-all" style=${{width:n===i?36:12,background:n===i?"var(--teal)":"var(--line)"}}></button>`)}</div></div>`}

function Booking(){const [done,set]=useState(null),today=new Date().toLocaleDateString("en-CA");
if(done)return h`<div className="glass rounded-3xl p-8" role="status"><h3 className="text-2xl mb-3">Request preview ready</h3><p>${done.name}, you chose ${done.service} on ${done.date}.</p><p className="mute my-3">This is a demo site, so nothing was sent or booked.</p><button className="btn pri" onClick=${()=>set(null)}>Make another request</button></div>`;
return h`<form className="glass rounded-3xl p-6 md:p-8 grid sm:grid-cols-2 gap-4" onSubmit=${e=>{e.preventDefault();set(Object.fromEntries(new FormData(e.target)))}}>
<label>Full name<input name="name" required/></label><label>Phone<input name="phone" type="tel" required pattern="[0-9+ \\-]{8,16}" title="8 to 16 digits"/></label>
<label>Email<input name="email" type="email" required/></label><label>Preferred date<input name="date" type="date" min=${today} required/></label>
<label className="sm:col-span-2">Service<select name="service">${["Cardiology consultation","General medicine","Preventive health check","Second opinion"].map(o=>h`<option key=${o}>${o}</option>`)}</select></label>
<label className="sm:col-span-2">Reason for visit<textarea name="note" rows="3"></textarea></label>
<button className="btn pri sm:col-span-2">Book Appointment</button></form>`}

function App(){const [load,setLoad]=useState(true),[open,setOpen]=useState(false),{scrollYProgress}=useScroll();useEffect(()=>{const t=setTimeout(()=>setLoad(false),1500);return()=>clearTimeout(t)},[]);
const links=NAV.map(([id,t])=>h`<a key=${id} href=${"#"+id} onClick=${()=>setOpen(false)} className="hover:text-teal-300 py-2">${t}</a>`);
return h`<${MotionConfig} reducedMotion="user">
<${AnimatePresence}>${load&&h`<${motion.div} className="hero fixed inset-0 z-[70] grid place-content-center text-center" exit=${{opacity:0,scale:1.1}}><svg width="220" height="90" viewBox="0 0 220 90"><${motion.path} d="M0 50H60l14-20 18 50 22-75 20 60 12-15h74" fill="none" stroke="#3fd6c4" strokeWidth="4" initial=${{pathLength:0}} animate=${{pathLength:1}} transition=${{duration:1.3}}/></svg><div className="serif text-2xl">Dr. Aarav Mehta</div><//>`}<//>
<nav className="fixed inset-x-0 z-50 text-white border-b border-white/10 backdrop-blur-xl" style=${{top:0,paddingTop:"env(safe-area-inset-top,0px)",background:"rgba(7,26,51,.82)"}}>
<div className="max-w-6xl mx-auto flex items-center justify-between px-5 h-16"><a href="#home" className="serif text-xl">✚ Dr. Mehta</a><div className="hidden lg:flex gap-6 text-sm">${links}</div><button className="lg:hidden text-2xl" aria-label="Menu" aria-expanded=${open} onClick=${()=>setOpen(!open)}>${open?"✕":"☰"}</button></div>
${open&&h`<div className="lg:hidden flex flex-col px-5 pb-4">${links}</div>`}
<${motion.div} className="h-0.5 origin-left" style=${{scaleX:scrollYProgress,background:"#3fd6c4"}}/></nav>
<${Hero}/><main>
<${Sec} id="about" title="Medicine that starts with listening"><div className="grid md:grid-cols-2 gap-10"><${R}><p className="text-lg mb-4">I am a physician with over 18 years across emergency wards, cardiac units and family clinics. My path began with an MBBS and led through an MD in Internal Medicine to a DM in Cardiology.</p><p className="mute">Every consultation gets time for your story, a careful examination and a plan you can actually follow. I stay with patients through follow-up, not only diagnosis.</p><//>
<${R} d=${.15}><div className="glass rounded-3xl p-8"><h3 className="text-2xl mb-4">My philosophy</h3><p className="serif text-xl teal mb-5">Treat the person first, then the report.</p><p><b>Education</b><br/><span className="mute">MBBS, MD (Internal Medicine), DM (Cardiology), fictional institutes</span></p></div><//></div><//>
<${Sec} id="specialties" title="Where I can help" alt><${Cards} cols="lg:grid-cols-4" items=${[["🫀","Cardiology","Chest pain, blood pressure, rhythm and heart failure care."],["🩺","General Medicine","Diabetes, thyroid, infections and long-term conditions."],["🛡️","Preventive Healthcare","Risk screening and practical habit plans before illness starts."],["💬","Patient Consultation","Second opinions and reports explained in plain language."]]}/><//>
<${Sec} id="experience" title="Experience and achievements"><div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12"><${Count} to=${18} s="+" label="Years in practice"/><${Count} to=${12000} s="+" label="Patients seen"/><${Count} to=${35} s="" label="Research papers"/><${Count} to=${9} s="" label="Awards"/></div>
<div className="grid md:grid-cols-3 gap-5">${[["Awards",["Compassionate Care Medal, 2024","Young Cardiologist Prize, 2016"]],["Certifications",["Advanced Cardiac Life Support","Fellowship in Echocardiography"]],["Achievements",["Built a community heart screening programme","Mentored 40 resident doctors"]]].map(([t,l],n)=>h`<${R} key=${t} d=${n*.1}><div className="border-t-2 pt-4" style=${{borderColor:"var(--teal)"}}><h3 className="text-xl mb-3">${t}</h3>${l.map(x=>h`<p key=${x} className="mute mb-2">${x}</p>`)}</div><//>`)}</div><//>
<${Sec} id="services" title="Services" alt><${Cards} cols="lg:grid-cols-3" items=${[["📈","ECG and Echo","Heart tracing and ultrasound, reviewed with you."],["🧪","Health Check-ups","Screening matched to your age and risks."],["📱","Video Consultation","Follow-ups from home when an exam isn’t needed."],["❤️‍🩹","Cardiac Rehab","Guided recovery after a heart event."],["🩸","Chronic Care","Regular review for diabetes and hypertension."],["📋","Second Opinion","A fresh, careful look before big decisions."]]}/><//>
<${Sec} id="journey" title="My professional journey"><ol className="relative border-l-2 ml-3" style=${{borderColor:"var(--teal)"}}>${[["2000–2006","MBBS and internship","Northfield Medical College"],["2006–2009","Residency, Internal Medicine","Lakeview Teaching Hospital"],["2009–2012","DM Cardiology","National Heart Institute of Aurora"],["2012–2019","Consultant Cardiologist","Riverside General Hospital"],["2019–present","Senior Consultant and Department Lead","Meridian Heart Institute"]].map(([y,t,p])=>h`<li key=${y} className="relative pl-8 pb-8"><span className="absolute -left-[9px] top-2 w-4 h-4 rounded-full" style=${{background:"var(--teal)",boxShadow:"0 0 0 6px rgba(18,181,165,.2)"}}></span><${R}><div className="glass tilt rounded-2xl p-5 max-w-2xl" ...${tilt}><div className="teal font-bold">${y}</div><h3 className="text-xl">${t}</h3><p className="mute">${p}</p></div><//></li>`)}</ol><//>
<${Sec} id="testimonials" title="Patient stories" alt><${Stories}/><//>
<${Sec} id="contact" title="Plan your visit"><div className="grid lg:grid-cols-2 gap-8"><div><p><b>Meridian Heart Institute</b><br/>24 Horizon Avenue, Aurora City 400000</p><p className="my-4">Phone: <a className="teal" href="tel:+910000000000">+91 00000 00000</a><br/>Email: <a className="teal" href="mailto:care@example.com">care@example.com</a><br/>Monday to Saturday, 10 am to 5 pm</p>
<div className="relative h-64 rounded-3xl overflow-hidden glass grid place-items-center" style=${{backgroundImage:"linear-gradient(var(--line) 2px,transparent 2px),linear-gradient(90deg,var(--line) 2px,transparent 2px)",backgroundSize:"40px 40px"}}><div className="text-center"><div className="text-5xl animate-bounce">📍</div><b>Google Maps placeholder</b></div></div></div><${Booking}/></div><//></main>
<footer className="hero px-5 py-12 text-center"><div className="serif text-2xl mb-4">Dr. Aarav Mehta</div><div className="flex justify-center gap-4 mb-5">${[["in","LinkedIn","https://www.linkedin.com"],["𝕏","X","https://x.com"],["f","Facebook","https://www.facebook.com"],["◎","Instagram","https://www.instagram.com"]].map(([i,n,u])=>h`<a key=${n} href=${u} target="_blank" rel="noopener" aria-label=${n} className="btn sec !p-0 w-11 h-11 grid place-content-center">${i}</a>`)}</div><p className="text-sm opacity-75">© 2026 Dr. Aarav Mehta. A fictional profile for demonstration. Portrait is a representative stock photo from Unsplash.</p></footer><//>`}
ReactDOM.createRoot(document.getElementById("root")).render(h`<${App}/>`);
const backToTop = document.getElementById("backToTop");

// Show button when scrolling down
window.addEventListener("scroll", function() {
    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

// Scroll smoothly to top
backToTop.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
