const recipes=[
{id:1,name:'Tomato & basil pasta',emoji:'🍝',cost:1.65,diet:'vegetarian',time:20,ingredients:['Pasta','Tinned tomatoes','Onion','Garlic','Basil']},
{id:2,name:'Chickpea curry & rice',emoji:'🍛',cost:2.10,diet:'vegan',time:25,ingredients:['Chickpeas','Rice','Curry paste','Coconut milk','Spinach']},
{id:3,name:'Chicken & veg stir-fry',emoji:'🥘',cost:2.85,diet:'',time:20,ingredients:['Chicken','Noodles','Mixed vegetables','Soy sauce']},
{id:4,name:'Jacket potato & beans',emoji:'🥔',cost:1.40,diet:'vegan',time:15,ingredients:['Potatoes','Baked beans','Spring onion']},
{id:5,name:'Veggie quesadillas',emoji:'🌮',cost:2.35,diet:'vegetarian',time:20,ingredients:['Tortilla wraps','Cheese','Peppers','Sweetcorn','Tomato salsa']},
{id:6,name:'Lentil tomato soup',emoji:'🍲',cost:1.25,diet:'vegan',time:30,ingredients:['Red lentils','Tinned tomatoes','Carrot','Vegetable stock','Onion']}
];
let plan=JSON.parse(localStorage.getItem('mm-plan')||'[]'),checked=JSON.parse(localStorage.getItem('mm-checked')||'[]');
const $=id=>document.getElementById(id),fmt=n=>'£'+n.toFixed(2);
function renderRecipes(){let q=$('search').value.toLowerCase(),c=+$('cost').value,d=$('diet').value;let list=recipes.filter(r=>(r.name+' '+r.ingredients.join(' ')).toLowerCase().includes(q)&&r.cost<=c&&(d==='all'||r.diet===d));$('recipeGrid').innerHTML=list.length?list.map(r=>`<article class="recipe"><div class="image">${r.emoji}</div><div class="body"><h3>${r.name}</h3><p class="muted">${r.time} minutes · ${r.diet||'Flexible'} · Student friendly</p><p class="price">${fmt(r.cost)} per portion</p><button class="button" data-add="${r.id}">Add to meal plan</button></div></article>`).join(''):'<p class="empty">No recipes found. Try changing your search or filters.</p>';document.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{plan.push({key:Date.now()+Math.random(),id:+b.dataset.add});save()})}
function renderPlan(){let total=plan.reduce((s,p)=>s+recipes.find(r=>r.id===p.id).cost,0);$('planTotal').textContent=fmt(total);$('planList').innerHTML=plan.length?plan.map((p,i)=>{let r=recipes.find(x=>x.id===p.id);return `<div class="plan-item"><span><b>${r.name}</b><br><small class="muted">${fmt(r.cost)} per portion</small></span><button data-remove="${i}">Remove</button></div>`}).join(''):'<p class="empty">Your plan is empty. Add a recipe from Browse Recipes to get started.</p>';document.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{plan.splice(+b.dataset.remove,1);save()})}
function renderShopping(){let ingredients=[...new Set(plan.flatMap(p=>recipes.find(r=>r.id===p.id).ingredients))];$('shoppingList').innerHTML=ingredients.length?ingredients.map(i=>`<label><input type="checkbox" data-check="${i}" ${checked.includes(i)?'checked':''}>${i}</label>`).join(''):'<p class="empty">Add recipes to your weekly plan to build your shopping list.</p>';document.querySelectorAll('[data-check]').forEach(c=>c.onchange=()=>{let v=c.dataset.check;checked=c.checked?[...checked,v]:checked.filter(x=>x!==v);localStorage.setItem('mm-checked',JSON.stringify(checked))})}
function save(){localStorage.setItem('mm-plan',JSON.stringify(plan));renderPlan();renderShopping()}
['search','cost','diet'].forEach(id=>$(id).addEventListener(id==='search'?'input':'change',renderRecipes));
$('clearChecked').onclick=()=>{checked=[];localStorage.setItem('mm-checked','[]');renderShopping()};
$('save').onclick=()=>{localStorage.setItem('mm-name',$('name').value);localStorage.setItem('mm-budget',$('budget').value);localStorage.setItem('mm-pref',$('preference').value);$('saved').textContent='Your preferences have been saved on this device.'};
$('menuButton').onclick=()=> $('nav').classList.toggle('open');
renderRecipes();renderPlan();renderShopping();
