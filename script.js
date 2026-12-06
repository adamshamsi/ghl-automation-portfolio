document.querySelectorAll('[data-slider]').forEach(button=>{button.addEventListener('click',()=>{const slider=document.getElementById(button.dataset.slider);const amount=Math.round(slider.clientWidth*.86)*Number(button.dataset.direction);slider.scrollBy({left:amount,behavior:'smooth'});});});
(function(){var tl=document.querySelector('.build-tabs');if(!tl)return;var tabs=[].slice.call(tl.querySelectorAll('[role=tab]'));
function pick(t,focus){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on;});if(focus)t.focus();}
tabs.forEach(function(t,i){t.addEventListener('click',function(){pick(t);});t.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'||e.key==='ArrowDown'?1:e.key==='ArrowLeft'||e.key==='ArrowUp'?-1:0;if(d){e.preventDefault();pick(tabs[(i+d+tabs.length)%tabs.length],true);}});});})();

(function(){var f=document.querySelector('.demo-filter');if(!f)return;var bs=[].slice.call(f.querySelectorAll('button')),cs=[].slice.call(document.querySelectorAll('.demo-card'));
bs.forEach(function(b){b.addEventListener('click',function(){var c=b.getAttribute('data-cat');bs.forEach(function(x){x.setAttribute('aria-pressed',x===b);});cs.forEach(function(k){k.hidden=c!=='All'&&k.getAttribute('data-cat')!==c;});});});})();
