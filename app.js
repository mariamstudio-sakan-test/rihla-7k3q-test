(function(){
'use strict';
var KEY='rihla-rajab-shaban-v1',FOOT='إعداد: معلمة مريم رضا';
var S;try{S=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){S={}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}updateDash()}
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
var app=document.getElementById('app');
var navItems=[];
function sheet(id,title,opts){opts=opts||{};var s=el('section','sheet'+(opts.land?' land':''));s.id=id;
 s.appendChild(el('div','noprint',''));var i=el('div','inner');i.appendChild(el('h2',null,title));var b=el('div','body');i.appendChild(b);i.appendChild(el('div','foot',FOOT));s.appendChild(i);app.appendChild(s);
 if(opts.nav)navItems.push([id,opts.nav]);return b}
function tipbox(t){return el('div','tip',t)}
/* ---- tables ---- */
function tableEl(id,cols,n0,o){o=o||{};var checks=o.checks||[],num=o.num;
 var rows=S[id]||(S[id]=Array.from({length:n0},function(){return cols.map(function(){return ''})}));
 var wrap=el('div','tw'),t=el('table'),h='<tr>'+cols.map(function(c,j){return '<th style="width:'+o.w[j]+'%">'+c+'</th>'}).join('')+'</tr>';t.innerHTML=h;
 function addRow(r,k){var tr=el('tr');cols.forEach(function(c,j){var td=el('td');
   if(checks.indexOf(j)>-1){var b=el('span','ck'+(r[j]?' on':''));b.setAttribute('role','checkbox');td.appendChild(b);paintable(b,function(v){r[j]=v?1:'';save()},function(){return !!r[j]})}
   else if(o.sel&&o.sel.indexOf(j)>-1){var se=el('select','pct');var v=String(r[j]||'').replace(/[^\d.]/g,'');var vals=['']; for(var q=0;q<=100;q+=10)vals.push(String(q));if(v&&vals.indexOf(v)<0)vals.push(v);vals.forEach(function(x){var op=el('option',null,x===''?'—':x+'%');op.value=x;if(x===v)op.selected=true;se.appendChild(op)});se.onchange=function(){r[j]=se.value;save()};td.appendChild(se)}
   else if(o.dt&&o.dt.indexOf(j)>-1||o.nm&&o.nm.indexOf(j)>-1){var isd=o.dt&&o.dt.indexOf(j)>-1;var ip=el('input',isd?'dtp':'nmp');ip.type=isd?'date':'number';if(!isd){ip.min=0;ip.inputMode='numeric'}var vv=String(r[j]||'');if(isd&&/^\d{4}-\d{2}-\d{2}$/.test(vv)||!isd&&/^\d+(\.\d+)?$/.test(vv))ip.value=vv;ip.oninput=function(){r[j]=ip.value;save()};td.appendChild(ip)}
   else if(num&&j===0){td.textContent=k+1}
   else{td.contentEditable='true';td.textContent=r[j]||'';td.addEventListener('input',function(){r[j]=td.textContent;save()})}
   tr.appendChild(td)});t.appendChild(tr)}
 rows.forEach(addRow);wrap.appendChild(t);
 var acts=el('div','acts');var add=el('button','btn','إضافة صف');add.type='button';add.onclick=function(){var r=cols.map(function(){return ''});rows.push(r);addRow(r,rows.length-1);save()};
 acts.appendChild(add);acts.appendChild(resetBtn(function(){delete S[id];save();location.reload()}));
 var f=el('div');f.appendChild(wrap);f.appendChild(acts);return f}
function resetBtn(fn,label){var b=el('button','btn danger',label||'إعادة التعيين');b.type='button';var t;b.onclick=function(){if(b.classList.contains('arm')){fn();return}b.classList.add('arm');b.textContent='اضغطي مرة أخرى للتأكيد';t=setTimeout(function(){b.classList.remove('arm');b.textContent=label||'إعادة التعيين'},3500)};return b}
/* tap or pen-drag painting for circles */
var paint=null;
function paintable(node,set,get){node.addEventListener('pointerdown',function(e){var nv=!get();paint={v:nv,pt:e.pointerType};set(nv);node.classList.toggle('on',nv);node._set=set;if(e.pointerType!=='touch'){try{node.releasePointerCapture(e.pointerId)}catch(x){}}});node._set=set}
document.addEventListener('pointermove',function(e){if(!paint||paint.pt==='touch')return;var n=document.elementFromPoint(e.clientX,e.clientY);if(n&&n.classList&&n.classList.contains('ck')&&n._set&&n.classList.contains('on')!==paint.v){n._set(paint.v);n.classList.toggle('on',paint.v)}});
['pointerup','pointercancel'].forEach(function(ev){document.addEventListener(ev,function(){paint=null})});
/* ---- habit trackers ---- */
function habits(id,title,month,nav){var b=sheet(id,title,{land:true,nav:nav});var key='hab-'+id;
 var rows=S[key]||(S[key]=Array.from({length:9},function(){return {n:'',d:[]}}));
 var wrap=el('div','tw hab'),t=el('table');var h='<tr><th style="width:150px">العادة</th>';for(var d=1;d<=30;d++)h+='<th class="d">'+d+'</th>';h+='<th style="width:60px">المنجز</th></tr>';t.innerHTML=h;
 function addRow(r){var tr=el('tr');var nm=el('td','name');nm.contentEditable='true';nm.textContent=r.n;nm.oninput=function(){r.n=nm.textContent;save()};tr.appendChild(nm);
  var tot=el('td');tot.dir='ltr';function upd(){tot.textContent=r.d.filter(Boolean).length+' / 30'}
  for(var i=0;i<30;i++)(function(i){var td=el('td','day');var c=el('span','ck'+(r.d[i]?' on':''));td.appendChild(c);paintable(c,function(v){r.d[i]=v?1:0;upd();save()},function(){return !!r.d[i]});tr.appendChild(td)})(i);
  upd();tr.appendChild(tot);t.appendChild(tr)}
 rows.forEach(addRow);wrap.appendChild(t);b.appendChild(wrap);
 var a=el('div','acts');var add=el('button','btn','إضافة صف');add.type='button';add.onclick=function(){var r={n:'',d:[]};rows.push(r);addRow(r);save()};a.appendChild(add);a.appendChild(resetBtn(function(){delete S[key];save();location.reload()}));b.appendChild(a)}
/* ---- pages ---- */
var cv=el('img','cover');cv.src=IMG.cover;cv.alt='';app.appendChild(cv);
var WEL=['لا يبدأ رمضان في أول ليلة من لياليه، بل يبدأ من لحظة صدقٍ نُصلح فيها النية، ونُخفّف فيها عن أنفسنا ثِقل المهام المؤجلة، ونُعوّد أرواحنا على القرب والسكينة خطوة بخطوة.','جعل الله رجب وشعبان جسر عبورٍ لطيف؛ لنُقضي ما فاتنا، ونُرتّب بيوتنا وأوقاتنا، ونُنظّم أوراقنا وأفكارنا، فلا ندخل الشهر الكريم ونحن مُرهقون أو مُشتّتون، بل ندخله بقلبٍ أخفّ، وذهنٍ أصفى، وخطواتٍ ثابتة.','هذه المفكرة ليست سباقاً مع الزمن ولا قائمة ضغط؛ هي رفيقتكِ الهادئة لتُتابعي تقدّمكِ برفق ومرونة: إن سرتِ أسرع فخير، وإن تعثرتِ يوماً فابدئي من جديد دون لوم. فالعبرة بالاستمرار، والجمال في أن نصل إلى رمضان وقد استعددنا له كما يليق بضيفٍ عزيز.'];
var b=sheet('s1','قبل أن يطرق رمضان الأبواب... نُهيّئ القلب والمكان',{nav:'الافتتاحية'});
b.appendChild(tipbox(WEL.map(function(p){return '<p style="margin:0 0 8px">'+p+'</p>'}).join('')));
var b2=sheet('s1b','نيتي ورسالتي');
['نيتي لرحلة رجب وشعبان','رسالة تشجيع لنفسي قبل رمضان'].forEach(function(l,i){var bx=el('div','box','<b>'+l+'</b>');var ta=el('textarea');ta.value=S['ta'+i]||'';ta.oninput=function(){S['ta'+i]=ta.value;save()};bx.appendChild(ta);b2.appendChild(bx)});
/* dashboard */
var AX=['العادات','العبادات وصيام ما فاتك','تنظيم الحياة والوقت','البيت والأكل','الدراسة والكورسات والعمل','كتب مفيدة'];
var bd=sheet('s2','لوحة المتابعة',{nav:'لوحة المتابعة'});
var tot=el('div','tip','<b class="k">الإنجاز الكلي</b><div class="axis"><div class="row"><div class="bar"><b id="p-all"></b></div><span class="p" id="t-all">0%</span></div></div>');bd.appendChild(tot);
AX.forEach(function(a,i){var d=el('div','axis','<label>'+a+'</label><div class="row"><div class="bar"><b id="p'+i+'"></b></div><span class="p" id="t'+i+'">0%</span></div>');bd.appendChild(d)});
var rt=el('div','acts');rt.appendChild(resetBtn(function(){S={};localStorage.removeItem(KEY);location.reload()},'إعادة تعيين كل المفكرة'));bd.appendChild(rt);
habits('s3a','متتبع العادات: شهر رجب','رجب','متتبع رجب');
habits('s3b','متتبع العادات: شهر شعبان','شعبان','متتبع شعبان');
/* 4 tips + plan */
var b4=sheet('s4','دليل ونصائح الاستعداد',{nav:'النصائح والخطة'});
[['رجب: شهر التهيئة والبدء الهادئ','نبدأ بخطوات صغيرة وبلا استعجال.'],['شعبان: شهر التثبيت والجاهزية','نُثبّت ما بدأناه ونُتمّ تجهيزنا لرمضان.'],['المتابعة الأسبوعية بدون جلد الذات','إن تعثرتِ يوماً فابدئي من جديد دون لوم.']].forEach(function(c){b4.appendChild(el('div','card','<b>'+c[0]+'</b><div style="font-size:18px;margin-top:6px">'+c[1]+'</div>'))});
var b4b=sheet('s4b','الخطة الأسبوعية: ٨ أسابيع');
b4b.appendChild(tableEl('plan',['الأسبوع','الهدف الرئيسي','خطوات بسيطة','التقييم والملاحظات'],8,{w:[12,24,32,32],num:1}));
/* 5 */
var b5=sheet('s5','العبادات وصيام ما فاتك',{nav:'العبادات'});
b5.appendChild(tipbox('وزّعي أيام القضاء على الأسابيع بدل تأجيلها كلها، وثبّتي وردكِ من القرآن والسنن بقدرٍ تقدرين عليه، وخصّصي وقتاً لتصفية القلب.'));
b5.appendChild(tableEl('fast',['م','اليوم والتاريخ','نوع الصيام: قضاء / اثنين وخميس / أيام بيض','تم؟ ✓','ملاحظة'],6,{w:[6,30,26,10,28],num:1,checks:[3],dt:[1]}));
var b5b=sheet('s5b','ورد القرآن والسنن اليومية');
b5b.appendChild(tableEl('wird',['الأسبوع / اليوم','ورد القرآن','صلاة الضحى','الوتر','أذكار الصباح والمساء','الاستغفار'],8,{w:[19,17,16,14,20,14]}));
/* 6 */
var b6=sheet('s6','تنظيم الحياة والوقت',{nav:'الحياة والوقت'});
b6.appendChild(tipbox('صفّي الالتزامات المؤجلة واحدة واحدة، وابني روتين النوم والعمل بالتدريج، وخفّفي ما يثقل عليكِ قبل رمضان.'));
b6.appendChild(tableEl('tasks',['المهمة أو الالتزام','الأولوية','الموعد المقترح','الحالة ✓'],6,{w:[34,14,36,16],checks:[3],dt:[2]}));
var b6b=sheet('s6b','تصميم روتيني اليومي');
b6b.appendChild(tableEl('routine',['الفترة الزمنية','روتيني الحالي','التعديل المقترح لرمضان'],8,{w:[24,38,38]}));
/* 7 */
var b7=sheet('s7','البيت والأكل',{nav:'البيت والأكل'});
b7.appendChild(tipbox('نظّفي بيتكِ ركناً ركناً دون إرهاق، واجردي المخزون قبل الشراء، وجهّزي ما يناسب رمضان بتوازن.'));
b7.appendChild(tableEl('clean',['الغرفة أو الركن','المهام المطلوبة','الأسبوع المحدد','تم؟ ✓'],6,{w:[24,38,20,18],checks:[3]}));
var b7b=sheet('s7b','جرد المطبخ والمشتريات الذكية');
b7b.appendChild(tableEl('kitchen',['الصنف','المتوفر حالياً','الكمية المطلوبة','تم الشراء؟ ✓'],8,{w:[34,22,24,20],checks:[3]}));
var b7c=sheet('s7c','تجارب الوصفات والتجهيزات المسبقة');
b7c.appendChild(tableEl('recipes',['اسم الوصفة / التجهيز','الملاحظات والتعديلات','مناسب لرمضان؟'],8,{w:[34,44,22]}));
/* 8 */
var b8=sheet('s8','الدراسة والكورسات والعمل',{nav:'الدراسة والعمل'});
b8.appendChild(tipbox('أنهي المسارات العالقة، وجهّزي أعمالكِ قبل رمضان، واختاري هدفاً واحداً واقعياً.'));
b8.appendChild(tableEl('study',['اسم الكورس / المشروع','المتبقي منه','خطة الإنجاز قبل رمضان','نسبة التقدم %'],6,{w:[28,20,32,20],sel:[3]}));
/* 9 */
var b9=sheet('s9','كتب مفيدة',{nav:'كتب مفيدة'});
b9.appendChild(tipbox('اختاري كتباً تُزكّي النفس، وكتاباً في تدبر القرآن، وقراءة خفيفة تُؤنسكِ.'));
b9.appendChild(tableEl('books',['اسم الكتاب','التصنيف: روحانيات / تدبر / تنظيم','عدد الصفحات','التقدم','أهم فائدة خرجت بها'],5,{w:[22,24,14,12,28],sel:[3],nm:[2]}));
/* 10 closing */
var CL=['ها نحن نطوي صفحات رجب وشعبان، وقد مشينا في هذه الرحلة خطوةً بخطوة؛ نجبر ما انكسر، ونُتمّ ما استطعنا من قضاءٍ أو وردٍ أو سعيٍ هادئ، ونُرتّب بيوتنا وأوقاتنا لنستقبل رمضان بقلبٍ أقرب وأخفّ.','لا ننظر اليوم إلى ما لم يكتمل بعتبٍ أو حسرة، بل ننظر بامتنانٍ إلى كل خطوةٍ خطوناها، وكل نيةٍ أصلحناها، وكل لحظةٍ عدنا فيها إلى الله بصدق. فالرحلة لم تكن عن الكمال، بل عن الصدق والمحاولة والاستمرار.','والآن... تتهيأ القلوب لليلةٍ تُفتح فيها أبواب الخير والرحمة؛ فاللهم بلّغنا رمضان ونحن في أحسن حال، وأعنّا فيه على الصيام والقيام وتلاوة القرآن، واجعله بداية خيرٍ وطمأنينةٍ لنا ولمن نحب.'];
var b10=sheet('s10','خواطر وامتنان في ختام شعبان... أهلاً بضيفنا الكريم',{nav:'الختام'});
b10.appendChild(tipbox(CL.map(function(p){return '<p style="margin:0 0 8px">'+p+'</p>'}).join('')));
var b10b=sheet('s10b','خواطر وامتنان في ختام شعبان');
[['أكثر شيء ممتنة له في رحلتي خلال رجب وشعبان:',2],['أجمل أثر أو عادة لمستُ تغيّرها في نفسي أو يومي:',2],['دعوات وأمنيات أضعها بين يدي الله مع بداية رمضان:',3]].forEach(function(g,gi){b10b.appendChild(el('div','lbl',g[0]));for(var i=0;i<g[1];i++)(function(k){var d=el('div','ruled');d.contentEditable='true';d.textContent=S[k]||'';d.oninput=function(){S[k]=d.textContent;save()};b10b.appendChild(d)})('cl'+gi+'-'+i)});
var bk=el('img','cover');bk.src=IMG.back;bk.alt='';app.appendChild(bk);
var tl=el('div','tools');var pr=el('button','btn','طباعة PDF / A4');pr.type='button';pr.onclick=function(){window.print()};tl.appendChild(pr);app.appendChild(tl);
/* nav */
var nav=el('nav','noprint');navItems.forEach(function(n){var a=el('a',null,n[1]);a.href='#'+n[0];nav.appendChild(a)});document.body.appendChild(nav);
/* dashboard maths */
function pct(a,b){return b?Math.min(100,Math.round(a/b*100)):0}
function numAvg(rows,j){var v=rows.map(function(r){return parseFloat(String(r[j]).replace(/[^\d.]/g,''))}).filter(function(x){return !isNaN(x)});return v.length?Math.min(100,v.reduce(function(a,b){return a+b},0)/v.length):0}
function cnt(rows,textCols,chk){var started=0,done=0;rows.forEach(function(r){if(textCols.some(function(j){return String(r[j]||'').trim()}) ){started++;if(r[chk])done++}});return [done,started]}
function updateDash(){var v=[];
 var hd=0,hn=0;['hab-s3a','hab-s3b'].forEach(function(k){(S[k]||[]).forEach(function(r){if((r.n||'').trim()){hn+=30;hd+=r.d.filter(Boolean).length}})});v.push(pct(hd,hn));
 var f=cnt(S.fast||[],[1,2,4],3);v.push(pct(f[0],f[1]));
 var t=cnt(S.tasks||[],[0],3);v.push(pct(t[0],t[1]));
 var c=cnt(S.clean||[],[0,1],3),k=cnt(S.kitchen||[],[0],3);v.push(pct(c[0]+k[0],c[1]+k[1]));
 v.push(Math.round(numAvg(S.study||[],3)));v.push(Math.round(numAvg(S.books||[],3)));
 v.forEach(function(x,i){var b=document.getElementById('p'+i);if(b){b.style.width=x+'%';document.getElementById('t'+i).textContent=x+'%'}});
 var all=Math.round(v.reduce(function(a,b){return a+b},0)/v.length);var b=document.getElementById('p-all');if(b){b.style.width=all+'%';document.getElementById('t-all').textContent=all+'%'}}
updateDash();
if('serviceWorker' in navigator&&location.protocol.indexOf('http')===0)navigator.serviceWorker.register('sw.js').catch(function(){});
})();
