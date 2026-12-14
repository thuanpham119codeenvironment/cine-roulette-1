$('settingsAnchor').append($('settingsData'));$('settingsData').hidden=false;
function navigate(page){document.querySelectorAll('.page').forEach(el=>el.hidden=el.id!==(page==='watchlist'?'collection':page));document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active',b.dataset.page===page));if(page==='collection'||page==='watchlist'){$('collectionTitle').textContent=page==='watchlist'?'Watchlist':'Film collection';$('filter').value=page==='watchlist'?'saved':'all';render()}}
document.querySelector('nav').onclick=e=>{if(e.target.dataset.page)navigate(e.target.dataset.page)};
$('list').addEventListener('click',e=>{if(e.target.dataset.view!==undefined)navigate('roulette')});
$('omdb').value=localStorage.getItem('cine-omdb')||'';$('saveOmdb').onclick=()=>{localStorage.setItem('cine-omdb',$('omdb').value.trim());if(current)show(current);alert('OMDb key saved')};$('language').value=localStorage.getItem('cine-language')||'en-US';$('language').onchange=()=>{localStorage.setItem('cine-language',$('language').value);if(current)show(current)};$('clearCache').onclick=()=>{Metadata.clear();alert('Metadata cache cleared')};

$('rollSound').checked=localStorage.getItem('cine-sound')!=='off';$('rollSound').onchange=()=>localStorage.setItem('cine-sound',$('rollSound').checked?'on':'off');
