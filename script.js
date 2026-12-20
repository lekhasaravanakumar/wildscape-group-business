const stays = [
  {id:"fern-hollow",name:"Fern Hollow Treehouse",category:"Treehouse",region:"Catskills, New York",price:245,capacity:4,sleeping:"1 queen bed + 2 twin beds",image:"https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1000&q=85",description:"A tucked-away treehouse surrounded by woodland, with a deck for slow mornings and quiet evenings. A sample stay created for the Wildscape class demo."},
  {id:"stillwater-glass",name:"Stillwater Glass Cabin",category:"Glass cabin",region:"Hudson Valley, New York",price:310,capacity:4,sleeping:"1 queen bed + sofa bed",image:"https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1000&q=85",description:"A light-filled cabin concept with wide views of the surrounding landscape. A sample stay created for the Wildscape class demo."},
  {id:"juniper-dome",name:"Juniper Ridge Dome",category:"Dome",region:"Poconos, Pennsylvania",price:195,capacity:4,sleeping:"1 queen bed + 2 floor beds",image:"https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85",description:"A cozy dome concept for a small group that wants a nature-focused weekend and a different kind of place to stay. A sample stay created for the Wildscape class demo."},
  {id:"cedar-house",name:"The Little Cedar House",category:"Tiny home",region:"Berkshires, Massachusetts",price:175,capacity:4,sleeping:"1 double bed + bunk beds",image:"https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1000&q=85",description:"A compact tiny-home concept with a simple layout and room for a group of four. A sample stay created for the Wildscape class demo."},
  {id:"northstar-aframe",name:"Northstar A-Frame",category:"Tiny home",region:"Lake George, New York",price:220,capacity:5,sleeping:"1 queen bed + loft with 3 single beds",image:"https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1000&q=85",description:"A cabin-inspired hideaway with a loft sleeping area and a relaxed woodland setting. A sample stay created for the Wildscape class demo."},
  {id:"mosslight-hideaway",name:"Mosslight Hideaway",category:"Treehouse",region:"Shenandoah, Virginia",price:265,capacity:4,sleeping:"1 king bed + 2 single beds",image:"https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1000&q=85",description:"A secluded treehouse concept for friends who want a peaceful break surrounded by nature. A sample stay created for the Wildscape class demo."}
];

const grid = document.getElementById("stayGrid");
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");
const resultsCount = document.getElementById("resultsCount");
const shortlistContent = document.getElementById("shortlistContent");
const shortlistCount = document.getElementById("shortlistCount");
const navCount = document.getElementById("navCount");
const compareButton = document.getElementById("compareButton");
const compareHint = document.getElementById("compareHint");
const stayDialog = document.getElementById("stayDialog");
const compareDialog = document.getElementById("compareDialog");
const toast = document.getElementById("toast");
let activeCategory = "All";
let compareIds = [];
let toastTimer;

function readSaved(){
  try { return JSON.parse(localStorage.getItem("wildscape-discovery-shortlist") || "[]").filter(id => stays.some(stay => stay.id === id)); }
  catch { return []; }
}
let savedIds = readSaved();
function saveSaved(){
  try { localStorage.setItem("wildscape-discovery-shortlist", JSON.stringify(savedIds)); }
  catch { showToast("This browser could not save the shortlist."); }
}
function showToast(message){
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}
function money(value){ return "$" + value.toLocaleString("en-US"); }
function cardTemplate(stay){
  const saved = savedIds.includes(stay.id);
  return `<article class="stay-card">
    <div class="card-image-wrap">
      <img class="card-image" src="${stay.image}" alt="${stay.name}" loading="lazy">
      <span class="card-category">${stay.category}</span>
      <button class="save-button ${saved ? "saved" : ""}" data-save="${stay.id}" aria-label="${saved ? "Remove" : "Save"} ${stay.name}" aria-pressed="${saved}">${saved ? "♥" : "♡"}</button>
    </div>
    <div class="card-body">
      <p class="card-region">${stay.region}</p>
      <h3 class="card-title">${stay.name}</h3>
      <div class="card-facts"><span>♧ Up to ${stay.capacity} guests</span><span>✧ Unusual stay</span></div>
      <div class="card-bottom"><span class="price">${money(stay.price)}<small>sample estimate / night</small></span><button class="text-link" data-details="${stay.id}">View details ↗</button></div>
    </div>
  </article>`;
}
function renderStays(){
  const term = searchInput.value.trim().toLowerCase();
  const filtered = stays.filter(stay => (activeCategory === "All" || stay.category === activeCategory) && (stay.name.toLowerCase().includes(term) || stay.region.toLowerCase().includes(term)));
  grid.innerHTML = filtered.map(cardTemplate).join("");
  resultsCount.textContent = `${filtered.length} ${filtered.length === 1 ? "stay" : "stays"} to discover`;
  emptyState.hidden = filtered.length !== 0;
}
function renderShortlist(){
  const selected = stays.filter(stay => savedIds.includes(stay.id));
  shortlistCount.textContent = selected.length;
  navCount.textContent = selected.length;
  if(!selected.length){
    shortlistContent.innerHTML = '<p class="shortlist-empty">Your shortlist is empty. Explore the collection and save a stay you like.</p>';
  } else {
    shortlistContent.innerHTML = '<div class="shortlist-items">' + selected.map(stay => `<div class="shortlist-item">
      <img src="${stay.image}" alt="">
      <div class="shortlist-item-info"><strong>${stay.name}</strong><span>${stay.region} · ${money(stay.price)} / night</span>
      <label><input type="checkbox" data-compare="${stay.id}" ${compareIds.includes(stay.id) ? "checked" : ""}> Add to comparison</label></div>
      <button class="remove-save" data-remove="${stay.id}">Remove</button>
    </div>`).join("") + '</div>';
  }
  updateCompareButton();
}
function updateCompareButton(){
  compareIds = compareIds.filter(id => savedIds.includes(id)).slice(0,2);
  compareButton.disabled = compareIds.length !== 2;
  compareHint.textContent = compareIds.length === 0 ? "Choose two saved stays to compare their details." : compareIds.length === 1 ? "Choose one more saved stay to compare." : "Two stays selected. You are ready to compare.";
}
function toggleSave(id){
  if(savedIds.includes(id)){
    savedIds = savedIds.filter(saved => saved !== id);
    compareIds = compareIds.filter(selected => selected !== id);
    showToast("Removed from your shortlist.");
  } else {
    savedIds.push(id);
    showToast("Added to your shortlist.");
  }
  saveSaved();
  renderStays();
  renderShortlist();
}
function openDetails(id){
  const stay = stays.find(item => item.id === id);
  if(!stay) return;
  const isSaved = savedIds.includes(id);
  document.getElementById("dialogContent").innerHTML = `
    <img class="dialog-image" src="${stay.image}" alt="${stay.name}">
    <div class="dialog-inner">
      <p class="eyebrow">${stay.category.toUpperCase()} · ${stay.region.toUpperCase()}</p>
      <h2 id="dialogTitle">${stay.name}</h2>
      <p>${stay.description}</p>
      <div class="dialog-facts">
        <div class="dialog-fact"><span>Guest capacity</span><strong>Up to ${stay.capacity} guests</strong></div>
        <div class="dialog-fact"><span>Sleeping setup</span><strong>${stay.sleeping}</strong></div>
        <div class="dialog-fact"><span>Sample price</span><strong>${money(stay.price)} / night</strong></div>
      </div>
      <p><strong>Demo information:</strong> This is fictional sample accommodation data for the Wildscape class project. It is not a real listing, live price, or availability check.</p>
      <div class="dialog-actions">
        <button class="button button-dark" data-dialog-save="${stay.id}">${isSaved ? "Remove from shortlist" : "Save to shortlist"}</button>
        <button class="button button-outline" data-dialog-compare="${stay.id}">Select for comparison</button>
      </div>
    </div>`;
  stayDialog.showModal();
}
function openComparison(){
  if(compareIds.length !== 2) return;
  const chosen = compareIds.map(id => stays.find(stay => stay.id === id));
  const rows = [
    ["Type", ...chosen.map(stay => stay.category)],
    ["Region", ...chosen.map(stay => stay.region)],
    ["Guest capacity", ...chosen.map(stay => `Up to ${stay.capacity} guests`)],
    ["Sample nightly price", ...chosen.map(stay => money(stay.price))],
    ["Sleeping setup", ...chosen.map(stay => stay.sleeping)]
  ];
  document.getElementById("compareContent").innerHTML = `<div class="compare-inner">
    <p class="eyebrow">YOUR TWO OPTIONS</p><h2 id="compareTitle">Compare your stays.</h2>
    <p>Use these sample details to discuss which option could work better for your group.</p>
    <table class="compare-table"><thead><tr><th>Details</th>${chosen.map(stay => `<th>${stay.name}</th>`).join("")}</tr></thead><tbody>${rows.map(row => `<tr><td>${row[0]}</td><td>${row[1]}</td><td>${row[2]}</td></tr>`).join("")}</tbody></table>
    <p>All names, prices, and accommodation details are fictional demo data. This comparison does not check actual availability.</p>
  </div>`;
  compareDialog.showModal();
}

document.addEventListener("click", event => {
  const save = event.target.closest("[data-save]");
  const details = event.target.closest("[data-details]");
  const remove = event.target.closest("[data-remove]");
  const compare = event.target.closest("[data-compare]");
  const dialogSave = event.target.closest("[data-dialog-save]");
  const dialogCompare = event.target.closest("[data-dialog-compare]");
  const category = event.target.closest("[data-category]");
  const filter = event.target.closest("[data-filter]");
  if(save) toggleSave(save.dataset.save);
  if(details) openDetails(details.dataset.details);
  if(remove) toggleSave(remove.dataset.remove);
  if(compare){
    const id = compare.dataset.compare;
    if(compare.checked){
      if(compareIds.length >= 2){ compare.checked = false; showToast("Select no more than two stays."); return; }
      compareIds.push(id);
    } else compareIds = compareIds.filter(item => item !== id);
    updateCompareButton();
  }
  if(dialogSave){ toggleSave(dialogSave.dataset.dialogSave); openDetails(dialogSave.dataset.dialogSave); }
  if(dialogCompare){
    const id = dialogCompare.dataset.dialogCompare;
    if(!savedIds.includes(id)){ savedIds.push(id); saveSaved(); }
    if(compareIds.length >= 2) compareIds = [];
    if(!compareIds.includes(id)) compareIds.push(id);
    stayDialog.close();
    renderStays(); renderShortlist();
    document.getElementById("shortlist").scrollIntoView({behavior:"smooth"});
    showToast("Saved. Select one more stay to compare.");
  }
  if(category){
    activeCategory = category.dataset.category;
    searchInput.value = "";
    document.querySelectorAll("[data-filter]").forEach(button => button.classList.toggle("active", button.dataset.filter === activeCategory));
    renderStays();
    document.getElementById("explore").scrollIntoView({behavior:"smooth"});
  }
  if(filter){
    activeCategory = filter.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach(button => button.classList.toggle("active", button === filter));
    renderStays();
  }
});
searchInput.addEventListener("input", renderStays);
compareButton.addEventListener("click", openComparison);
document.getElementById("dialogClose").addEventListener("click", () => stayDialog.close());
document.getElementById("compareClose").addEventListener("click", () => compareDialog.close());
[stayDialog, compareDialog].forEach(dialog => dialog.addEventListener("click", event => {
  if(event.target === dialog) dialog.close();
}));
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
mainNav.addEventListener("click", event => {
  if(event.target.closest("a")){ mainNav.classList.remove("open"); menuToggle.setAttribute("aria-expanded","false"); }
});
renderStays();
renderShortlist();
