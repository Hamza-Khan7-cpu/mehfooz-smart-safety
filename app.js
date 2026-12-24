const $=id=>document.getElementById(id);
const incidents=[
 {type:"Road safety",title:"Traffic disruption",area:"Demo location · Karachi",time:"Sample report",lat:24.8607,lng:67.0011},
 {type:"Fire awareness",title:"Fire hazard notice",area:"Demo location · Karachi",time:"Sample report",lat:24.8734,lng:67.0332},
 {type:"Public safety",title:"Area safety notice",area:"Demo location · Karachi",time:"Sample report",lat:24.8468,lng:67.0152}
];
let userCoords=null, map=null, markers=[], contacts=[];
function toast(msg){const t=$('toast');t.textContent=msg;t.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove('show'),3000)}
function renderIncidents(){
 $('incidentList').innerHTML=incidents.slice(0,5).map(i=>`<div class="incident-row"><span class="incident-bullet">!</span><div><b>${escapeHtml(i.title)}</b><small>${escapeHtml(i.area)}</small><small class="sample">${escapeHtml(i.time.toUpperCase())}</small></div></div>`).join('');
 $('incidentTotal').textContent=String(incidents.length).padStart(2,'0');
 $('alertCount').textContent=incidents.length;
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function initMap(){
 if(!window.L){$('map').innerHTML='<div style="padding:30px;font-size:12px">Map library unavailable. Check your internet connection and reload.</div>';return}
 map=L.map('map',{scrollWheelZoom:false}).setView([24.8607,67.0011],12);
 L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; OpenStreetMap'}).addTo(map);
 renderMarkers();
}
function renderMarkers(){
 if(!map)return;markers.forEach(m=>map.removeLayer(m));markers=[];
 incidents.forEach(i=>{const m=L.circleMarker([i.lat,i.lng],{radius:8,color:'#fff',weight:2,fillColor:'#e65b64',fillOpacity:1}).addTo(map).bindPopup(`<b>${escapeHtml(i.title)}</b><br>${escapeHtml(i.area)}<br><small>DEMO DATA — NOT VERIFIED</small>`);markers.push(m)});
 if(userCoords){const m=L.circleMarker([userCoords.lat,userCoords.lng],{radius:8,color:'#fff',weight:2,fillColor:'#18ad96',fillOpacity:1}).addTo(map).bindPopup('Your current location (shown on this device).');markers.push(m)}
}
function locate(){
 if(!navigator.geolocation){toast('Location is not supported by this browser.');return}
 $('locationStatus').textContent='Requesting permission…';
 navigator.geolocation.getCurrentPosition(pos=>{
  userCoords={lat:pos.coords.latitude,lng:pos.coords.longitude};
  $('locationStatus').textContent='Location available on this device';
  if(map){map.setView([userCoords.lat,userCoords.lng],14);renderMarkers()}
  toast('Your location is shown on the map. It has not been sent anywhere.');
 },()=>{$('locationStatus').textContent='Permission not granted';toast('Location permission was not granted. You can still use the demo.')},{enableHighAccuracy:true,timeout:10000});
}
function renderContacts(){
 $('contactsList').innerHTML=contacts.length?contacts.map(c=>`<div class="contact-chip"><b>${escapeHtml(c.name)}</b> · ${escapeHtml(c.phone)}</div>`).join(''):'<div class="empty-state">No trusted contacts yet. Add someone you trust above.</div>';
 $('contactSummary').textContent=contacts.length?`${contacts.length} contact${contacts.length>1?'s':''} added in demo`:'No contacts added';
 $('sosContactStatus').textContent=contacts.length?`${contacts.length} contact(s) listed in this demo; none notified`:'No contacts added';
}
$('sosBtn').addEventListener('click',()=>{$('sosLocationStep').querySelector('small').textContent=userCoords?'Location available on this device; not transmitted':'Location has not been shared';$('sosModal').classList.add('open');$('sosModal').setAttribute('aria-hidden','false')});
$('locBtn').addEventListener('click',locate);$('locateMap').addEventListener('click',locate);
$('notifBtn').addEventListener('click',()=>$('notifyModal').classList.add('open'));
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>{const m=$(b.dataset.close);m.classList.remove('open');m.setAttribute('aria-hidden','true')}));
document.querySelectorAll('.modal-backdrop').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)m.classList.remove('open')}));
$('reportForm').addEventListener('submit',e=>{
 e.preventDefault();const cat=$('category').value,desc=$('description').value.trim(),area=$('area').value.trim();if(!cat||!desc||!area)return;
 const offsets=[[.004,.006],[-.006,.009],[.008,-.007],[-.009,-.005]];
 const o=offsets[incidents.length%offsets.length];
 incidents.unshift({type:cat,title:desc,area:area+' · user-submitted demo',time:'Just now · local demo',lat:24.8607+o[0],lng:67.0011+o[1]});
 renderIncidents();renderMarkers();e.target.reset();toast('Demo report added to this page. It was not sent to authorities.');
});
$('contactForm').addEventListener('submit',e=>{e.preventDefault();const name=$('contactName').value.trim(),phone=$('contactPhone').value.trim();if(!name||!phone)return;contacts.push({name,phone});renderContacts();e.target.reset();toast('Trusted contact added to this temporary demo session.')});
$('showAll').addEventListener('click',()=>{if(map){map.fitBounds(L.featureGroup(markers.filter(m=>m.getLatLng)).getBounds().pad(.2));$('safety-map').scrollIntoView({behavior:'smooth'})}});
$('menuBtn').addEventListener('click',()=>$('sidebar').classList.toggle('open'));
document.querySelectorAll('.nav-link').forEach(a=>a.addEventListener('click',()=>$('sidebar').classList.remove('open')));
$('todayDate').textContent=new Intl.DateTimeFormat('en',{weekday:'short',month:'short',day:'numeric',year:'numeric'}).format(new Date());
renderIncidents();renderContacts();initMap();
