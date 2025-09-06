let points = parseInt(localStorage.getItem('points')) || 500;

const skins = [
  {id:1,name:'Скин 1',description:'Красивый скин',cost:100},
  {id:2,name:'Скин 2',description:'Редкий скин',cost:250},
  {id:3,name:'Скин 3',description:'Эпический скин',cost:500}
];

function showTab(tab){
  document.querySelectorAll('.tab').forEach(t=>t.style.display='none');
  document.getElementById(tab).style.display='block';
}

function login(){
  alert('Вы вошли условно! Баллы сохраняются локально.');
  updateSkins();
}

function updateSkins(){
  const container = document.getElementById('skins-list');
  container.innerHTML = '';
  skins.forEach(s=>{
    const div = document.createElement('div');
    div.className='skin';
    div.innerHTML=`<h3>${s.name}</h3><p>${s.description}</p>
      <button onclick="redeem(${s.id})">Выдать за ${s.cost} баллов</button>`;
    container.appendChild(div);
  });
  document.getElementById('points').innerText=`Баллы: ${points}`;
}

function redeem(id){
  const skin = skins.find(s=>s.id===id);
  if(points >= skin.cost){
    points -= skin.cost;
    localStorage.setItem('points', points);
    alert(`Выдано! Осталось баллов: ${points}`);
    updateSkins();
  } else {
    alert('Недостаточно баллов');
  }
}

window.onload = () => updateSkins();
