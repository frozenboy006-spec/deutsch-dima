const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const paths={
home:'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z',
book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
dict:'M5 19V5q0-2 2-2h13v18H7q-2 0-2-2t2-2h13M10 3v7l2-1.6 2 1.6V3',
repeat:'M3 4v6h6M3.3 10A9 9 0 1 1 4 17M12 7v5l3 2',
error:'M12 3a9 9 0 1 0 .01 0M12 8v5m0 3v.2',
stats:'M4 20v-6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v6ZM10 20V5q0-1 1-1h2q1 0 1 1v15ZM16 20V10q0-1 1-1h2q1 0 1 1v10Z',
sun:'M12 7a5 5 0 1 0 .01 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
moon:'M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z',
settings:'m9 5 1-3h4l1 3 2 .9 3-.4 2 3.5-2 2.2v2L22 15l-2 3.5-3-.4-2 .9-1 3h-4l-1-3-2-.9-3 .4L2 15l2-2v-2L2 9l2-3.5 3 .4ZM12 8.5a3.5 3.5 0 1 0 .01 0',
flame:'M13 2q2 6-2 9Q9 9 9 7q-5 4-5 8a8 7 0 0 0 16 0q1-6-7-13Z',
clock:'M12 3a9 9 0 1 0 .01 0M12 7v5l3 2',
layers:'m2 7 10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',
play:'M6 4.7Q6 3 8 4l12 7q1.6 1 0 2L8 20q-2 1-2-1Z',
cards:'m5 17-2-12 13-2 .4 2M8 9l12-2 2 13-12 2ZM13 14l4-.7',
pen:'m4 15 12-12q1-1 2 0l3 3q1 1 0 2L9 20l-6 1ZM14 5l5 5M4 15l5 5',
target:'M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5M12 12l9-9M17 3v4h4',
check:'m4 12 5 5L20 6',plus:'M4 12h16M12 4v16',close:'M5 5l14 14M19 5 5 19',menu:'M3 5h18M3 12h18M3 19h18',
star:'m12 2 3 6.4 7 1-5 5 1.2 7-6.2-3.3-6.2 3.3 1.2-7-5-5 7-1Z',
down:'m6 9 6 6 6-6',cal:'M3 6q0-1 1-1h16q1 0 1 1v14H3ZM7 3v4m10-4v4M3 10h18',
cap:'M2 9l10-5 10 5-10 5ZM6 12v5q6 5 12 0v-5M22 9v8',flag:'M5 22V4q4-2 8 0t8 0v10q-4 2-8 0t-8 0'
}
const icon=(name,size=21,fill='none')=>'<svg width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="'+fill+'" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[name]+'"/></svg>'
const btn=(a,t,c='btn',attr='')=>'<button type="button" class="'+c+'" data-a="'+esc(a)+'" '+attr+'>'+t+'</button>'
const ib=(a,i,label)=>btn(a,icon(i),'ghost square','aria-label="'+label+'" title="'+label+'"')
const box=(i,k)=>'<span class="box color'+k+'">'+icon(i,23)+'</span>'
const plural=(n,a,b,c)=>n+' '+(n%100>=11&&n%100<=14?c:n%10===1?a:n%10>1&&n%10<5?b:c)
const wc=n=>plural(n,'слово','слова','слов'),qc=n=>plural(n,'задание','задания','заданий'),pct=(n,d)=>d?Math.round(n*100/d):0
const bar=n=>'<div class="bar"><i style="width:'+n+'%"></i></div>'
const dateLabel=(s,opts={day:'numeric',month:'long'})=>new Date(s+'T12:00:00').toLocaleDateString('ru-RU',opts)
const nav=[['home','Сегодня'],['book','Программа'],['dict','Словарь'],['repeat','Повторение'],['error','Мои ошибки'],['stats','Статистика']]
let page='home',weekIndex=current().w,filter='all',errFilter='active',query='',weekFilter='',active='',result=null,toastTimer,matching=null,showCard=false,menu=false
function toast(t){$('#toast').textContent=t;$('#toast').className='on';clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').className='',3400)}
function streak(){let i=state.days[day()]?.total||state.days[day()]?.words||state.days[day()]?.lessons?0:1,n=0;for(;i<5000;i++){let d=state.days[day(-i)];if(!(d?.total||d?.words||d?.lessons))break;n++}return n}
const brand='<div class="brand"><svg width="40" height="40" viewBox="0 0 44 44"><rect width="44" height="44" rx="13" fill="#ffda38"/><path d="M9 10h7a12 12 0 0 1 0 24H9zm5 5v14h2a7 7 0 0 0 0-14z" fill="#191a1d" fill-rule="evenodd"/><path d="M23 11a11 11 0 0 1 0 22" fill="none" stroke="#191a1d" stroke-width="4"/></svg>Deutsch Dima</div>'
function side(){
 let links=nav.map(([key,t])=>{let count=key==='repeat'?due().length:key==='error'?openErrors().length:0;return btn('page:'+key,icon(key)+t+(count?'<b class="counter">'+count+'</b>':''),'nav '+(key===page?'selected':''))}).join('')
 return '<aside>'+brand+'<nav>'+links+'</nav><div class="foot">'+btn('page:settings',icon('settings')+'Настройки','nav '+(page==='settings'?'selected':''))+'<div class="theme">'+['Светлая','Тёмная'].map((t,i)=>btn('theme:'+i,icon(i?'moon':'sun',17)+t,Number(state.dark)===i?'on':'')).join('')+'</div></div></aside>'
}
function head(title,subtitle,action=''){return '<header><div><h1>'+title+'</h1><p>'+subtitle+'</p></div>'+action+'</header>'}
function home(){
 let l=current(),ms=modules(l),r=state.runs[l.id],n=r?r.qs.length:ms.reduce((a,m)=>a+m.qs.length,0),completed=Object.keys(r?.answers||{}).length
 let start=state.done[l.id]&&!r?'Пройти ещё раз':r?'Продолжить урок':'Начать урок'
 let date=dateLabel(day(),{weekday:'long',day:'numeric',month:'long'}), monday=-((new Date().getDay()+6)%7)
 let weekDays=Array.from({length:7},(_,i)=>state.days[day(monday+i)]||{})
 let stats=weekDays.reduce((r,d)=>[r[0]+(d.lessons||0),r[1]+(d.words||0),r[2]+(d.seconds||0)],[0,0,0])
 let top=btn('page:stats',icon('flame',22,'#ff9348')+plural(streak(),'день','дня','дней'),'streak','title="Дней подряд"')+'<span class="sep"></span>'+btn('page:settings','<b class="avatar">Д</b><span>Дима</span>'+icon('down',17),'profile')
 return head('Hallo, Дима! <span class="wave">👋</span>',date[0].toUpperCase()+date.slice(1),'<div class="row user">'+top+'</div>')+
 '<section class="hero"><img alt="" src="berlin.svg"><div class="herotext"><div class="label">Неделя '+(l.w+1)+' <i></i> День '+(l.d+1)+'</div><h2>'+l.title+'</h2><div class="meta">'+icon('clock',18)+l.min+' мин <span>·</span>'+icon('layers',19)+qc(n)+'</div>'+btn('start:'+l.id,icon('play',17,'currentColor')+start,'btn primary start')+'</div></section>'+
 '<div class="dashboard"><section class="panel plan"><div class="between"><h3>План урока</h3><span class="muted small">'+completed+' из '+n+'</span></div>'+
 ms.map((m,i)=>{let qs=r?r.qs.filter(q=>q.section===i):m.qs,done=r&&qs.every(q=>r.answers[r.qs.indexOf(q)])
 return btn('module:'+i,box(m.icon,i)+'<div class="grow"><strong>'+m.name+'</strong><small>'+m.sub+'</small></div><span class="time">'+m.min+' мин</span><span class="circle '+(done?'complete':'')+'">'+(done?icon('check',15):'')+'</span>','planrow')}).join('')+'</section>'+
 '<section class="panel week"><div class="between"><h3>Моя неделя</h3>'+ib('page:stats','stats','Открыть статистику')+'</div><div class="calendar">'+weekDays.map((d,i)=>'<div class="'+(i===-monday?'today':'')+'">'+['Пн','Вт','Ср','Чт','Пт','Сб','Вс'][i]+'<b class="'+(d.total||d.lessons||d.words?'studied':'')+'">'+(d.total||d.lessons||d.words?icon('check',17):Number(day(monday+i).slice(-2)))+'</b></div>').join('')+'</div><div class="summary">'+[['cap','Пройдено уроков',stats[0]],['dict','Новых слов',stats[1]],['clock','Время занятий',Math.floor(stats[2]/60)+' мин']].map(([i,t,v])=>'<div class="row">'+icon(i,19)+'<span class="grow">'+t+'</span><strong>'+v+'</strong></div>').join('')+'</div></section></div>'+
 (due().length?'<section class="panel between spacer"><h3>Пора повторить '+wc(due().length)+'</h3>'+btn('page:repeat','Повторить','btn primary')+'</section>':'')
}
function lessonRow(l,i){
 let done=state.done[l.id],r=state.runs[l.id]
 return btn('start:'+l.id,box(done?'check':l.test?'flag':'book',done?2:l.test?3:1)+'<div class="grow"><strong>'+esc(l.title)+'</strong><small>'+(i?'День '+i+' · ':'')+l.min+' мин'+(r?' · Выполнено '+Object.keys(r.answers).length+' из '+r.qs.length:done?' · Пройдено'+(done.n?' · '+pct(done.correct,done.n)+'%':''):'')+'</small></div><b class="tag">'+(r?'Продолжить':done?'Повторить':'Начать')+'</b>','planrow')
}
function program(){
 const done=lessons.filter(l=>state.done[l.id]).length
 return head('Программа','12 недель · '+done+' из 84 уроков пройдено',btn('newlesson',icon('plus',18)+'Добавить урок','btn primary'))+bar(pct(done,84))+
 '<div class="weekgrid">'+weeks.map((w,i)=>btn('week:'+i,'<b>Неделя '+(i+1)+'</b><small>'+w.title+'</small>',weekIndex===i?'picked':'')).join('')+'</div><section class="panel"><h3>'+weeks[weekIndex].title+'</h3><p>'+weeks[weekIndex].grammar+'</p>'+lessons.filter(l=>l.w===weekIndex).map((l,i)=>lessonRow(l,i+1)).join('')+'</section>'+(state.custom.length?'<section class="panel spacer"><h3>Мои уроки</h3>'+state.custom.map(l=>lessonRow(l)).join('')+'</section>':'')
}
function tabs(list,key,val){return '<div class="tabs">'+list.map(([v,t])=>btn(key+':'+v,t,v===val?'active':'')).join('')+'</div>'}
function filtered(){
 let term=query.trim().toLowerCase()
 return allWords().filter(w=>(weekFilter===''||String(w.week)===weekFilter)&&(!term||[w.de,w.tr,w.forms,w.ex].join(' ').toLowerCase().includes(term))&&(filter==='all'||filter==='star'&&state.favorites.includes(w.id)||filter==='mine'&&w.week===undefined||filter==='learn'&&state.srs[w.id]))
}
function results(){
 let ws=filtered()
 return '<div class="between"><p>Найдено — '+ws.length+'</p>'+(ws.length?btn('train',icon('cards',18)+'Карточки · '+Math.min(ws.length,20),'btn'):'')+'</div>'+ws.map(w=>'<article class="panel word"><div class="between"><h3 lang="de">'+esc(w.de)+'</h3>'+btn('fav:'+w.id,icon('star',21,state.favorites.includes(w.id)?'#ffda38':'none'),'ghost square','aria-label="Избранное" aria-pressed="'+state.favorites.includes(w.id)+'"')+'</div><div>'+esc(w.tr)+'</div><p>'+esc(w.forms)+'</p><div class="example">'+esc(state.srs[w.id]?.example||w.ex)+'<small>'+esc(state.srs[w.id]?.example?'':w.ru)+'</small></div>'+(state.srs[w.id]?'<small>Повторение · '+dateLabel(state.srs[w.id].due)+'</small>':'')+'</article>').join('')+(!ws.length?'<p>Слов по этим условиям пока нет.</p>':'')
}
function dictionary(){return head('Словарь',wc(allWords().length)+' и выражений в базе',btn('newword',icon('plus',18)+'Добавить слово','btn primary'))+tabs([['all','Все'],['learn','Изучаю'],['star','Избранное'],['mine','Мои слова']],'filter',filter)+'<div class="row search"><input aria-label="Поиск" id="search" value="'+esc(query)+'" placeholder="Поиск по слову или переводу"><select aria-label="Неделя" id="weekselect"><option value="">Все недели</option>'+weeks.map((w,i)=>'<option value="'+i+'" '+(weekFilter===String(i)?'selected':'')+'>Неделя '+(i+1)+'</option>').join('')+'</select></div><div id="results">'+results()+'</div>'}
function review(){
 let ids=due(),later=Object.keys(state.srs).filter(id=>word(id)&&!ids.includes(id)).sort((a,b)=>state.srs[a].due.localeCompare(state.srs[b].due))
 return head('Повторение','Интервалы растут после каждого успешного ответа.')+'<section class="panel"><h3>'+ (ids.length?'Сегодня на повторение — '+wc(ids.length):'Все повторения на сегодня выполнены')+'</h3><p>После «Помню» интервалы составят 1, 2, 4, 7, 14, 30 и 60 дней. После ошибки или «Ещё раз» слово вернётся завтра. До пяти слов автоматически попадают в начало обычного урока.</p><div class="row wrap">'+(ids.length||state.runs.review?btn('review',state.runs.review?'Продолжить повторение':'Повторить сейчас','btn primary'):'')+btn('page:dict','Выбрать слова')+'</div></section><section class="panel spacer"><h3>Расписание</h3>'+([...ids,...later].map(id=>'<div class="line between"><strong>'+esc(word(id).de)+'</strong><span>'+(ids.includes(id)?'Сегодня':dateLabel(state.srs[id].due))+'</span></div>').join('')||'<p>Начни урок или открой карточки в словаре, чтобы составить расписание.</p>')+'</section>'
}
const grammarError=e=>!['Лексика','Чтение','Перевод','Словосочетания'].includes(e.task.group)
function filteredErrors(){return Object.values(state.errors).sort((a,b)=>b.time-a.time).filter(e=>errFilter==='fixed'?e.fixed:!e.fixed&&(errFilter!=='gram'||grammarError(e)))}
function errors(){
 let list=filteredErrors()
 return head('Мои ошибки','Ошибочные ответы возвращаются в следующие уроки.',list.length?btn('drill','Тренировать · '+list.length,'btn primary'):'')+tabs([['active','Активные'],['gram','Грамматика'],['fixed','Исправленные']],'err',errFilter)+
 (list.map(e=>'<article class="panel spacer"><div class="between"><b>'+esc(e.task.group)+'</b>'+btn('redo:'+e.task.id,'Повторить')+'</div><p>'+esc(e.task.q||e.task.prompt)+'</p><div class="bad">'+esc(e.raw)+'</div><div class="good">'+esc(e.task.a||e.task.ids.map(id=>word(id).de+' — '+word(id).tr).join(', '))+'</div><p>'+esc(e.task.why||'Запомни эти пары и собери их ещё раз.')+'</p><small>'+plural(e.count,'ошибка','ошибки','ошибок')+'</small></article>').join('')||'<section class="panel spacer"><h3>Здесь пока нет ошибок</h3><p>После проверки здесь появятся задания с твоим ответом, правильным вариантом и разбором.</p>'+btn('page:book','К программе')+'</section>')
}
function stats(){
 let ds=Object.values(state.days),sum=k=>ds.reduce((a,d)=>a+d[k],0),n=lessons.filter(l=>state.done[l.id]).length
 return head('Статистика','Результаты за всё время')+'<div class="statgrid">'+[[n+' / 84','Уроки курса'],[Object.keys(state.srs).length,'Слов в работе'],[sum('total')?pct(sum('correct'),sum('total'))+'%':'—','Точность'],[Math.floor(sum('seconds')/60)+' мин','Время занятий']].map(([v,t])=>'<section class="panel"><h2>'+v+'</h2><small>'+t+'</small></section>').join('')+'</div><section class="panel spacer"><h3>Последние 7 дней</h3>'+Array.from({length:7},(_,i)=>{let d=day(i-6),m=Math.floor((state.days[d]?.seconds||0)/60);return '<div class="row line"><span>'+dateLabel(d,{day:'numeric',month:'short'})+'</span>'+bar(Math.min(100,pct(m,state.goal)))+'<b>'+m+' мин</b></div>'}).join('')+'<small>Цель — '+state.goal+' минут в день. Время считается во время работы над заданиями.</small></section><section class="panel spacer"><h3>История занятий</h3><p>Точность учитывает автоматически проверенные задания. Карточки и самопроверка в неё не входят.</p>'+state.history.map(h=>'<div class="line between"><div>'+esc(h.title)+'<small>'+dateLabel(h.date)+'</small></div><b>'+(h.n?h.correct+' / '+h.n:qc(h.count))+'</b></div>').join('')+'</section><section class="panel spacer"><h3>Мои тексты</h3>'+ (state.texts.map((t,i)=>'<details><summary>'+esc(t.title)+' · '+dateLabel(t.date)+'</summary><p>'+esc(t.q)+'</p><div class="pre">'+esc(t.raw)+'</div>'+tutorBox(t,i)+'</details>').join('')||'<p>Здесь сохраняются письменные работы.</p>')+'</section>'
}
function settings(){return head('Личный кабинет','Технический немецкий')+syncPanel()+tutorSettings()+'<section class="panel spacer"><h3>Индивидуальный план</h3><p>12 недель практики для работы и жизни в Германии. Уделяем внимание управлению, порядку слов, пассиву, прошедшему времени, окончаниям, орфографии и устойчивым сочетаниям.</p><label>Дневная цель в минутах<select id="goal">'+[30,35,40,45,50,55,60].map(g=>'<option '+(g===state.goal?'selected':'')+'>'+g+'</option>').join('')+'</select></label></section><section class="panel spacer"><h3>Прогресс и резервные копии</h3><p>Копия содержит ответы, словарь и тексты. Ключи доступа в неё не входят. Восстановление заменит текущие результаты, в том числе в подключённом облаке.</p><div class="row wrap">'+btn('export','Сохранить копию','btn primary')+btn('import','Восстановить из файла')+(canSend()?btn('sendcopy','Поделиться копией…'):'')+'</div></section><section class="panel spacer"><h3>Занятия без интернета</h3><p id="offline">'+offlineLabel+'</p><p>Чтобы открывать курс с главного экрана, добавь сайт на него через меню браузера. Первый раз запусти приложение с интернетом.</p></section><section class="panel spacer"><h3>Клавиатура</h3><p>Tab — переход по элементам, Enter — проверка и продолжение, цифры — выбор ответа, пробел — переворот карточки, Ctrl + Enter — сохранение текста. Для ввода ä, ö, ü, ß есть отдельные кнопки.</p></section>'}

const chars=()=>'<div class="row wrap chars">'+[...'äöüßÄÖÜ'].map(c=>btn('char:'+c,c,'btn')).join('')+'</div>'
function lookupText(value){
 const line=String(value??'')
 if(line.includes('<')||!/[a-zäöüß]/i.test(line))return esc(line)
 let html='',pos=0
 for(const m of line.matchAll(/[a-zäöüßẞ]+(?:[-’'][a-zäöüßẞ]+)*/gi)){
  html+=esc(line.slice(pos,m.index))+tapWords(m[0])
  pos=m.index+m[0].length
 }
 return '<span class="sourceSentence">'+html+esc(line.slice(pos))+'</span>'
}
function practice(){
 let r=state.runs[active],i=r.at,q=r.qs[i],ans=r.answers[i],draft=r.draft[i],body='',footer='',lock=ans?'disabled':''
 let submit=btn('submit','Проверить','btn primary'), field=(text='',rows=2)=>'<textarea rows="'+rows+'" id="answer" lang="de" spellcheck="false" aria-label="Твой ответ" placeholder="Напиши ответ…" '+lock+'>'+esc(text)+'</textarea>'+(!ans?chars():'')
 let feedback=''
 if(q.type==='card'){
  let w=word(q.wid),front=active.startsWith('day')||!!lesson(active)
  body='<p>Вспомни '+(front?'перевод':'немецкое слово')+' и переверни карточку.</p>'+btn('flip','<h2>'+esc(front?w.de:w.tr)+'</h2>'+(showCard||ans?'<h3>'+esc(front?w.tr:w.de)+'</h3><p>'+esc(w.forms)+'</p><div>'+esc(state.srs[w.id]?.example||w.ex)+'</div><small>'+esc(state.srs[w.id]?.example?'':w.ru)+'</small>':'<small>Показать ответ</small>'),'flash')
  footer=showCard?btn('card:0','Ещё раз')+btn('card:1','Помню','btn primary'):btn('flip','Перевернуть','btn primary')
 }else{
  body=(q.repeat?'<b class="tag">Из прошлых ошибок</b>':'')+'<p>'+lookupText(q.prompt||'Письменное задание')+'</p>'+(q.passage?'<div class="passage" lang="de">'+sentenceBlock(q.passage)+'</div>':'')+'<h2>'+lookupText(q.q)+'</h2>'+(q.hint?'<p>'+lookupText(q.hint)+'</p>':'')
  if(q.lines)body=readingView(q,ans)
  if(!ans&&q.ref&&q.type==='type'){const w=word(q.ref);body+='<details class="wordHint"><summary>Подсказка</summary><p>'+esc(w.de.slice(0,noun(w)?5:1))+'…</p></details>'}
  if(q.type==='choose'&&q.opts.some(s=>/[a-zäöüß]/i.test(s)))body+=btn('translateChoices','Перевести слова в вариантах','choiceLink','aria-expanded="false"')+'<div id="choiceTranslations" lang="de" hidden></div>'
  if(q.type==='choose'){body+='<div class="options">'+q.opts.map((s,k)=>btn('pick:'+k,'<kbd>'+(k+1)+'</kbd>'+esc(s),'option '+(ans&&s===q.a?'right':ans&&ans.raw===s?'wrong':''),lock)).join('')+'</div>'}
  if(q.type==='type'||q.type==='fix'){body+=field(draft??(q.type==='fix'?q.q:''));footer=(q.ref&&!ans?btn('forgot','Не знаю'):'')+submit}
  if(q.type==='order'){
   let used=draft||[]
   body+='<div class="tiles linebox">'+used.map(k=>btn('tile:'+k,esc(q.tiles[k]),'btn',lock)).join('')+'</div><div class="tiles">'+q.tiles.map((s,k)=>used.includes(k)?'':btn('tile:'+k,esc(s),'btn',lock)).join('')+'</div>';footer=btn('clear','Сбросить')+submit
  }
  if(q.type==='match'){
   let picked=draft||{},ids=q.ids
   body+='<div class="pairs">'+[ids,q.right].map((list,col)=>'<div>'+list.map(id=>{let num=col?ids.findIndex(k=>picked[k]===id):picked[id]?ids.indexOf(id):-1
   let status=ans?(col?num>=0&&ids[num]===id:picked[id]===id)?'right':'wrong':matching===id&&!col?'highlight':''
   return btn((col?'right:':'left:')+id,(num>=0?'<kbd>'+(num+1)+'</kbd>':'')+esc(col?word(id).tr:word(id).de),'option '+status,lock)}).join('')+'</div>').join('')+'</div><small>Выбери слово слева, затем его перевод справа.</small>';footer=btn('clear','Сбросить')+submit
  }
  if(q.type==='write'){
   body+='<p>Цель — от '+q.min+' слов. Используй лексику по теме.</p><div class="tiles">'+q.ids.map(id=>'<b class="tag">'+lookupText(word(id).de)+'</b>').join('')+'</div>'+field(draft||'',7)+'<small id="count">'+wc(writing(q,draft||'').count)+'</small><small>После сохранения можно запросить разбор с ИИ.</small>';footer=btn('submit','Сохранить текст','btn primary')
  }
 }
 if(ans){
  let final=Object.keys(r.answers).length===r.qs.length
  footer=btn('next',final?'Завершить':'Дальше','btn primary')
  if(q.type==='write'){
   let res=writing(q,ans.raw)
   feedback='<div class="feedback"><b>Текст сохранён · '+wc(res.count)+'</b><p>Проверены объём и отдельные грамматические формы. Для проверки смысла и связности запроси разбор ниже.</p>'+res.notes.map(n=>'<p>'+esc(n)+'</p>').join('')+'<p>Проверь, ответил ли ты на все вопросы и стоит ли глагол в конце после weil и dass.</p>'+(q.sample?'<details><summary>Фразы для сравнения</summary>'+lookupText(q.sample)+'</details>':'')+'</div>'
   const idx=state.texts.findIndex(t=>t.q===q.q&&t.raw===ans.raw)
   feedback+=tutorBox(state.texts[idx],idx)
   footer=btn('revise','Доработать')+footer
  }else if(q.type!=='card'){
   let solution=q.type==='match'?q.ids.map(id=>word(id).de+' — '+word(id).tr).join('\n'):q.a
   feedback='<div role="status" class="feedback '+(ans.ok?'right':'wrong')+'"><b>'+(ans.self?'Зачтено самостоятельно':ans.ok?'Верно!':q.translate?'Ответ отличается от образца':'Разберём ошибку')+'</b>'+(!ans.ok&&!q.ref?'<div class="pre">'+lookupText(solution)+'</div>':'')+'<div class="pre">'+lookupText([ans.msg,q.why].filter(Boolean).join('\n'))+'</div>'+(q.ref&&word(q.ref)?.ex?'<details><summary>Пример в контексте</summary>'+lookupText(word(q.ref).ex)+'<small>'+esc(word(q.ref).ru)+'</small></details>':'')+(!ans.ok&&q.translate?btn('accept','Мой вариант равнозначен','btn'):'')+'</div>'
  }
 }
 return '<div class="lesson"><div class="between"><div><small>'+esc(r.title)+'</small><h3>'+esc(r.names[q.section])+'</h3></div>'+ib('leave','close','Выйти с сохранением')+'</div><div class="row progress">'+bar(pct(Object.keys(r.answers).length,r.qs.length))+'<span>'+(i+1)+' / '+r.qs.length+'</span></div><section class="panel exercise">'+body+feedback+'<div class="actions">'+footer+'</div></section><small class="center">Сохранено в браузере</small></div>'
}
function completed(){return '<section class="panel center finish">'+box('check',2)+'<h1>Готово, Дима!</h1><p>'+esc(result.title)+' · '+qc(result.count)+'</p>'+(result.n?'<h2>'+pct(result.correct,result.n)+'% верно</h2><p>'+result.correct+' из '+result.n+' заданий с автоматической проверкой</p>':'')+'<div class="row wrap">'+(openErrors().length?btn('page:error','Разобрать ошибки'):'')+btn('page:home','На главную','btn primary')+'</div></section>'}
function render(reset=false){
 document.body.className=(state.dark?'dark ':'')+(menu?'menu':'')
 let content=({home,book:program,dict:dictionary,repeat:review,error:errors,stats,settings,practice,completed})[page]()
 $('#layout').innerHTML=side()+'<button aria-label="Закрыть меню" class="veil" data-a="menu"></button><main><div class="mobile">'+ib('menu','menu','Открыть меню')+brand+'</div><div class="inner">'+syncBadge()+(warning?'<p class="bad">'+esc(warning)+'</p>':'')+content+'</div></main>'
 if(reset)window.scrollTo(0,0)
 if(page==='practice'&&$('#answer:not(:disabled)')&&innerWidth>700){let f=$('#answer');f.focus({preventScroll:true});f.setSelectionRange(f.value.length,f.value.length)}
}
function go(next){menu=false;page=next;showCard=false;matching=null;render(true)}
function launch(id,section){
 let l=lesson(id),r=state.runs[id]||makeRun(id,modules(l),l.title)
 if(section!==undefined){let k=r.qs.findIndex((q,i)=>q.section===section&&!r.answers[i]);r.at=k>=0?k:r.qs.findIndex(q=>q.section===section)}
 active=id;save();go('practice')
}
function train(id,title,qs){
 if(!qs.length&&!state.runs[id])return
 if(!state.runs[id])makeRun(id,[{name:title,qs}],title)
 active=id;save();go('practice')
}
function next(r){
 let i=r.qs.findIndex((q,j)=>!r.answers[j]&&j>r.at)
 if(i<0)i=r.qs.findIndex((q,j)=>!r.answers[j])
 if(i<0){result=finish(r);active='';go('completed');return}
 r.at=i;save();go('practice')
}
function exerciseAction(a,v){
 let r=state.runs[active],i=r.at,q=r.qs[i],ans=r.answers[i],d=r.draft[i]
 if(a==='leave'){syncNotify(true);return go(lesson(active)?'book':active==='review'?'repeat':active.startsWith('cards')?'dict':'error')}
 if(a==='next'&&ans)return next(r)
 if(a==='accept'&&ans&&!ans.ok&&q.translate){ans.ok=ans.self=true;track().total--;if(ans.prior)state.errors[q.id]=ans.prior;else delete state.errors[q.id];save();return render()}
 if(a==='revise'&&ans){let j=state.texts.findIndex(t=>t.raw===ans.raw&&t.q===q.q);if(j>=0&&!state.texts[j].review&&state.texts[j]!==tutor.pending)state.texts.splice(j,1);delete r.answers[i];save();return render()}
 if(ans)return
 if(a==='flip')showCard=!showCard
 else if(a==='card'){record(r,q,v,{ok:v==='1'});return next(r)}
 else if(a==='clear'){delete r.draft[i];matching=null}
 else if(a==='left'){matching=v}
 else if(a==='right'){
  if(!matching)return toast('Сначала выбери слово слева')
  let pairs=r.draft[i]??={};for(let k in pairs)if(pairs[k]===v)delete pairs[k];pairs[matching]=v;matching=null
 }else if(a==='tile'){let used=r.draft[i]??=[];if(used.includes(+v))used.splice(used.indexOf(+v),1);else used.push(+v)}
 else if(a==='forgot'&&q.ref){record(r,q,'Не знаю',{ok:false});save();render();return}
 else if(a==='submit'||a==='pick'){
  let raw=d??'',res
  if(q.type==='match'){
   if(!d||Object.keys(d).length!==q.ids.length)return toast('Собери все пары')
   raw=q.ids.map(id=>word(id).de+' — '+word(d[id]).tr).join(', ');res={ok:q.ids.every(id=>id===d[id])}
  }else if(q.type==='order'){
   if(d?.length!==q.tiles.length)return toast('Используй все слова')
   raw=d.map(k=>q.tiles[k]).join(' ')
  }else if(q.type==='choose')raw=q.opts[+v]
  else if(q.type==='write'){
   if(writing(q,raw).count<5||!/[a-zäöüß]/i.test(raw))return toast('Напиши хотя бы пять слов на немецком')
   res={ok:true}
  }else if(!raw.trim())return toast('Сначала введи ответ')
  res??=grade(q,raw)
  if(q.translate)res.prior=state.errors[q.id]&&{...state.errors[q.id]}
  record(r,q,raw,res)
 }else return
 save();render()
 if(r.answers[i]){
  if(q.type==='write')$('.aiReview')?.scrollIntoView({block:'start'})
  else $('.actions').scrollIntoView({block:'nearest'})
 }
}
function modal(title,content,submit){
 $('#modal').innerHTML='<div class="between"><h3>'+title+'</h3>'+ib('dismiss','close','Закрыть')+'</div><form id="actionform">'+content+'<div class="actions">'+btn('dismiss','Отмена')+'<button class="btn primary">'+submit+'</button></div></form>'
 $('#modal').showModal()
}
const input=(name,t,p='',required=true)=>'<label>'+t+'<input '+(required?'required':'')+' name="'+name+'" maxlength="250" placeholder="'+esc(p)+'"></label>'
let restoreData
function newword(){
 modal('Добавить слово',input('de','Немецкое слово с артиклем или выражение','die Schraube')+chars()+input('tr','Перевод','винт')+input('forms','Формы слова','Schrauben',false)+input('ex','Пример употребления','Die Schraube ist zu kurz.',false)+input('ru','Перевод примера','Винт слишком короткий.',false),'Добавить')
}
function newlesson(){
 modal('Новый урок',input('title','Название')+'<label>Слова из словаря · от 1 до 15<input id="wordfind" placeholder="Поиск по словарю"></label><div class="chooser">'+allWords().map(w=>'<label><input type="checkbox" name="ids" value="'+w.id+'">'+esc(w.de+' — '+w.tr)+'</label>').join('')+'</div>'+input('sent','Фраза для сборки из слов','',false)+input('ru','Перевод фразы','',false)+input('writing','Задание для письменной работы','',false),'Создать урок')
}
let lastInput,lastActivity=Date.now()
document.addEventListener('focusin',e=>{if(e.target.matches('textarea,input[type=text],input:not([type])'))lastInput=e.target})
document.addEventListener('click',e=>{
 lastActivity=Date.now()
 let el=e.target.closest('[data-a]');if(!el)return
 let [a,v]=el.dataset.a.split(':')
 if(a==='lookup'){
  e.preventDefault()
  try { showTranslation(el) }
  catch(err){console.error(err);toast('Не удалось открыть перевод. Обнови страницу и попробуй ещё раз.')}
  return
 }
 if(a==='learnReading')return learnReading()
 if(a==='manualReading'){$('#modal').close();newword();$('#actionform').dataset.lookup='1';$('#actionform input[name=de]').value=selectedLexeme.entry.de;$('#actionform input[name=ex]').value=selectedLexeme.context;return}
 if(a==='translateChoices'){
  const r=state.runs[active],q=r.qs[r.at],area=$('#choiceTranslations')
  area.hidden=!area.hidden;el.setAttribute('aria-expanded',String(!area.hidden))
  area.innerHTML=area.hidden?'':q.opts.map((s,i)=>'<p>'+(i+1)+'. '+lookupText(s)+'</p>').join('');return
 }
 if(a.startsWith('ai'))return tutorAction(a,v)
 if(a==='menu'){menu=!menu;document.body.classList.toggle('menu',menu);return}
 if(a==='page'){if(v==='book')weekIndex=current().w;return go(v)}
 if(a==='theme'){state.dark=!!+v;save();document.body.classList.toggle('dark',state.dark);$('aside').outerHTML=side();return}
 if(a==='start')return launch(v)
 if(a==='module')return launch(current().id,+v)
 if(a==='week'){weekIndex=+v;return render()}
 if(a==='filter'){filter=v;return render()}
 if(a==='err'){errFilter=v;return render()}
 if(a==='fav'){let f=state.favorites;if(f.includes(v))f.splice(f.indexOf(v),1);else f.push(v);save();$('#results').innerHTML=results();return}
 if(a==='train'){let ids=filtered().map(w=>w.id),id='cards-'+filter+'-'+weekFilter+'-'+encodeURIComponent(query);return train(id,'Карточки словаря',mix(ids).slice(0,20).map(card))}
 if(a==='review')return train('review','Интервальное повторение',due().slice(0,10).map(card))
 if(a==='drill')return train('mistakes-'+errFilter,'Работа над ошибками',filteredErrors().map(e=>e.task))
 if(a==='redo')return train('redo-'+v,'Работа над ошибками',[state.errors[v].task])
 if(a==='newword')return newword()
 if(a==='newlesson')return newlesson()
 if(a==='dismiss'){restoreData=null;return $('#modal').close()}
 if(a==='char'){
  let f=lastInput?.isConnected?lastInput:$('#answer');if(f){f.focus();f.setRangeText(v,f.selectionStart,f.selectionEnd,'end');f.dispatchEvent(new Event('input',{bubbles:true}))}return
 }
 if(a==='sendcopy')return shareCopy()
 if(a==='export'){
 let link=document.createElement('a');link.href=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:'application/json'}));link.download='Deutsch-Dima-'+day()+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000);return
 }
 if(a==='syncsettings'){go('settings');return}
 if(a==='import')return $('#restore').click()
 if(page==='practice')exerciseAction(a,v)
})
document.addEventListener('input',e=>{
 lastActivity=Date.now()
 let f=e.target
 if(f.dataset?.intent!==undefined){
  const t=state.texts[+f.dataset.intent]
  if(t&&t!==tutor.pending){t.intent=f.value.slice(0,600);save()}
  return
 }
 if(f.id==='search'){query=f.value;$('#results').innerHTML=results()}
 if(f.id==='wordfind')document.querySelectorAll('.chooser label').forEach(l=>l.hidden=!l.textContent.toLowerCase().includes(f.value.toLowerCase()))
 if(f.id==='answer'){let r=state.runs[active];r.draft[r.at]=f.value;save();if($('#count'))$('#count').textContent=wc(writing(r.qs[r.at],f.value).count)}
})
document.addEventListener('submit',e=>{
 e.preventDefault();let data=new FormData(e.target),get=k=>String(data.get(k)||'').trim(),id='u'+Date.now()
 if(data.has('de')){
  if(!get('de')||!get('tr'))return toast('Заполни слово и перевод')
  if(allWords().some(w=>norm(w.de)===norm(get('de'))&&norm(w.tr)===norm(get('tr'))))return toast('Это слово уже есть в словаре')
  state.added.unshift({id,de:get('de'),tr:get('tr'),forms:get('forms'),ex:get('ex'),ru:get('ru')});if(e.target.dataset.lookup){state.srs[id]={stage:0,due:day(),last:'',example:get('ex')};track().words++;selectedLexeme=null}query='';filter='mine';weekFilter=''
 }else if(data.has('title')){
  let ids=data.getAll('ids')
  if(!get('title')||!ids.length||ids.length>15)return toast('Укажи название и выбери от 1 до 15 слов')
  if(get('sent')&&(!get('ru')||!get('sent').includes(' ')))return toast('Добавь фразу из нескольких слов и перевод')
  state.custom.unshift({id,title:get('title'),ids,sent:get('sent'),ru:get('ru'),writing:get('writing'),min:ids.length*3+5})
 }else if(restoreData){state=restoreData;upgradeCourse(state);restoreData=null;active='';weekIndex=current().w}
 $('#modal').close();save();render();toast('Сохранено')
 if(data.has('title'))$('.spacer:last-child')?.scrollIntoView()
})
document.addEventListener('change',async e=>{
 let f=e.target
 if(f.id==='weekselect'){weekFilter=f.value;$('#results').innerHTML=results()}
 if(f.id==='goal'){state.goal=+f.value;save();toast('Цель обновлена')}
 if(f.id==='restore'&&f.files[0]){
 try{
 let data=JSON.parse(await f.files[0].text())
 if(!validProgress(data)||data.version!==1||Object.keys(initial()).some(k=>typeof data[k]!==typeof initial()[k]||Array.isArray(data[k])!==Array.isArray(initial()[k])||data[k]===null))throw Error()
 if(!data.added.every(w=>/^u\d+$/.test(w.id)&&typeof w.de==='string'&&typeof w.tr==='string')||!data.custom.every(l=>/^u\d+$/.test(l.id)&&l.ids.every(id=>[...words,...data.added].some(w=>w.id===id))))throw Error()
 restoreData=data;modal('Восстановить прогресс?','<p>Копия содержит '+Object.keys(data.done).length+' завершённых уроков. Она заменит текущие результаты.</p>','Восстановить')
 }catch{toast('Не удалось прочитать копию Deutsch Dima')}finally{f.value=''}
 }
})
document.addEventListener('keydown',e=>{
 lastActivity=Date.now()
 if($('#modal').open||e.isComposing||e.target.dataset?.intent!==undefined||e.target.id==='cloudKey')return
 if(e.key==='Escape'&&menu)return $('.veil').click()
 if(page!=='practice')return
 let r=state.runs[active],q=r.qs[r.at],ans=r.answers[r.at]
 if(e.key==='Escape')return exerciseAction('leave')
 if(e.key==='Enter'&&(!e.target.closest('button')||e.ctrlKey)){
  if(q.type==='write'&&!e.ctrlKey&&!ans)return
  e.preventDefault();if(!e.repeat)$(ans?'[data-a=next]':q.type==='card'?'[data-a=flip]':'[data-a=submit]')?.click()
 }else if(e.key===' '&&q.type==='card'&&!e.target.closest('button')){e.preventDefault();exerciseAction('flip')}
 else if(!ans&&/^[1-9]$/.test(e.key)){
  if(q.type==='choose')document.querySelectorAll('.option')[+e.key-1]?.click()
  if(q.type==='card'&&showCard&&+e.key<=2)exerciseAction('card',String(+e.key-1))
 }
})
setInterval(()=>{if(page==='practice'&&!document.hidden&&Date.now()-lastActivity<120000){const elapsed=track().seconds+=5;save(elapsed%60===0)}},5000)

function backupFile(){
 return new File([JSON.stringify(state)],'Deutsch-Dima-'+day()+'.json',{type:'application/json'})
}
function canSend(){
 try{return !!navigator.share&&!!navigator.canShare?.({files:[backupFile()]})}catch{return false}
}
async function shareCopy(){
 try{await navigator.share({files:[backupFile()]})}
 catch(e){if(e.name!=='AbortError')toast('Нажми «Сохранить копию» и перенеси файл вручную.')}
}
let offlineLabel='Для работы без интернета открой сайт по HTTPS в обычном браузере.'
function offlineStatus(text){
 offlineLabel=text
 if($('#offline'))$('#offline').textContent=text
}
if(location.protocol!=='file:'&&'serviceWorker' in navigator){
 offlineStatus('Курс загружается для занятий без интернета…')
 navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(reg=>{
   if(reg.installing)reg.installing.addEventListener('statechange',e=>{
    if(e.target.state==='redundant'&&!reg.active)offlineStatus('Не удалось загрузить курс. Проверь подключение и обнови страницу.')
   })
   return navigator.serviceWorker.ready
 }).then(()=>offlineStatus('Курс сохранён на устройстве. Можно заниматься без интернета.'))
 .catch(()=>offlineStatus('Не удалось сохранить курс для занятий без интернета. Открой сайт в обычном браузере.'))
}
if(['#sync','#ai'].includes(location.hash))page='settings'
render()
startCloud()
startTutor().then(()=>{if(location.hash==='#ai')$('#ai')?.scrollIntoView({block:'center'})})
