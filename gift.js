const sizes=[[1440, 1920], [1440, 1920], [1440, 1920], [1440, 1920], [1440, 1920], [1440, 1920], [1440, 1920], [1440, 1920], [1440, 1920], [1440, 1920], [1440, 1920], [1440, 1920], [1440, 1920], [1440, 1920], [1440, 1920], [1440, 1920], [1440, 1920], [1920, 1440], [1440, 1920], [1440, 1920], [1920, 1440], [1440, 1920], [1440, 1920], [1440, 1920], [1440, 1920], [1440, 1920], [1440, 1920], [1440, 1920], [1440, 1920], [1440, 1920], [1254, 1254], [1920, 1440], [1118, 1920], [1440, 1920], [1440, 1920], [1440, 1920], [1440, 1920], [1440, 1920], [1440, 1920], [1920, 1440], [1440, 1920], [1440, 1920], [1440, 1920], [1440, 1920], [1440, 1920], [1440, 1920], [1440, 1920]]
const $=s=>document.querySelector(s),motion=!matchMedia('(prefers-reduced-motion: reduce)').matches
const chapters=[
['Just the two of us',[12,43,16,1,14,5,32,20,44,11,31]],
['My favourite view',[3,19,39,22,28,29,21,24,18,26,23,27]],
['You & the roses',[42,40,41]],
['A little bit silly',[13,30,7,46,15,33,25,9,35,2]],
['Closer still',[36,8,37,45,10,17,6,0,34,4,38]]]
const captions=['Just us','You and that mirror','A little closer','Even the light loves you','Stay right here','My favourite hug','Side by side','Caught smiling','All the way in','One more second','Just look at us','In our own world','My shoulder is yours','No peeking','My kind of sunshine','I see you','This one’s a keeper','A little family of smiles','Soft as a daydream','Those eyes','Two happy faces','Hiding that smile','Pretty in pink','A little mischief','Every little detail','I like us like this','Wrapped up in you','Shy little smile','There it is','So proud of you','Dino-sized love','Cheek to cheek','All dressed up','The boy who loves you','As close as possible','Hold on tight','My happy place','Better together',
'My hand knows where to go','Number three, first in my heart',
'You looked at the roses','I looked at you','I can still see you hiding',
'Even in a tiny reflection','Your phone, my favourite view',
'Can we stay like this?','You take the picture, I’ll hold you']
const order=chapters.flatMap(c=>c[1])
const card=i=>'<figure tabindex="0" role="button" data-i="'+i+'"><img width="'+sizes[i][0]+'" height="'+sizes[i][1]+'" loading="lazy" src="m/p'+i+'.webp" alt="'+captions[i]+'"><figcaption>'+captions[i]+'</figcaption></figure>'
$('main').innerHTML=chapters.map(([title,ids],i)=>'<section><small>Chapter 0'+(i+1)+'</small><h2>'+title+'</h2><div class="gallery">'+ids.map(card).join('')+'</div></section>').join('')
$('aside').innerHTML='<div>'+('　Jeshnav ♥ Bhavana ♥ 2026　').repeat(24)+'</div>'
const dialog=$('dialog')
$('main section:nth-child(3)').append($('#roseLetter'))
let pos,startX
function show(n){
 pos=(n+order.length)%order.length
 const i=order[pos]
 $('dialog img').src='m/p'+i+'.webp'
 $('dialog span').textContent=captions[i]
 if(!dialog.open)dialog.showModal()
}
document.addEventListener('click',e=>{let f=e.target.closest('figure');if(f)show(order.indexOf(+f.dataset.i))})
$('#prev').onclick=()=>show(pos-1)
$('#next').onclick=()=>show(pos+1)
$('#closePhoto').onclick=()=>dialog.close()
document.onkeydown=e=>{
 if(dialog.open&&['ArrowLeft','ArrowRight'].includes(e.key))show(pos+(e.key==='ArrowLeft'?-1:1))
 if(e.key==='Enter'&&e.target.matches('figure'))e.target.click()
}
dialog.ontouchstart=e=>startX=e.touches[0].clientX
dialog.ontouchend=e=>{let dx=startX-e.changedTouches[0].clientX;if(Math.abs(dx)>45)show(pos+Math.sign(dx))}
function shuffle(){
 let bag=order.slice()
 $('#wall').innerHTML=Array.from({length:6},()=>card(bag.splice(Math.floor(Math.random()*bag.length),1)[0])).join('')
}
$('#shuffle').onclick=shuffle
shuffle()
const row=(values,labels)=>values.map((v,i)=>'<div><strong>'+v+'</strong>'+labels[i]+'</div>').join('')
function tick(){
 let now=new Date(),end=new Date(now.getFullYear(),0,8)
 const startYear=2026
 const today=now.getMonth()===0 && now.getDate()===8 && now.getFullYear()>startYear
 if(end<=now)end.setFullYear(end.getFullYear()+1)
 const first=end.getFullYear()===startYear+1
 $('#milestone').textContent=today?'Happy anniversary, Bhavana ♥':(first?'Our first anniversary':'Our next anniversary')+' · 8 January '+end.getFullYear()
 $('#timer').style.display=today?'none':''
 let t=Math.ceil((end-now)/1000)
 $('#timer').innerHTML=row([Math.floor(t/86400),Math.floor(t/3600)%24,Math.floor(t/60)%60,t%60].map(v=>String(v).padStart(2,'0')),['Days','Hours','Minutes','Seconds'])
}
tick();setInterval(tick,1000)
let ctx,beat=0,playing=false
function piano(){
 if(!playing||document.hidden)return
 const chords=[[50,57,65,69],[46,53,62,65],[53,60,64,69],[48,55,62,67]]
 let chord=chords[Math.floor(beat/8)%4],note=chord[[0,1,2,3,1,2,3,2][beat%8]]
 beat++
 for(const harmonic of [1,2,3]){
 let o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime
 o.frequency.value=440*2**((note-69)/12)*harmonic
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.065/harmonic**2,t+.016);g.gain.exponentialRampToValueAtTime(.00001,t+3/harmonic)
 o.connect(g).connect(ctx.destination);o.start();o.stop(t+3)
 }
}
setInterval(piano,510)
function music(on){
 playing=on
 $('#sound').textContent=on?'♫':'♪ ×'
 if(on){ctx??=new (window.AudioContext||window.webkitAudioContext)();ctx.resume();piano()}else ctx?.suspend()
}
$('#sound').onclick=()=>music(!playing)
function burst(el,count=18){
 if(!motion)return
 const box=el.getBoundingClientRect()
 for(let i=0;i<count;i++){
 let b=document.createElement('b');b.textContent='♥'
 b.style.cssText='position:fixed;pointer-events:none;z-index:40;color:'+['#da6075','#efac93','#ac2549'][i%3]+';left:'+(box.x+box.width/2)+'px;top:'+(box.y+box.height/2)+'px'
 document.body.append(b)
 b.animate([{transform:'translate(0,0)'},{transform:'translate('+((Math.random()-.5)*Math.min(innerWidth,750))+'px,-'+(60+Math.random()*420)+'px) rotate(75deg) scale(2)',opacity:0}],{duration:900+Math.random()*900}).onfinish=()=>b.remove()
 }
}
if(motion){
 for(let i=0;i<14;i++)document.body.insertAdjacentHTML('beforeend','<span aria-hidden="true" class="petal" style="left:'+Math.random()*95+'%;animation-duration:'+(12+Math.random()*15)+'s;animation-delay:-'+Math.random()*25+'s">♥</span>')
 addEventListener('scroll',()=>{if(scrollY<innerHeight)$('header img').style.transform='translateY('+scrollY*.14+'px)'})
}
$('#spotify').onclick=()=>music(false)
$('#roseNote').onclick=e=>{
 const note=$('#dedication')
 note.hidden=!note.hidden
 e.currentTarget.setAttribute('aria-expanded',String(!note.hidden))
 e.currentTarget.textContent=note.hidden?'A note tucked in the roses ♡':'Fold the note'
 if(!note.hidden)burst(e.currentTarget)
}
const intro=$('#intro')
intro.onclick=()=>{
 intro.disabled=true;intro.classList.add('open');burst($('.seal'))
 setTimeout(()=>{intro.remove();document.body.classList.remove('locked');$('#sound').hidden=false},motion?1650:0)
 music(true)
}
const watch=new IntersectionObserver(entries=>entries.forEach(({target:v,isIntersecting,intersectionRatio})=>{
 if(isIntersecting&&intersectionRatio>=.35&&!dialog.open)v.play().catch(()=>{})
 else {v.pause();v.muted=true}
}),{threshold:[0,.35]})
for(let i=0;i<13;i++){
 let v=document.createElement('video')
 v.muted=v.loop=v.playsInline=true;v.preload='none';v.poster='m/v'+i+'.webp';v.src='m/'+i+'.mp4'
 v.onclick=()=>{let on=v.muted;document.querySelectorAll('video').forEach(x=>x.muted=true);v.muted=!on;if(on)music(false);v.play().catch(()=>{})}
 $('#films').append(v);watch.observe(v)
}
let n=order.length,m=$('#films').children.length
function stats(k){$('#stats').innerHTML=row([n,m,n+m].map(x=>Math.round(x*k)),['Photos','Videos','Memories'])}
stats(1)
const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(!e.isIntersecting)return
 reveal.unobserve(e.target)
 if(!motion)return
 e.target.animate([{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'none'}],700)
 if(e.target.contains($('#stats'))){
 let t=performance.now()
 requestAnimationFrame(function count(now){let k=Math.min(1,Math.max(0,(now-t)/950));stats(k);if(k<1)requestAnimationFrame(count)})
 }
}))
document.querySelectorAll('section,main figure').forEach(x=>reveal.observe(x))
for(const [when,msg] of [
['you miss me','Put your hand over your heart. Imagine mine on top of it. I miss you too, Bhavana.'],
['you’re sad','You don’t have to find the right words. I’ll sit with you, even if we say nothing at all.'],
['you can’t sleep','Let tomorrow wait outside the door. Relax your shoulders. Here’s a goodnight kiss for each eyelid.'],
['you need a smile','Somewhere there’s a boy who just spent ages choosing pictures of you and ended up keeping every single one.']]){
 let b=document.createElement('button'),label='Open when '+when
 b.textContent=label;b.onclick=()=>b.textContent=b.textContent===label?msg:label
 $('#notes').append(b)
}
let reasons=['You make me smile back at a screen.','I love the way your eyes smile first.','You make ordinary days worth remembering.','I can be completely silly with you.','You make me want to be kinder.','Your hugs feel like coming home.','I love how proud I am to stand beside you.','Even the quiet feels easy with you.','You make me look forward to growing older.','I love the smile you try to hide.','You’re the first person I want to tell little things to.','With you, I get to be myself.']
$('#heart').onclick=()=>{burst($('#heart'));let r=reasons.shift();$('#reason').textContent=r;reasons.push(r)}
let tries=0
$('#no').onclick=e=>{tries++;e.target.style.transform='translate('+(tries%2?40:-95)+'px,'+(tries%2?48:-54)+'px) scale('+Math.max(.45,1-tries*.12)+')'}
$('#yes').onclick=()=>{burst($('#yes'),90);$('#answer').innerHTML='<p class="hand">Then it’s a date. Happy New Year, Bhavana ❤️</p>'}
