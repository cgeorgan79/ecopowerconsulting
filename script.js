document.addEventListener('DOMContentLoaded',()=>{
  // Privacy-conscious conversion-intent events. Configure matching triggers in Google Tag Manager.
  document.addEventListener('click',event=>{
    const link=event.target.closest('a[href^="tel:"],a[href^="mailto:"]');
    if(!link)return;
    const type=link.href.startsWith('tel:')?'ecopower_phone_click':'ecopower_email_click';
    window.dataLayer.push({event:type,link_url:link.getAttribute('href'),page_path:location.pathname});
  });
  document.querySelectorAll('form[data-mailto]').forEach(form=>{
    form.addEventListener('submit',()=>{
      window.dataLayer.push({
        event:'ecopower_form_email_open',
        form_id:form.id||'contact-form',
        page_path:location.pathname
      });
    });
  });
  const toggle=document.querySelector('.menu-toggle');
  const nav=document.querySelector('.main-nav');
  if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});}

  const english=document.documentElement.lang==='en';
  const epcService=english?'Energy Performance Certificate (EPC)':'Έκδοση ΠΕΑ';
  const epcSubject=english?'Request for EPC issuance':'Αίτημα έκδοσης ΠΕΑ';
  const epcIntro=english
    ? 'Hello,\n\nI would like to request an Energy Performance Certificate (EPC) for my property.'
    : 'Καλησπέρα σας,\n\nΕνδιαφέρομαι για την έκδοση Πιστοποιητικού Ενεργειακής Απόδοσης (ΠΕΑ) για το ακίνητό μου.';
  const epcDetails=english
    ? 'Property location:\nProperty type:\nApproximate area (sq. m.):\nPurpose (sale / rental / other):\nTelephone:'
    : 'Περιοχή ακινήτου:\nΕίδος ακινήτου:\nΤετραγωνικά μέτρα (περίπου):\nΣκοπός έκδοσης (πώληση / μίσθωση / άλλο):\nΤηλέφωνο επικοινωνίας:';
  const epcClosing=english
    ? 'Please inform me about the required documents, availability and cost.\n\nThank you.'
    : 'Παρακαλώ ενημερώστε με για τα απαιτούμενα δικαιολογητικά, τη διαθεσιμότητα και το κόστος.\n\nΕυχαριστώ πολύ.';
  const mailto=(subject,body)=>'mailto:info@ecopowerconsulting.gr?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body.replace(/\r?\n/g,'\r\n'));
  const localEmailLinks=[...document.querySelectorAll('a[href^="mailto:info@ecopowerconsulting.gr"]')];
  const originalEmailLinks=localEmailLinks.map(link=>link.getAttribute('href'));
  const epcPage=/\/pea\.html$/.test(location.pathname);
  const applyEpcContext=()=>{
    const epcContext=epcPage||location.hash==='#pea-form';
    localEmailLinks.forEach((link,i)=>link.setAttribute('href',epcContext?mailto(epcSubject,[epcIntro,epcDetails,epcClosing].join('\n\n')):originalEmailLinks[i]));
    if(location.hash==='#pea-form'){
      const service=document.querySelector('form[data-mailto] #request');
      if(service)service.value=epcService;
    }
  };
  applyEpcContext();
  window.addEventListener('hashchange',applyEpcContext);

  document.querySelectorAll('form[data-mailto]').forEach(form=>form.addEventListener('submit',event=>{
    event.preventDefault();
    const data=new FormData(form);
    const isEpc=data.get(english?'Service':'Υπηρεσία')===epcService;
    const details=[...data.entries()].map(([key,value])=>key+': '+value).join('\n');
    const subject=isEpc?epcSubject:(form.dataset.subject||'Αίτημα μέσω ιστοσελίδας EcoPower Consulting');
    const body=isEpc?[epcIntro,details,epcClosing].join('\n\n'):details;
    window.location.href=mailto(subject,body);
  }));
});
document.addEventListener('DOMContentLoaded',()=>{
  const banner=document.getElementById('cookie-banner');
  const modal=document.getElementById('cookie-modal');
  if(!banner||!modal)return;
  const key='ecopower_cookie_consent_v1';
  const analytics=document.getElementById('cookie-analytics');
  const marketing=document.getElementById('cookie-marketing');
  const read=()=>{try{return JSON.parse(localStorage.getItem(key)||'null')}catch(e){return null}};
  const apply=(choice)=>{
    const value={necessary:true,analytics:!!choice.analytics,marketing:!!choice.marketing,updatedAt:new Date().toISOString()};
    gtag('consent','update',{
      analytics_storage:value.analytics?'granted':'denied',
      ad_storage:value.marketing?'granted':'denied',
      ad_user_data:value.marketing?'granted':'denied',
      ad_personalization:value.marketing?'granted':'denied'
    });
    window.dataLayer.push({event:'ecopower_consent_update',analytics_storage:value.analytics?'granted':'denied',ad_storage:value.marketing?'granted':'denied'});
    localStorage.setItem(key,JSON.stringify(value));
    banner.hidden=true;modal.hidden=true;
    document.documentElement.dataset.cookieAnalytics=value.analytics?'granted':'denied';
    document.documentElement.dataset.cookieMarketing=value.marketing?'granted':'denied';
    window.dispatchEvent(new CustomEvent('ecopower:consentchange',{detail:value}));
  };
  const existing=read();
  if(existing){
    document.documentElement.dataset.cookieAnalytics=existing.analytics?'granted':'denied';
    document.documentElement.dataset.cookieMarketing=existing.marketing?'granted':'denied';
    gtag('consent','update',{
      analytics_storage:existing.analytics?'granted':'denied',
      ad_storage:existing.marketing?'granted':'denied',
      ad_user_data:existing.marketing?'granted':'denied',
      ad_personalization:existing.marketing?'granted':'denied'
    });
    window.dataLayer.push({event:'ecopower_consent_update',analytics_storage:existing.analytics?'granted':'denied',ad_storage:existing.marketing?'granted':'denied'});
  }
  else banner.hidden=false;
  document.getElementById('cookie-accept')?.addEventListener('click',()=>apply({analytics:true,marketing:true}));
  document.getElementById('cookie-reject')?.addEventListener('click',()=>apply({analytics:false,marketing:false}));
  const openSettings=()=>{const current=read()||{analytics:false,marketing:false};analytics.checked=!!current.analytics;marketing.checked=!!current.marketing;modal.hidden=false;};
  document.getElementById('cookie-open-settings')?.addEventListener('click',openSettings);
  document.getElementById('cookie-close')?.addEventListener('click',()=>{modal.hidden=true;});
  document.getElementById('cookie-save-necessary')?.addEventListener('click',()=>apply({analytics:false,marketing:false}));
  document.getElementById('cookie-save')?.addEventListener('click',()=>apply({analytics:analytics.checked,marketing:marketing.checked}));
  document.querySelectorAll('[data-cookie-settings]').forEach(link=>link.addEventListener('click',event=>{event.preventDefault();openSettings();}));
  document.querySelectorAll('.site-footer').forEach(footer=>{
    if(!footer.querySelector('[data-cookie-settings]')){
      const link=document.createElement('a');link.href='#cookie-settings';link.textContent=document.documentElement.lang==='en'?'Cookie settings':'Ρυθμίσεις cookies';link.className='cookie-settings-link';link.setAttribute('data-cookie-settings','');link.addEventListener('click',event=>{event.preventDefault();openSettings();});footer.appendChild(link);
    }
  });
});

/* EPC funnel interactions: dataLayer only; no personal data or input values. */
document.addEventListener('DOMContentLoaded',()=>{
  const pushEpcEvent=event=>{
    window.dataLayer=window.dataLayer||[];
    window.dataLayer.push({event,page_path:location.pathname});
  };
  document.querySelectorAll('a[href="pea.html#pea-price-heading"]').forEach(link=>{
    link.addEventListener('click',()=>pushEpcEvent('ecopower_pea_calculator_click'));
  });

  /* Indicative EPC quote: all amounts are rounded in euro cents. */
  const calculator=document.querySelector('[data-pea-calculator]');
  if(!calculator)return;
  const field=calculator.querySelector('[data-pea-area]');
  const total=calculator.querySelector('[data-pea-total]');
  const fee=calculator.querySelector('[data-pea-fee]');
  const vat=calculator.querySelector('[data-pea-vat]');
  const stamp=calculator.querySelector('[data-pea-stamp]');
  const error=calculator.querySelector('[data-pea-error]');
  const english=document.documentElement.lang==='en';
  const format=new Intl.NumberFormat(english?'en-IE':'el-GR',{style:'currency',currency:'EUR',minimumFractionDigits:2,maximumFractionDigits:2});
  const money=cents=>format.format(cents/100);
  const quote=calculator.querySelector('a.button');
  const promoType=calculator.querySelector('[data-pea-promo-type]');
  const promoMessage=calculator.querySelector('[data-pea-promo-message]');
  const totalLabel=calculator.querySelector('[data-pea-total-label]');
  const totalPanel=calculator.querySelector('.pea-calc-total');
  const getArea=()=>{
    const raw=field.value.trim();
    const area=Number(raw.replace(',','.'));
    const numeric=/^\d+(?:[.,]\d{1,2})?$/.test(raw)&&Number.isFinite(area)&&area>0;
    return {area,unsupported:numeric&&area>250,valid:numeric&&area<=250};
  };
  const render=()=>{
    const {area,unsupported,valid}=getArea();
    const eligible=valid&&area>130&&promoType?.value==='attica-apartment';
    if(promoMessage)promoMessage.hidden=!eligible;
    if(totalPanel)totalPanel.classList.toggle('is-promotion',eligible);
    if(totalLabel)totalLabel.textContent=eligible?(english?'Special offer price':'Ειδική τιμή προσφοράς'):(english?'Indicative total cost':'Ενδεικτικό συνολικό κόστος');
    field.setAttribute('aria-invalid',String(!valid));
    error.hidden=valid;
    error.textContent=unsupported
      ? (english?'We provide Class A EPCs for properties up to and including 250 m².':'Αναλαμβάνουμε ΠΕΑ Α΄ Τάξης για ακίνητα έως και 250 τ.μ.')
      : (english?'Enter a valid floor area (up to two decimal places).':'Συμπληρώστε έγκυρο εμβαδόν (με έως δύο δεκαδικά ψηφία).');
    if(quote)quote.style.display=unsupported?'none':'';
    if(!valid){
      [total,fee,vat,stamp].forEach(element=>element.textContent='—');
      return;
    }
    const standardFeeCents=area<=60?6000:area<=130?Math.round(area*100):area<=200?Math.max(14000,Math.round(area*90)):20000;
    const feeCents=eligible?Math.round(standardFeeCents*80/100):standardFeeCents;
    const vatCents=Math.round(feeCents*24/100);
    const stampCents=1000;
    fee.textContent=money(feeCents);
    vat.textContent=money(vatCents);
    stamp.textContent=money(stampCents);
    total.textContent=money(feeCents+vatCents+stampCents);
  };
  let edited=false,trackedUse=false,useTimer;
  const trackUse=()=>{
    clearTimeout(useTimer);
    if(!edited||trackedUse||!getArea().valid)return;
    trackedUse=true;
    pushEpcEvent('ecopower_pea_calculator_use');
  };
  field.addEventListener('input',()=>{
    edited=true;
    render();
    clearTimeout(useTimer);
    if(!trackedUse&&getArea().valid)useTimer=setTimeout(trackUse,600);
  });
  field.addEventListener('change',trackUse);
  if(promoType)promoType.addEventListener('change',render);
  if(quote)quote.addEventListener('click',()=>{
    if(getArea().unsupported)return;
    trackUse();
    pushEpcEvent('ecopower_pea_quote_click');
  });
  render();
});
