// Local principal parts, plus public dictionary / translation fallback.
// Three parts follow "er/sie/es — Präteritum — Perfekt".
const verbData={
 mitteilen:['сообщать, уведомлять','teilt mit · teilte mit · hat mitgeteilt'],
 teilen:['делить, делиться','teilt · teilte · hat geteilt'],
 leiten:['руководить, направлять','leitet · leitete · hat geleitet'],
 mitnehmen:['брать с собой','nimmt mit · nahm mit · hat mitgenommen'],
 abholen:['забирать','holt ab · holte ab · hat abgeholt'],
 anrufen:['звонить по телефону','ruft an · rief an · hat angerufen'],
 zurückschicken:['отправлять обратно','schickt zurück · schickte zurück · hat zurückgeschickt'],
 aufstehen:['вставать','steht auf · stand auf · ist aufgestanden'],
 anfangen:['начинать','fängt an · fing an · hat angefangen'],
 aufhören:['прекращать','hört auf · hörte auf · hat aufgehört'],
 aussehen:['выглядеть','sieht aus · sah aus · hat ausgesehen'],
 eintragen:['вносить, записывать','trägt ein · trug ein · hat eingetragen'],
 einhalten:['соблюдать, выдерживать (допуск)','hält ein · hielt ein · hat eingehalten'],
 weitergeben:['передавать дальше','gibt weiter · gab weiter · hat weitergegeben'],
 angeben:['указывать','gibt an · gab an · hat angegeben'],
 anfertigen:['изготавливать','fertigt an · fertigte an · hat angefertigt'],
 nachfragen:['уточнять, переспрашивать','fragt nach · fragte nach · hat nachgefragt'],
 feststellen:['устанавливать, выявлять','stellt fest · stellte fest · hat festgestellt'],
 durchführen:['проводить, выполнять','führt durch · führte durch · hat durchgeführt'],
 überprüfen:['проверять','überprüft · überprüfte · hat überprüft'],
 verstehen:['понимать','versteht · verstand · hat verstanden'],
 schaffen:['справляться, успевать','schafft · schaffte · hat geschafft'],
 überlegen:['обдумывать','überlegt · überlegte · hat überlegt'],
 zuschicken:['присылать, отправлять','schickt zu · schickte zu · hat zugeschickt','zuzuschicken'],
 schicken:['отправлять','schickt · schickte · hat geschickt'],
 überarbeiten:['перерабатывать, дорабатывать','überarbeitet · überarbeitete · hat überarbeitet'],
 unterschreiben:['подписывать','unterschreibt · unterschrieb · hat unterschrieben'],
 können:['мочь, уметь','kann · konnte · hat gekonnt','könnte,könntest,könnten,könntet'],
 müssen:['быть должным','muss · musste · hat gemusst','müsste,müssten'],
 sollen:['быть должным, следовать указанию','soll · sollte · hat gesollt'],
 wollen:['хотеть','will · wollte · hat gewollt'],
 dürfen:['иметь разрешение','darf · durfte · hat gedurft','dürfte'],
 mögen:['любить, нравиться','mag · mochte · hat gemocht','möchte,möchtest,möchten'],
 sein:['быть','ist · war · ist gewesen','bin,bist,sind,seid,sei,wäre,wären'],
 haben:['иметь','hat · hatte · hat gehabt','habe,hast,habt,hätte,hätten'],
 werden:['становиться','wird · wurde · ist geworden','werde,wirst,werden,werdet,würde,würden'],
 machen:['делать','macht · machte · hat gemacht'],
 gehen:['идти','geht · ging · ist gegangen'],
 kommen:['приходить','kommt · kam · ist gekommen'],
 geben:['давать','gibt · gab · hat gegeben'],
 nehmen:['брать','nimmt · nahm · hat genommen'],
 sehen:['видеть','sieht · sah · hat gesehen'],
 lesen:['читать','liest · las · hat gelesen'],
 schreiben:['писать','schreibt · schrieb · hat geschrieben'],
 sprechen:['говорить','spricht · sprach · hat gesprochen'],
 stehen:['стоять, находиться','steht · stand · hat gestanden'],
 liegen:['лежать, находиться','liegt · lag · hat gelegen'],
 bleiben:['оставаться','bleibt · blieb · ist geblieben'],
 finden:['находить','findet · fand · hat gefunden'],
 wissen:['знать','weiß · wusste · hat gewusst'],
 denken:['думать','denkt · dachte · hat gedacht'],
 bringen:['приносить','bringt · brachte · hat gebracht'],
 halten:['держать','hält · hielt · hat gehalten'],
 lassen:['позволять, оставлять','lässt · ließ · hat gelassen'],
 treffen:['встречать, принимать (решение)','trifft · traf · hat getroffen'],
 fahren:['ехать','fährt · fuhr · ist gefahren'],
 arbeiten:['работать','arbeitet · arbeitete · hat gearbeitet'],
 prüfen:['проверять','prüft · prüfte · hat geprüft'],
 freigeben:['утверждать, разрешать','gibt frei · gab frei · hat freigegeben'],
 nachtragen:['дополнять, вносить недостающие данные','trägt nach · trug nach · hat nachgetragen'],
 nachmessen:['перемерять','misst nach · maß nach · hat nachgemessen'],
 weiterleiten:['пересылать, перенаправлять','leitet weiter · leitete weiter · hat weitergeleitet'],
 vorbereiten:['подготавливать','bereitet vor · bereitete vor · hat vorbereitet'],
 zusammenbauen:['собирать','baut zusammen · baute zusammen · hat zusammengebaut'],
 ausfüllen:['заполнять','füllt aus · füllte aus · hat ausgefüllt'],
 einblenden:['показывать на экране','blendet ein · blendete ein · hat eingeblendet'],
 ausblenden:['скрывать на экране','blendet aus · blendete aus · hat ausgeblendet'],
 abschicken:['отправлять','schickt ab · schickte ab · hat abgeschickt'],
 anpassen:['подгонять, адаптировать','passt an · passte an · hat angepasst'],
 ändern:['изменять','ändert · änderte · hat geändert'],
 montieren:['монтировать','montiert · montierte · hat montiert'],
 demontieren:['демонтировать','demontiert · demontierte · hat demontiert'],
 schließen:['закрывать','schließt · schloss · hat geschlossen'],
 aufschließen:['отпирать','schließt auf · schloss auf · hat aufgeschlossen'],
 festlegen:['устанавливать, определять','legt fest · legte fest · hat festgelegt'],
 sperren:['блокировать','sperrt · sperrte · hat gesperrt'],
 unterdrücken:['подавлять (элемент CAD)','unterdrückt · unterdrückte · hat unterdrückt'],
 vergleichen:['сравнивать','vergleicht · verglich · hat verglichen'],
 überschreiten:['превышать','überschreitet · überschritt · hat überschritten'],
 einfügen:['вставлять','fügt ein · fügte ein · hat eingefügt'],
 hochladen:['загружать','lädt hoch · lud hoch · hat hochgeladen'],
 herunterladen:['скачивать','lädt herunter · lud herunter · hat heruntergeladen'],
 erläutern:['пояснять','erläutert · erläuterte · hat erläutert'],
 erklären:['объяснять','erklärt · erklärte · hat erklärt'],
 befestigen:['крепить','befestigt · befestigte · hat befestigt'],
 verbauen:['встраивать, устанавливать','verbaut · verbaute · hat verbaut'],
 beauftragen:['поручать, заказывать','beauftragt · beauftragte · hat beauftragt'],
 einreichen:['подавать, сдавать','reicht ein · reichte ein · hat eingereicht'],
 vorschlagen:['предлагать','schlägt vor · schlug vor · hat vorgeschlagen'],
 nachweisen:['подтверждать, доказывать','weist nach · wies nach · hat nachgewiesen'],
 zustimmen:['соглашаться','stimmt zu · stimmte zu · hat zugestimmt']
}
const verbIndex=new Map()
function verbParts(forms){
 const p=String(forms||'').split(' · ')
 return p.length===3&&/^(hat|ist) /.test(p[2])?p:[]
}
function indexVerb(de,tr,forms,aliases=''){
 const p=verbParts(forms)
 if(!p.length)return
 const entry={de,tr,forms}
 for(const s of [de,...p.slice(0,2),p[2].replace(/^(hat|ist) /,''),...aliases.split(',')]){
  if(!s)continue
  const parts=s.split(' '),key=parts.length===2?parts[1]+parts[0]:s
  if(!verbIndex.has(norm(s)))verbIndex.set(norm(s),entry)
  if(!verbIndex.has(norm(key)))verbIndex.set(norm(key),entry)
 }
}
for(const w of words)indexVerb(w.de,w.tr,w.forms)
for(const [de,[tr,forms,aliases]] of Object.entries(verbData))indexVerb(de,tr,forms,aliases)
// An isolated finite form must never acquire a prefix from a previous lookup.
const splitVerbs=new Map(),commands=new Map()
const strongCommands={sein:'sei',haben:'hab',werden:'werde',geben:'gib',nehmen:'nimm',lesen:'lies',sehen:'sieh',sprechen:'sprich',treffen:'triff',messen:'miss',halten:'halt',lassen:'lass',fahren:'fahr',laden:'lade',tragen:'trag',schlagen:'schlag',fangen:'fang',wissen:'wisse',enthalten:'enthalte',entsprechen:'entsprich',vergleichen:'vergleich',wägen:'wäge',finden:'finde',stehen:'steh'}
for(const entry of new Set(verbIndex.values())){
 const {de,forms}=entry
 if(!/^[a-zäöüß]+$/i.test(de)||/^(können|dürfen|sollen|müssen|wollen|mögen)$/.test(de))continue
 const [present,past]=verbParts(forms)
 const [third,prefix='']=present.split(' ')
 if(!de.startsWith(prefix))continue
 const inf=de.slice(prefix.length),stem=inf.replace(/en$|n$/,'')
 const cmd=strongCommands[inf]||(/eln$/.test(inf)?inf.slice(0,-3)+'le':stem+(/(?:[td]|[bcdfghkpst]n)$/i.test(stem)?'e':''))
 if(!/^(fehlschlagen|eintreffen|aufweisen|enthalten)$/.test(de))commands.set(de,cmd+(prefix?' '+prefix:''))
 const preterite=past.split(' ')[0],weak=preterite.endsWith('te')
 const du={ist:'bist',hat:'hast',wird:'wirst',weiß:'weißt',hält:'hältst',lädt:'lädst',tritt:'trittst'}[third]||
  third.replace(/t$/,'')+(/[sßxz]t$/.test(third)?'t':'st')
 const finite=new Set([third,inf,stem+'e',du,stem+(/[td]$/.test(stem)?'et':'t'),preterite,preterite+(weak?'n':'en'),preterite+'st',preterite+'t',cmd])
 if(/ern$/.test(inf))finite.add(stem+'st')
 if(inf==='nehmen')finite.add('niem')
 if(prefix){
  if(!splitVerbs.has(prefix))splitVerbs.set(prefix,new Map())
  const map=splitVerbs.get(prefix)
  for(const form of finite){
   map.set(form,entry)
   if(form!=='niem'&&!verbIndex.has(prefix+form))verbIndex.set(prefix+form,entry)
  }
  verbIndex.set(prefix+'zu'+inf,entry)
 }else if(!/^(sein|haben|werden|wissen)$/.test(de)){
  for(const form of finite)if(form!=='niem'&&!verbIndex.has(form))verbIndex.set(form,entry)
 }
}
function splitEntry(surface,context){
 const key=norm(surface)
 if(!context||key.includes(' '))return
 const words=/[a-zäöüß]+/gi
 for(const clause of context.split(/[!?;:\n]|(?<!\d)[.,]|[.,](?!\d)|\b(?:und|oder|aber|denn|sondern)\b/i)){
  const tokens=clause.match(words)||[],end=tokens.length-1
  const prefix=tokens[end]?.toLowerCase(),map=splitVerbs.get(prefix)
  if(!map)continue
  for(let i=0;i<end;i++){
   const form=tokens[i].toLowerCase()
   if(!map.has(form)||(form!==key&&prefix!==key))continue
   if(i&&/^[A-ZÄÖÜ]/.test(tokens[i])&&/^(der|die|das|ein|eine|dem|den|dieses|mein|sein)$/i.test(tokens[i-1]))continue
   return map.get(form)
  }
 }
}
function compactLocal(surface,context){
 if(/^Teil$/.test(surface)&&/\b(?:das|dem|ein|dieses|den|der) Teil\b/.test(context||''))return lookupEntry('Teil',context)
 const joined=splitEntry(surface,context)
 if(joined)return allWords().find(w=>norm(w.de)===norm(joined.de)&&verbParts(w.forms).length)||joined
 if(/^Teile?$/.test(surface)&&/\b(?:das|die|dem|ein|dieses|den|der|zwei|alle) Teile?\b/i.test(context||''))return lookupEntry('Teil',context)
 if(norm(surface)==='niem'&&context)return verbIndex.get('nehmen')
 const base=lookupEntry(surface,context)
 const nounReading=/^(der|die|das) /i.test(base.de)&&/^[A-ZÄÖÜ]/.test(surface)
 const v=!nounReading&&(verbIndex.get(norm(surface))||verbIndex.get(norm(base.de)))
 const item=v||base
 const found=allWords().find(w=>norm(w.de)===norm(item.de))||
  allWords().find(w=>norm(w.de.replace(/^(der|die|das) /i,''))===norm(surface))
 if(found)return {...found,forms:verbParts(found.forms).length?found.forms:v?.forms||found.forms}
 return {...item,tr:item.tr||base.tr||'',forms:item.forms||''}
}
function validRussian(s){
 return typeof s==='string'&&s.length<=250&&/[а-яё]/i.test(s)&&!/^(?:MYMEMORY|WARNING|QUERY|INVALID)/i.test(s)
}
async function lexJSON(url,signal){
 const res=await fetch(url,{signal,credentials:'omit',referrerPolicy:'no-referrer'})
 if(!res.ok)throw Error('HTTP '+res.status)
 return res.json()
}
function wikiPlain(s){
 return String(s||'').replace(/<!--[\s\S]*?-->/g,'').replace(/\[\[(?:[^\]|]+\|)?([^\]]+)\]\]/g,'$1').replace(/<[^>]*>/g,'').replace(/'{2,}/g,'').trim()
}
function wikiEntry(title,source){
 const section=source.split(/\n(?=== [^=])/).find(s=>s.includes('{{Sprache|Deutsch}}'))||source
 const verb=section.match(/\{\{Deutsch Verb Übersicht\s*\n([\s\S]*?)\n\}\}/)
 const noun=section.match(/\{\{Deutsch Substantiv Übersicht\s*\n([\s\S]*?)\n\}\}/)
 const fields=body=>Object.fromEntries(body.split('\n').map(l=>l.match(/^\|\s*([^=]+?)\s*=\s*(.*)$/)).filter(Boolean).map(m=>[m[1],wikiPlain(m[2])]))
 let de=title,forms=''
 if(verb){
  const f=fields(verb[1]),present=f['Präsens_er, sie, es'],past=f['Präteritum_ich'],perf=f['Partizip II'],aux=f.Hilfsverb
  if(present&&past&&perf&&/^(haben|sein)$/.test(aux)&&![present,past,perf].some(s=>/[{}<>|]/.test(s)))forms=[present,past,(aux==='haben'?'hat ':'ist ')+perf].join(' · ')
 }else if(noun){
  const g=fields(noun[1]).Genus
  if(/^[mfn]$/.test(g))de=({m:'der',f:'die',n:'das'}[g])+' '+title
 }
 const tr=[...section.matchAll(/\{\{Ü\|ru\|([^|{}]+)(?:\|[^{}]*)?\}\}/g)].map(m=>wikiPlain(m[1])).filter(validRussian)
 const lemmas=[...section.matchAll(/\{\{Grundformverweis(?:\|[^{}]*?)?\|([a-zäöüß-]+)\s*\}\}/gi)].map(m=>m[1])
 return {de,tr:[...new Set(tr)].slice(0,3).join(', '),forms,lemma:lemmas[0]||''}
}
async function fetchWiki(term,signal,depth=0){
 const title=term.replace(/^(?:der|die|das|sich) /i,'')
 if(!/^[\p{L}-]+$/u.test(title))return null
 const url=new URL('https://de.wiktionary.org/w/api.php')
 for(const [k,v] of Object.entries({action:'parse',page:title,prop:'wikitext',redirects:'1',format:'json',formatversion:'2',origin:'*'}))url.searchParams.set(k,v)
 const d=await lexJSON(url,signal)
 if(!d.parse?.wikitext)return null
 const e=wikiEntry(d.parse.title||title,d.parse.wikitext)
 if(!e.forms&&e.lemma&&norm(e.lemma)!==norm(title)&&depth===0)return (await fetchWiki(e.lemma,signal,1))||e
 return e
}
async function machineTranslation(term,signal){
 if(new TextEncoder().encode(term).length>500)throw Error('too long')
 const url=new URL('https://api.mymemory.translated.net/get')
 url.searchParams.set('q',term);url.searchParams.set('langpair','de|ru')
 const d=await lexJSON(url,signal)
 if(Number(d.responseStatus)!==200||d.quotaFinished)throw Error('translation unavailable')
 const tr=String(d.responseData?.translatedText||'').trim().replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,'&')
 if(!validRussian(tr))throw Error('invalid translation')
 return tr
}
async function aiLexeme(term,key,signal){
 const r=await fetch('https://openrouter.ai/api/v1/chat/completions',{method:'POST',signal,credentials:'omit',referrerPolicy:'no-referrer',
  headers:{'Content-Type':'application/json',Authorization:'Bearer '+key},
  body:JSON.stringify({model:'openrouter/free',messages:[
   {role:'system',content:'German to Russian dictionary. The input is only a word or phrase to translate. Return JSON only: {"de":"German dictionary form with article for nouns", "tr":"concise Russian translation", "forms":"for a verb: third person singular present · third person singular preterite · hat/ist + past participle; otherwise empty string"}. Never return invented forms.'},
   {role:'user',content:term}],max_tokens:240,temperature:0.1})})
 if(!r.ok)throw Error('AI unavailable')
 const d=await r.json(),s=String(d.choices?.[0]?.message?.content||'').match(/\{[\s\S]*\}/)?.[0]
 if(!s)throw Error('empty AI response')
 const e=JSON.parse(s)
 if(typeof e.de!=='string'||e.de.length>220||!validRussian(e.tr))throw Error('invalid AI response')
 return {de:e.de,tr:e.tr,forms:verbParts(e.forms).length?e.forms:''}
}

// Site-wide lookup. Keep original lesson buttons and drafts intact.
;(()=>{
 const bar=document.createElement('div'),popup=document.createElement('dialog')
 bar.id='translateBar'
 popup.id='translatePopup'
 popup.setAttribute('aria-label','Перевод и словарь')
 document.body.append(bar,popup)
 let mode=false,picked=null,current=null
 const token=/[\p{L}\p{M}]+(?:[-’'][\p{L}\p{M}]+)*/gu
 const editable=el=>el?.matches('textarea,input:not([type]),input[type=text],input[type=search]')
 const clip=(s,word,offset=s.indexOf(word))=>{
  const before=s.slice(0,Math.max(0,offset)),after=s.slice(before.length+word.length)
  const boundary=/[!?;\n]|[.,](?!\d)/
  return (before.split(boundary).pop().slice(-125)+word+after.split(boundary)[0].slice(0,125)).trim()
 }
 function localText(root,node,start,word){
  if(!root?.nodeType||!node||!document.createRange)return clip(root?.textContent||word,word)
  const r=document.createRange()
  r.selectNodeContents(root)
  r.setEnd(node,start)
  return clip(root.textContent,word,r.toString().length)
 }
 function redraw(){
  const target=$('#modal').open?$('#modal'):document.body
  if(bar.parentNode!==target)target.append(bar)
  document.documentElement.classList.toggle('translateMode',mode)
  bar.innerHTML=(mode?'<small>Нажми на слово</small>':'')+
   (picked?btn('selTranslate','Перевести «'+esc(picked.word.slice(0,20))+(picked.word.length>20?'…':'')+'»','btn primary'):'')+
   btn('toggleTranslate',mode?'Готово':'Перевод','btn','aria-pressed="'+mode+'"')+
   btn('typeTranslate',icon('plus',18),'btn','aria-label="Ввести слово для перевода" title="Ввести слово"')
 }
 function selection(){
  const f=document.activeElement
  if(f?.matches('input[type=password],#cloudKey'))return null
  let word='',context='',offset
  if(editable(f)&&f.selectionEnd>f.selectionStart){
   word=f.value.slice(f.selectionStart,f.selectionEnd);context=f.value;offset=f.selectionStart
  }else{
   const s=window.getSelection()
   if(!s||s.isCollapsed||!s.rangeCount)return null
   const root=s.getRangeAt(0).commonAncestorContainer
   const el=root.nodeType===3?root.parentElement:root
   if(!el.closest||el.closest('#translateBar,#translatePopup,input[type=password]'))return null
   const block=el.closest('.aiCorrectedText,.sourceSentence,p,h2,h3,li')||el
   word=s.toString();context=block.textContent||word
   if(block.nodeType&&document.createRange){
    const range=s.getRangeAt(0),pre=document.createRange()
    pre.selectNodeContents(block);pre.setEnd(range.startContainer,range.startOffset);offset=pre.toString().length
   }
  }
  if(offset!==undefined)offset+=Math.max(0,word.search(/[\p{L}\p{N}]/u))
  word=word.trim().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu,'')
  if(!word||word.length>200||!/\p{L}/u.test(word))return null
  return {word,context:clip(context,word,offset)}
 }
 function refresh(){
  if(popup.open||bar.matches(':active'))return
  const next=selection()
  if(next?.word!==picked?.word||next?.context!==picked?.context){picked=next;redraw()}
 }
 function point(e){
  const el=e.target
  if(editable(el)){
   const at=el.selectionStart
   for(const m of el.value.matchAll(token))if(m.index<=at&&at<=m.index+m[0].length)return {word:m[0],context:clip(el.value,m[0],m.index)}
   return
  }
  const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT)
  const range=document.createRange()
  for(let n=walker.nextNode();n;n=walker.nextNode()){
   if(n.parentElement.closest('svg,script,style,textarea,select,option,#translateBar'))continue
   range.selectNodeContents(n)
   const hit=r=>e.clientX>=r.left-1&&e.clientX<=r.right+1&&e.clientY>=r.top-2&&e.clientY<=r.bottom+2
   if(!hit(range.getBoundingClientRect()))continue
   for(const m of n.data.matchAll(token)){
    range.setStart(n,m.index);range.setEnd(n,m.index+m[0].length)
    if([...range.getClientRects()].some(hit)){
     const root=n.parentElement.closest('.aiCorrectedText,.sourceSentence,p,button,h2,h3,li')||n.parentElement
     return {word:m[0],context:localText(root,n,m.index,m[0])}
    }
   }
  }
 }
 const translationCache=new Map()
 let wordTimer
 function knownFor(de){
  return allWords().find(w=>norm(w.de)===norm(de))
 }
 function openWord(word='',context=''){
  word=word.trim().normalize('NFC')
  current?.controller?.abort()
  clearTimeout(wordTimer)
  picked=null
  window.getSelection()?.removeAllRanges()
  redraw()
  const generation={word,context,entry:word?compactLocal(word,context):{de:'',tr:'',forms:''}}
  current=generation
  popup.innerHTML='<div class="lexHead"><div class="lexTitle"><textarea id="lexDe" rows="1" aria-label="Немецкое слово" lang="de" maxlength="220" placeholder="Немецкое слово" spellcheck="false"></textarea><span id="lexForms"></span></div>'+ib('closeTranslate','close','Закрыть')+'</div>'+
   '<div id="lexTable"></div><textarea id="lexRu" rows="1" aria-label="Перевод" lang="ru" maxlength="250" placeholder="Перевод" spellcheck="false"></textarea>'+
   '<div id="lexStatus" role="status" hidden></div>'+
   btn('saveTranslate','＋ Добавить в словарь','btn primary','disabled')
  if(!popup.open)popup.showModal()
  popup.scrollTop=0
  paint(generation,generation.entry)
  if(word)resolveWord(generation)
  else $('#lexDe').focus()
 }
 function paint(g,e){
  if(current!==g)return
  g.entry=e
  $('#lexDe').value=e.de||g.word
  $('#lexRu').value=e.tr||''
  const parts=verbParts(e.forms),command=commands.get(e.de)
  if(parts.length&&command)parts.push(command)
  $('#lexForms').innerHTML=parts.length?'<span class="lexGrammar"><button type="button" aria-label="Формы глагола" aria-expanded="false" aria-controls="lexTable">V</button></span>':''
  $('#lexTable').innerHTML=parts.length?'<div class="lexTable"><table><tbody>'+['Präsens','Präteritum','Perfekt','Imperativ (du)'].slice(0,parts.length).map((label,i)=>'<tr><th scope="row">'+label+'</th><td lang="de">'+esc(parts[i])+'</td></tr>').join('')+'</tbody></table></div>':''
  fitText($('#lexDe'));fitText($('#lexRu'))
  statusText('')
  saveButton()
 }
 function fitText(el){el.style.height='auto';if(el.scrollHeight)el.style.height=el.scrollHeight+'px'}
 function statusText(text){
  const node=$('#lexStatus')
  node.textContent=text;node.hidden=!text
 }
 function saveButton(){
  const button=popup.querySelector('[data-a=saveTranslate]')
  const w=knownFor($('#lexDe').value.trim()),already=w&&state.srs[w.id]
  button.disabled=!!already||!$('#lexDe').value.trim()||!$('#lexRu').value.trim()
  button.textContent=already?'✓ В словаре':'＋ Добавить в словарь'
 }
 async function resolveWord(g,force=false){
  if(!g.word)return
  const n=norm(g.word)+'|'+norm(g.entry.de),cached=translationCache.get(n)
  if(cached&&!force){paint(g,cached);return}
  let local=g.entry,entry={...local}
  const controller=new AbortController()
  g.controller=controller
  const timer=setTimeout(()=>controller.abort(),9000)
  const active=()=>current===g&&!g.edited&&!controller.signal.aborted
  const unknown=!entry.tr
  const maybeVerb=!verbParts(entry.forms).length&&!/^(der|die|das) /i.test(entry.de)&&/^[\p{L}-]+$/u.test(entry.de)&&(/(?:en|ern|eln|t|te|st)$/i.test(entry.de)||unknown)
  if(!unknown&&!maybeVerb){translationCache.set(n,entry);clearTimeout(timer);return}
  if(unknown){$('#lexRu').placeholder='Перевожу…';statusText('')}
  let machine='',wiki=null
  try{
   const tasks=[]
   if(unknown)tasks.push(machineTranslation(g.word,controller.signal).then(tr=>{
    machine=tr
    if(active()&&!entry.tr){entry={...entry,tr};paint(g,entry)}
   }).catch(()=>{}))
   if(unknown||maybeVerb)tasks.push(fetchWiki(entry.de||g.word,controller.signal).then(result=>{
    wiki=result
    if(active()&&wiki){
     const known=knownFor(wiki.de),forms=entry.forms||wiki.forms||known?.forms||''
     // Prefer the local course meaning, otherwise use the dictionary's meaning.
     entry={...entry,de:wiki.de||entry.de,tr:local.tr||known?.tr||wiki.tr||machine||entry.tr,forms}
     paint(g,entry)
    }
   }).catch(()=>{}))
   await Promise.allSettled(tasks)
   if(current!==g||g.edited)return
   if(!entry.tr&&tutor.key){
    const aiController=new AbortController()
    g.controller=aiController
    const aiTimeout=setTimeout(()=>aiController.abort(),15000)
    try{
     const e=await aiLexeme(g.word,tutor.key,aiController.signal)
     if(current===g&&!g.edited){entry={...entry,...e};paint(g,entry)}
    }catch{}finally{clearTimeout(aiTimeout)}
   }
   if(current!==g||g.edited)return
   if(entry.tr){translationCache.set(n,entry);paint(g,entry)}
   else{
    $('#lexRu').placeholder='Введи перевод'
    const status=$('#lexStatus')
    status.hidden=false;status.innerHTML='Не удалось перевести. '+btn('retryTranslate','Повторить','lexRetry')
   }
  }finally{clearTimeout(timer)}
 }
 popup.addEventListener('input',e=>{
  if(!current)return
  fitText(e.target)
  if(e.target.id==='lexDe'){
   clearTimeout(wordTimer)
   current.controller?.abort()
   const value=e.target.value.trim(),g={word:value,context:current.context,entry:value?compactLocal(value,current.context):{de:'',tr:'',forms:''}}
   current=g;$('#lexRu').value='';$('#lexForms').innerHTML='';$('#lexTable').innerHTML='';statusText('');saveButton()
   if(value)wordTimer=setTimeout(()=>{if(current===g){paint(g,g.entry);resolveWord(g)}},600)
  }else if(e.target.id==='lexRu'){
   current.edited=true;current.controller?.abort();statusText('');saveButton()
  }
 })
 function close(){
  current?.controller?.abort();clearTimeout(wordTimer)
  popup.close();current=null;picked=null;redraw()
 }
 popup.addEventListener('cancel',()=>{current?.controller?.abort();clearTimeout(wordTimer);current=null;picked=null;redraw()})
 async function action(a){
  if(a==='closeTranslate')return close()
  if(!current)return
  const de=$('#lexDe').value.trim(),tr=$('#lexRu').value.trim()
  if(a==='retryTranslate'||a==='checkTranslate'){
   if(de)openWord(de,current.context)
   return
  }
  if(a!=='saveTranslate'||!de||!tr)return
  let w=knownFor(de)
  const foundForms=current.entry.de===de?current.entry.forms:''
  if(!w){
   let uid=Date.now()
   while(word('u'+uid))uid++
   w={id:'u'+uid,de,tr,forms:foundForms||'',ex:current.context,ru:''}
   state.added.unshift(w)
  }
  if(!state.srs[w.id]){
   state.srs[w.id]={stage:0,due:day(),last:'',example:current.context}
   track().words++
  }
  save();close()
  if(page==='dict'&&!$('#modal').open)render()
  toast('Добавлено в «Словарь → Изучаю»')
 }
 document.addEventListener('click',e=>{
  const el=e.target,a=el.closest('[data-a]')?.dataset.a
  const stop=()=>{e.preventDefault();e.stopImmediatePropagation()}
  if(popup.contains(el)){
   e.stopImmediatePropagation()
   if(el.closest('.lexGrammar'))el.setAttribute('aria-expanded',String(el.getAttribute('aria-expanded')!=='true'))
   if(a)action(a)
   return
  }
  if(bar.contains(el)){
   stop()
   if(a==='selTranslate'&&picked)openWord(picked.word,picked.context)
   if(a==='typeTranslate')openWord()
   if(a==='toggleTranslate'){mode=!mode;picked=null;window.getSelection()?.removeAllRanges();redraw()}
   return
  }
  if(el.closest('input[type=password],#cloudKey,select,option,input[type=checkbox],input[type=file]'))return
  const selected=selection()
  if(selected&&(!editable(el)||mode)){
   if(window.getSelection()?.containsNode(el,true)||editable(el)){stop();picked=selected;redraw();return}
  }
  const tap=el.closest('.tapWord,.reviewTerm')
  const plain=!el.closest('button,a,input,textarea,select,summary,label,[contenteditable],svg')&&el.closest('#layout, #modal')&&el.childNodes.length<80
  if(el.closest('.reviewTools summary'))return
  if(tap||mode||plain){
   const info=tap?{word:tap.textContent,context:tap.dataset.example?clip(tap.dataset.example,tap.textContent):localText(tap.closest('.aiCorrectedText,.aiCompare [lang=de]:not(.reviewTerm),.aiSection p,.sourceSentence,p,li')||tap,tap,0,tap.textContent)}:point(e)
   if(info&&(tap||mode||/[a-zäöüß]/i.test(info.word))){stop();openWord(info.word,info.context);return}
   if(mode&&!editable(el)){stop();return}
  }
 },true)
 document.addEventListener('keydown',e=>{
  if(popup.open){
   e.stopImmediatePropagation()
   if(e.key==='Enter'&&e.target.matches('input,textarea')){e.preventDefault();action(e.target.id==='lexDe'?'checkTranslate':'saveTranslate')}
  }else if(mode&&e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();mode=false;redraw()}
 },true)
 bar.addEventListener('pointerdown',e=>{if(picked&&e.target.closest('[data-a=selTranslate]'))e.preventDefault()})
 bar.addEventListener('mousedown',e=>e.preventDefault())
 for(const name of ['selectionchange','select','keyup','pointerup'])document.addEventListener(name,refresh)
 new MutationObserver(redraw).observe($('#modal'),{attributes:true,attributeFilter:['open']})
 redraw()
})()
