window.CONFIG={url:"https://ikoftkfjnsmovuufgbaf.supabase.co",key:"sb_publishable_g-t64S4z-nzD7xbxAuydQA_vfWDuMfU"};
addEventListener('load',()=>{
const cle=()=>Object.keys(localStorage).find(k=>/^sb-.*-auth-token$/.test(k));
document.getElementById('out').onclick=()=>{const k=cle();if(k)localStorage.removeItem(k);location.replace(location.pathname)};
const d=document.getElementById('dlg');
new MutationObserver(()=>{const m=d.querySelector('[role=alert]');
if(!m||!m.textContent.includes('row-level')||m.textContent.includes('Diagnostic'))return;
let info='aucune session';
try{const t=JSON.parse(localStorage.getItem(cle())).access_token.split('.')[1].replace(/-/g,'+').replace(/_/g,'/');
const p=JSON.parse(atob(t));info='rôle='+p.role+' ; e-mail='+p.email+' ; expiré='+(p.exp*1000<Date.now()?'oui':'non')}catch(e){}
m.textContent+=' | Diagnostic : '+info;
}).observe(d,{subtree:true,childList:true,characterData:true});
});;
