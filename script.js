const data = [
 {id:'snacks', title:'Закуски', img:'assets/3aaa0733-d4c5-4411-8e08-c52efc9e9a29.png', items:[['Сырное ассорти','200/50 гр.',600],['Колбасная гастрономия','200/50 гр.',700],['Овощная нарезка','300 гр.',400],['Сало под-водочку','120 гр.',100],['Бабушкин погребок','350 гр.',450],['Сельдь с картофелем и гренками','100/100 гр.',450],['Рулетики с ветчиной','4/150 гр.',350],['Лимон','50 гр.',150]]},
 {id:'drinks', title:'Напитки', img:'assets/905e9d92-4f08-4215-af6b-eb4a1c52292a.png', items:[['Эспрессо','30 мл',150],['Американо','150 мл',150],['Капучино','200 мл',200],['Латте','200 мл',200],['Чай чёрный / зелёный','500 мл',200],['Чай фруктовый / травяной','500 мл',250],['Вода негазированная','500 мл',120],['Лимонад в ассортименте','500 мл',180],['Морс ягодный','300 мл',150],['Молочный коктейль','300 мл',200],['Пиво светлое разливное','500 мл',250],['Безалкогольное пиво','330 мл',200]]},
 {id:'dumplings', title:'Пельмени, вареники и гарниры', img:'assets/f81c3470-5e26-4f73-8357-94d88fd511c7.png', items:[['Пельмени с индейкой','200/20 гр.',400],['Вареники с вишней','200/20 гр.',500],['Картофель фри','150 гр.',250],['Картофель пюре','200 гр.',200],['Рис паровой','200 гр.',200],['Соус в ассортименте','30 гр.',60]]},
 {id:'grill', title:'Блюда на гриле', img:'assets/78a10795-1840-401b-9ca8-d1b24b0388eb.png', items:[['Шашлык из куриного филе + лук и соус','100/50 гр.',350],['Шашлык из свиной шеи + лук и соус','100/50 гр.',400],['Овощи печеные на гриле','180 гр.',450]]},
 {id:'hot', title:'Горячие блюда', img:'assets/16e7d0af-6ac5-41dc-9f44-cf838a7d377c.png', items:[['Фиш энд Чипс','230 гр.',550],['Пеленгас запечённый с овощами','200 гр.',400],['Калкан жареный','за 100 гр.',200],['Журавка запечённая с баклажаном','110/125 гр.',750],['Эсколар в зелёной панировке','160/125 гр.',1200],['Сковородка с курицей','200 гр.',450],['Сковородка со свининой','200 гр.',450],['Куриные крылья в соусе унаги','130 гр.',350],['Куриное филе запечённое','270 гр.',400],['Свиная отбивная с ананасом и сыром','270 гр.',550]]},
 {id:'pizza', title:'Пицца', img:'assets/e0485a15-f233-4a7e-b987-3950fccd484b.png', items:[['Четыре сыра','35 см.',1200],['Гавайская','35 см.',1000],['Маргарита','35 см.',900],['Четыре мяса','35 см.',1350],['Креветочная','35 см.',1500],['Жульен','35 см.',1200]]},
 {id:'pasta', title:'Паста', img:'assets/9e4dbe1b-99f0-4b15-8efe-37d66d3691ee.png', items:[['Карбонара','330 гр.',550],['Фетучини с креветкой','300 гр.',800],['Спагетти Болоньезе','370 гр.',800]]},
 {id:'soups', title:'Супы', img:'assets/bd95f164-b428-44e4-9839-07bed20cc1cf.png', items:[['Борщ Таврический','300/90 гр.',450],['Солянка мясная сборная','300 гр.',500],['Уха Азовская','300 гр.',400],['Лапша куриная','300 гр.',350],['Крем сырный','300 гр.',600],['Крем грибной','300 гр.',400]]},
 {id:'salads', title:'Салаты', img:'assets/925866a9-f1b2-4fd8-abc4-7d51debde820.png', items:[['Тайский со свиной вырезкой','250 гр.',400],['Языковый с хреном','220 гр.',600],['Цезарь с курицей','250 гр.',550],['Цезарь с креветкой','250 гр.',750],['Греческий','250 гр.',450],['Хрустящий баклажан с сыром Фета','250 гр.',600]]}
];
const popularNames = ['Цезарь с курицей','Шашлык из куриного филе + лук и соус','Спагетти Болоньезе','Гавайская','Борщ Таврический','Лимонад в ассортименте'];
const cart = [];
function imgFor(name){ const cat=data.find(c=>c.items.some(i=>i[0]===name)); return cat?.img || data[0].img; }
function add(name, price){ cart.push({name, price}); renderCart(); }
function renderCart(){
 document.getElementById('cartCount').textContent=cart.length;
 document.getElementById('cartTotal').textContent=cart.reduce((s,i)=>s+i.price,0)+' ₽';
 document.getElementById('cartItems').innerHTML=cart.length?cart.map((i,n)=>`<div class="cart-item"><span>${i.name}</span><b>${i.price} ₽</b></div>`).join(''):'Корзина пуста';
}
function render(){
 const all=data.flatMap(c=>c.items.map(i=>({...{name:i[0], weight:i[1], price:i[2]}, cat:c.title, img:c.img})));
 document.getElementById('popular').innerHTML=popularNames.map(n=>all.find(x=>x.name.includes(n)||n.includes(x.name))).filter(Boolean).map(d=>`<article class="card"><img src="${d.img}" alt="${d.name}"><div class="card-body"><h3>${d.name}</h3><div class="price-row"><span>${d.weight}</span><span>${d.price} ₽</span><button class="add" onclick="add('${d.name.replaceAll("'","\\'")}',${d.price})">+</button></div></div></article>`).join('');
 document.getElementById('menuBlocks').innerHTML=data.map(c=>`<section class="menu-category" id="${c.id}"><h3>${c.title}</h3>${c.items.map(i=>`<div class="dish"><strong>${i[0]}</strong><span>${i[1]}</span><b>${i[2]} ₽</b><button class="add" onclick="add('${i[0].replaceAll("'","\\'")}',${i[2]})">В заказ</button></div>`).join('')}</section>`).join('');
}
document.getElementById('cartToggle').onclick=()=>document.getElementById('cart').classList.toggle('open');
render();
