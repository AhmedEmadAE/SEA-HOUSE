const meals = [
 {id:1,name:"سمك دنيس مشوي",category:"fish",categoryName:"الأسماك",price:280,unit:"للطبق",tag:"اختيار مميز",desc:"سمك دنيس طازج متبل بتتبيلة SEA HOUSE الخاصة ومشوي بعناية ليحتفظ بطعمه وقوامه.",image:"https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=85"},
 {id:2,name:"سمك بلطي مقلي",category:"fish",categoryName:"الأسماك",price:140,unit:"للطبق",tag:"الأكثر طلباً",desc:"سمك بلطي مقرمش من الخارج وطري من الداخل، يقدم ساخناً مع الليمون.",image:"https://images.unsplash.com/photo-1510130387422-82bed34b37e9?auto=format&fit=crop&w=900&q=85"},
 {id:3,name:"فيليه سمك",category:"fish",categoryName:"الأسماك",price:190,unit:"للطبق",tag:"",desc:"قطع فيليه طرية متبلة بالأعشاب والبهارات، اختيار رائع لمحبي الطعم الخفيف.",image:"https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?auto=format&fit=crop&w=900&q=85"},
 {id:4,name:"جمبري جامبو مشوي",category:"shrimp",categoryName:"الجمبري",price:390,unit:"للطبق",tag:"مميز",desc:"حبات جمبري جامبو متبلة بالثوم والليمون ومشوية حتى تصل للطعم المثالي.",image:"https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=900&q=85"},
 {id:5,name:"جمبري مقلي",category:"shrimp",categoryName:"الجمبري",price:320,unit:"للطبق",tag:"",desc:"جمبري مقرمش بتغطية ذهبية خفيفة، يقدم مع صوص المطعم.",image:"https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=85"},
 {id:6,name:"طاجن جمبري",category:"shrimp",categoryName:"الجمبري",price:260,unit:"للطاجن",tag:"",desc:"جمبري بصوص غني مع الخضروات والبهارات، مخبوز في الفرن ويقدم ساخناً.",image:"https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?auto=format&fit=crop&w=900&q=85"},
 {id:7,name:"طاجن سي فود",category:"seafood",categoryName:"مأكولات بحرية",price:350,unit:"للطاجن",tag:"الأكثر طلباً",desc:"تشكيلة من خيرات البحر في طاجن ساخن بصوص مميز ولمسة من الأعشاب.",image:"https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=85"},
 {id:8,name:"ميكس سي فود",category:"seafood",categoryName:"مأكولات بحرية",price:420,unit:"للطبق",tag:"طبق مميز",desc:"مزيج شهي من الجمبري والسبيط وقطع السمك، مناسب لمحبي التنوع.",image:"https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=900&q=85"},
 {id:9,name:"كاليماري مقلي",category:"seafood",categoryName:"مأكولات بحرية",price:230,unit:"للطبق",tag:"",desc:"حلقات كاليماري خفيفة ومقرمشة تقدم مع الليمون والصوص.",image:"https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=900&q=85"},
 {id:10,name:"شوربة سي فود",category:"soup",categoryName:"الشوربة",price:110,unit:"للطبق",tag:"دافئة ولذيذة",desc:"شوربة كريمية غنية بالمأكولات البحرية ونكهة البحر المميزة.",image:"https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=85"},
 {id:11,name:"أرز صيادية",category:"sides",categoryName:"الأطباق الجانبية",price:45,unit:"للطبق",tag:"",desc:"أرز صيادية متبل بتوابل متوازنة، الاختيار المثالي بجانب السمك.",image:"https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=85"},
 {id:12,name:"طحينة وسلطة",category:"sides",categoryName:"الأطباق الجانبية",price:35,unit:"للطبق",tag:"",desc:"سلطة طازجة وطحينة بطعم غني لإكمال وجبتك البحرية.",image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85"}
];

const grid = document.getElementById("menuGrid");
const searchInput = document.getElementById("searchInput");
const filters = document.getElementById("categoryFilters");
const count = document.getElementById("resultsCount");
const emptyState = document.getElementById("emptyState");
let activeCategory = "all";

function renderMeals(){
  const term = searchInput.value.trim().toLowerCase();
  const filtered = meals.filter(meal => {
    const matchesCategory = activeCategory === "all" || meal.category === activeCategory;
    const matchesSearch = meal.name.toLowerCase().includes(term) || meal.categoryName.toLowerCase().includes(term) || meal.desc.toLowerCase().includes(term);
    return matchesCategory && matchesSearch;
  });
  count.textContent = `${filtered.length} صنف`;
  emptyState.classList.toggle("d-none", filtered.length !== 0);
  grid.innerHTML = filtered.map(meal => `
    <div class="col-6 col-lg-4">
      <article class="menu-card">
        <div class="menu-img-wrap">
          <img class="menu-img" src="${meal.image}" alt="${meal.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=80'">
          ${meal.tag ? `<span class="meal-tag">${meal.tag}</span>` : ""}
        </div>
        <div class="menu-card-body">
          <h3>${meal.name}</h3>
          <p>${meal.desc}</p>
          <div class="card-bottom">
            <div class="price">${meal.price} <small>ج.م / ${meal.unit}</small></div>
            <button class="details-btn" data-meal-id="${meal.id}">التفاصيل <i class="bi bi-arrow-left"></i></button>
          </div>
        </div>
      </article>
    </div>`).join("");
}

filters.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  filters.querySelectorAll(".category-btn").forEach(btn => btn.classList.toggle("active", btn === button));
  renderMeals();
});
searchInput.addEventListener("input", renderMeals);

grid.addEventListener("click", event => {
  const button = event.target.closest("[data-meal-id]");
  if (!button) return;
  const meal = meals.find(item => item.id === Number(button.dataset.mealId));
  if (!meal) return;
  document.getElementById("modalImage").src = meal.image;
  document.getElementById("modalImage").alt = meal.name;
  document.getElementById("modalTitle").textContent = meal.name;
  document.getElementById("modalDescription").textContent = meal.desc;
  document.getElementById("modalPrice").textContent = `${meal.price} جنيه مصري / ${meal.unit}`;
  bootstrap.Modal.getOrCreateInstance(document.getElementById("mealModal")).show();
});

document.getElementById("year").textContent = new Date().getFullYear();
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => backToTop.classList.toggle("show", window.scrollY > 450));
backToTop.addEventListener("click", () => window.scrollTo({top:0,behavior:"smooth"}));
renderMeals();
