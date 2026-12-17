const KEY='deutsch-dima.v1'
const initial=()=>({version:1,dark:false,goal:35,added:[],custom:[],runs:{},done:{},errors:{},srs:{},favorites:[],days:{},history:[],texts:[]})
let state=initial(),warning=''
try{Object.assign(state,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch{warning='Не удалось открыть хранилище браузера. Сохраните резервную копию в настройках.'}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state))}catch{warning='Нет места для сохранения. Выгрузите резервную копию в настройках.';if(typeof toast==='function')toast(warning)}}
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
 let stage=ok?Math.min((r?.stage||0)+1,7):0
 state.srs[id]={stage,due:day([0,1,3,7,14,30,60,120][stage]),last:day()}
}
const norm=s=>String(s).normalize('NFC').trim().replace(/\s+/g,' ').replace(/\s+([,.!?])/g,'$1').replace(/[.!?]+$/,'').replace(/, /g,' ').replaceAll('ё','е')
const noun=w=>/^(der|die|das) /.test(w.de)
const card=id=>({type:'card',id:'card'+id,wid:id,group:'Лексика'})
const article=w=>({type:'choose',id:'art'+w.id,prompt:'Выбери артикль в именительном падеже',q:'___ '+w.de.slice(4),a:w.de.slice(0,3),opts:['der','die','das'],why:w.de+' — '+w.tr+'. '+(w.forms==='мн. ч.'?'Во множественном числе нужен артикль die.':'Запомни существительное вместе с артиклем.'),group:'Артикли'})
function vocab(w,rev=false){
 let opts=rev?mix([w.tr,...mix(words.filter(v=>v.tr!==w.tr)).slice(0,3).map(v=>v.tr)]):null
 return {type:rev?'choose':'type',id:(rev?'tr':'de')+w.id,prompt:rev?'Выбери перевод':noun(w)?'Переведи на немецкий с артиклем':'Переведи на немецкий',q:rev?w.de:w.tr,a:rev?w.tr:w.de,opts,why:w.de+' — '+w.tr+'. '+(w.forms||'')+'\n'+w.ex,group:'Лексика',ref:w.id}
}
function task(t,k){
 const common={id:k+t.i,group:t.gram,why:t.why}
 if(k==='gap')return {...common,type:'choose',prompt:'Выбери подходящую форму',q:t.gap,opts:mix([t.hit,t.bad]),a:t.hit}
 if(k==='fix')return {...common,type:'fix',prompt:'Исправь ошибку в предложении',q:t.wrong,a:t.ex}
 if(k==='order')return {...common,type:'order',prompt:'Составь предложение, начиная с «'+t.ex.split(' ')[0]+'»',q:t.ru,a:t.ex,tiles:mix(t.ex.split(' ')),group:'Порядок слов'}
 if(k==='phrase'){let target=word(t.ids[2]);let i=t.ex.toLowerCase().indexOf(target.de.replace(/^(der|die|das) /,'').toLowerCase());if(i>=0){let s=target.de.replace(/^(der|die|das) /,'');return {...common,type:'type',prompt:'Вставь слово или выражение по смыслу',q:t.ex.slice(0,i)+'___'+t.ex.slice(i+s.length),hint:target.tr,a:t.ex.slice(i,i+s.length),group:'Словосочетания',why:t.ex+' — '+t.ru}}return {...common,type:'type',prompt:'Восстанови пропуск',q:t.gap,hint:t.ru,a:t.hit}}
 return {...common,type:'type',prompt:'Переведи предложение на немецкий',q:t.ru,a:t.ex,group:'Перевод',hint:'Начни с «'+t.ex.split(' ')[0]+'». Используй лексику урока.',why:t.why+' Проверка по образцу допускает другие варианты через самопроверку.',translate:true}
}
function pairs(ids){return {type:'match',id:'match'+ids.join('_'),ids:mix(ids),right:mix(ids),prompt:'Соедини слова с переводами',group:'Лексика'}}
function modules(l){
 let a=[],b=[],c=[],d=[]
 const custom=l.w===undefined,w=weeks[l.w],test=l.test,review=l.d===5,t=w?.items[l.d],items=custom?[]:t?[t]:w.items
 const ids=custom?l.ids:items.flatMap(t=>t.ids),ws=ids.map(word)
 if(test){
  a=ws.map((v,i)=>vocab(v,i%3===0));b=items.map((u,i)=>task(u,['fix','gap','order','fix','gap'][i]));b.push(...ws.filter(noun).slice(-3).map(article))
  c=items.map(u=>task(u,'sent'))
 }else{
  a=ids.map(card)
  for(let i=0;i<ids.length;i+=5){let sub=ids.slice(i,i+5);if(sub.length>1)a.push(pairs(sub))}
  if(!review)a.push(...ws.map(v=>vocab(v,true)))
  b=ws.filter(noun).slice(0,5).map(article)
  if(custom){if(l.sent)b.push({type:'order',id:l.id+'order',prompt:'Составь предложение',q:l.ru,a:l.sent,tiles:mix(l.sent.split(' ')),group:'Порядок слов'})}
  else b.push(...items.map((u,i)=>task(u,i%2?'fix':'gap')), ...(!review?[task(t,'fix')]:[]))
  c=ws.map(v=>vocab(v))
  if(t)c.push(task(t,'order'),task(t,'phrase'),task(t,'sent'))
  if(review)for(let k of [1,5]){let r=w.read;c.push({type:'choose',id:'read'+l.w+'-'+k,prompt:'Прочитай текст и ответь на вопрос',passage:r[0],q:r[k],a:r[k+1],opts:mix(r.slice(k+1,k+4)),group:'Чтение',why:'В тексте верному варианту соответствует фраза «'+r[k+1]+'». '+r[9]})}
  if(!custom&&!review){let seen=new Set([...a,...b,...c].map(z=>z.id));let extra=openErrors().filter(e=>!seen.has(e.task.id)).slice(0,2).map(e=>({...e.task,repeat:true}));c.push(...extra)}
 }
 let prompt=custom?l.writing:test?'Составь итоговое письмо по теме «'+w.title+'». Опиши ситуацию, обоснуй решение и предложи следующий шаг.':review?w.read[9]+' Ответь по-немецки, опираясь на текст.':['Напиши коллеге сообщение по теме «','Составь краткий отчёт по теме «','Сформулируй запрос на уточнение по теме «','Объясни руководителю проблему по теме «','Предложи решение в письме по теме «'][l.d]+t.title+'». Укажи причину, деталь и следующий шаг.'
 if(prompt)d.push({type:'write',id:'write'+l.id,q:prompt,passage:review?w.read[0]:null,min:test?90:review?65:45,group:'Письмо',ids:ids.slice(test?6:0,test?12:5),sample:items.map(x=>x.ex).join(' ')||l.sent})
 let titles=test?['Лексика','Грамматика','Перевод','Письмо']:['Лексика','Грамматика',review?'Практика и чтение':'Практика','Письмо']
 return [a,b,c,d].map((qs,i)=>({name:titles[i],sub:[test?'Проверка слов недели':review?'Слова за неделю':'Карточки и значения слов',w?.grammar||'Артикли и порядок слов',review?'Перевод и понимание текста':test?'Предложения недели':'Перевод и порядок слов',test?'Итоговое письмо':review?'Ответ по тексту':'Короткий текст на немецком'][i],icon:['cards','book','target','pen'][i],min:(test?[10,8,12,15]:review?[9,7,12,12]:[5,8,10,12])[i],qs})).filter(m=>m.qs.length)
}
function makeRun(id,ms,title){
 let qs=ms.flatMap((m,i)=>m.qs.map(q=>({...q,section:i})))
 return state.runs[id]={id,title,qs,names:ms.map(m=>m.name),answers:{},draft:{},at:0}
}
function grade(q,raw){
 let v=norm(raw),a=norm(q.a)
 if(v===a||q.alt?.map(norm).includes(v))return {ok:true}
 let msg=''
 if(v.toLowerCase()===a.toLowerCase())msg='Проверь заглавные буквы. Существительные в немецком пишутся с большой буквы.'
 else if(v.replace(/ae/g,'ä').replace(/oe/g,'ö').replace(/ue/g,'ü').replace(/ss/g,'ß')===a)msg='Проверь написание умлаутов или ß.'
 else if(q.ref&&noun(word(q.ref))&&a.slice(4)===v.replace(/^(der|die|das) /,''))msg='Проверь артикль. Здесь нужен '+a.slice(0,3)+'.'
 return {ok:false,msg}
}
function writing(q,raw){
 let parts=raw.match(/[\p{L}]+/gu)||[],notes=[]
 if(parts.length<q.min)notes.push('До цели не хватает '+(q.min-parts.length)+' слов.')
 if(!/[.!?]$/.test(raw.trim()))notes.push('Проверь знак в конце последнего предложения.')
 if(/(^|[.!?]\s+)[a-zäöü]/.test(raw.trim()))notes.push('Проверь заглавные буквы в начале предложений.')
 if(/\b(ich|wir|er|sie)\s+\1\b/i.test(raw))notes.push('Возможен повтор местоимения.')
 if(/\b(mit|bei|von|aus|zu|nach) (den Mann|die |das |ein )/i.test(raw))notes.push('Проверь Dativ после mit, bei, von, aus, zu или nach.')
 if(/\b(ich haben|wir hat|ich sind|wir ist|ich machen)\b/i.test(raw))notes.push('Проверь согласование глагола с подлежащим.')
 let caps=words.filter(noun).map(x=>x.de.slice(4)).filter(x=>parts.includes(x.toLowerCase()))
 if(caps.length)notes.push('Возможно, нужны заглавные буквы у существительных — '+caps.slice(0,5).join(', ')+'.')
 let used=q.ids.filter(id=>{let w=word(id);return parts.some(p=>norm(p).toLowerCase()===w.de.replace(/^(der|die|das) /,'').toLowerCase())})
 return {count:parts.length,notes,used}
}
function record(r,q,raw,res){
 let item=r.answers[r.at]={raw,...res}
 if(q.type==='card')remember(q.wid,res.ok)
 else if(q.type==='write'){state.texts.unshift({title:r.title,raw,date:day(),q:q.q})}
 else{
  let stats=track();stats.total++
  if(res.ok)stats.correct++
  const prev=state.errors[q.id]
  if(!res.ok)state.errors[q.id]={task:q,raw,count:(prev?.count||0)+1,time:Date.now(),fixed:false}
  else if(prev)prev.fixed=true
  if(q.ref&&!res.ok)remember(q.ref,false)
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
