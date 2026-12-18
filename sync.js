// Progress and credentials have separate lifecycles. Credentials never enter the course state.
const progressRepo='frozenboy006-spec/deutsch-dima-progress'
const progressAPI='https://api.github.com/repos/'+progressRepo
const progressFile=progressAPI+'/contents/progress.json'
const localBase=KEY+'.sync-base',safetyCopy=KEY+'.before-sync'
const cloud={token:'',status:'Синхронизация выключена',busy:false,paused:false,conflict:null,timer:null}
const githubSetup='https://github.com/settings/personal-access-tokens/new?name=Deutsch+Dima+device&target_name=frozenboy006-spec&contents=write&expires_in=90'
function validProgress(d){
 const template=initial()
 if(!d||d.version!==1||Object.keys(template).some(k=>d[k]===null||typeof d[k]!==typeof template[k]||Array.isArray(d[k])!==Array.isArray(template[k])))return false
 if(Object.keys(d).some(k=>!Object.hasOwn(template,k)))return false
 const ids=new Set(words.map(w=>w.id))
 for(const w of d.added){
  if(!w||!/^u\d+$/.test(w.id)||typeof w.de!=='string'||typeof w.tr!=='string')return false
  ids.add(w.id)
 }
 if(!d.custom.every(l=>l&&/^u\d+$/.test(l.id)&&typeof l.title==='string'&&Array.isArray(l.ids)&&l.ids.every(id=>ids.has(id))))return false
 if(!Object.values(d.runs).every(r=>r&&Array.isArray(r.qs)&&r.qs[r.at]&&r.answers&&r.draft&&Array.isArray(r.names)&&r.qs.every(q=>q&&(!q.wid||ids.has(q.wid))&&(!q.ids||q.ids.every(id=>ids.has(id))))))return false
 return Number.isFinite(d.goal)&&Object.values(d.errors).every(e=>e&&e.task&&Number.isInteger(e.count))&&Object.values(d.days).every(day=>day&&['seconds','total','correct','words','lessons'].every(k=>Number.isFinite(day[k])))
}
function syncBadge(){
 if(page==='settings')return ''
 if(!cloud.token&&!cloud.paused)return page==='home'?btn('syncsettings',icon('repeat',15)+' Подключить синхронизацию','syncLink'):''
 return btn('syncsettings',icon('repeat',15)+'<span id="syncShort">'+esc(cloud.status)+'</span>','syncLink')
}
function progressSummary(s){
 return 'Уроков пройдено — '+Object.keys(s.done).length+', ответов — '+Object.values(s.days).reduce((n,d)=>n+d.total,0)+', текстов — '+s.texts.length+', слов в работе — '+Object.keys(s.srs).length
}
function syncPanel(){
 let controls=''
 if(!cloud.token){
  controls='<p>Подключи свой закрытый репозиторий <b>deutsch-dima-progress</b>. Туда попадут ответы, разборы ИИ, черновики, словарь и статистика. В истории GitHub останутся и прошлые версии.</p>'+
  '<details id="setup"><summary>Как подключить устройство</summary><ol>'+
  '<li>Войди в GitHub как <b>frozenboy006-spec</b>. <a href="'+githubSetup+'" target="_blank" rel="noopener noreferrer">Создай ключ для этого устройства</a>. Дай ему уникальное имя.</li>'+
  '<li>В разделе Repository access выбери <b>Only select repositories</b> и только <b>deutsch-dima-progress</b>.</li>'+
  '<li>Проверь, что у Contents стоит <b>Read and write</b>. Оставь остальные права по умолчанию. Нажми Generate token.</li>'+
  '<li>Вставь ключ ниже. Не пересылай его в чат. На втором устройстве повтори эти шаги с другим именем ключа.</li></ol>'+
  '<label>Ключ GitHub для этого устройства<input id="cloudKey" type="password" autocomplete="off" spellcheck="false" autocapitalize="off" placeholder="github_pat_…" maxlength="300"></label>'+
  '<label class="rememberKey"><input type="checkbox" id="keepKey">Запомнить на моём устройстве</label><small>На чужом устройстве оставь флажок пустым и используй приватное окно. Без флажка ключ действует до перезагрузки страницы. Прогресс хранится в браузере и после отключения.</small>'+
  btn('connectCloud','Подключить','btn primary')+'</details>'
 }else{
  controls='<p>Курс проверяет обновления при открытии и возврате на страницу. Перед сменой устройства дождись отметки «Синхронизировано».</p>'
  if(cloud.conflict)controls+='<div class="conflict"><b>Обе копии изменились</b><p>Выбери, какую оставить на обоих устройствах. Другая копия сохранится в этом браузере до следующего конфликта.</p><p><b>На устройстве</b><br>'+progressSummary(state)+'</p><p><b>На GitHub</b><br>'+progressSummary(cloud.conflict.data)+'</p><div class="row wrap">'+btn('pullCloud','Оставить с GitHub')+btn('pushCloud','Оставить с устройства')+'</div></div>'
  controls+='<div class="row wrap">'+btn('syncNow','Синхронизировать','btn primary')+btn('disconnectCloud','Отключить')+'</div>'
 }
 let hasCopy=false
 try{hasCopy=!!localStorage.getItem(safetyCopy)}catch{}
 return '<section id="cloudPanel" class="panel"><h3>Синхронизация</h3><p role="status" id="cloudStatus">'+esc(cloud.status)+'</p>'+controls+(hasCopy?btn('downloadPrior','Скачать сохранённую копию'):'')+'</section>'
}
function statusCloud(msg,refresh=false){
 cloud.status=msg
 if(refresh&&$('#cloudPanel'))$('#cloudPanel').outerHTML=syncPanel()
 for(const selector of ['#cloudStatus','#syncShort'])if($(selector))$(selector).textContent=msg
}
function vault(action,value,slot='sync'){
 return new Promise((resolve,reject)=>{
  const req=indexedDB.open('deutsch-dima-device',1)
  req.onupgradeneeded=()=>req.result.createObjectStore('device')
  req.onerror=()=>reject(Error('vault'))
  req.onsuccess=()=>{
   const db=req.result,tx=db.transaction('device',action==='get'?'readonly':'readwrite'),store=tx.objectStore('device')
   const op=action==='put'?store.put(value,slot):action==='delete'?store.delete(slot):store.get(slot)
   tx.oncomplete=()=>{db.close();resolve(op.result)}
   tx.onabort=()=>{db.close();reject(Error('vault'))}
  }
 })
}
// A non-exportable key protects against accidental inclusion in plaintext backups.
// As with any saved login, only enable this on a trusted device.
async function keepCredential(token,slot='sync'){
 const key=await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt'])
 const iv=crypto.getRandomValues(new Uint8Array(12))
 const data=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(token))
 await vault('put',{key,iv,data},slot)
}
async function requestGit(url,body){
 const ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),18000)
 try{
  const res=await fetch(url,{headers:{Authorization:'Bearer '+cloud.token,Accept:'application/vnd.github+json',...(body?{'Content-Type':'application/json'}:{})},method:body?'PUT':'GET',body:body?JSON.stringify(body):undefined,signal:ctrl.signal,credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer'})
  if(!body&&url===progressFile&&res.status===404)return null
  if(!res.ok)throw Error(String(res.status))
  return await res.json()
 }finally{clearTimeout(timeout)}
}
function privateOnly(repo){
 if(repo.id!==1501743329||repo.private!==true||repo.full_name!==progressRepo||repo.default_branch!=='main')throw Error('privacy')
}
async function readCloud(){
 privateOnly(await requestGit(progressAPI))
 const file=await requestGit(progressFile)
 if(!file)return null
 if(!file.sha||!file.content||file.type!=='file')throw Error('format')
 try{
  const bytes=Uint8Array.from(atob(file.content),c=>c.charCodeAt(0))
  const data=JSON.parse(new TextDecoder().decode(bytes))
  if(!validProgress(data))throw Error()
  return {sha:file.sha,data}
 }catch{throw Error('format')}
}
async function writeCloud(raw,sha){
 const bytes=new TextEncoder().encode(raw)
 if(bytes.length>1000000)throw Error('size')
 let binary=''
 for(let i=0;i<bytes.length;i+=8192)binary+=String.fromCharCode(...bytes.subarray(i,i+8192))
 const result=await requestGit(progressFile,{message:'Update course progress',branch:'main',content:btoa(binary),...(sha?{sha}:{})})
 if(!result.content?.sha)throw Error('format')
 return result.content.sha
}
async function digest(raw){
 const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(raw))
 return Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,'0')).join('')
}
function hasWork(s){
 return s.history.length||s.texts.length||s.added.length||s.custom.length||s.favorites.length||Object.keys(s.done).length||Object.keys(s.srs).length||Object.keys(s.errors).length||
  Object.values(s.runs).some(r=>Object.keys(r.answers).length||Object.keys(r.draft).length)
}
function decideCloud(base,hash,remote,equal,localWork){
 if(equal)return 'same'
 if(!remote)return base?.sha?'missing':'push'
 if(!base)return localWork?'conflict':'pull'
 if(base.sha===remote.sha)return base.hash===hash?'same':'push'
 return base.hash===hash?'pull':'conflict'
}
function scheduleCloud(immediate=false){
 clearTimeout(cloud.timer)
 if(!cloud.token||cloud.paused||cloud.conflict)return
 if(!cloud.busy)statusCloud('Есть изменения на устройстве')
 cloud.timer=setTimeout(()=>syncCloud(),immediate?0:2800)
}
async function syncCloud(choice=''){
 if(!cloud.token||cloud.busy||cloud.paused)return
 clearTimeout(cloud.timer)
 cloud.busy=true
 statusCloud('Синхронизация…')
 try{
  const remote=await readCloud()
  const base=JSON.parse(localStorage.getItem(localBase)||'null')
  const raw=JSON.stringify(state)
  const hash=await digest(raw)
  if(raw!==JSON.stringify(state)){scheduleCloud();return}
  let mode=decideCloud(base,hash,remote,remote&&JSON.stringify(remote.data)===raw,hasWork(state))
  if(mode==='missing')throw Error('missing')
  if(mode==='conflict'&&choice&&cloud.conflict?.sha===remote.sha){
   localStorage.setItem(safetyCopy,choice==='pull'?raw:JSON.stringify(remote.data))
   mode=choice
  }
  if(mode==='conflict'){
   cloud.conflict=remote
   statusCloud('Выбери копию в настройках',true)
   return
  }
  const wasConflict=!!cloud.conflict
  cloud.conflict=null
  let sha=remote?.sha,applied=raw
  if(mode==='pull'){
   const prev=state
   try{
    state=remote.data
    upgradeCourse(state)
    applied=JSON.stringify(state)
    localStorage.setItem(KEY,applied)
   }catch(e){state=prev;throw e}
   if(page==='practice'||page==='completed'||$('#modal').open){
    if($('#modal').open)$('#modal').close()
    active='';page='home';menu=false;restoreData=null
   }
   weekIndex=current().w
   render()
   toast('Прогресс загружен с GitHub')
  }
  if(mode==='push')sha=await writeCloud(raw,sha)
  localStorage.setItem(localBase,JSON.stringify({sha,hash:applied===raw?hash:await digest(applied)}))
  statusCloud('Синхронизировано · '+new Date().toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit',second:'2-digit'}),wasConflict)
  if(applied!==JSON.stringify(state))scheduleCloud()
 }catch(e){
  const messages={
   '401':'Ключ истёк или недействителен. Отключи его и создай новый.',
   '403':'GitHub отказал в доступе. Проверь права Contents и лимиты запросов.',
   '404':'Нет доступа к deutsch-dima-progress. Проверь выбор репозитория.',
   '409':'На другом устройстве есть изменения. Проверяю обе версии…',
   '422':'Версия изменилась. Нажми «Синхронизировать» для проверки.',
   privacy:'Остановка. Не удалось подтвердить, что хранилище закрыто.',
   format:'Не удалось прочитать данные. Обе копии сохранены отдельно.',
   size:'Копия слишком большая. Сохрани файл через настройки.',
   missing:'Файл прогресса исчез с GitHub. Автозапись остановлена.'
  }
  cloud.paused=['401','403','404','422','privacy','format','size','missing'].includes(e.message)
  statusCloud(messages[e.message]||(e.name==='QuotaExceededError'?'Мало места в браузере. Сохрани копию.':'Нет связи с GitHub. Изменения остались на устройстве.'))
  if(e.message==='409')scheduleCloud()
 }finally{cloud.busy=false}
}
async function startCloud(){
 if(location.protocol!=='https:'||location.hostname!=='frozenboy006-spec.github.io')return
 syncNotify=scheduleCloud
 document.addEventListener('click',async e=>{
  const a=e.target.closest('[data-a]')?.dataset.a
  if(!['connectCloud','disconnectCloud','syncNow','pullCloud','pushCloud','downloadPrior'].includes(a))return
  if(a==='downloadPrior'){
   const link=document.createElement('a')
   link.href=URL.createObjectURL(new Blob([localStorage.getItem(safetyCopy)],{type:'application/json'}))
   link.download='Deutsch-Dima-before-sync-'+day()+'.json'
   link.click();setTimeout(()=>URL.revokeObjectURL(link.href),4000);return
  }
  if(cloud.busy)return toast('Дождись завершения синхронизации')
  if(a==='disconnectCloud'){
   clearTimeout(cloud.timer)
   cloud.token='';cloud.conflict=null;cloud.paused=false
   try{await vault('delete')}catch{statusCloud('Не удалось очистить хранилище ключа. Отзови ключ в GitHub.',true);return}
   statusCloud('Отключено. Прогресс остался здесь и на GitHub.',true)
   return
  }
  if(a==='connectCloud'){
   const field=$('#cloudKey'),token=field.value.trim(),persist=$('#keepKey').checked
   if(!/^github_pat_[A-Za-z0-9_]{20,}$/.test(token))return toast('Нужен fine-grained token с префиксом github_pat_')
   field.value=''
   cloud.busy=true;cloud.token=token
   statusCloud('Проверяю закрытое хранилище…')
   try{
    privateOnly(await requestGit(progressAPI))
    if(persist)await keepCredential(token)
   }catch(e){
    cloud.token=''
    statusCloud(e.message==='privacy'?'Синхронизация разрешена только с закрытым хранилищем.':e.message==='vault'?'Не удалось запомнить ключ. Сними флажок и повтори.':'Не удалось подключиться. Проверь интернет, ключ и доступ к deutsch-dima-progress.')
    return
   }finally{cloud.busy=false}
   statusCloud('Подключено',true)
  }
  cloud.paused=false
  await syncCloud(a==='pullCloud'?'pull':a==='pushCloud'?'push':'')
 })
 const resume=()=>{if(!cloud.conflict&&!document.hidden)syncCloud()}
 window.addEventListener('online',resume)
 window.addEventListener('focus',resume)
 document.addEventListener('visibilitychange',()=>{if(!cloud.conflict)syncCloud()})
 setInterval(()=>{if(page!=='practice'&&!$('#modal').open)resume()},90000)
 try{
  const saved=await vault('get')
  if(!saved||cloud.token)return
  const raw=await crypto.subtle.decrypt({name:'AES-GCM',iv:saved.iv},saved.key,saved.data)
  cloud.token=new TextDecoder().decode(raw)
  if(page==='home'||page==='settings')render()
  await syncCloud()
 }catch{statusCloud('Ключ недоступен. Подключи устройство в настройках.')}
}
