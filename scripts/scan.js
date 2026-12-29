const C={WEEKS:6,OT_START:18*60,OT_MIN:60,OT_UNIT:30,DEADLINE_MONTHS:1,DETAIL:false};
await(async()=>{const qa=s=>[...document.querySelectorAll(`[data-automation-id^="${s}"]`)],w=ms=>new Promise(r=>setTimeout(r,ms));
const title=()=>(qa('calendarToolbar')[0]?.innerText||'').split('\n').find(x=>/\d+年\d+月\d+日/.test(x))||'';
for(let i=0;i<50&&!title();i++)await w(200);if(!title())return'ERROR 不是登錄工時頁，或沒有登入';
const min=t=>{const m=(t||'').match(/(上午|下午)(\d+):(\d+)/);return m?(m[2]%12+(m[1]=='下午'?12:0))*60+ +m[3]:0},hm=n=>`${n/60|0}:${String(n%60).padStart(2,0)}`,f=d=>`${d.getMonth()+1}/${d.getDate()}`;
const snap=()=>title()+qa('calendarevent').map(e=>e.innerText).join(),st=t=>(t.match(/已核准|已提交|未提交|須注意|退回|拒絕/)||['?'])[0];
const n=new Date(),today=new Date(n.getFullYear(),n.getMonth(),n.getDate()),todo=[],days=[],green=new Set,col=e=>[e,...e.querySelectorAll('*')].map(x=>getComputedStyle(x)).filter(c=>c.borderLeftWidth!='0px').map(c=>c.borderLeftColor)[0];let k=0;
for(;k<C.WEEKS;k++){if(k){const a=title();qa('prevMonthButton')[0].click();for(let i=0;i<75&&title()==a;i++)await w(200);if(title()==a){todo.push('ERROR 換週逾時，更早的週沒有讀到');break}}
let s;do{s=snap();await w(700)}while(s!=snap());
const m=title().match(/(\d+)年(\d+)月(\d+)日/),D=i=>new Date(m[1],m[2]-1,+m[3]+i),cells=qa('dayCell').map(e=>e.getBoundingClientRect()).sort((a,b)=>a.left-b.left),wk=cells.map((_,i)=>({d:D(i),ev:[]}));
qa('calendarevent').forEach(e=>{if(e.innerText.includes('已核准'))green.add(col(e))});
qa('calendarevent').forEach(e=>{const r=e.getBoundingClientRect(),x=r.left+r.width/2,i=cells.findIndex(c=>x>=c.left&&x<c.right);if(i>=0){const t=e.innerText.replace(/\n+/g,' ');wk[i].ev.push(st(t)=='?'&&green.has(col(e))?t+' 已核准':t)}});
const block=[],odd=[];let unsub=0,wait=0;
for(const{d,ev}of wk){if(!ev.length)continue;const F=f(d),has=p=>ev.filter(t=>p.test(t)),req=has(/^工時申請/),ot=has(/^加班[/(]/),end=Math.max(0,...has(/^正常工時/).map(t=>min(t.split(' - ')[1])));
const h=Math.floor((end-C.OT_START)/C.OT_UNIT)*C.OT_UNIT,late=new Date(d.getFullYear(),d.getMonth()+C.DEADLINE_MONTHS,d.getDate())<today?' 已逾期限':'';
if(d.getDay()%6&&!req.length&&!ot.length&&h>=C.OT_MIN)todo.push(`A 可申請加班 ${F} ${hm(C.OT_START)}-${hm(C.OT_START+h)} 共${h/60}h，下班${hm(end)}${late}`);
req.forEach(r=>{if(st(r)=='已核准'&&!ot.length){todo.push(`B 要切分 ${F} 加班${r.match(/[上下]午.*\d/)?.[0]}，正常工時現在到${hm(end)}${late}`);block.push(F+'未切分')}else if(st(r)!='已核准'){todo.push(`W 加班申請${st(r)} ${F}`);block.push(F+'加班申請'+st(r))}});
const bad=has(/不符合/);if(bad.length&&+d!=+today){odd.push(`C 打卡異常 ${F} ${bad.map(t=>t.replace(' 須注意','')).join('、')}`);block.push(F+'打卡異常')}
if(has(/曠職|缺勤|Absence/i).length){todo.push('C 缺勤標記 '+F);block.push(F+'缺勤')}
has(/^(?!正常|加班\/|加班\(|工時|簽|Total|Time Off).*(假|補休|公出).*[上下]午/).forEach(t=>{if(st(t)!='已核准')block.push(F+(st(t)=='?'?'假單狀態看不到，到管理休假確認':'假單未核准'))});
if(has(/退回|拒絕/).length)todo.push('C 被退回 '+F);
if(ev.some(t=>st(t)=='未提交'))unsub=1;if(ev.some(t=>!/^工時申請/.test(t)&&st(t)=='已提交'))wait=1;
days.push(F+' '+ev.map(t=>t.replace(/\/[A-Z][\w ]*(\(.*?\))?/g,'')).join('; '))}
odd.forEach(t=>todo.push(t+(unsub?'':'（該週已送出）')));const L=f(D(0))+'那週';if(unsub)todo.push(D(6)>=today?`W 還沒過完，先不提交 ${L}`:block.length?`W 先不提交 ${L}：${block.join('、')}`:'D 可提交 '+L);else if(wait)todo.push('W 等主管核准工時 '+L)}
return{掃描週數:k,todo:todo.sort(),...(C.DETAIL?{days}:{})}})()
