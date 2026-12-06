document.querySelectorAll('[data-slider]').forEach(button=>{button.addEventListener('click',()=>{const slider=document.getElementById(button.dataset.slider);const amount=Math.round(slider.clientWidth*.86)*Number(button.dataset.direction);slider.scrollBy({left:amount,behavior:'smooth'});});});
(function(){var d=[].slice.call(document.querySelectorAll('details.sys'));d.forEach(function(x){x.addEventListener('toggle',function(){if(x.open)d.forEach(function(y){if(y!==x)y.open=false;});});});})();

(function(){var f=document.querySelector('.demo-filter');if(!f)return;var bs=[].slice.call(f.querySelectorAll('button')),cs=[].slice.call(document.querySelectorAll('.demo-card'));
bs.forEach(function(b){b.addEventListener('click',function(){var c=b.getAttribute('data-cat');bs.forEach(function(x){x.setAttribute('aria-pressed',x===b);});cs.forEach(function(k){k.hidden=c!=='All'&&k.getAttribute('data-cat')!==c;});});});})();

(function(){var b=document.querySelector('.menu-btn'),h=document.querySelector('header.nav');if(!b||!h)return;function set(o){h.classList.toggle('menu-open',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Close menu':'Open menu');}
b.addEventListener('click',function(){set(!h.classList.contains('menu-open'));});h.querySelectorAll('nav a').forEach(function(a){a.addEventListener('click',function(){set(false);});});document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false);});})();
