
let cur=0,total=4,timer;
const navToggle=document.querySelector('.nav-toggle');
const siteHeader=document.querySelector('header');
if(navToggle&&siteHeader){
  navToggle.addEventListener('click',()=>{
    const isOpen=siteHeader.classList.toggle('nav-open');
    navToggle.setAttribute('aria-expanded',String(isOpen));
    navToggle.setAttribute('aria-label',isOpen?'Close menu':'Open menu');
  });
  document.querySelectorAll('header nav a').forEach(link=>{
    link.addEventListener('click',()=>{
      siteHeader.classList.remove('nav-open');
      navToggle.setAttribute('aria-expanded','false');
      navToggle.setAttribute('aria-label','Open menu');
    });
  });
}

function updateSlider(){
  const slides=document.getElementById('slides');
  if(!slides)return;
  slides.style.transform='translateX(-'+cur*100+'%)';
  document.querySelectorAll('.dot').forEach((d,i)=>d.classList.toggle('on',i===cur));
}
function moveSlide(d){cur=(cur+d+total)%total;updateSlider();}
function goSlide(n){cur=n;updateSlider();}
if(document.getElementById('slides')){
  timer=setInterval(()=>moveSlide(1),4500);
}
document.querySelectorAll('[data-slide-move]').forEach(btn=>{
  btn.addEventListener('click',()=>moveSlide(Number(btn.dataset.slideMove)));
});
document.querySelectorAll('[data-slide-to]').forEach(btn=>{
  btn.addEventListener('click',()=>goSlide(Number(btn.dataset.slideTo)));
});


let sp=0;
function visibleSpecs(){
  if(window.innerWidth<=560)return 2;
  if(window.innerWidth<=900)return 3;
  return 5;
}
function updateSpec(){
  const track=document.getElementById('specTrack');
  if(!track)return;
  const items=track.children.length,vis=visibleSpecs(),max=Math.max(0,items-vis);
  sp=Math.max(0,Math.min(sp,max));
  const offset=track.children[sp] ? track.children[sp].offsetLeft : 0;
  track.style.transform='translateX(-'+offset+'px)';
  document.querySelectorAll('[data-spec-move]').forEach(btn=>{
    const move=Number(btn.dataset.specMove);
    btn.disabled=(move<0&&sp===0)||(move>0&&sp===max);
  });
}
function moveSpec(d){
  sp+=d;
  updateSpec();
}
document.querySelectorAll('[data-spec-move]').forEach(btn=>{
  btn.addEventListener('click',()=>moveSpec(Number(btn.dataset.specMove)));
});
window.addEventListener('resize',updateSpec);
updateSpec();


const specLink=document.getElementById('specLink');
const specSection=document.getElementById('specSection');
if(specLink&&specSection){
  specLink.addEventListener('click',function(e){
    e.preventDefault();
    specSection.scrollIntoView();
  });
}


const mdata={
  emergency:{t:'Accident & Emergency Medicine',d:'Round-the-clock emergency and critical care.',s:['Accident & Emergency','Critical Care & Toxicology','Diagnostics & Imaging']},
  vascular:{t:'Vascular Surgery',d:'Advanced care for blood vessel conditions.',s:['Vascular Consultation','Endovascular Care','Surgical Treatment']},
  urology:{t:'Urology',d:'Advanced urological care and treatment.',s:['General Urology','Uro-Oncology','Pediatric Urology']},
  telemedicine:{t:'Telemedicine',d:'Remote healthcare services via technology.',s:['Video Consultation','Teladoc Kiosk','Remote Monitoring']},
  gastro:{t:'Medical & Surgical Gastroenterology',d:'Comprehensive gastrointestinal care.',s:['Endoscopy','Hepatology','Colorectal Surgery']},
  spine:{t:'Spine Clinic',d:'Advanced spine care and treatment.',s:['Spine Surgery','Physiotherapy','Pain Management']},
  robotic:{t:'Robotic Surgery',d:'Minimally invasive robotic procedures.',s:['Robotic Urology','Robotic Oncology','Robotic Gynecology']},
  rheumatology:{t:'Rheumatology',d:'Care for joints, muscles, and autoimmune conditions.',s:['Arthritis Care','Autoimmune Disorders','Joint Pain Management']},
  smile:{t:'Regional Smile Train Centre',d:'Specialized cleft and reconstructive care.',s:['Cleft Lip Care','Cleft Palate Care','Follow-up Support']},
  blood:{t:'Regional Blood Transfusion Centre',d:'Safe blood collection, processing, and transfusion services.',s:['Blood Donation','Blood Components','Transfusion Support']},
  pulmonology:{t:'Pulmonology and Sleep Medicine',d:'Respiratory and sleep disorder care.',s:['Pulmonology Consultation','Sleep Study','Respiratory Therapy']},
  psychiatry:{t:'Psychiatry & Counseling',d:'Mental health care and counseling services.',s:['Psychiatry Consultation','Counseling','Stress Management']},
  preventive:{t:'Preventive Medicine',d:'Health screening and preventive care.',s:['Health Checks','Vaccination Guidance','Lifestyle Counseling']},
  plastic:{t:'Plastic Surgery',d:'Reconstructive and cosmetic surgical care.',s:['Reconstructive Surgery','Burn Care','Cosmetic Procedures']},
  rehabilitation:{t:'Physical Medicine & Rehabilitation',d:'Rehabilitation support for recovery and mobility.',s:['Physiotherapy','Pain Rehabilitation','Mobility Training']}
};
function openModal(k){
  const d=mdata[k];
  const modal=document.getElementById('modal');
  if(!d||!modal)return;
  document.getElementById('mTitle').textContent=d.t;
  document.getElementById('mDesc').textContent=d.d;
  document.getElementById('mList').innerHTML=d.s.map(s=>'<li>'+s+'</li>').join('');
  modal.classList.add('open');
}
function closeModal(){
  const modal=document.getElementById('modal');
  if(modal)modal.classList.remove('open');
}
document.querySelectorAll('[data-modal]').forEach(item=>{
  item.addEventListener('click',()=>openModal(item.dataset.modal));
});
const modalClose=document.getElementById('modalClose');
const modal=document.getElementById('modal');
if(modalClose)modalClose.addEventListener('click',closeModal);
if(modal)modal.addEventListener('click',function(e){if(e.target===this)closeModal();});

document.querySelectorAll('.dept-hero-img img, .doc-circle img').forEach(img=>{
  img.addEventListener('error',()=>{
    const fallback=img.nextElementSibling;
    img.classList.add('is-hidden');
    if(fallback){
      fallback.classList.remove('is-hidden');
      fallback.classList.add('is-flex');
    }
  });
});
