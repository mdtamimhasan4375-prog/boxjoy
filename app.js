/* BoxJoy — subscription box service. Static front-end; all state in localStorage. */
"use strict";
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const money=n=>"$"+n.toFixed(2);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* ---------- catalogue ---------- */
const CATS=["Snacks","Beauty","Coffee & Tea","Books","Fitness","Pet","Kids","Home & Self-Care"];
const BOXES=[
{id:"global-snack-crate",name:"Global Snack Crate",cat:"Snacks",price:34.99,value:58,rating:4.8,reviews:12480,subs:48200,freq:"Monthly",img:"images/2057797.jpg",badge:"Bestseller",tagline:"Twelve hard-to-find snacks from a new country every month, with a tasting passport.",contents:["12 full-size international snacks","Country tasting passport booklet","1 rare limited-edition treat","Sweet, savoury and spicy mix","Allergen guide card","Collectible country sticker"],past:[["November — Japan","Matcha KitKat, Calbee shrimp chips, Ramune soda, Pocky chocolate, wasabi peas"],["October — Mexico","Takis Fuego, De La Rosa marzipan, Lucas candy, Obleas wafers, tamarind straws"],["September — South Korea","Honey butter chips, Choco Pie, banana milk candy, seaweed crisps, Pepero sticks"]]},
{id:"artisan-pantry-box",name:"Artisan Pantry Box",cat:"Snacks",price:42.5,value:71,rating:4.7,reviews:6930,subs:21400,freq:"Monthly",img:"images/3026804.jpg",badge:"",tagline:"Small-batch jams, sauces, crackers and bakes from independent makers.",contents:["2 small-batch preserves","Handmade crackers and flatbreads","1 artisan sauce or relish","Baking mix of the month","Maker story cards","Recipe pairing sheet"],past:[["November","Quince jam, rosemary crackers, smoked chilli sauce, spiced pear butter"],["October","Blackberry conserve, seeded flatbreads, harissa paste, oat biscuit mix"],["September","Apricot preserve, cheese straws, green tomato chutney, brownie mix"]]},
{id:"sweet-tooth-club",name:"Sweet Tooth Club",cat:"Snacks",price:27.99,value:44,rating:4.6,reviews:9215,subs:33750,freq:"Monthly",img:"images/853005.jpg",badge:"New",tagline:"Chocolates, caramels and patisserie treats curated by pastry chefs.",contents:["8 artisan chocolates and caramels","1 patisserie centrepiece","Seasonal candy selection","Hot chocolate or drinking cocoa","Tasting notes card","Gift-ready ribbon box"],past:[["November","Salted caramel truffles, pistachio praline, spiced hot chocolate"],["October","Pumpkin spice fudge, dark chocolate bark, toffee apples sweets"],["September","Hazelnut gianduja, honeycomb pieces, vanilla bean caramels"]]},
{id:"glow-ritual-box",name:"Glow Ritual Box",cat:"Beauty",price:39.99,value:86,rating:4.9,reviews:18340,subs:61400,freq:"Monthly",img:"images/2536009.jpg",badge:"Bestseller",tagline:"Five full-size skincare and makeup finds matched to your skin profile.",contents:["5 full-size beauty products","Skin-profile matched shades","1 premium hero product","Ingredient glossary card","Members-only masterclass access","Cruelty-free brands only"],past:[["November","Vitamin C serum, ceramide moisturiser, rose quartz roller, lip oil"],["October","Retinal night cream, clay mask, brow gel, hand cream"],["September","Hyaluronic essence, SPF 50 gel, cream blush, silk scrunchie set"]]},
{id:"clean-beauty-edit",name:"Clean Beauty Edit",cat:"Beauty",price:36.5,value:74,rating:4.7,reviews:7840,subs:24800,freq:"Monthly",img:"images/3762879.jpg",badge:"",tagline:"Plant-based, refillable beauty with nothing you cannot pronounce.",contents:["4-5 clean beauty products","Refillable packaging included","Full ingredient transparency","Vegan and cruelty-free","Routine builder card","Carbon-neutral delivery"],past:[["November","Bakuchiol oil, oat cleanser, refillable lipstick, bamboo pads"],["October","Kakadu plum serum, sugar scrub, mineral SPF, hair mist"],["September","Squalane drops, clay cleanser, tinted balm, konjac sponge"]]},
{id:"barbershop-box",name:"Barbershop Box",cat:"Beauty",price:29.99,value:52,rating:4.6,reviews:5120,subs:17900,freq:"Bi-monthly",img:"images/7256102.jpg",badge:"",tagline:"Beard care, shaving staples and grooming tools every other month.",contents:["Beard oil and balm","Premium shave cream or soap","Styling product of the season","Grooming tool upgrade","Barber technique card","Scent profile matched"],past:[["November","Cedar beard oil, clay pomade, boar brush, aftershave balm"],["September","Sandalwood shave soap, matte paste, trimmer guard set"],["July","Citrus beard wash, sea salt spray, safety razor blades"]]},
{id:"single-origin-coffee",name:"Single-Origin Coffee Club",cat:"Coffee & Tea",price:24.99,value:38,rating:4.9,reviews:15260,subs:52100,freq:"Monthly",img:"images/302899.jpg",badge:"Bestseller",tagline:"Two freshly roasted single-origin bags from a new region each month.",contents:["2 x 250g single-origin bags","Roasted within 7 days of shipping","Whole bean or ground, your choice","Brew guide for each origin","Farm story and altitude card","Pause or swap anytime"],past:[["November","Ethiopia Yirgacheffe and Colombia Huila, jasmine and caramel notes"],["October","Kenya Nyeri AA and Brazil Cerrado, blackcurrant and cocoa notes"],["September","Guatemala Antigua and Sumatra Mandheling, spice and cedar notes"]]},
{id:"tea-garden-box",name:"Tea Garden Box",cat:"Coffee & Tea",price:22.5,value:36,rating:4.8,reviews:6640,subs:19600,freq:"Monthly",img:"images/312418.jpg",badge:"",tagline:"Loose-leaf teas, rare blends and a keepsake tin for slow mornings.",contents:["3 loose-leaf teas, 50g each","Keepsake storage tin","Steeping guide by leaf type","Seasonal blend exclusive","Honey or rock sugar pairing","Tea region story card"],past:[["November","Assam second flush, lapsang souchong, spiced chai blend"],["October","Jasmine pearls, rooibos vanilla, apple cinnamon infusion"],["September","Sencha, Earl Grey blue flower, hibiscus berry blend"]]},
{id:"cafe-at-home",name:"Café at Home Box",cat:"Coffee & Tea",price:44.99,value:72,rating:4.7,reviews:4310,subs:12800,freq:"Quarterly",img:"images/324028.jpg",badge:"Limited",tagline:"A quarterly barista kit: beans, syrups, tools and café recipes.",contents:["2 specialty coffee bags","House-made syrup duo","Barista tool of the quarter","Café recipe cards","Latte art practice guide","Ceramic cup in first box"],past:[["Autumn","Maple syrup duo, milk frothing pitcher, pumpkin spice blend"],["Summer","Cold brew kit, tonic syrup, glass tumblers, citrus beans"],["Spring","Matcha whisk set, vanilla syrup, floral espresso blend"]]},
{id:"chapter-and-chai",name:"Chapter & Chai",cat:"Books",price:31.99,value:54,rating:4.9,reviews:11270,subs:38900,freq:"Monthly",img:"images/415071.jpg",badge:"Bestseller",tagline:"A hand-picked novel, artisan tea and reading-night treats.",contents:["1 new-release hardback novel","Artisan tea pairing","Reading-night snack","Author letter and discussion guide","Collectible bookmark","Genre matched to your taste"],past:[["November","The Salt Road by A. Ferreira, smoked chai, dark chocolate"],["October","Wintering Light by J. Okafor, spiced apple tea, shortbread"],["September","The Glass Archive by M. Lindqvist, jasmine tea, almonds"]]},
{id:"young-readers-club",name:"Young Readers Club",cat:"Books",price:26.99,value:43,rating:4.8,reviews:8930,subs:27400,freq:"Monthly",img:"images/46274.jpg",badge:"",tagline:"Age-banded books and activities that grow with your reader, ages 4-12.",contents:["2 age-banded books","Activity and puzzle booklet","Reading journal and stickers","Parent discussion prompts","Author or illustrator postcard","Swap reading level anytime"],past:[["November","Ages 7-9: The Clockwork Garden plus mystery activity pack"],["October","Ages 7-9: Captain Comet Saves Halloween plus puzzle book"],["September","Ages 7-9: The Mapmaker's Daughter plus atlas activities"]]},
{id:"nonfiction-shelf",name:"Nonfiction Shelf",cat:"Books",price:35.5,value:58,rating:4.7,reviews:5480,subs:16200,freq:"Bi-monthly",img:"images/2908984.jpg",badge:"",tagline:"Big-idea nonfiction every other month, with a guided reading plan.",contents:["1 acclaimed nonfiction title","Chapter-by-chapter reading plan","Key ideas summary cards","Expert interview access","Notebook and pen in first box","Members' book club invite"],past:[["November","The Attention Economy by R. Vance, with focus workbook"],["September","A Brief History of Maps by E. Duarte, with atlas cards"],["July","The Craft of Decisions by H. Meyer, with decision journal"]]},
{id:"strength-and-fuel",name:"Strength & Fuel Box",cat:"Fitness",price:49.99,value:84,rating:4.7,reviews:10240,subs:31500,freq:"Monthly",img:"images/416778.jpg",badge:"Bestseller",tagline:"Protein, recovery gear and training tools for serious lifters.",contents:["Premium protein or creatine","Recovery tool of the month","Training accessory upgrade","Nutrition plan card","Gym towel in first box","Goal-matched selections"],past:[["November","Whey isolate, massage ball set, liquid chalk, meal plan"],["October","Creatine monohydrate, resistance bands, lifting straps"],["September","Plant protein, foam roller mini, shaker bottle, grip trainers"]]},
{id:"run-club-box",name:"Run Club Box",cat:"Fitness",price:37.99,value:63,rating:4.6,reviews:6120,subs:18700,freq:"Monthly",img:"images/863988.jpg",badge:"",tagline:"Fuel, socks, anti-chafe and race-day kit for every distance.",contents:["Energy gels and chews","Technical running socks","Anti-chafe and recovery balm","Seasonal race-day accessory","Training plan by distance","Reflective gear in winter boxes"],past:[["November","Citrus gels, merino socks, reflective vest, recovery balm"],["October","Marathon fuel pack, compression sleeves, blister kit"],["September","Electrolyte tabs, cap, anti-chafe stick, tempo plan"]]},
{id:"mindful-movement",name:"Mindful Movement Box",cat:"Fitness",price:33.5,value:57,rating:4.8,reviews:7290,subs:22100,freq:"Monthly",img:"images/949126.jpg",badge:"New",tagline:"Yoga, mobility and breathwork essentials for daily practice.",contents:["Yoga or mobility accessory","Aromatherapy pairing","Guided practice cards","Herbal recovery tea","Journal prompt deck","Instructor video access"],past:[["November","Cork yoga block, lavender oil, breathwork deck, herbal tea"],["October","Resistance loop set, balance cards, sandalwood candle"],["September","Yoga strap, mobility ball, morning flow guide, journal"]]},
{id:"happy-pup-box",name:"Happy Pup Box",cat:"Pet",price:28.99,value:47,rating:4.9,reviews:21480,subs:72300,freq:"Monthly",img:"images/1108099.jpg",badge:"Bestseller",tagline:"Two toys, two treat packs and a chew, sized to your dog.",contents:["2 durable themed toys","2 natural treat packs","1 long-lasting chew","Size and chew-strength matched","Allergy-friendly options","Photo contest entry card"],past:[["November — Harvest Hounds","Plush pumpkin, squeaky corn, turkey treats, antler chew"],["October — Spooky Pups","Ghost plush, bat rope toy, pumpkin biscuits, dental chew"],["September — Back to Bark","Pencil plush, backpack toy, chicken jerky, yak chew"]]},
{id:"adventure-dog-kit",name:"Adventure Dog Kit",cat:"Pet",price:39.99,value:66,rating:4.7,reviews:4860,subs:13900,freq:"Quarterly",img:"images/1805164.jpg",badge:"",tagline:"Trail-ready gear for dogs who hike, swim and camp with you.",contents:["Trail gear upgrade each quarter","High-energy trail treats","Paw care and first-aid items","Collapsible travel bowl","Dog-friendly trail guides","Weather-matched selections"],past:[["Autumn","Insulated dog coat, paw balm, trail treats, headlamp clip"],["Summer","Cooling vest, floating toy, electrolyte bites, tick kit"],["Spring","Rain shell, mud towel, training treats, trail guide"]]},
{id:"purrfect-cat-box",name:"Purrfect Cat Box",cat:"Pet",price:24.99,value:41,rating:4.8,reviews:13650,subs:41700,freq:"Monthly",img:"images/416160.jpg",badge:"",tagline:"Catnip toys, scratchers and treats your cat will actually use.",contents:["3 catnip or silvervine toys","Scratcher or perch accessory","2 treat varieties","Grooming item of the month","Cat grass seeds in spring","Multi-cat upgrade available"],past:[["November","Catnip turkey, cardboard scratcher, salmon bites, brush"],["October","Bat wand toy, pumpkin bed spray, chicken treats, nail file"],["September","Feather teaser, tunnel toy, tuna flakes, dental treats"]]},
{id:"little-explorers",name:"Little Explorers Box",cat:"Kids",price:32.99,value:55,rating:4.9,reviews:9840,subs:29800,freq:"Monthly",img:"images/3661357.jpg",badge:"Bestseller",tagline:"Hands-on science and nature kits for curious kids ages 5-10.",contents:["1 complete experiment kit","Nature field guide pages","All materials included","Parent guide with answers","Collectible explorer badge","Age-banded difficulty"],past:[["November","Volcano eruption kit, rock collection, geology badge"],["October","Glow-in-the-dark slime lab, constellation cards"],["September","Butterfly garden kit, magnifier, insect field guide"]]},
{id:"tiny-artists",name:"Tiny Artists Box",cat:"Kids",price:29.5,value:48,rating:4.8,reviews:7210,subs:21300,freq:"Monthly",img:"images/4473788.jpg",badge:"",tagline:"Real art materials and a guided project for ages 4-8.",contents:["Professional-grade art materials","Guided project with photos","Sketchbook in first box","Mess-free options included","Gallery frame for finished work","Technique cards to keep"],past:[["November","Watercolour resist art, frame, technique cards"],["October","Clay monster sculptures, paints, sculpting tools"],["September","Printmaking with foam plates, inks, brayer"]]},
{id:"baby-first-year",name:"Baby's First Year Box",cat:"Kids",price:45.99,value:78,rating:4.9,reviews:5670,subs:15400,freq:"Monthly",img:"images/5693888.jpg",badge:"",tagline:"Stage-matched toys, books and care essentials, month by month.",contents:["Developmental toy for the stage","Board book selection","Organic care essentials","Milestone cards to keep","Parent expert guide","Grows with your baby's age"],past:[["Month 6","Stacking cups, texture book, teething ring, milestone card"],["Month 5","Soft ball, peekaboo book, organic balm, tummy-time guide"],["Month 4","Crinkle toy, contrast cards, bath book, sleep guide"]]},
{id:"calm-home-box",name:"Calm Home Box",cat:"Home & Self-Care",price:38.99,value:67,rating:4.8,reviews:8910,subs:25600,freq:"Monthly",img:"images/1080721.jpg",badge:"",tagline:"Candles, textiles and small luxuries that make home feel like a retreat.",contents:["Hand-poured scented candle","Textile or tableware piece","Bath or body ritual item","Seasonal home fragrance","Styling guide card","Sustainably sourced makers"],past:[["November","Cedar candle, linen napkins, bath salts, styling card"],["October","Amber candle, ceramic mug, hand cream, room spray"],["September","Fig candle, woven throw, body oil, reed diffuser"]]},
{id:"sunday-reset-box",name:"Sunday Reset Box",cat:"Home & Self-Care",price:34.5,value:59,rating:4.7,reviews:6340,subs:18200,freq:"Monthly",img:"images/1454806.jpg",badge:"New",tagline:"A weekly-ritual kit: journal, tea, bath and planning tools.",contents:["Guided weekly journal pages","Herbal tea selection","Bath ritual item","Planning and habit tools","Affirmation card deck","Screen-free evening guide"],past:[["November","Gratitude journal, chamomile tea, bath soak, habit tracker"],["October","Reflection prompts, spiced tea, candle, weekly planner"],["September","Goal-setting workbook, mint tea, face mask, card deck"]]},
{id:"plant-parent-box",name:"Plant Parent Box",cat:"Home & Self-Care",price:27.99,value:45,rating:4.6,reviews:4980,subs:14700,freq:"Bi-monthly",img:"images/1571460.jpg",badge:"",tagline:"A new houseplant, pot and care kit every other month.",contents:["1 healthy houseplant, 12cm pot","Decorative outer pot","Care guide for your light levels","Fertiliser and soil top-up","Plant parent community access","Pet-safe options available"],past:[["November","Calathea orbifolia, terracotta pot, humidity guide"],["September","Pilea peperomioides, ceramic pot, propagation kit"],["July","Monstera adansonii, woven basket, moss pole"]]}
];
const PLANS=[{months:1,label:"Monthly",off:0,note:"Pay per box, cancel anytime"},{months:3,label:"3 months",off:.10,note:"Prepay, save 10% per box"},{months:6,label:"6 months",off:.15,note:"Prepay, save 15% per box"},{months:12,label:"12 months",off:.20,note:"Best value, save 20% per box"}];
const ADDONS=[{id:"extra-treat",name:"Extra treat upgrade",price:6.99,desc:"One extra full-size item in every box"},{id:"gift-wrap",name:"Signature gift wrap",price:4.5,desc:"Ribbon, tissue and a handwritten note card"},{id:"express",name:"Express shipping",price:5.99,desc:"Priority packing, delivery in 2-3 days"},{id:"donate",name:"Donate a box fund",price:3,desc:"We match it and send boxes to community shelters"}];
const BUILD_ITEMS=[
{id:"choc",name:"Artisan chocolate bar",cat:"Treats",price:5.5,slots:1,img:"images/853005.jpg"},{id:"coffee",name:"Single-origin coffee 250g",cat:"Drinks",price:12.99,slots:2,img:"images/302899.jpg"},
{id:"tea",name:"Loose-leaf tea tin",cat:"Drinks",price:9.5,slots:1,img:"images/312418.jpg"},{id:"candle",name:"Hand-poured candle",cat:"Home",price:14.99,slots:2,img:"images/1080721.jpg"},
{id:"serum",name:"Vitamin C serum",cat:"Beauty",price:18.5,slots:1,img:"images/2536009.jpg"},{id:"mask",name:"Clay face mask",cat:"Beauty",price:11.99,slots:1,img:"images/3762879.jpg"},
{id:"novel",name:"New-release novel",cat:"Books",price:16.99,slots:2,img:"images/415071.jpg"},{id:"journal",name:"Guided journal",cat:"Books",price:13.5,slots:1,img:"images/1454806.jpg"},
{id:"snacks",name:"Global snack pack",cat:"Treats",price:8.99,slots:1,img:"images/2057797.jpg"},{id:"jam",name:"Small-batch jam duo",cat:"Treats",price:10.5,slots:1,img:"images/3026804.jpg"},
{id:"dogtoy",name:"Durable dog toy",cat:"Pet",price:9.99,slots:1,img:"images/1108099.jpg"},{id:"cattoy",name:"Catnip toy set",cat:"Pet",price:7.5,slots:1,img:"images/416160.jpg"},
{id:"bands",name:"Resistance band set",cat:"Fitness",price:15.99,slots:1,img:"images/416778.jpg"},{id:"gels",name:"Energy gel 6-pack",cat:"Fitness",price:11.5,slots:1,img:"images/863988.jpg"},
{id:"kids",name:"Kids experiment kit",cat:"Kids",price:17.99,slots:2,img:"images/3661357.jpg"},{id:"art",name:"Kids art material set",cat:"Kids",price:14.5,slots:2,img:"images/4473788.jpg"},
{id:"plant",name:"Houseplant in pot",cat:"Home",price:19.99,slots:2,img:"images/1571460.jpg"},{id:"mug",name:"Ceramic mug",cat:"Home",price:12.5,slots:1,img:"images/324028.jpg"}];
const REVIEWS=[
{name:"Priya Nair",box:"Glow Ritual Box",stars:5,date:"12 November 2026",text:"Third box in and the shades have been spot on every time. The vitamin C serum alone retails for more than the box price."},
{name:"Marcus Doyle",box:"Happy Pup Box",stars:5,date:"28 October 2026",text:"Our lab destroys most toys in a day. The Harvest Hounds plush lasted three weeks and the treats are genuinely natural."},
{name:"Sofia Almeida",box:"Chapter & Chai",stars:5,date:"19 October 2026",text:"The author letter and discussion guide make it feel like a book club in a box. Skipping a month took two clicks."},
{name:"Kenji Watanabe",box:"Single-Origin Coffee Club",stars:5,date:"7 October 2026",text:"Roast date printed on every bag, always within a week. The Yirgacheffe was the best coffee I have brewed at home."},
{name:"Amara Osei",box:"Little Explorers Box",stars:4,date:"24 September 2026",text:"My daughter runs to the door when the box lands. Materials are complete, no last-minute shop trips for supplies."},
{name:"Liam Carter",box:"Global Snack Crate",stars:5,date:"15 September 2026",text:"Japan month was superb. The tasting passport turned snacking into a family game night."}];
const boxById=id=>BOXES.find(b=>b.id===id);
const perBox=(b,plan)=>+(b.price*(1-plan.off)).toFixed(2);

/* ---------- state ---------- */
const KEY="boxjoy_state_v1";
let S;
try{S=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){S={}}
S=Object.assign({theme:"light",users:{},user:null,wishlist:[],compare:[],subs:[],orders:[],customBoxes:[],points:0,checkout:null,messages:[]},S);
const save=()=>localStorage.setItem(KEY,JSON.stringify(S));
document.documentElement.dataset.theme=S.theme;
async function hashPw(pw,salt){
  const data=new TextEncoder().encode(salt+"::"+pw);
  if(crypto?.subtle){const buf=await crypto.subtle.digest("SHA-256",data);return [...new Uint8Array(buf)].map(x=>x.toString(16).padStart(2,"0")).join("")}
  let h=0x811c9dc5;for(const c of salt+pw){h^=c.charCodeAt(0);h=Math.imul(h,0x01000193)}return "fnv"+(h>>>0).toString(16);
}
const uid=p=>p+"-"+Math.random().toString(36).slice(2,8).toUpperCase();
const todayPlus=d=>{const t=new Date();t.setDate(t.getDate()+d);return t.toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"})};

/* ---------- ui helpers ---------- */
function toast(msg){let t=$("#toast");if(!t){t=document.createElement("div");t.id="toast";document.body.appendChild(t)}t.textContent=msg;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),3200)}
function modal(html){closeModal();const m=document.createElement("div");m.id="modalWrap";m.innerHTML=`<div class="modal" role="dialog" aria-modal="true">${html}</div>`;m.addEventListener("click",e=>{if(e.target===m)closeModal()});document.body.appendChild(m)}
function closeModal(){$("#modalWrap")?.remove()}
const stars=r=>"★".repeat(Math.round(r))+"☆".repeat(5-Math.round(r));
const heart=id=>`<button class="heart ${S.wishlist.includes(id)?"on":""}" data-wish="${id}" aria-label="Toggle wishlist">${S.wishlist.includes(id)?"♥":"♡"}</button>`;
function boxCard(b){return `<article class="card">
  <a href="box.html?id=${b.id}" class="card-img"><img src="${b.img}" alt="${esc(b.name)} subscription box" loading="lazy">${b.badge?`<span class="badge">${b.badge}</span>`:""}</a>${heart(b.id)}
  <div class="card-body"><div class="meta"><span class="chip">${b.cat}</span><span>${b.freq}</span></div>
  <h3><a href="box.html?id=${b.id}">${b.name}</a></h3><p>${b.tagline}</p>
  <div class="rate"><span class="stars">${stars(b.rating)}</span> ${b.rating} (${b.reviews.toLocaleString()} reviews)</div>
  <div class="price-row"><div><strong>${money(b.price)}</strong><span>/box · ${money(b.value)} value</span></div>
  <a class="btn small" href="box.html?id=${b.id}">View box</a></div>
  <label class="compare-lab"><input type="checkbox" data-compare="${b.id}" ${S.compare.includes(b.id)?"checked":""}> Compare</label>
  </div></article>`}
function header(active){const u=S.user?S.users[S.user]:null;return `<header class="site-head"><div class="wrap head-in">
  <a class="logo" href="index.html"><span class="logo-box">▦</span>Box<em>Joy</em></a>
  <button class="nav-toggle" id="navToggle" aria-label="Menu">☰</button>
  <nav id="mainNav">${[["boxes.html","Boxes"],["quiz.html","Box Finder Quiz"],["build.html","Build Your Own"],["gift.html","Gift a Box"],["about.html","About"],["faq.html","FAQ"],["contact.html","Contact"]].map(([h,l])=>`<a href="${h}" class="${active===h?"active":""}">${l}</a>`).join("")}</nav>
  <div class="head-actions">
    <button class="icon-btn" id="themeBtn" aria-label="Toggle dark or light theme">${S.theme==="dark"?"☀":"☾"}</button>
    <a class="icon-btn" href="dashboard.html#wishlist" aria-label="Wishlist">♥<span class="count" id="wishCount">${S.wishlist.length||""}</span></a>
    ${u?`<a class="btn small ghost" href="dashboard.html">Hi, ${esc(u.name.split(" ")[0])}</a>`:`<a class="btn small ghost" href="login.html">Log in</a><a class="btn small" href="signup.html">Join BoxJoy</a>`}
  </div></div>
  <div class="promo-bar">First box 20% off with code <strong>JOY20</strong> · Free shipping on orders over $40 · Skip or cancel anytime</div></header>`}
function footer(){return `<footer class="site-foot"><div class="wrap foot-grid">
  <div><a class="logo" href="index.html"><span class="logo-box">▦</span>Box<em>Joy</em></a>
  <p>Curated subscription boxes for snacks, beauty, coffee, books, fitness, pets, kids and calm homes. Packed with care in Portland, Oregon since 2019.</p>
  <p class="muted">412 Alder Street, Portland, OR 97204<br>hello@boxjoy.example · +1 (503) 555-0147</p></div>
  <div><h4>Boxes</h4>${CATS.slice(0,5).map(c=>`<a href="boxes.html?cat=${encodeURIComponent(c)}">${c} boxes</a>`).join("")}</div>
  <div><h4>Discover</h4><a href="quiz.html">Box Finder Quiz</a><a href="build.html">Build Your Own</a><a href="gift.html">Gift a Box</a><a href="boxes.html">All boxes</a></div>
  <div><h4>Help</h4><a href="faq.html">FAQ</a><a href="contact.html">Contact us</a><a href="dashboard.html">My account</a><a href="about.html">About BoxJoy</a></div>
  </div><div class="wrap foot-base"><span>© 2026 BoxJoy Inc. All prices in USD.</span><span>Skip, pause or cancel anytime — no lock-in, ever.</span></div></footer>`}
function shell(active,main){$("#app").innerHTML=header(active)+`<main>${main}</main>`+footer();bindChrome()}
function bindChrome(){
  $("#themeBtn").onclick=()=>{S.theme=S.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=S.theme;save();$("#themeBtn").textContent=S.theme==="dark"?"☀":"☾";toast(S.theme==="dark"?"Dark theme on":"Light theme on")};
  $("#navToggle").onclick=()=>$("#mainNav").classList.toggle("open");
  if(window._bjBound)return;window._bjBound=true;
  document.addEventListener("click",e=>{
    const w=e.target.closest("[data-wish]");if(w){toggleWish(w.dataset.wish);return}
    const c=e.target.closest("[data-compare]");if(c){toggleCompare(c.dataset.compare,c.checked)}
  });
}
function toggleWish(id){const i=S.wishlist.indexOf(id);if(i>=0){S.wishlist.splice(i,1);toast(boxById(id).name+" removed from wishlist")}else{S.wishlist.push(id);toast(boxById(id).name+" saved to wishlist ♥")}save();
  $$(`[data-wish="${id}"]`).forEach(b=>{b.classList.toggle("on",S.wishlist.includes(id));b.textContent=S.wishlist.includes(id)?"♥":"♡"});
  const wc=$("#wishCount");if(wc)wc.textContent=S.wishlist.length||""}
function toggleCompare(id,on){if(on){if(S.compare.length>=3){toast("You can compare up to 3 boxes");$$(`[data-compare="${id}"]`).forEach(c=>c.checked=false);return}S.compare.push(id)}else S.compare=S.compare.filter(x=>x!==id);save();renderCompareBar()}
function renderCompareBar(){let bar=$("#compareBar");if(!bar){bar=document.createElement("div");bar.id="compareBar";document.body.appendChild(bar)}
  if(!S.compare.length){bar.remove();return}
  bar.innerHTML=`<span>Comparing ${S.compare.length} of 3: ${S.compare.map(id=>esc(boxById(id).name)).join(", ")}</span>
  <button class="btn small" id="cmpView" ${S.compare.length<2?"disabled":""}>Compare now</button>
  <button class="btn small ghost" id="cmpClear">Clear</button>`;
  $("#cmpClear").onclick=()=>{S.compare=[];save();$$("[data-compare]").forEach(c=>c.checked=false);renderCompareBar()};
  const v=$("#cmpView");if(v)v.onclick=()=>{const bs=S.compare.map(boxById);
    modal(`<h3>Compare boxes</h3><div class="table-scroll"><table class="cmp"><tr><th></th>${bs.map(b=>`<th><img src="${b.img}" alt=""><br>${b.name}</th>`).join("")}</tr>
    ${[["Category",b=>b.cat],["Price per box",b=>money(b.price)],["Contents value",b=>money(b.value)],["You save",b=>money(b.value-b.price)],["Rating",b=>b.rating+" ★ ("+b.reviews.toLocaleString()+")"],["Subscribers",b=>b.subs.toLocaleString()], ["Frequency",b=>b.freq],["Inside",b=>b.contents.slice(0,3).join("; ")]].map(([l,f])=>`<tr><th>${l}</th>${bs.map(b=>`<td>${f(b)}</td>`).join("")}</tr>`).join("")}
    <tr><th></th>${bs.map(b=>`<td><a class="btn small" href="box.html?id=${b.id}">View box</a></td>`).join("")}</tr></table></div>
    <button class="btn ghost" onclick="document.querySelector('#modalWrap').remove()">Close</button>`)};
}
const field=(label,inner,hint="")=>`<label class="fld"><span>${label}</span>${inner}${hint?`<small>${hint}</small>`:""}</label>`;
const errBox=()=>`<div class="form-err" id="formErr" hidden></div>`;
function showErr(msg){const e=$("#formErr");if(e){e.textContent=msg;e.hidden=false;e.scrollIntoView({behavior:"smooth",block:"center"})}else toast(msg)}
const validEmail=e=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

/* ---------- home ---------- */
function pageIndex(){
  const featured=[...BOXES].sort((a,b)=>b.subs-a.subs).slice(0,6);
  const past=BOXES.filter(b=>["global-snack-crate","glow-ritual-box","happy-pup-box","chapter-and-chai"].includes(b.id));
  shell("index.html",`
  <section class="hero"><div class="wrap hero-grid">
    <div><p class="eyebrow">★ 4.8 from 212,000+ reviews · 486,000 happy subscribers</p>
    <h1>A box of joy, curated for you, every month.</h1>
    <p class="lead">Snacks from faraway places, skincare that fits your skin, coffee roasted days before it ships, books you will actually finish. Pick a box, take the quiz, or build your own — skip or cancel anytime.</p>
    <div class="hero-cta"><a class="btn big" href="boxes.html">Browse 24 boxes</a><a class="btn big ghost" href="quiz.html">Take the 60-second quiz</a></div>
    <ul class="hero-points"><li>✓ First box 20% off with JOY20</li><li>✓ Free shipping over $40</li><li>✓ Skip, pause or cancel in two clicks</li></ul></div>
    <div class="hero-img"><img src="images/264889.jpg" alt="Colourful BoxJoy gift boxes ready to ship">
      <div class="hero-card"><strong>Next shipping wave</strong><span>Order by 20 December · ships 22 December</span><a href="boxes.html">Reserve your box →</a></div></div>
  </div></section>
  <section class="wrap section"><h2>How BoxJoy works</h2><div class="steps">
    ${[["1","Pick your box","Choose from 24 curated boxes, take the quiz for a match, or build a custom box item by item."],
       ["2","Choose your plan","Monthly, or prepay 3, 6 or 12 months and save up to 20% on every box. Gifts never auto-renew."],
       ["3","We pack and ship","Boxes are packed in Portland and shipped on the 22nd. Track every delivery from your dashboard."],
       ["4","Skip or cancel anytime","Going on holiday? Skip a month or pause in two clicks. No calls, no lock-in, no guilt trips."]]
       .map(([n,t,d])=>`<div class="step"><span class="step-n">${n}</span><h3>${t}</h3><p>${d}</p></div>`).join("")}
  </div></section>
  <section class="wrap section"><div class="sec-head"><h2>Most-loved boxes</h2><a href="boxes.html">See all 24 boxes →</a></div>
    <div class="grid">${featured.map(boxCard).join("")}</div></section>
  <section class="band"><div class="wrap section"><h2>Shop by craving</h2><div class="cat-row">
    ${CATS.map(c=>{const b=BOXES.find(x=>x.cat===c);return `<a class="cat-tile" href="boxes.html?cat=${encodeURIComponent(c)}"><img src="${b.img}" alt="${c} subscription boxes"><span>${c}</span><small>${BOXES.filter(x=>x.cat===c).length} boxes from ${money(Math.min(...BOXES.filter(x=>x.cat===c).map(x=>x.price)))}</small></a>`}).join("")}
  </div></div></section>
  <section class="wrap section"><h2>Inside recent boxes</h2><p class="muted">Real contents from the last three shipping waves — no two months are ever the same.</p>
    <div class="grid">${past.map(b=>`<article class="card"><a href="box.html?id=${b.id}" class="card-img"><img src="${b.img}" alt="${esc(b.name)} past box" loading="lazy"></a>
      <div class="card-body"><h3>${b.name}</h3>${b.past.map(([m,items])=>`<p class="past-line"><strong>${m}:</strong> ${items}</p>`).join("")}
      <a class="btn small ghost" href="box.html?id=${b.id}">Get the next box</a></div></article>`).join("")}</div></section>
  <section class="band"><div class="wrap section"><h2>Plans that reward commitment</h2>
    <div class="plan-row">${PLANS.map((p,i)=>`<div class="plan-card ${i===3?"best":""}">${i===3?'<span class="badge">Best value</span>':""}
      <h3>${p.label}</h3><p class="plan-off">${p.off?`Save ${p.off*100}% per box`:"Full flexibility"}</p><p>${p.note}</p>
      <p class="muted">Example: Glow Ritual Box at ${money(perBox(boxById("glow-ritual-box"),p))}/box</p>
      <a class="btn ${i===3?"":"ghost"}" href="boxes.html">Choose a box</a></div>`).join("")}</div>
    <p class="muted center">Every plan includes JoyPoints — earn 1 point per $1, redeem 100 points for $5 off. Gifts are fixed-term and never renew.</p></div></section>
  <section class="wrap section"><h2>Subscribers say it best</h2><div class="grid">
    ${REVIEWS.map(r=>`<article class="card review"><div class="stars">${stars(r.stars)}</div><p>“${r.text}”</p>
      <footer><strong>${r.name}</strong><span>${r.box} · ${r.date}</span></footer></article>`).join("")}
  </div></section>
  <section class="cta-band"><div class="wrap"><h2>Not sure where to start?</h2>
    <p>Answer five quick questions and we will match you with the box subscribers like you rate highest.</p>
    <a class="btn big light" href="quiz.html">Find my box</a> <a class="btn big outline-light" href="gift.html">Gift a subscription</a></div></section>`);
  renderCompareBar();
}

/* ---------- catalogue ---------- */
function pageBoxes(){
  const q=new URLSearchParams(location.search);
  shell("boxes.html",`<section class="wrap section"><h1>All subscription boxes</h1>
  <p class="lead">24 boxes across 8 categories. Every price shows the contents value, so you can see exactly what you save.</p>
  <div class="toolbar">
    <input type="search" id="fSearch" aria-label="Search boxes" value="${esc(q.get("q")||"")}">
    <select id="fCat" aria-label="Category"><option value="">All categories</option>${CATS.map(c=>`<option ${q.get("cat")===c?"selected":""}>${c}</option>`).join("")}</select>
    <select id="fFreq" aria-label="Frequency"><option value="">Any frequency</option><option>Monthly</option><option>Bi-monthly</option><option>Quarterly</option></select>
    <select id="fPrice" aria-label="Price"><option value="">Any price</option><option value="0-30">Under $30</option><option value="30-40">$30–$40</option><option value="40-999">$40 and up</option></select>
    <select id="fSort" aria-label="Sort"><option value="pop">Most popular</option><option value="rating">Highest rated</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="value">Best value saving</option></select>
    <label class="check"><input type="checkbox" id="fWish"> Wishlist only</label>
  </div>
  <p class="muted" id="resultCount"></p><div class="grid" id="boxGrid"></div>
  <div class="empty" id="noResults" hidden><h3>No boxes match those filters</h3><p>Try a different category or clear the search.</p>
  <button class="btn" id="clearFilters">Clear all filters</button></div></section>`);
  const run=()=>{
    const s=$("#fSearch").value.trim().toLowerCase(),cat=$("#fCat").value,freq=$("#fFreq").value,pr=$("#fPrice").value,sort=$("#fSort").value,wish=$("#fWish").checked;
    let list=BOXES.filter(b=>(!s||(b.name+" "+b.cat+" "+b.tagline).toLowerCase().includes(s))&&(!cat||b.cat===cat)&&(!freq||b.freq===freq)&&(!wish||S.wishlist.includes(b.id)));
    if(pr){const[lo,hi]=pr.split("-").map(Number);list=list.filter(b=>b.price>=lo&&b.price<hi)}
    list.sort((a,b)=>sort==="rating"?b.rating-a.rating:sort==="low"?a.price-b.price:sort==="high"?b.price-a.price:sort==="value"?(b.value-b.price)-(a.value-a.price):b.subs-a.subs);
    $("#boxGrid").innerHTML=list.map(boxCard).join("");
    $("#noResults").hidden=list.length>0;
    $("#resultCount").textContent=`Showing ${list.length} of ${BOXES.length} boxes`;
  };
  ["fSearch","fCat","fFreq","fPrice","fSort","fWish"].forEach(id=>$("#"+id).addEventListener("input",run));
  $("#clearFilters").onclick=()=>{["fSearch"].forEach(id=>$("#"+id).value="");["fCat","fFreq","fPrice"].forEach(id=>$("#"+id).value="");$("#fWish").checked=false;run()};
  run();renderCompareBar();
}

/* ---------- box detail ---------- */
function pageBox(){
  const id=new URLSearchParams(location.search).get("id");
  const b=boxById(id)||BOXES[0];
  let plan=PLANS[0],addons=new Set();
  const related=BOXES.filter(x=>x.cat===b.cat&&x.id!==b.id);
  const boxReviews=REVIEWS.filter(r=>r.box===b.name);
  const allReviews=boxReviews.length?boxReviews:REVIEWS.slice(0,3);
  shell("boxes.html",`<section class="wrap section">
  <p class="crumb"><a href="boxes.html">Boxes</a> › <a href="boxes.html?cat=${encodeURIComponent(b.cat)}">${b.cat}</a> › ${b.name}</p>
  <div class="detail-grid">
    <div class="detail-media"><img src="${b.img}" alt="${esc(b.name)} subscription box">${b.badge?`<span class="badge big-badge">${b.badge}</span>`:""}${heart(b.id)}
      <div class="value-strip"><div><strong>${money(b.value)}</strong><span>contents value</span></div><div><strong>${money(b.value-b.price)}</strong><span>you save per box</span></div><div><strong>${b.subs.toLocaleString()}</strong><span>active subscribers</span></div></div></div>
    <div><div class="meta"><span class="chip">${b.cat}</span><span>${b.freq} delivery</span></div>
      <h1>${b.name}</h1><p class="lead">${b.tagline}</p>
      <div class="rate"><span class="stars">${stars(b.rating)}</span> ${b.rating} · ${b.reviews.toLocaleString()} verified reviews</div>
      <h3>Choose your plan</h3><div class="plan-pick" id="planPick">
      ${PLANS.map((p,i)=>`<label class="plan-opt ${i===0?"sel":""}"><input type="radio" name="plan" value="${i}" ${i===0?"checked":""}>
        <span><strong>${p.label}</strong><small>${p.note}</small></span>
        <span class="plan-price"><strong>${money(perBox(b,p))}</strong><small>/box${p.months>1?` · ${money(perBox(b,p)*p.months)} total`:""}</small></span></label>`).join("")}
      </div>
      <h3>Add a little extra</h3><div class="addon-list">
      ${ADDONS.map(a=>`<label class="addon"><input type="checkbox" data-addon="${a.id}"><span><strong>${a.name}</strong><small>${a.desc}</small></span><strong>+${money(a.price)}</strong></label>`).join("")}
      </div>
      <div class="summary-box" id="planSummary"></div>
      <div class="hero-cta"><button class="btn big" id="subscribeBtn">Subscribe now</button>
      <a class="btn big ghost" href="gift.html?box=${b.id}">Gift this box</a></div>
      <ul class="hero-points"><li>✓ Order by the 20th, ships on the 22nd</li><li>✓ Skip, pause or cancel anytime</li><li>✓ Earn ${Math.round(b.price)} JoyPoints per box</li></ul>
    </div>
  </div>
  <div class="detail-cols">
    <div><h2>What is inside every box</h2><ul class="tick-list">${b.contents.map(c=>`<li>${c}</li>`).join("")}</ul>
    <h2>Past boxes</h2>${b.past.map(([m,items])=>`<div class="past-box"><h3>${m}</h3><p>${items}</p></div>`).join("")}</div>
    <div><h2>Subscriber reviews</h2>${allReviews.map(r=>`<article class="card review"><div class="stars">${stars(r.stars)}</div><p>“${r.text}”</p><footer><strong>${r.name}</strong><span>${r.date} · Verified subscriber</span></footer></article>`).join("")}
    <h2>Questions about this box</h2>
    ${[["When will my first box ship?","Order by the 20th and your first box ships on the 22nd of the same month. Orders after the 20th ship in the next wave, and we email you the exact date at checkout."],
       ["Can I skip a month?","Yes. From your dashboard you can skip the next box, pause for up to three months, or cancel entirely — all in two clicks, no phone call needed."],
       ["What if something arrives damaged?","Tell us within 14 days from your dashboard or the contact page and we will reship the item or credit your account, your choice."]]
       .map(([q,a])=>`<details class="faq-item"><summary>${q}</summary><p>${a}</p></details>`).join("")}
    </div>
  </div>
  ${related.length?`<h2>More ${b.cat} boxes</h2><div class="grid">${related.map(boxCard).join("")}</div>`:""}
  </section>`);
  const summary=()=>{
    const addTotal=[...addons].reduce((t,aid)=>t+ADDONS.find(a=>a.id===aid).price,0);
    const per=perBox(b,plan),total=(per+addTotal)*plan.months;
    $("#planSummary").innerHTML=`<div><span>${plan.label} plan — ${plan.months} box${plan.months>1?"es":""} at ${money(per)}</span><strong>${money(per*plan.months)}</strong></div>
    ${addTotal?`<div><span>Add-ons at ${money(addTotal)} per box</span><strong>${money(addTotal*plan.months)}</strong></div>`:""}
    <div class="sum-total"><span>Due today${plan.months===1?" (then monthly)":""}</span><strong>${money(total)}</strong></div>
    <small>Contents value ${money(b.value*plan.months)} · you save ${money(b.value*plan.months-per*plan.months)}${total>=40?" · free shipping included":" · shipping calculated at checkout"}</small>`;
  };
  $$("input[name=plan]").forEach(r=>r.onchange=()=>{plan=PLANS[+r.value];$$(".plan-opt").forEach((el,i)=>el.classList.toggle("sel",i===+r.value));summary()});
  $$("[data-addon]").forEach(c=>c.onchange=()=>{c.checked?addons.add(c.dataset.addon):addons.delete(c.dataset.addon);summary()});
  $("#subscribeBtn").onclick=()=>{
    S.checkout={kind:"subscription",boxId:b.id,planMonths:plan.months,addons:[...addons]};save();
    toast(b.name+" added — review your plan at checkout");location.href="checkout.html";
  };
  summary();renderCompareBar();
}

/* ---------- quiz ---------- */
const QUIZ=[
{q:"Who is this box for?",opts:[["Just for me",["Beauty","Coffee & Tea","Books","Home & Self-Care"]],["Me and my partner",["Snacks","Coffee & Tea","Home & Self-Care"]],["My kids",["Kids","Books"]],["My pet (the real boss)",["Pet"]]]},
{q:"Pick a perfect Saturday morning:",opts:[["Slow coffee and a good book",["Coffee & Tea","Books"]],["A workout, then a big breakfast",["Fitness","Snacks"]],["A face mask and zero plans",["Beauty","Home & Self-Care"]],["Out exploring with family or the dog",["Kids","Pet","Fitness"]]]},
{q:"What sounds most like a treat?",opts:[["Flavours I have never tried",["Snacks"]],["Products that make me feel polished",["Beauty"]],["Learning something new",["Books","Kids"]],["Gear that helps me perform",["Fitness"]]]},
{q:"How do you feel about surprises?",opts:[["Love them — surprise me fully",["Snacks","Beauty","Pet"]],["Some surprise, some staples",["Coffee & Tea","Home & Self-Care"]],["I like to choose myself",["Books","Fitness"]],["Surprise the kids, not me",["Kids"]]]},
{q:"What is your monthly box budget?",opts:[["Under $28",["Pet","Coffee & Tea","Books"]],["$28–$38",["Snacks","Beauty","Kids","Home & Self-Care"]],["$38–$50",["Fitness","Beauty","Snacks"]],["Best of everything, please",["Fitness","Home & Self-Care","Beauty"]]]}];
function pageQuiz(){
  let step=0;const answers=[];
  shell("quiz.html",`<section class="wrap section narrow"><h1>Box Finder Quiz</h1>
  <p class="lead">Five questions, sixty seconds, one box matched to your taste. You can go back and change any answer.</p>
  <div class="quiz-progress"><div id="quizBar"></div></div><p class="muted" id="quizStep"></p>
  <div id="quizBody"></div></section>`);
  const render=()=>{
    if(step>=QUIZ.length)return result();
    const {q,opts}=QUIZ[step];
    $("#quizBar").style.width=(step/QUIZ.length*100)+"%";
    $("#quizStep").textContent=`Question ${step+1} of ${QUIZ.length}`;
    $("#quizBody").innerHTML=`<h2>${q}</h2><div class="quiz-opts">${opts.map(([label],i)=>`<button class="quiz-opt ${answers[step]===i?"sel":""}" data-opt="${i}">${label}</button>`).join("")}</div>
    ${step>0?`<button class="btn ghost" id="quizBack">← Back</button>`:""}`;
    $$("[data-opt]").forEach(b=>b.onclick=()=>{answers[step]=+b.dataset.opt;step++;render()});
    const back=$("#quizBack");if(back)back.onclick=()=>{step--;render()};
  };
  const result=()=>{
    const score={};answers.forEach((a,i)=>QUIZ[i].opts[a][1].forEach(c=>score[c]=(score[c]||0)+1));
    const ranked=Object.entries(score).sort((x,y)=>y[1]-x[1]).map(([c])=>c);
    const picks=ranked.flatMap(c=>BOXES.filter(b=>b.cat===c).sort((x,y)=>y.rating-x.rating)).filter((b,i,arr)=>arr.indexOf(b)===i).slice(0,3);
    $("#quizBar").style.width="100%";$("#quizStep").textContent="Your match is ready";
    $("#quizBody").innerHTML=`<div class="quiz-result"><p class="eyebrow">Your top match</p>
      <div class="grid">${picks.map((b,i)=>`<div>${i===0?'<p class="match-tag">★ Best match for you</p>':`<p class="match-tag alt">Also great</p>`}${boxCard(b)}</div>`).join("")}</div>
      <p class="muted">Matched on your answers for ${ranked.slice(0,2).join(" and ")}. Not feeling it? Browse all boxes or build your own.</p>
      <button class="btn ghost" id="quizAgain">Retake quiz</button> <a class="btn" href="boxes.html">Browse all 24 boxes</a> <a class="btn ghost" href="build.html">Build my own</a></div>`;
    $("#quizAgain").onclick=()=>{step=0;answers.length=0;render()};
    toast("Quiz complete — your top match is "+picks[0].name);
  };
  render();renderCompareBar();
}

/* ---------- build your own ---------- */
function pageBuild(){
  const CAP=10,MIN=4;let picked={}; // id -> qty
  shell("build.html",`<section class="wrap section"><h1>Build your own box</h1>
  <p class="lead">Pick any items up to ${CAP} slots (minimum ${MIN}). Add 8 or more items and we take 10% off the whole box. Save your design or send it straight to checkout.</p>
  <div class="build-layout"><div>
    <div class="toolbar"><select id="bCat" aria-label="Item category"><option value="">All items</option>${[...new Set(BUILD_ITEMS.map(i=>i.cat))].map(c=>`<option>${c}</option>`).join("")}</select></div>
    <div class="grid build-grid" id="buildGrid"></div></div>
    <aside class="build-panel"><h2>Your box</h2>
      <div class="capacity"><div id="capBar"></div></div><p class="muted" id="capText"></p>
      <div id="pickedList"></div><div class="summary-box" id="buildSummary"></div>
      ${field("Name this design",`<input id="designName" type="text" maxlength="40">`)}
      <label class="check"><input type="checkbox" id="buildMonthly"> Send this box every month (pause or cancel anytime)</label>
      <button class="btn big full" id="buildCheckout">Add box to checkout</button>
      <button class="btn ghost full" id="buildSave">Save design to my account</button>
      <p class="muted" id="buildHint"></p></aside>
  </div></section>`);
  const slots=()=>Object.entries(picked).reduce((t,[id,q])=>t+BUILD_ITEMS.find(i=>i.id===id).slots*q,0);
  const count=()=>Object.values(picked).reduce((a,b)=>a+b,0);
  const subtotal=()=>Object.entries(picked).reduce((t,[id,q])=>t+BUILD_ITEMS.find(i=>i.id===id).price*q,0);
  const total=()=>{const s=subtotal();return count()>=8?+(s*.9).toFixed(2):s};
  const renderItems=()=>{
    const cat=$("#bCat").value;
    $("#buildGrid").innerHTML=BUILD_ITEMS.filter(i=>!cat||i.cat===cat).map(i=>`<article class="card">
      <div class="card-img"><img src="${i.img}" alt="${esc(i.name)}" loading="lazy"></div>
      <div class="card-body"><div class="meta"><span class="chip">${i.cat}</span><span>${i.slots} slot${i.slots>1?"s":""}</span></div>
      <h3>${i.name}</h3><div class="price-row"><strong>${money(i.price)}</strong>
      <span class="qty"><button data-dec="${i.id}" aria-label="Remove one ${esc(i.name)}">−</button><b>${picked[i.id]||0}</b><button data-inc="${i.id}" aria-label="Add one ${esc(i.name)}">+</button></span></div>
      </div></article>`).join("");
    $$("[data-inc]").forEach(b=>b.onclick=()=>{const it=BUILD_ITEMS.find(i=>i.id===b.dataset.inc);
      if(slots()+it.slots>CAP){toast("Your box is full — remove something to add "+it.name);return}
      picked[it.id]=(picked[it.id]||0)+1;renderItems();renderPanel()});
    $$("[data-dec]").forEach(b=>b.onclick=()=>{const id=b.dataset.dec;if(picked[id]){picked[id]--;if(!picked[id])delete picked[id]}renderItems();renderPanel()});
  };
  const renderPanel=()=>{
    const s=slots(),n=count();
    $("#capBar").style.width=(s/CAP*100)+"%";
    $("#capText").textContent=`${s} of ${CAP} slots filled · ${n} item${n===1?"":"s"}${n>=8?" · 10% bundle saving applied":n?` · add ${8-n} more item${8-n===1?"":"s"} for 10% off`:""}`;
    $("#pickedList").innerHTML=n?Object.entries(picked).map(([id,q])=>{const i=BUILD_ITEMS.find(x=>x.id===id);
      return `<div class="line"><span>${i.name} × ${q}</span><strong>${money(i.price*q)}</strong></div>`}).join("")
      :`<p class="muted">Your box is empty. Add items from the left to get started.</p>`;
    $("#buildSummary").innerHTML=`<div><span>Items subtotal</span><strong>${money(subtotal())}</strong></div>
      ${n>=8?`<div><span>Bundle saving (10%)</span><strong>−${money(subtotal()-total())}</strong></div>`:""}
      <div class="sum-total"><span>Box total</span><strong>${money(total())}</strong></div>
      <small>${total()>=40?"Free shipping included":"Free shipping on orders over $40"}</small>`;
    $("#buildHint").textContent=n<MIN?`Add at least ${MIN-n} more item${MIN-n===1?"":"s"} to complete your box.`:"Your box is ready — nice picks.";
  };
  const design=()=>({id:uid("BOX"),name:$("#designName").value.trim()||"My custom box",items:{...picked},total:total(),monthly:$("#buildMonthly").checked,created:todayPlus(0)});
  $("#bCat").onchange=renderItems;
  $("#buildSave").onclick=()=>{if(count()<MIN){toast(`Add at least ${MIN} items before saving`);return}
    if(!S.user){toast("Log in to save designs to your account");location.href="login.html?next=build.html";return}
    const d=design();S.customBoxes.push(d);save();toast(`“${d.name}” saved — find it in your dashboard`)};
  $("#buildCheckout").onclick=()=>{if(count()<MIN){toast(`Your box needs at least ${MIN} items`);return}
    const d=design();S.checkout={kind:"custom",design:d};save();toast("Custom box added — review at checkout");location.href="checkout.html"};
  renderItems();renderPanel();renderCompareBar();
}

/* ---------- gift ---------- */
function pageGift(){
  const q=new URLSearchParams(location.search);
  shell("gift.html",`<section class="wrap section"><h1>Gift a BoxJoy subscription</h1>
  <p class="lead">Fixed-term gifts that never auto-renew. We email the recipient a reveal card on the date you choose, and the first box ships in the next wave.</p>
  <div class="gift-layout"><form id="giftForm" novalidate>${errBox()}
    ${field("Choose a box",`<select id="gBox">${BOXES.map(b=>`<option value="${b.id}" ${q.get("box")===b.id?"selected":""}>${b.name} — ${money(b.price)}/box (${b.cat})</option>`).join("")}</select>`)}
    ${field("Gift length",`<select id="gMonths"><option value="3">3 boxes</option><option value="6">6 boxes — save 15% per box</option><option value="12">12 boxes — save 20% per box</option></select>`)}
    <div class="form-2col">${field("Recipient name",`<input id="gName" type="text" autocomplete="off">`)}
    ${field("Recipient email",`<input id="gEmail" type="email" autocomplete="off">`)}</div>
    <div class="form-2col">${field("Your name",`<input id="gFrom" type="text" value="${S.user?esc(S.users[S.user].name):""}">`)}
    ${field("Reveal date",`<input id="gDate" type="date">`)}</div>
    ${field("Message card (up to 240 characters)",`<textarea id="gMsg" rows="3" maxlength="240"></textarea>`)}
    <label class="check"><input type="checkbox" id="gWrap"> Add signature gift wrap and handwritten card (+$4.50)</label>
    <div class="summary-box" id="giftSummary"></div>
    <button class="btn big full" type="submit">Continue to checkout</button>
    <p class="muted">The recipient chooses their own delivery address and preferences when they activate the gift. No payment details are ever asked of them.</p>
  </form>
  <aside><h2>Card preview</h2><div class="gift-card" id="cardPreview"></div>
    <img class="side-img" src="images/1666065.jpg" alt="A BoxJoy gift being wrapped with ribbon">
    <ul class="tick-list"><li>Never auto-renews</li><li>Recipient picks address and preferences</li><li>Reveal email on your chosen date</li><li>Free shipping on 6 and 12-box gifts</li></ul></aside>
  </div></section>`);
  const giftTotal=()=>{const b=boxById($("#gBox").value),m=+$("#gMonths").value;
    const plan=PLANS.find(p=>p.months===m);return perBox(b,plan)*m+($("#gWrap").checked?4.5:0)};
  const preview=()=>{
    const b=boxById($("#gBox").value),m=+$("#gMonths").value;
    $("#cardPreview").innerHTML=`<p class="eyebrow">A gift for ${esc($("#gName").value||"someone special")}</p>
      <h3>${m} months of ${b.name}</h3><p class="gift-msg">“${esc($("#gMsg").value||"Thought of you — enjoy every box.")}”</p>
      <p>With love, ${esc($("#gFrom").value||"a friend")}</p><small>Reveal email: ${$("#gDate").value?new Date($("#gDate").value+"T12:00").toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}):"on the date you choose"} · first box ships in the next wave</small>`;
    $("#giftSummary").innerHTML=`<div><span>${b.name} × ${m} boxes</span><strong>${money(giftTotal()-($("#gWrap").checked?4.5:0))}</strong></div>
      ${$("#gWrap").checked?`<div><span>Gift wrap</span><strong>$4.50</strong></div>`:""}
      <div class="sum-total"><span>Gift total</span><strong>${money(giftTotal())}</strong></div><small>One payment today. This gift never renews.</small>`;
  };
  ["gBox","gMonths","gName","gFrom","gMsg","gDate","gWrap"].forEach(id=>$("#"+id).addEventListener("input",preview));
  $("#giftForm").onsubmit=e=>{e.preventDefault();
    const name=$("#gName").value.trim(),email=$("#gEmail").value.trim(),from=$("#gFrom").value.trim(),date=$("#gDate").value;
    if(name.length<2)return showErr("Please enter the recipient's name.");
    if(!validEmail(email))return showErr("Please enter a valid recipient email address.");
    if(from.length<2)return showErr("Please add your name so they know who sent it.");
    if(!date)return showErr("Please choose a reveal date for the gift email.");
    if(new Date(date)<new Date(new Date().toDateString()))return showErr("The reveal date cannot be in the past.");
    S.checkout={kind:"gift",boxId:$("#gBox").value,months:+$("#gMonths").value,recipient:name,recipientEmail:email,from,message:$("#gMsg").value.trim(),revealDate:date,wrap:$("#gWrap").checked};
    save();toast("Gift ready — review and pay at checkout");location.href="checkout.html"};
  preview();renderCompareBar();
}

/* ---------- checkout ---------- */
const PROMOS={JOY20:{label:"20% off your first order",calc:t=>+(t*.2).toFixed(2)},
  FIRSTBOX:{label:"$10 off your first order",calc:t=>Math.min(10,t)},
  GIFT15:{label:"15% off gift subscriptions",calc:(t,kind)=>kind==="gift"?+(t*.15).toFixed(2):0}};
function checkoutLines(c){
  if(!c)return null;
  if(c.kind==="subscription"){const b=boxById(c.boxId),plan=PLANS.find(p=>p.months===c.planMonths);
    const addons=(c.addons||[]).map(id=>ADDONS.find(a=>a.id===id));
    const lines=[{label:`${b.name} — ${plan.label} plan (${plan.months} box${plan.months>1?"es":""} at ${money(perBox(b,plan))})`,amount:+(perBox(b,plan)*plan.months).toFixed(2)}];
    addons.forEach(a=>lines.push({label:`${a.name} × ${plan.months}`,amount:+(a.price*plan.months).toFixed(2)}));
    return{title:b.name+" subscription",img:b.img,lines,renew:plan.months===1?"Renews monthly until you cancel. Skip or cancel anytime from your dashboard.":"Prepaid plan. We will email you before any renewal — nothing charges without your OK."}}
  if(c.kind==="gift"){const b=boxById(c.boxId),plan=PLANS.find(p=>p.months===c.months);
    const lines=[{label:`Gift: ${b.name} × ${c.months} boxes for ${c.recipient}`,amount:+(perBox(b,plan)*c.months).toFixed(2)}];
    if(c.wrap)lines.push({label:"Signature gift wrap",amount:4.5});
    return{title:"Gift subscription",img:b.img,lines,renew:"One payment today. This gift never auto-renews and the recipient is never charged."}}
  if(c.kind==="custom"){const d=c.design;
    const lines=Object.entries(d.items).map(([id,q])=>{const i=BUILD_ITEMS.find(x=>x.id===id);return{label:`${i.name} × ${q}`,amount:+(i.price*q).toFixed(2)}});
    const raw=lines.reduce((t,l)=>t+l.amount,0);
    if(d.total<raw)lines.push({label:"Bundle saving (10%)",amount:+(d.total-raw).toFixed(2)});
    return{title:d.name+(d.monthly?" (monthly)":""),img:"images/1050244.jpg",lines,renew:d.monthly?"This custom box repeats monthly. Pause, edit or cancel anytime from your dashboard.":"One-time box. No subscription, no renewal."}}
  return null;
}
function pageCheckout(){
  const c=S.checkout,info=checkoutLines(c);
  if(!info){shell("checkout.html",`<section class="wrap section narrow center"><h1>Your checkout is empty</h1>
    <p class="lead">Pick a box, build your own, or send a gift — it will appear here for review before you pay.</p>
    <a class="btn big" href="boxes.html">Browse boxes</a> <a class="btn big ghost" href="build.html">Build your own</a></section>`);return}
  let promo=null,pointsUsed=0;
  const user=S.user?S.users[S.user]:null;
  shell("checkout.html",`<section class="wrap section"><h1>Checkout</h1>
  <div class="checkout-layout"><form id="coForm" novalidate>${errBox()}
    <h2>Delivery details</h2>
    <div class="form-2col">${field("Full name",`<input id="coName" type="text" autocomplete="name" value="${user?esc(user.name):""}">`)}
    ${field("Email",`<input id="coEmail" type="email" autocomplete="email" value="${S.user||""}">`)}</div>
    ${field("Street address",`<input id="coAddr" type="text" autocomplete="street-address">`)}
    <div class="form-2col">${field("City",`<input id="coCity" type="text" autocomplete="address-level2">`)}
    ${field("Postcode / ZIP",`<input id="coZip" type="text" autocomplete="postal-code">`)}</div>
    ${field("Country",`<select id="coCountry"><option>United States</option><option>Canada</option><option>United Kingdom</option><option>Australia</option><option>Bangladesh</option><option>India</option><option>Germany</option><option>France</option><option>Other</option></select>`)}
    <h2>Shipping speed</h2>
    <label class="addon"><input type="radio" name="ship" value="standard" checked><span><strong>Standard</strong><small>Ships 22 December, arrives 27–30 December</small></span><strong id="stdPrice"></strong></label>
    <label class="addon"><input type="radio" name="ship" value="express"><span><strong>Express</strong><small>Priority packing, arrives in 2–3 working days</small></span><strong>$7.95</strong></label>
    <h2>Payment</h2>
    ${field("Card number",`<input id="coCard" type="text" inputmode="numeric" autocomplete="cc-number" maxlength="19">`,"Use 4242 4242 4242 4242 to try the checkout.")}
    <div class="form-2col">${field("Expiry (MM/YY)",`<input id="coExp" type="text" autocomplete="cc-exp" maxlength="5">`)}
    ${field("CVC",`<input id="coCvc" type="text" inputmode="numeric" autocomplete="cc-csc" maxlength="4">`)}</div>
    <p class="muted">Card details are checked in your browser only and never stored. Subscriptions can be skipped, paused or cancelled anytime from your dashboard.</p>
    <button class="btn big full" type="submit" id="payBtn">Place order</button>
  </form>
  <aside class="order-panel"><h2>Order summary</h2>
    <div class="order-head"><img src="${info.img}" alt=""><div><strong>${esc(info.title)}</strong><small>${info.renew}</small></div></div>
    <div id="orderLines"></div>
    <div class="promo-row"><input id="promoInput" type="text" aria-label="Promo code"><button class="btn ghost" type="button" id="promoBtn">Apply</button></div>
    <p class="muted">Try JOY20, FIRSTBOX${c.kind==="gift"?" or GIFT15":""}.</p>
    ${S.user&&S.points>=100?`<label class="check"><input type="checkbox" id="usePoints"> Redeem 100 JoyPoints for $5 off (balance ${S.points})</label>`:`<p class="muted">JoyPoints balance: ${S.points}. Earn 1 point per $1 on this order.</p>`}
    <div class="summary-box" id="orderTotals"></div>
    <button class="btn ghost full" id="clearCheckout" type="button">Remove and start over</button>
  </aside></div></section>`);
  const totals=()=>{
    const sub=+info.lines.reduce((t,l)=>t+l.amount,0).toFixed(2);
    const shipMethod=$("input[name=ship]:checked").value;
    const shipping=shipMethod==="express"?7.95:(sub>=40?0:4.95);
    const discount=promo?PROMOS[promo].calc(sub,c.kind):0;
    const pts=pointsUsed?5:0;
    const tax=+((sub-discount-pts)*.06).toFixed(2);
    const total=+(sub-discount-pts+shipping+tax).toFixed(2);
    return{sub,shipping,discount,pts,tax,total,shipMethod};
  };
  const render=()=>{
    const t=totals();
    $("#stdPrice").textContent=t.sub>=40?"Free":"$4.95";
    $("#orderLines").innerHTML=info.lines.map(l=>`<div class="line"><span>${esc(l.label)}</span><strong>${money(l.amount)}</strong></div>`).join("");
    $("#orderTotals").innerHTML=`<div><span>Subtotal</span><strong>${money(t.sub)}</strong></div>
    ${t.discount?`<div class="save"><span>Promo ${promo} — ${PROMOS[promo].label}</span><strong>−${money(t.discount)}</strong></div>`:""}
    ${t.pts?`<div class="save"><span>JoyPoints redeemed</span><strong>−$5.00</strong></div>`:""}
    <div><span>Shipping (${t.shipMethod})</span><strong>${t.shipping?money(t.shipping):"Free"}</strong></div>
    <div><span>Estimated tax (6%)</span><strong>${money(t.tax)}</strong></div>
    <div class="sum-total"><span>Total due today</span><strong>${money(t.total)}</strong></div>
    <small>You will earn ${Math.floor(t.total)} JoyPoints with this order.</small>`;
    $("#payBtn").textContent="Place order — "+money(t.total);
  };
  $$("input[name=ship]").forEach(r=>r.onchange=render);
  $("#promoBtn").onclick=()=>{const code=$("#promoInput").value.trim().toUpperCase();
    if(!PROMOS[code]){toast("That promo code is not recognised");return}
    if(code==="GIFT15"&&c.kind!=="gift"){toast("GIFT15 applies to gift subscriptions only");return}
    promo=code;render();toast("Promo applied: "+PROMOS[code].label)};
  const up=$("#usePoints");if(up)up.onchange=()=>{pointsUsed=up.checked?100:0;render()};
  $("#coCard").addEventListener("input",e=>{e.target.value=e.target.value.replace(/\D/g,"").slice(0,16).replace(/(.{4})/g,"$1 ").trim()});
  $("#coExp").addEventListener("input",e=>{let v=e.target.value.replace(/\D/g,"").slice(0,4);e.target.value=v.length>2?v.slice(0,2)+"/"+v.slice(2):v});
  $("#clearCheckout").onclick=()=>{S.checkout=null;save();toast("Checkout cleared");location.href="boxes.html"};
  $("#coForm").onsubmit=e=>{e.preventDefault();
    const name=$("#coName").value.trim(),email=$("#coEmail").value.trim(),addr=$("#coAddr").value.trim(),
      city=$("#coCity").value.trim(),zip=$("#coZip").value.trim(),card=$("#coCard").value.replace(/\s/g,""),
      exp=$("#coExp").value,cvc=$("#coCvc").value.trim();
    if(name.length<2)return showErr("Please enter your full name.");
    if(!validEmail(email))return showErr("Please enter a valid email address.");
    if(addr.length<5)return showErr("Please enter your street address.");
    if(city.length<2||zip.length<3)return showErr("Please enter your city and postcode.");
    if(card.length<15)return showErr("Please enter a valid card number.");
    if(!/^\d{2}\/\d{2}$/.test(exp))return showErr("Please enter the card expiry as MM/YY.");
    if(cvc.length<3)return showErr("Please enter the 3-digit CVC from the back of the card.");
    const t=totals(),orderId=uid("BJ");
    const order={id:orderId,date:todayPlus(0),title:info.title,total:t.total,status:"Confirmed",kind:c.kind,email};
    S.orders.unshift(order);
    if(c.kind==="subscription"){const b=boxById(c.boxId);
      S.subs.unshift({id:uid("SUB"),boxId:b.id,planMonths:c.planMonths,addons:c.addons||[],status:"Active",started:todayPlus(0),nextShip:"22 December 2026",skipped:0})}
    if(c.kind==="custom"&&c.design.monthly){S.subs.unshift({id:uid("SUB"),customName:c.design.name,planMonths:1,addons:[],status:"Active",started:todayPlus(0),nextShip:"22 December 2026",skipped:0})}
    if(c.kind==="custom")S.customBoxes.unshift(c.design);
    if(pointsUsed)S.points-=100;
    S.points+=Math.floor(t.total);S.checkout=null;save();
    modal(`<div class="center"><div class="success-ico">✓</div><h3>Order ${orderId} confirmed</h3>
      <p>${esc(info.title)} — ${money(t.total)} paid. A confirmation is on its way to ${esc(email)}.</p>
      <p class="muted">First box ships 22 December 2026. You earned ${Math.floor(t.total)} JoyPoints.</p>
      <a class="btn" href="dashboard.html">Go to my dashboard</a> <a class="btn ghost" href="boxes.html">Keep browsing</a></div>`);
  };
  render();
}

/* ---------- auth ---------- */
function authShell(title,sub,form){shell("",`<section class="wrap section narrow"><div class="auth-card">
  <h1>${title}</h1><p class="lead">${sub}</p>${form}</div></section>`)}
function pageSignup(){
  authShell("Join BoxJoy","Create your account to manage subscriptions, save custom boxes and earn JoyPoints. New members get 250 welcome points.",`
  <form id="suForm" novalidate>${errBox()}
  ${field("Full name",`<input id="suName" type="text" autocomplete="name">`)}
  ${field("Email",`<input id="suEmail" type="email" autocomplete="email">`)}
  ${field("Password",`<input id="suPw" type="password" autocomplete="new-password">`,"At least 8 characters. Stored only as a secure hash in this browser.")}
  ${field("Confirm password",`<input id="suPw2" type="password" autocomplete="new-password">`)}
  <label class="check"><input type="checkbox" id="suNews" checked> Email me new box announcements and member offers</label>
  <button class="btn big full" type="submit">Create my account</button>
  <p class="muted center">Already a member? <a href="login.html">Log in</a></p></form>`);
  $("#suForm").onsubmit=async e=>{e.preventDefault();
    const name=$("#suName").value.trim(),email=$("#suEmail").value.trim().toLowerCase(),pw=$("#suPw").value,pw2=$("#suPw2").value;
    if(name.length<2)return showErr("Please enter your full name.");
    if(!validEmail(email))return showErr("Please enter a valid email address.");
    if(S.users[email])return showErr("An account with this email already exists — try logging in.");
    if(pw.length<8)return showErr("Your password needs at least 8 characters.");
    if(pw!==pw2)return showErr("Passwords do not match. Please re-enter them.");
    const salt=Math.random().toString(36).slice(2,10);
    S.users[email]={name,salt,hash:await hashPw(pw,salt),newsletter:$("#suNews").checked,joined:todayPlus(0)};
    S.user=email;S.points+=250;save();
    toast("Welcome to BoxJoy, "+name.split(" ")[0]+" — 250 JoyPoints added");
    location.href=new URLSearchParams(location.search).get("next")||"dashboard.html"};
}
function pageLogin(){
  authShell("Welcome back","Log in to manage your boxes, skip a month, or check your JoyPoints.",`
  <form id="liForm" novalidate>${errBox()}
  ${field("Email",`<input id="liEmail" type="email" autocomplete="email">`)}
  ${field("Password",`<input id="liPw" type="password" autocomplete="current-password">`)}
  <div class="form-row"><label class="check"><input type="checkbox" id="liRemember" checked> Keep me logged in</label>
  <a href="forgot.html">Forgot password?</a></div>
  <button class="btn big full" type="submit">Log in</button>
  <p class="muted center">New to BoxJoy? <a href="signup.html">Create an account</a></p></form>`);
  $("#liForm").onsubmit=async e=>{e.preventDefault();
    const email=$("#liEmail").value.trim().toLowerCase(),pw=$("#liPw").value,u=S.users[email];
    if(!validEmail(email))return showErr("Please enter a valid email address.");
    if(!u)return showErr("No account found for this email. Check the address or create an account.");
    if(await hashPw(pw,u.salt)!==u.hash)return showErr("That password does not match our records. Try again or reset it.");
    S.user=email;save();toast("Welcome back, "+u.name.split(" ")[0]);
    location.href=new URLSearchParams(location.search).get("next")||"dashboard.html"};
}
function pageForgot(){
  authShell("Reset your password","Enter your account email and we will send a reset link. The link stays valid for 30 minutes.",`
  <form id="fgForm" novalidate>${errBox()}
  ${field("Email",`<input id="fgEmail" type="email" autocomplete="email">`)}
  <button class="btn big full" type="submit">Send reset link</button>
  <p class="muted center">Remembered it? <a href="login.html">Back to log in</a></p></form>
  <div id="fgDone"></div>`);
  $("#fgForm").onsubmit=e=>{e.preventDefault();
    const email=$("#fgEmail").value.trim().toLowerCase();
    if(!validEmail(email))return showErr("Please enter a valid email address.");
    if(!S.users[email])return showErr("No account found for this email. Check the address or create an account.");
    $("#fgDone").innerHTML=`<div class="notice"><strong>Reset link sent to ${esc(email)}.</strong>
      <p>For this browser account you can also set a new password right here:</p>
      <form id="fgReset" novalidate>${field("New password",`<input id="fgPw" type="password" autocomplete="new-password">`,"At least 8 characters.")}
      <button class="btn full" type="submit">Set new password</button></form></div>`;
    $("#fgReset").onsubmit=async ev=>{ev.preventDefault();const pw=$("#fgPw").value;
      if(pw.length<8)return showErr("Your password needs at least 8 characters.");
      const u=S.users[email];u.salt=Math.random().toString(36).slice(2,10);u.hash=await hashPw(pw,u.salt);save();
      toast("Password updated — log in with your new password");location.href="login.html"}};
}

/* ---------- dashboard ---------- */
function pageDashboard(){
  if(!S.user){shell("",`<section class="wrap section narrow center"><h1>Your BoxJoy dashboard</h1>
    <p class="lead">Log in to manage subscriptions, deliveries, orders, wishlist and JoyPoints.</p>
    <a class="btn big" href="login.html?next=dashboard.html">Log in</a> <a class="btn big ghost" href="signup.html?next=dashboard.html">Create account</a></section>`);return}
  const u=S.users[S.user];
  const tabs=[["overview","Overview"],["subscriptions","My Subscriptions"],["deliveries","Deliveries"],["orders","Orders"],["wishlist","Wishlist"],["myboxes","My Custom Boxes"],["points","JoyPoints"],["settings","Settings"]];
  shell("",`<section class="wrap section"><h1>Hi, ${esc(u.name.split(" ")[0])}</h1>
  <p class="muted">Member since ${u.joined||"2026"} · ${esc(S.user)} · <strong>${S.points} JoyPoints</strong></p>
  <div class="dash-layout"><nav class="dash-nav">${tabs.map(([id,l])=>`<a href="#${id}" data-tab="${id}">${l}</a>`).join("")}
    <button class="btn ghost full" id="logoutBtn">Log out</button></nav>
  <div id="dashBody"></div></div></section>`);
  const subName=s=>s.customName||boxById(s.boxId)?.name||"Subscription";
  const subImg=s=>s.boxId?boxById(s.boxId).img:"images/1050244.jpg";
  const views={
    overview(){const active=S.subs.filter(s=>s.status==="Active").length;
      return `<div class="stat-row">
      ${[[active,"active subscriptions"],[S.orders.length,"orders placed"],[S.wishlist.length,"boxes wishlisted"],[S.points,"JoyPoints balance"]]
        .map(([n,l])=>`<div class="stat"><strong>${n}</strong><span>${l}</span></div>`).join("")}</div>
      ${S.subs.length?`<h2>Coming up</h2>${S.subs.filter(s=>s.status!=="Cancelled").slice(0,3).map(s=>`<div class="line-card"><img src="${subImg(s)}" alt=""><div><strong>${esc(subName(s))}</strong><small>Status: ${s.status} · Next ship date: ${s.nextShip}</small></div><a class="btn small ghost" href="#subscriptions">Manage</a></div>`).join("")}`
      :`<div class="empty"><h3>No subscriptions yet</h3><p>Your first box is waiting — remember code JOY20 takes 20% off.</p><a class="btn" href="boxes.html">Browse boxes</a> <a class="btn ghost" href="quiz.html">Take the quiz</a></div>`}
      <h2>Recommended for you</h2><div class="grid">${[...BOXES].sort((a,b)=>b.rating-a.rating).slice(0,3).map(boxCard).join("")}</div>`},
    subscriptions(){if(!S.subs.length)return `<div class="empty"><h3>No subscriptions yet</h3><p>Subscribe to a box and it will appear here with skip, pause and cancel controls.</p><a class="btn" href="boxes.html">Browse boxes</a></div>`;
      return S.subs.map(s=>{const b=s.boxId?boxById(s.boxId):null;const plan=PLANS.find(p=>p.months===s.planMonths)||PLANS[0];
        return `<article class="sub-card"><img src="${subImg(s)}" alt="">
        <div class="sub-info"><h3>${esc(subName(s))}</h3>
        <p class="muted">${s.id} · ${plan.label} plan${b?` · ${money(perBox(b,plan))}/box`:""} · started ${s.started}</p>
        <p>Status: <span class="status ${s.status.toLowerCase()}">${s.status}</span> · Next ship date: <strong>${s.nextShip}</strong>${s.skipped?` · skipped ${s.skipped} box${s.skipped>1?"es":""}`:""}</p>
        ${(s.addons||[]).length?`<p class="muted">Add-ons: ${s.addons.map(id=>ADDONS.find(a=>a.id===id).name).join(", ")}</p>`:""}
        <div class="sub-actions">
        ${s.status==="Active"?`<button class="btn small ghost" data-act="skip" data-id="${s.id}">Skip next box</button>
          <button class="btn small ghost" data-act="pause" data-id="${s.id}">Pause</button>
          <button class="btn small danger" data-act="cancel" data-id="${s.id}">Cancel</button>`:""}
        ${s.status==="Paused"?`<button class="btn small" data-act="resume" data-id="${s.id}">Resume subscription</button>
          <button class="btn small danger" data-act="cancel" data-id="${s.id}">Cancel</button>`:""}
        ${s.status==="Cancelled"?`<button class="btn small" data-act="resume" data-id="${s.id}">Reactivate</button>`:""}
        ${b?`<a class="btn small ghost" href="box.html?id=${b.id}">View box</a>`:""}
        </div></div></article>`}).join("")},
    deliveries(){const rows=S.subs.filter(s=>s.status!=="Cancelled");
      if(!rows.length)return `<div class="empty"><h3>No deliveries scheduled</h3><p>Subscribe to a box and your delivery timeline will appear here.</p><a class="btn" href="boxes.html">Browse boxes</a></div>`;
      return `<h2>Delivery timeline</h2><ol class="timeline">${rows.flatMap(s=>[
        {t:"Order confirmed",d:s.started,s:subName(s),done:true},
        {t:"Packing in Portland",d:"20 December 2026",s:subName(s),done:false},
        {t:"Ships — tracking email sent",d:s.nextShip,s:subName(s),done:false},
        {t:"Estimated delivery",d:"27–30 December 2026",s:subName(s),done:false}])
        .map(r=>`<li class="${r.done?"done":""}"><span class="tl-dot"></span><div><strong>${r.t}</strong><small>${esc(r.s)} · ${r.d}</small></div></li>`).join("")}</ol>
        <p class="muted">Boxes ship on the 22nd of each month. Standard delivery takes 3–5 working days after shipping.</p>`},
    orders(){if(!S.orders.length)return `<div class="empty"><h3>No orders yet</h3><p>Completed checkouts will appear here with totals and status.</p><a class="btn" href="boxes.html">Browse boxes</a></div>`;
      return `<div class="table-scroll"><table class="cmp"><tr><th>Order</th><th>Date</th><th>Item</th><th>Total</th><th>Status</th></tr>
      ${S.orders.map(o=>`<tr><td>${o.id}</td><td>${o.date}</td><td>${esc(o.title)}</td><td>${money(o.total)}</td><td><span class="status active">${o.status}</span></td></tr>`).join("")}</table></div>`},
    wishlist(){if(!S.wishlist.length)return `<div class="empty"><h3>Your wishlist is empty</h3><p>Tap the heart on any box to save it here for later.</p><a class="btn" href="boxes.html">Browse boxes</a></div>`;
      return `<div class="grid">${S.wishlist.map(id=>boxCard(boxById(id))).join("")}</div>`},
    myboxes(){if(!S.customBoxes.length)return `<div class="empty"><h3>No custom boxes saved</h3><p>Design a box item by item and save it here to reorder in one click.</p><a class="btn" href="build.html">Build a box</a></div>`;
      return S.customBoxes.map((d,i)=>`<article class="sub-card"><img src="images/1050244.jpg" alt="">
        <div class="sub-info"><h3>${esc(d.name)}</h3>
        <p class="muted">Saved ${d.created} · ${Object.values(d.items).reduce((a,b)=>a+b,0)} items · ${money(d.total)}${d.monthly?" · monthly":""}</p>
        <p>${Object.entries(d.items).map(([id,q])=>BUILD_ITEMS.find(x=>x.id===id).name+" × "+q).join(", ")}</p>
        <div class="sub-actions"><button class="btn small" data-reorder="${i}">Send to checkout</button>
        <button class="btn small danger" data-delbox="${i}">Delete design</button></div></div></article>`).join("")},
    points(){return `<div class="stat-row"><div class="stat"><strong>${S.points}</strong><span>JoyPoints balance</span></div>
      <div class="stat"><strong>${money(Math.floor(S.points/100)*5)}</strong><span>available to redeem</span></div>
      <div class="stat"><strong>${100-(S.points%100)}</strong><span>points to next $5 reward</span></div></div>
      <h2>How JoyPoints work</h2><ul class="tick-list">
      <li>Earn 1 point for every $1 you spend, including gifts</li>
      <li>Redeem 100 points for $5 off at checkout</li>
      <li>250 welcome points when you join</li>
      <li>Points never expire while your account is active</li></ul>
      <a class="btn" href="boxes.html">Earn more points</a>`},
    settings(){return `<form id="setForm" novalidate>${errBox()}
      ${field("Full name",`<input id="setName" type="text" value="${esc(u.name)}">`)}
      ${field("Email",`<input type="email" value="${esc(S.user)}" disabled>`,"Email is your login and cannot be changed here.")}
      <label class="check"><input type="checkbox" id="setNews" ${u.newsletter?"checked":""}> Email me new box announcements and member offers</label>
      <label class="check"><input type="checkbox" id="setTheme" ${S.theme==="dark"?"checked":""}> Use dark theme</label>
      <button class="btn" type="submit">Save settings</button></form>
      <h2>Change password</h2><form id="pwForm" novalidate>
      ${field("Current password",`<input id="pwCur" type="password" autocomplete="current-password">`)}
      ${field("New password",`<input id="pwNew" type="password" autocomplete="new-password">`,"At least 8 characters.")}
      <button class="btn ghost" type="submit">Update password</button></form>
      <h2>Your data</h2><p class="muted">Your account, subscriptions and orders are stored in this browser. Clearing them removes everything on this device.</p>
      <button class="btn danger" id="wipeBtn">Delete my local data</button>`}
  };
  const show=tab=>{if(!views[tab])tab="overview";
    $$("[data-tab]").forEach(a=>a.classList.toggle("active",a.dataset.tab===tab));
    $("#dashBody").innerHTML=views[tab]();bindDash(tab)};
  const bindDash=tab=>{
    $$("[data-act]").forEach(b=>b.onclick=()=>{const s=S.subs.find(x=>x.id===b.dataset.id),act=b.dataset.act;
      if(act==="skip"){s.skipped=(s.skipped||0)+1;s.nextShip="22 January 2027";toast(subName(s)+" — next box skipped, now shipping 22 January 2027")}
      if(act==="pause"){s.status="Paused";toast(subName(s)+" paused. Resume anytime — no charges while paused")}
      if(act==="resume"){s.status="Active";s.nextShip="22 December 2026";toast(subName(s)+" is active again — next box ships 22 December 2026")}
      if(act==="cancel"){modal(`<h3>Cancel ${esc(subName(s))}?</h3><p>You will not be charged again. Prepaid boxes already paid for will still ship. You can reactivate anytime.</p>
        <button class="btn danger" id="confirmCancel">Yes, cancel subscription</button> <button class="btn ghost" onclick="document.querySelector('#modalWrap').remove()">Keep my box</button>`);
        $("#confirmCancel").onclick=()=>{s.status="Cancelled";save();closeModal();toast(subName(s)+" cancelled");show("subscriptions")};return}
      save();show("subscriptions")});
    $$("[data-reorder]").forEach(b=>b.onclick=()=>{S.checkout={kind:"custom",design:S.customBoxes[+b.dataset.reorder]};save();location.href="checkout.html"});
    $$("[data-delbox]").forEach(b=>b.onclick=()=>{const d=S.customBoxes.splice(+b.dataset.delbox,1)[0];save();toast("“"+d.name+"” deleted");show("myboxes")});
    if(tab==="settings"){
      $("#setForm").onsubmit=e=>{e.preventDefault();const name=$("#setName").value.trim();
        if(name.length<2)return showErr("Please enter your full name.");
        u.name=name;u.newsletter=$("#setNews").checked;
        S.theme=$("#setTheme").checked?"dark":"light";document.documentElement.dataset.theme=S.theme;save();
        toast("Settings saved");pageDashboard()};
      $("#pwForm").onsubmit=async e=>{e.preventDefault();
        if(await hashPw($("#pwCur").value,u.salt)!==u.hash)return showErr("Current password is incorrect.");
        const pw=$("#pwNew").value;if(pw.length<8)return showErr("New password needs at least 8 characters.");
        u.salt=Math.random().toString(36).slice(2,10);u.hash=await hashPw(pw,u.salt);save();toast("Password updated")};
      $("#wipeBtn").onclick=()=>{modal(`<h3>Delete your local data?</h3><p>This removes your account, subscriptions, orders and wishlist from this browser. This cannot be undone.</p>
        <button class="btn danger" id="confirmWipe">Delete everything</button> <button class="btn ghost" onclick="document.querySelector('#modalWrap').remove()">Keep my data</button>`);
        $("#confirmWipe").onclick=()=>{localStorage.removeItem(KEY);location.href="index.html"}};
    }
  };
  $$("[data-tab]").forEach(a=>a.onclick=e=>{e.preventDefault();history.replaceState(null,"","#"+a.dataset.tab);show(a.dataset.tab)});
  $("#logoutBtn").onclick=()=>{S.user=null;save();toast("Logged out — see you soon");location.href="index.html"};
  show((location.hash||"#overview").slice(1));renderCompareBar();
}

/* ---------- about / contact / faq ---------- */
function pageAbout(){
  shell("about.html",`<section class="wrap section"><div class="detail-grid">
    <div><p class="eyebrow">Since 2019 · Portland, Oregon</p><h1>We pack boxes we would love to receive.</h1>
    <p class="lead">BoxJoy started in a Portland garage with one snack box and 300 subscribers. Today 486,000 members across 14 countries open a BoxJoy box every month — and every box is still curated by a human who has tried every item inside.</p>
    <div class="stat-row"><div class="stat"><strong>486k</strong><span>active subscribers</span></div>
    <div class="stat"><strong>24</strong><span>curated boxes</span></div>
    <div class="stat"><strong>4.8★</strong><span>212,000+ reviews</span></div>
    <div class="stat"><strong>1.9M</strong><span>boxes shipped</span></div></div>
    <h2>How we curate</h2><p>Each category has a dedicated curator — a pastry chef for snacks, a barista for coffee, a vet nurse for pet boxes. They test hundreds of products a year; fewer than one in twenty makes it into a box. If we would not buy it at full price, it does not ship.</p>
    <h2>Our promises</h2><ul class="tick-list">
    <li>Contents value always printed on the box page — no inflated retail claims</li>
    <li>Skip, pause or cancel in two clicks, with no retention maze</li>
    <li>Carbon-neutral shipping and recyclable, plastic-free packing</li>
    <li>Damaged item? Reship or credit within 14 days, your choice</li></ul></div>
    <div><img class="side-img tall" src="images/7289708.jpg" alt="A BoxJoy packer preparing a subscription box">
    <img class="side-img" src="images/6169056.jpg" alt="BoxJoy parcels being loaded for delivery">
    <div class="notice"><strong>Visit the packing studio</strong><p>412 Alder Street, Portland, OR 97204. Open studio tours every first Saturday, 10am–2pm. Email hello@boxjoy.example to book a spot.</p></div></div>
  </div></section>`);
}
function pageContact(){
  shell("contact.html",`<section class="wrap section"><h1>Contact BoxJoy</h1>
  <p class="lead">Questions about a box, a gift, or a delivery? We reply within one working day.</p>
  <div class="gift-layout"><form id="ctForm" novalidate>${errBox()}
    <div class="form-2col">${field("Your name",`<input id="ctName" type="text" value="${S.user?esc(S.users[S.user].name):""}">`)}
    ${field("Email",`<input id="ctEmail" type="email" value="${S.user||""}">`)}</div>
    ${field("Topic",`<select id="ctTopic"><option>My subscription</option><option>Delivery question</option><option>Gift help</option><option>Damaged or missing item</option><option>Wholesale and partnerships</option><option>Something else</option></select>`)}
    ${field("Order number (if you have one)",`<input id="ctOrder" type="text">`)}
    ${field("Message",`<textarea id="ctMsg" rows="5"></textarea>`)}
    <button class="btn big full" type="submit">Send message</button></form>
  <aside><div class="notice"><strong>Customer care</strong>
    <p>Email: hello@boxjoy.example<br>Phone: +1 (503) 555-0147<br>Hours: Mon–Fri, 8am–6pm Pacific</p>
    <p>412 Alder Street, Portland, OR 97204</p></div>
    <img class="side-img" src="images/1050244.jpg" alt="A finished BoxJoy box ready for its recipient">
    <p class="muted">Need to skip or cancel? You can do it instantly from <a href="dashboard.html">your dashboard</a> — no need to contact us.</p></aside>
  </div></section>`);
  $("#ctForm").onsubmit=e=>{e.preventDefault();
    const name=$("#ctName").value.trim(),email=$("#ctEmail").value.trim(),msg=$("#ctMsg").value.trim();
    if(name.length<2)return showErr("Please enter your name.");
    if(!validEmail(email))return showErr("Please enter a valid email address.");
    if(msg.length<10)return showErr("Please write a little more so we can help (at least 10 characters).");
    const ref=uid("MSG");S.messages.push({ref,name,email,topic:$("#ctTopic").value,msg,date:todayPlus(0)});save();
    modal(`<div class="center"><div class="success-ico">✓</div><h3>Message sent</h3>
      <p>Thanks, ${esc(name.split(" ")[0])}. Your reference is <strong>${ref}</strong> — we will reply to ${esc(email)} within one working day.</p>
      <button class="btn" onclick="document.querySelector('#modalWrap').remove()">Done</button></div>`);
    e.target.reset()};
}
const FAQS=[
["When do boxes ship?","All boxes ship on the 22nd of the month. Order by the 20th to join that month's wave; orders after the 20th ship in the next wave. Standard delivery takes 3–5 working days, express 2–3."],
["How do I skip, pause or cancel?","Log in, open My Subscriptions in your dashboard, and choose Skip, Pause or Cancel. It takes two clicks and there is no phone call or retention maze. Prepaid boxes you have already paid for will still ship."],
["What do the plans mean?","Monthly plans charge per box and can be cancelled anytime. Prepaying 3, 6 or 12 months saves 10%, 15% or 20% per box. We email you before any prepaid plan renews — nothing charges without your OK."],
["How do gift subscriptions work?","Pick a box and a length (3, 6 or 12 boxes), add the recipient and a reveal date. We email them a reveal card, they choose their own address and preferences, and the gift ends after the last box — it never auto-renews and they are never charged."],
["Which promo codes can I use?","JOY20 takes 20% off your first order, FIRSTBOX takes $10 off, and GIFT15 takes 15% off gift subscriptions. One code per order; JoyPoints can be combined with a code."],
["How do JoyPoints work?","Earn 1 point per $1 spent, including gifts. Redeem 100 points for $5 off at checkout. New members start with 250 points, and points never expire while your account is active."],
["What if an item arrives damaged?","Tell us within 14 days via the contact page or your dashboard. We will reship the item or credit your account — your choice, no return shipping needed."],
["Can I change my box or preferences?","Yes. Wishlist and compare boxes anytime, and for profile-matched boxes (beauty, coffee grind, dog size) you can update preferences from your dashboard before the 20th of each month."],
["Do you ship internationally?","We ship to the United States, Canada, the United Kingdom, Australia and 10 more countries. Shipping is free on orders over $40; otherwise standard shipping is $4.95."],
["Is my payment information stored?","Card details are checked in your browser at checkout and are never stored on this site. Your account password is kept only as a secure hash in your own browser."]];
function pageFaq(){
  shell("faq.html",`<section class="wrap section narrow"><h1>Frequently asked questions</h1>
  <p class="lead">Shipping, plans, gifts, promo codes and JoyPoints — answered.</p>
  <input type="search" id="faqSearch" aria-label="Search questions" class="faq-search">
  <div id="faqList">${FAQS.map(([q,a])=>`<details class="faq-item"><summary>${q}</summary><p>${a}</p></details>`).join("")}</div>
  <p class="muted" id="faqNone" hidden>No questions match that search. <a href="contact.html">Ask us directly</a> — we reply within one working day.</p>
  <div class="notice"><strong>Still stuck?</strong><p>Email hello@boxjoy.example or call +1 (503) 555-0147, Mon–Fri 8am–6pm Pacific.</p>
  <a class="btn" href="contact.html">Contact us</a></div></section>`);
  $("#faqSearch").addEventListener("input",e=>{const s=e.target.value.trim().toLowerCase();let shown=0;
    $$("#faqList .faq-item").forEach(d=>{const hit=!s||d.textContent.toLowerCase().includes(s);d.hidden=!hit;if(hit)shown++});
    $("#faqNone").hidden=shown>0});
}

/* ---------- router ---------- */
const PAGES={index:pageIndex,boxes:pageBoxes,box:pageBox,quiz:pageQuiz,build:pageBuild,gift:pageGift,
  checkout:pageCheckout,login:pageLogin,signup:pageSignup,forgot:pageForgot,dashboard:pageDashboard,
  about:pageAbout,contact:pageContact,faq:pageFaq};
document.addEventListener("DOMContentLoaded",()=>{(PAGES[document.body.dataset.page]||pageIndex)()});
