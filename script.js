// Google Consent Mode v2 defaults. No Google tag or advertising pixel is loaded until a measurement ID is configured.
window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
gtag('consent','default',{
  ad_storage:'denied',
  ad_user_data:'denied',
  ad_personalization:'denied',
  analytics_storage:'denied',
  functionality_storage:'granted',
  security_storage:'granted'
});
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
const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.main-nav');if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});}document.querySelectorAll('form[data-mailto]').forEach(form=>form.addEventListener('submit',event=>{event.preventDefault();const data=new FormData(form);const subject=encodeURIComponent(form.dataset.subject||'Αίτημα μέσω ιστοσελίδας EcoPower Consulting');const body=encodeURIComponent([...data.entries()].map(([key,value])=>key+': '+value).join('\n'));window.location.href='mailto:info@ecopowerconsulting.gr?subject='+subject+'&body='+body;}));});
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
      const link=document.createElement('a');link.href='#cookie-settings';link.textContent='Ρυθμίσεις cookies';link.className='cookie-settings-link';link.setAttribute('data-cookie-settings','');link.addEventListener('click',event=>{event.preventDefault();openSettings();});footer.appendChild(link);
    }
  });
});
