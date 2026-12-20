(() => {
  const photos = {
    pastoral: ["Pastoral visit", "牧灵探访", "st-alder-pastoral.png", "st-alder-about.html"],
    interior: ["Church interior", "教堂内部", "st-alder-interior.png", "st-alder-worship.html"],
    staff: ["Parish staff &amp; volunteers", "教堂工作人员与志愿者", "st-alder-staff.png", "st-alder-about.html"],
    garden: ["The walled garden", "围墙花园", "st-alder-garden.png", "st-alder-garden.html"],
    events: ["Parish gatherings", "教区活动", "st-alder-events.png", "st-alder-worship.html"]
  };
  const pages = {
    "st-alder.html": ["interior","staff","garden","events"],
    "st-alder-worship.html": ["events"],
    "st-alder-garden.html": ["garden"]
  };
  const page = location.pathname.split("/").pop();
  const selected = pages[page];
  if (!selected) return;
  const home = page === "st-alder.html";
  const section = document.createElement("section");
  section.className = "photo-section";
  section.innerHTML = '<h2 class="photo-heading"><span class="en">Parish photographs</span><span class="zh">教区影像</span></h2><div class="photo-grid '+(selected.length===1?'single':selected.length===2?'pair':'')+'">'+selected.map((key,i)=>{
    const [en,zh,file,link] = photos[key];
    const href = home ? link : "assets/"+file;
    return '<figure class="photo-card"><a href="'+href+'"><img src="assets/'+file+'" alt="'+en.replace(/&amp;/g,'and')+'"><figcaption><span class="en">'+en+'</span><span class="zh">'+zh+'</span><small>ST. ALDER’S · PHOTO '+String(i+1).padStart(2,'0')+'</small></figcaption></a></figure>';
  }).join("")+'</div>';
  const anchor = home ? document.querySelector(".introline") : document.querySelector(".split");
  if (anchor) anchor.before(section);
})();
