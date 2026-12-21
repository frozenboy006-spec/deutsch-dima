const KEY='deutsch-dima.v1'
const initial=()=>({version:1,dark:false,goal:35,added:[],custom:[],runs:{},done:{},errors:{},srs:{},favorites:[],days:{},history:[],texts:[]})
let state=initial(),warning=''
try{Object.assign(state,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch{warning='Не удалось открыть хранилище браузера. Сохраните резервную копию в настройках.'}
let syncNotify=()=>{}
const save=(notify=true)=>{try{localStorage.setItem(KEY,JSON.stringify(state));if(notify)syncNotify()}catch{warning='Нет места для сохранения. Выгрузите резервную копию в настройках.';if(typeof toast==='function')toast(warning)}}
const day=(n=0)=>{let d=new Date();d.setDate(d.getDate()+n);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function track(){return state.days[day()]??={seconds:0,total:0,correct:0,words:0,lessons:0}}
const allWords=()=>[...state.added,...words],word=id=>allWords().find(x=>x.id===id),allLessons=()=>[...lessons,...state.custom],lesson=id=>allLessons().find(x=>x.id===id)
const due=()=>Object.keys(state.srs).filter(id=>word(id)&&state.srs[id].due<=day()).sort((a,b)=>state.srs[a].due.localeCompare(state.srs[b].due))
const openErrors=()=>Object.values(state.errors).filter(e=>!e.fixed).sort((a,b)=>b.time-a.time)
const current=()=>lessons.find(x=>state.runs[x.id])||lessons.find(x=>!state.done[x.id])||lessons.at(-1)
const mix=a=>{let b=a.slice();for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function remember(id,ok){
 let r=state.srs[id]
 if(!r)track().words++
 let stage=ok?Math.min((r?.stage||0)+(r?.last===day()&&r.stage?0:1),7):0
 state.srs[id]={...r,stage,due:day([1,1,2,4,7,14,30,60][stage]),last:day()}
}
const norm=s=>String(s).normalize('NFC').toLowerCase().trim().replace(/\s+/g,' ').replace(/\s+([,.!?])/g,'$1').replace(/[.!?]+$/,'').replace(/, /g,' ').replaceAll('ё','е')
const noun=w=>/^(der|die|das) /.test(w.de)
const card=id=>({type:'card',id:'card'+id,wid:id,group:'Лексика'})
function vocab(w,rev=false){
 let opts=rev?mix([w.tr,...mix(words.filter(v=>v.tr!==w.tr&&v.week===w.week&&noun(w)===noun(v)).length>=3?words.filter(v=>v.tr!==w.tr&&v.week===w.week&&noun(w)===noun(v)):words.filter(v=>v.tr!==w.tr&&noun(w)===noun(v))).slice(0,3).map(v=>v.tr)]):null
 return {type:rev?'choose':'type',id:(rev?'tr':'de')+w.id,prompt:rev?'Выбери перевод':noun(w)?'Переведи на немецкий с артиклем':'Переведи на немецкий',q:rev?w.de:w.tr,a:rev?w.tr:w.de,opts,why:w.de+' — '+w.tr+(w.forms?' · '+w.forms:''),group:'Лексика',ref:w.id}
}
function task(t,k){
 const common={id:k+t.i,group:t.gram,why:t.why}
 if(k==='gap')return {...common,type:'choose',prompt:'Выбери подходящую форму',q:t.gap,opts:mix([t.hit,t.bad]),a:t.hit}
 if(k==='fix')return {...common,type:'fix',prompt:'Исправь ошибку в предложении',q:t.wrong,a:t.ex}
 if(k==='order')return {...common,type:'order',prompt:'Составь предложение, начиная с «'+t.ex.split(' ')[0]+'»',q:t.ru,a:t.ex,tiles:mix(t.ex.split(' ')),group:'Порядок слов'}
 if(k==='phrase'){let target=word(t.ids[2]);let i=t.ex.toLowerCase().indexOf(target.de.replace(/^(der|die|das) /,'').toLowerCase());if(i>=0){let s=target.de.replace(/^(der|die|das) /,'');return {...common,type:'type',prompt:'Вставь слово или выражение по смыслу',q:t.ex.slice(0,i)+'___'+t.ex.slice(i+s.length),hint:target.tr,a:t.ex.slice(i,i+s.length),group:'Словосочетания',why:t.ex+' — '+t.ru}}return {...common,type:'type',prompt:'Восстанови пропуск',q:t.gap,hint:t.ru,a:t.hit}}
 return {...common,type:'type',prompt:'Переведи предложение на немецкий',q:t.ru,a:t.ex,group:'Перевод',hint:'Начни с «'+t.ex.split(' ')[0]+'». Используй лексику урока.',why:t.why+' Проверка по образцу допускает другие варианты через самопроверку.',translate:true}
}
function modules(l){
 const custom=l.w===undefined,w=weeks[l.w],test=l.test,review=l.d===5,t=w?.items[l.d]
 const items=custom?[]:t?[t]:w.items
 const ids=custom?l.ids:items.flatMap(u=>u.ids)
 let a=[],b=[],c=[],d=[]
 const recall=(id,k)=>vocab(word(id),k%3===0)
 if(t){
  const carry=due().filter(id=>!ids.includes(id)).slice(0,5)
  a=carry.map((id,i)=>({...recall(id,i+1),repeat:true})).concat(ids.map((id,i)=>recall(id,i+t.i)))
  b=[task(t,['gap','fix','gap','fix','gap'][l.d])]
  if(t.i===0){
   b.push({type:'choose',id:'case0',group:'Управление',prompt:'Ты отправляешь чертёж в цех. Выбери предлог и падеж.',q:'Ich schicke die neue Version ___ Werkstatt.',opts:mix(['an die','an der','zur der']),a:'an die',why:'Etwas an jemanden schicken — отправить что-то адресату. После an здесь нужен Akkusativ.'})
   c=[{type:'order',id:'orderTitleBlock',group:'Порядок слов',prompt:'Составь просьбу коллеге. Начни с «Bitte».',q:'Внеси, пожалуйста, номер чертежа в основную надпись.',tiles:mix(['Bitte','trage','die Zeichnungsnummer','im Schriftfeld','nach.']),a:'Bitte trage die Zeichnungsnummer im Schriftfeld nach.',alt:['Bitte trage im Schriftfeld die Zeichnungsnummer nach.'],why:'Nachtragen — глагол с отделяемой приставкой. В просьбе приставка nach уходит в конец.'}]
  }else{
   const sentence=t.extra.ex.split(/(?<=[.!?]) /)[0]
   c=[{type:'order',id:'context'+t.i,group:'Порядок слов',prompt:'Собери первое предложение. Начни с «'+sentence.split(' ')[0]+'».',q:t.extra.ru.split(/(?<=[.!?]) /)[0],a:sentence,tiles:mix(sentence.split(' ')),translate:true,why:t.extra.ex}]
  }
 }else if(custom){
  a=ids.map(recall)
  if(l.sent)b.push({type:'order',id:l.id+'order',prompt:'Составь предложение',q:l.ru,a:l.sent,tiles:mix(l.sent.split(' ')),group:'Порядок слов'})
 }else{
  const pool=ids.filter((id,i)=>test?i%2===1:i%2===0)
  a=mix(pool).slice(0,test?12:10).map((id,i)=>recall(id,test?1:i))
  b=items.filter((u,i)=>i%2===(test?1:0)).map((u,i)=>task(u,i%2?'order':'gap'))
  if(!review)c=items.filter((u,i)=>i%2===0).map(u=>task(u,'sent'))
 }
 const prompt=custom?l.writing:test?'Составь итоговое письмо по теме «'+w.title+'». Опиши ситуацию, обоснуй решение и предложи следующий шаг.':review?w.read[9]+' Ответь по-немецки, опираясь на текст.':t.i===0?'Напиши коллеге в цех. Объясни, чем отличаются версии B и C, что уже можно делать и какого подтверждения нужно дождаться перед сверлением.':['Напиши коллеге сообщение по теме «','Составь краткий отчёт по теме «','Сформулируй запрос на уточнение по теме «','Объясни руководителю проблему по теме «','Предложи решение в письме по теме «'][l.d]+t.title+'». Укажи причину, деталь и следующий шаг.'
 if(prompt)d.push({type:'write',id:'write'+l.id,q:prompt,passage:review||t?.i===0?readSet(l)[0].passage:null,min:test?90:review?65:45,group:'Письмо',ids:t?ids.slice(3):ids.slice(0,5),sample:t?.extra.ex||items.map(x=>x.ex).join(' ')||l.sent})
 const ms=[
  {name:'Лексика',sub:t?'7 слов и выражений'+(a.length>7?' и повторение':''):custom?'Свой словарь':'Лексика недели',icon:'cards',min:review?9:10,qs:a},
  {name:'Грамматика',sub:w?.grammar||'Порядок слов',icon:'book',min:test?8:review?7:5,qs:b},
  {name:test?'Перевод':'Рабочая ситуация',sub:test?'Предложения недели':'Сборка фразы',icon:'target',min:test?12:5,qs:c}
 ]
 if(!custom)ms.push({name:'Чтение',sub:'B2–C1 · анализ ситуации',icon:'dict',min:review?18:11,qs:readSet(l)})
 ms.push({name:'Письмо',sub:test?'Итоговое письмо':review?'Ответ по тексту':'Сообщение коллеге',icon:'pen',min:review?12:15,qs:d})
 return ms.filter(m=>m.qs.length)
}
function upgradeCourse(s){
 // Preserve typed answers and writing. Do not silently drop a draft from a retired task.
 const caseOnly=(q,raw)=>q?.a&&typeof raw==='string'&&norm(raw)===norm(q.a)
 for(const [id,e] of Object.entries(s.errors)){
  if(caseOnly(e.task,e.raw))delete s.errors[id]
 }
 for(const r of Object.values(s.runs)){
  for(const [i,ans] of Object.entries(r.answers)){
   if(!ans.ok&&caseOnly(r.qs[i],ans.raw)){ans.ok=true;ans.msg=''}
  }
  if(r.edition===3&&lessons.some(l=>l.id===r.id)&&r.qs.some(q=>q.lines&&!q.advanced)){
   const updated=readSet(lesson(r.id))
   r.qs.forEach((q,i)=>{
    if(!q.lines||q.advanced||r.answers[i]||r.draft[i]!==undefined)return
    r.qs[i]={...updated[q.step-1],section:q.section}
   })
  }
  if(r.edition>=3||!lessons.some(l=>l.id===r.id))continue
  const l=lesson(r.id)
  if(r.edition===2){
   // Keep the existing random order, due words and in-progress answers intact.
   const start=r.qs.findIndex(q=>q.type==='write')
   if(start<0)continue
   const recap=l.d===5,section=r.qs[start].section-(recap?1:0)
   const reading=readSet(l).map(q=>({...q,section}))
   if(recap){
    for(const q of reading.splice(0,2)){
     const old=r.qs[start-3+q.step]
     if(r.answers[r.qs.indexOf(old)])Object.assign(old,{lines:old.passage.split(/(?<=[.!?]) /),step:q.step})
     else Object.assign(old,q)
    }
   }else{
    r.names.splice(section,0,'Чтение')
    r.qs[start].section++
   }
   const shift=i=>i<start?+i:+i+reading.length
   const remap=values=>Object.fromEntries(Object.entries(values).map(([k,v])=>[shift(+k),v]))
   r.qs.splice(start,0,...reading)
   if(r.at!==start||r.draft[start]||r.answers[start])r.at=shift(r.at)
   r.answers=remap(r.answers);r.draft=remap(r.draft);r.edition=3
   continue
  }
  const ms=modules(l),qs=ms.flatMap((m,section)=>m.qs.map(q=>({...q,section})))
  let answers={},draft={},unmapped=false
  for(let i=0;i<r.qs.length;i++){
   const q=r.qs[i],ans=r.answers[i],v=r.draft[i]
   if(!ans&&v===undefined)continue
   const j=qs.findIndex(x=>x.id===q.id&&x.type===q.type&&x.q===q.q)
   if(j<0){
    if(!ans&&v!==undefined&&String(v).length)unmapped=true
    continue
   }
   qs[j]={...qs[j],...q,section:qs[j].section}
   if(ans)answers[j]=ans
   if(v!==undefined)draft[j]=v
  }
  if(unmapped)continue
  Object.assign(r,{qs,names:ms.map(m=>m.name),answers,draft,edition:3,at:Math.max(0,qs.findIndex((q,i)=>!answers[i]))})
 }
 return s
}

function makeRun(id,ms,title){
 let qs=ms.flatMap((m,i)=>m.qs.map(q=>({...q,section:i})))
 return state.runs[id]={edition:3,id,title,qs,names:ms.map(m=>m.name),answers:{},draft:{},at:0}
}
function grade(q,raw){
 let v=norm(raw),a=norm(q.a)
 if(q.type==='type'&&a==='der messschieber'){
  if(v==='der meßschieber')return {ok:true,msg:'Принято старое написание. Современная форма — der Messschieber.'}
  if(v==='der messchieber')return {ok:false,msg:'В Messschieber три s подряд. Две в Mess- и одна в Schieber.'}
 }
 if(v===a||q.alt?.map(norm).includes(v))return {ok:true}
 let msg=''
 if(v.replace(/ae/g,'ä').replace(/oe/g,'ö').replace(/ue/g,'ü').replace(/ss/g,'ß')===a)msg='Проверь написание умлаутов или ß.'
 else if(q.ref&&word(q.ref)&&noun(word(q.ref))&&q.type==='type'&&a.slice(4)===v.replace(/^(der|die|das) /,''))msg='Проверь артикль. Здесь нужен '+a.slice(0,3)+'.'
 return {ok:false,msg}
}
function writing(q,raw){
 let parts=raw.match(/[\p{L}]+/gu)||[],notes=[]
 if(parts.length<q.min)notes.push('До цели не хватает '+(q.min-parts.length)+' слов.')
 if(!/[.!?]$/.test(raw.trim()))notes.push('Проверь знак в конце последнего предложения.')

 if(/\b(ich|wir|er|sie)\s+\1\b/i.test(raw))notes.push('Возможен повтор местоимения.')
 if(/\b(mit|bei|von|aus|zu|nach) (den Mann|die |das |ein )/i.test(raw))notes.push('Проверь Dativ после mit, bei, von, aus, zu или nach.')
 if(/\b(ich haben|wir hat|ich sind|wir ist|ich machen)\b/i.test(raw))notes.push('Проверь согласование глагола с подлежащим.')

 let used=q.ids.filter(id=>{let w=word(id);return parts.some(p=>norm(p).toLowerCase()===w.de.replace(/^(der|die|das) /,'').toLowerCase())})
 return {count:parts.length,notes,used}
}
function record(r,q,raw,res){
 let item=r.answers[r.at]={raw,...res}
 if(q.type==='card')remember(q.wid,res.ok)
 else if(q.type==='write'){state.texts.unshift({title:r.title,raw,date:day(),q:q.q,source:q.passage||undefined})}
 else{
  let stats=track();stats.total++
  if(res.ok)stats.correct++
  const prev=state.errors[q.id]
  if(!res.ok)state.errors[q.id]={task:q,raw,count:(prev?.count||0)+1,time:Date.now(),fixed:false}
  else if(prev)prev.fixed=true
  if(q.ref){remember(q.ref,res.ok);if(res.ok)for(const e of Object.values(state.errors))if(e.task.ref===q.ref)e.fixed=true}
 }
 save();return item
}
function score(r){
 let graded=r.qs.map((q,i)=>['card','write'].includes(q.type)?null:r.answers[i]).filter(x=>x&&!x.self)
 return {n:graded.length,correct:graded.filter(x=>x.ok).length}
}
function finish(r){
 let result={...score(r),id:r.id,title:r.title,date:day(),count:r.qs.length}
 if(lesson(r.id)){track().lessons++;state.done[r.id]=result}
 state.history.unshift(result);delete state.runs[r.id];save();return result
}

upgradeCourse(state)
