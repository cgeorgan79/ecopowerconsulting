document.addEventListener('DOMContentLoaded',()=>{const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.main-nav');if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});}document.querySelectorAll('form[data-mailto]').forEach(form=>form.addEventListener('submit',event=>{event.preventDefault();const data=new FormData(form);const subject=encodeURIComponent(form.dataset.subject||'Αίτημα μέσω ιστοσελίδας EcoPower Consulting');const body=encodeURIComponent([...data.entries()].map(([key,value])=>key+': '+value).join('\n'));window.location.href='mailto:info@ecopowerconsulting.gr?subject='+subject+'&body='+body;}));});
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
    localStorage.setItem(key,JSON.stringify(value));
    banner.hidden=true;modal.hidden=true;
    document.documentElement.dataset.cookieAnalytics=value.analytics?'granted':'denied';
    document.documentElement.dataset.cookieMarketing=value.marketing?'granted':'denied';
    window.dispatchEvent(new CustomEvent('ecopower:consentchange',{detail:value}));
  };
  const existing=read();
  if(existing){document.documentElement.dataset.cookieAnalytics=existing.analytics?'granted':'denied';document.documentElement.dataset.cookieMarketing=existing.marketing?'granted':'denied';}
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
      const link=document.createElement('a');link.href='#cookie-settings';link.textContent='Ρυθμίσεις cookies';link.className='cookie-settings-link';link.setAttribute('data-cookie-settings','');link.addEventListener('click',event=>{event.preventDefault();openSettings();});footer.appendChild(link);
    }
  });
});
