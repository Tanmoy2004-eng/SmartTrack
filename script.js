const projects = [
 ['QuizMaster','Web Development','Completed',100],
 ['ClinovaX','AI / ML','In Progress',75],
 ['MailSentinel AI','Cybersecurity','Completed',100],
 ['Password Checker','Cybersecurity','Completed',100],
 ['Timetable Generator','Web Development','In Progress',60],
 ['Network Sniffer','Cybersecurity','Pending',0],
 ['SmartMatch','AI / ML','In Progress',45],
 ['Weather Dashboard','Web Development','Pending',0]
].map(([name,category,status,progress])=>({name,category,status,progress}));
const $ = id => document.getElementById(id);
function render(){
 const query = $('search').value.trim().toLowerCase();
 const filtered = projects.filter(p =>
  `${p.name} ${p.category} ${p.status}`.toLowerCase().includes(query) &&
  (!$('category').value || p.category === $('category').value) &&
  (!$('status').value || p.status === $('status').value));
 switch($('sort').value){
  case 'az': filtered.sort((a,b)=>a.name.localeCompare(b.name)); break;
  case 'high': filtered.sort((a,b)=>b.progress-a.progress); break;
  case 'low': filtered.sort((a,b)=>a.progress-b.progress); break;
 }
 $('total').textContent=filtered.length;
 for(const [id,status] of [['done','Completed'],['progress','In Progress'],['pending','Pending']]){
  $(id).textContent=filtered.filter(p=>p.status===status).length;
 }
 const body=$('rows'); body.replaceChildren();
 for(const p of filtered){
  const row=body.insertRow();
  row.insertCell().textContent=p.name;
  row.insertCell().textContent=p.category;
  const badge=document.createElement('span');
  badge.className='pill '+p.status.toLowerCase().replaceAll(' ','-');
  badge.textContent=p.status; row.insertCell().append(badge);
  const bar=document.createElement('progress'); bar.max=100; bar.value=p.progress;
  bar.setAttribute('aria-label',p.name+' progress');
  row.insertCell().append(bar,`${p.progress}%`);
 }
 if(!filtered.length){const cell=body.insertRow().insertCell();cell.colSpan=4;cell.textContent='No matching projects found.';}
 $('count').textContent=`Showing ${filtered.length} of ${projects.length} projects`;
}
$('search').addEventListener('input',render);
for(const id of ['category','status','sort']) $(id).addEventListener('change',render);
$('reset').addEventListener('click',()=>{for(const id of ['search','category','status','sort']) $(id).value='';render();});
render();
