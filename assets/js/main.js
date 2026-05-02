document.addEventListener('DOMContentLoaded',async function(){
  await applyManifestImages();

  // Mobile nav toggle
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  navToggle && navToggle.addEventListener('click',()=>{
    if(mainNav.style.display === 'flex') mainNav.style.display = 'none'; else mainNav.style.display = 'flex';
  });

  // Smooth scrolling for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',e=>{
      const target = document.querySelector(a.getAttribute('href'));
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth',block:'start'});
      }
    });
  });

  // Timeline: allow mouse drag to scroll
  const strip = document.getElementById('timelineStrip');
  if(strip){
    let isDown=false,startX,scrollLeft;
    strip.addEventListener('mousedown',(e)=>{isDown=true;strip.classList.add('active');startX=e.pageX-strip.offsetLeft;scrollLeft=strip.scrollLeft});
    strip.addEventListener('mouseleave',()=>{isDown=false;strip.classList.remove('active')});
    strip.addEventListener('mouseup',()=>{isDown=false;strip.classList.remove('active')});
    strip.addEventListener('mousemove',(e)=>{if(!isDown) return;e.preventDefault();const x=e.pageX-strip.offsetLeft;const walk=(x-startX)*1;strip.scrollLeft=scrollLeft-walk});
  }

  // AI demo interactions (mock)
  const startAi = document.getElementById('startAi');
  const demoAi = document.getElementById('demoAi');
  startAi && startAi.addEventListener('click',()=>{
    alert('AI Tour started — choose interests in the real site. (Demo)');
  });
  demoAi && demoAi.addEventListener('click',()=>{
    alert('Recommendation: Start with the Arcade Hall (15 min) then Tech Turning Points (20 min).');
  });
});

/**
 * Uses assets/images/images_manifest.json as the source of truth for remote URLs.
 * Prefers local files under assets/images/ when present; falls back to manifest url on error.
 */
async function applyManifestImages(){
  let data;
  try{
    const res = await fetch('assets/images/images_manifest.json');
    if(!res.ok){
      var s0 = document.getElementById('attributionSummary');
      if(s0) s0.textContent = 'see manifest JSON';
      return;
    }
    data = await res.json();
  }catch(_){
    var s = document.getElementById('attributionSummary');
    if(s) s.textContent = 'see manifest JSON';
    return;
  }

  const byFilename = {};
  const rows = [];
  (data.images || []).forEach(function(group){
    (group.items || []).forEach(function(item){
      if(item.filename && item.url){
        byFilename[item.filename] = item.url;
        rows.push({ filename: item.filename, exhibit: group.exhibit, attribution: item.attribution || '', notes: item.notes || '' });
      }
    });
  });

  document.querySelectorAll('img[data-manifest-file]').forEach(function(img){
    const fn = img.getAttribute('data-manifest-file');
    const remote = byFilename[fn];
    if(!remote) return;
    const local = 'assets/images/' + fn;
    img.src = local;
    img.onerror = function(){
      img.onerror = null;
      img.src = remote;
    };
  });

  var summary = document.getElementById('attributionSummary');
  var list = document.getElementById('attributionList');
  if(summary) summary.textContent = rows.length + ' licensed assets (see list)';
  if(list){
    list.innerHTML = '';
    rows.forEach(function(r){
      var li = document.createElement('li');
      li.textContent = (r.notes ? r.notes + ' — ' : '') + r.filename + ': ' + (r.attribution || 'See manifest.');
      list.appendChild(li);
    });
  }
}
