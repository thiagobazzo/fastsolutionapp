{
const $=s=>document.querySelector(s);
const yr=$('#yr');if(yr)yr.textContent=new Date().getFullYear();
/* transição entre páginas */
const wipe=$('#wipe');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.addEventListener('click',e=>{
 const a=e.target.closest('a');if(!a||!wipe||reduce)return;
 if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target)return;
 const href=a.getAttribute('href')||'';
 if(!/^(\.\.\/)?[\w-]+(\.html|\/)([?#].*)?$/.test(href))return;
 const u=new URL(a.href,location.href);
 if(u.pathname===location.pathname&&u.search===location.search)return;
 e.preventDefault();
 wipe.classList.add('leave');
 setTimeout(()=>{location.href=a.href},620);
});
addEventListener('pageshow',ev=>{if(ev.persisted&&wipe)wipe.classList.remove('leave')});
/* formulário */
const f=$('#f');
if(f){
 const pre=new URLSearchParams(location.search).get('i');
 if(pre){const c=document.getElementById('int-'+(pre==='robo'?'vendas':pre));if(c)c.checked=true}
 f.addEventListener('submit',e=>{
  e.preventDefault();
  const nome=$('#nome').value.trim(),email=$('#email').value.trim(),err=$('#err');
  if(!nome){err.textContent='Informe seu nome.';$('#nome').focus();return}
  if(!/^\S+@\S+\.\S+$/.test(email)){err.textContent='Informe um e-mail válido.';$('#email').focus();return}
  err.textContent='';
  const ints=[...f.querySelectorAll('input[name=int]:checked')].map(c=>c.value);
  const linhas=['Nome: '+nome,'Empresa: '+($('#empresa').value.trim()||'-'),'E-mail: '+email,'WhatsApp: '+($('#whats').value.trim()||'-'),'Interesse: '+(ints.join(', ')||'-'),'Mensagem: '+($('#msg').value.trim()||'-')];
  $('#sum').textContent=linhas.join('\n');
  $('#mail').href='mailto:contato@fastsolutionapp.com.br?subject='+encodeURIComponent('Pedido de orçamento - '+nome)+'&body='+encodeURIComponent(linhas.join('\n'));
  $('#wamsg').href='https://wa.me/5515996693706?text='+encodeURIComponent('Olá! Pedido de orçamento pelo site:\n'+linhas.join('\n'));
  $('#done').classList.add('on');
  $('#done').scrollIntoView({block:'nearest'});
 });
 $('#copy').addEventListener('click',async()=>{const b=$('#copy');try{await navigator.clipboard.writeText($('#sum').textContent);b.textContent='Copiado'}catch(_){b.textContent='Selecione e copie'}});
}
/* demonstração: abre o WhatsApp com o pedido pronto. ?p=vendas marca o produto; ?post=05 diz de qual post veio */
const d=$('#d');
if(d){
 const q=new URLSearchParams(location.search);
 const m=document.getElementById('ver-'+q.get('p'));if(m)m.checked=true;
 const post=(q.get('post')||'').replace(/\D/g,'').slice(0,3);
 d.addEventListener('submit',e=>{
  e.preventDefault();
  const nome=$('#dnome').value.trim(),empresa=$('#dempresa').value.trim();
  const v=n=>(d.querySelector('input[name='+n+']:checked')||{}).value;
  if(!nome){$('#derr').textContent='Informe seu nome.';$('#dnome').focus();return}
  $('#derr').textContent='';
  const l=['Olá! Quero uma demonstração.','Nome: '+nome];
  if(empresa)l.push('Empresa: '+empresa);
  if(v('ver'))l.push('Quero ver: '+v('ver'));
  if(v('para'))l.push('Vendo para: '+v('para'));
  l.push(post?'Vim do Instagram (post '+post+')':'Vim pelo site');
  const a=$('#dlink');a.href='https://wa.me/5515996693706?text='+encodeURIComponent(l.join('\n'));
  $('#dalt').hidden=false;
  a.click();
 });
}
/* vídeos: abre na janela; sem suporte, o link abre o arquivo */
document.querySelectorAll('[data-video]').forEach(a=>{
 const j=document.getElementById('video-'+a.dataset.video);
 if(!j||!j.showModal)return;
 const v=j.querySelector('video');
 a.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey)return;
  e.preventDefault();j.showModal();
  const p=v.play();if(p)p.catch(()=>{});
 });
 j.addEventListener('close',()=>v.pause());
 j.addEventListener('click',e=>{if(e.target===j||e.target.closest('[data-fecha]'))j.close()});
});
}
