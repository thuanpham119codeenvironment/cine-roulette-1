$('settingsAnchor').append($('settingsData'));$('settingsData').hidden=false;
function navigate(page){document.querySelectorAll('.page').forEach(el=>el.hidden=el.id!==(page==='watchlist'?'collection':page));document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active',b.dataset.page===page));if(page==='collection'||page==='watchlist'){$('collectionTitle').textContent=page==='watchlist'?'Watchlist':'Film collection';$('filter').value=page==='watchlist'?'saved':'all';render()}}
document.querySelector('nav').onclick=e=>{if(e.target.dataset.page)navigate(e.target.dataset.page)};
$('list').addEventListener('click',e=>{if(e.target.dataset.view!==undefined)navigate('roulette')});
$('omdb').value=localStorage.getItem('cine-omdb')||'';$('saveOmdb').onclick=()=>{localStorage.setItem('cine-omdb',$('omdb').value.trim());if(current)show(current);alert('OMDb key saved')};$('language').value=localStorage.getItem('cine-language')||'en-US';$('language').onchange=()=>{localStorage.setItem('cine-language',$('language').value);if(current)show(current)};$('clearCache').onclick=()=>{Metadata.clear();alert('Metadata cache cleared')};

$('rollSound').checked=localStorage.getItem('cine-sound')!=='off';$('rollSound').onchange=()=>localStorage.setItem('cine-sound',$('rollSound').checked?'on':'off');

// Smart Film Search — leave the roulette and bulk import untouched.
(()=>{
  const form=$('add'),title=$('newTitle'),year=$('newYear'),director=$('newDirector'),
    list=$('filmSuggestions'),status=$('filmSearchStatus'),add=$('addFilm'),manual=$('manualFilm');
  let selected=null,manualMode=false,loading=false,timer,controller,version=0;
  const token=()=>localStorage.getItem('cine-token')||'';
  function cancel(){clearTimeout(timer);controller?.abort();controller=null;version++;loading=false;list.replaceChildren();list.hidden=true}
  function controls(){year.readOnly=director.readOnly=!manualMode;add.disabled=loading||(!manualMode&&!selected);manual.textContent=manualMode?'Search TMDB':'Enter manually'}
  function reset(){cancel();selected=null;manualMode=false;form.reset();status.textContent='Search by title, then choose a film.';controls()}
  function message(text){status.textContent=text}
  function fallback(text){manualMode=true;message(text);controls()}
  function display(results){
    list.replaceChildren();list.hidden=!results.length;
    for(const movie of results){
      const b=document.createElement('button');b.type='button';b.className='film-suggestion';
      const url=Metadata.image(movie.poster_path,'w185');
      const placeholder=()=>{const el=document.createElement('span');el.className='search-no-poster';el.textContent='No poster';return el};
      if(url){const img=document.createElement('img');img.src=url;img.alt='';img.loading='lazy';img.onerror=()=>img.replaceWith(placeholder());b.append(img)}else b.append(placeholder());
      const content=document.createElement('span'),name=document.createElement('strong'),sub=document.createElement('small');
      name.textContent=movie.title;const y=String(movie.release_date||'').slice(0,4);
      const match=DB.duplicate({title:movie.title,year:y,tmdbId:movie.id},state.films);
      sub.textContent=(y||'Year unavailable')+(match?' · In collection':'')+(movie.original_title&&movie.original_title!==movie.title?' · '+movie.original_title:'');
      content.append(name,sub);b.append(content);b.onclick=()=>choose(movie);list.append(b);
    }
  }
  async function choose(movie){
    cancel();const v=version;controller=new AbortController();loading=true;controls();message('Loading year and director…');
    try{
      const f=await Metadata.select(movie.id,token(),controller.signal);
      if(v!==version)return;
      title.value=f.title||movie.title;year.value=f.year;director.value=f.director;
      loading=false;selected=f;
      if(!f.year||!f.director){manualMode=true;message('TMDB has incomplete credits. Fill in the missing field manually.')}
      else message(DB.duplicate(f,state.films)?'This film is already in your collection.':'TMDB match selected. Click Add.');
      controls();
    }catch(e){if(v!==version||e.name==='AbortError')return;loading=false;selected=null;fallback(e.message+' Enter the remaining fields manually.')}
  }
  title.addEventListener('input',()=>{
    cancel();selected=null;
    if(manualMode){controls();return}
    year.value='';director.value='';controls();
    const q=title.value.trim();if(q.length<2){message('Type at least 2 characters to search.');return}
    if(!token()){fallback('No TMDB token. Add one in Settings or enter the film manually.');return}
    const v=version;message('Searching TMDB…');
    timer=setTimeout(async()=>{
      controller=new AbortController();
      try{const rows=await Metadata.search(q,token(),controller.signal);if(v!==version)return;display(rows);message(rows.length?'Choose the correct film.':'No results. Try another title or enter manually.')}
      catch(e){if(v!==version||e.name==='AbortError')return;fallback(e.message+' You can enter the film manually.')}
    },350);
  });
  manual.onclick=()=>{cancel();manualMode=!manualMode;selected=null;if(!manualMode){year.value=director.value='';title.dispatchEvent(new Event('input'))}else message('Enter title, year and director manually.');controls()};
  form.onsubmit=e=>{
    e.preventDefault();if(loading||(!manualMode&&!selected))return;
    try{
      // Keep the exact ID for a selected movie, including incomplete credits filled manually.
      const id=selected&&title.value.trim()===selected.title?selected.tmdbId:null;
      const f=DB.film({title:title.value,year:year.value,director:director.value,tmdbId:id});
      const duplicate=DB.duplicate(f,state.films);if(duplicate){message('Already in collection: '+duplicate.title+' ('+duplicate.year+').');return}
      DB.merge(state,[f]);state.removed=state.removed.filter(k=>k!==DB.key(f));options();render();reset();message('Added: '+f.title+' ('+f.year+').');
    }catch(err){message(err.message)}
  };
  controls();
})();
