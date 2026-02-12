document.addEventListener('DOMContentLoaded', () => {
  const questions=[
"Do you feel safe being yourself with me?",
"Do you know I care even when I’m quiet?",
"Do you feel appreciated by me?",
"Do you feel heard when you speak?",
"Do you know I don’t expect perfection?",
"Do you feel calm when you think of us?",
"Do you trust my intentions?",
"Do you feel respected by my love?",
"Do you know I choose you daily?",
"Do you feel supported by me?",
"Do you know your feelings matter?",
"Do you feel comfortable taking space?",
"Do you believe we’re growing together?",
"Do you know I’m learning for you?",
"Do you feel valued just as you are?",
"Do you trust we can talk through things?",
"Do you know I’m here for the long run?",
"Do you feel secure with my heart?",
"Do you feel loved in quiet moments?",
"Would you like to keep building this with me?"
];

  const images=[
"https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
"https://images.unsplash.com/photo-1501785888041-af3ef285b470",
"https://images.unsplash.com/photo-1469474968028-56623f02e42e"
];

  const galleryImages=Array.from({length:20},(_,i)=>`https://source.unsplash.com/600x600/?forest,sky,light,${i}`);

  const container=document.getElementById("cards");
  const celebration=document.getElementById('celebration');
  const music=document.getElementById('music');
  let musicStarted=false;

  function buildCards(){
    container.innerHTML = '';

    questions.forEach((q,i)=>{
      const card = document.createElement('div');
      card.className = `card ${i===0? 'active' : ''}`;
      card.id = `card${i}`;
      card.style.backgroundImage = `url('${images[i%images.length]}')`;
      card.innerHTML = `
        <div class="card-content">
          ${i===0? '<p style="font-style:italic">Lilian, this is from my heart. — Elvis</p>' : ''}
          <h2>${q}</h2>
          <div class="buttons">
            <button onclick="nextCard(${i})">Yes</button>
            <button onclick="nextCard(${i})">No</button>
          </div>
        </div>`;
      container.appendChild(card);
    });

    // proposal
    container.insertAdjacentHTML('beforeend', `
<div class="card" id="proposal" style="background-image:url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee')">
 <div class="card-content">
  <h1>I don’t want perfection.</h1>
  <p>I want honesty, patience, and you, Lilian.<br><br>— Elvis</p>
  <button onclick="finalCard()">Continue</button>
 </div>
</div>`);

    // final
    container.insertAdjacentHTML('beforeend', `
<div class="card" id="final" style="background-image:url('https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05')">
 <div class="card-content">
  <h1>Lilian Mbithe,</h1>
  <h2>Would you like to build a life with me? 💍</h2>
  <p>No pressure. No rush.<br>Just love — from Elvis Sankale.</p>
  <button onclick="celebrateYes()">Yes ❤️</button>
 </div>
</div>`);

    // gallery
    container.insertAdjacentHTML('beforeend', `
<div class="card" id="gallery">
 <div class="card-content">
  <h1>Elvis & Lilian</h1>
  <p>Moments we keep choosing.</p>
  <div class="gallery-grid">
   ${galleryImages.map(i=>`<img src="${i}" loading="lazy">`).join("")}
  </div>
  <button onclick="showSolution()">One last thing</button>
 </div>
</div>`);

    // solution
    container.insertAdjacentHTML('beforeend', `
<div class="card" id="solution" style="background-image:url('https://images.unsplash.com/photo-1500534314209-a25ddb2bd429')">
 <div class="card-content">
  <h1>Lilian, one last thing.</h1>
  <p>I'm truly sorry for being distant and sometimes difficult these past few days. I know I've hurt you, and that breaks my heart more than anything.</p>
  <p style="font-style:italic">The truth is, it’s often my thoughts that lead me to act the way I do. I find myself overthinking and spiraling into insecurities, and I want to do better for you and for us.</p>
  <div class="buttons">
    <button onclick="goGallery()">Back</button>
  </div>
 </div>
</div>`);
  }

  function showCardById(id){
    document.querySelectorAll('.card').forEach(c=>c.classList.remove('active'));
    const el=document.getElementById(id);
    if(el) el.classList.add('active');
  }

  window.nextCard = function(i){
    if(!musicStarted){ startMusic(); }
    const currentId = `card${i}`;
    let nextId;
    if(i < questions.length - 1) nextId = `card${i+1}`;
    else nextId = 'proposal';
    showCardById(nextId);
  }

  window.finalCard = function(){
    showCardById('final');
  }

  window.goGallery = function(){
    showCardById('gallery');
  }

  window.showSolution = function(){
    showCardById('solution');
  }

  window.celebrateYes = function(){
    if(!musicStarted) startMusic();
    createConfetti(80);
    const msg = document.createElement('div');
    msg.id = 'celebration-message';
    msg.textContent = 'Yes! ❤️';
    document.body.appendChild(msg);
    setTimeout(()=>{ msg.remove(); }, 5000);
  }

  function startMusic(){
    musicStarted = true;
    const p = music.play();
    if(p && p.catch) p.catch(()=>{});
  }

  function createConfetti(n){
    for(let i=0;i<n;i++){
      const c = document.createElement('div');
      c.className = 'confetti';
      c.style.left = Math.random()*100 + '%';
      c.style.background = `hsl(${Math.floor(Math.random()*360)}deg 70% 60%)`;
      c.style.transform = `rotate(${Math.random()*360}deg)`;
      c.style.animationDuration = 3 + Math.random()*2 + 's';
      c.style.top = '-10vh';
      celebration.appendChild(c);
      setTimeout(()=>{ c.remove(); }, 4500 + Math.random()*2000);
    }
  }

  buildCards();

});
