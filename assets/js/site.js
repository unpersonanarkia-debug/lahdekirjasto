(function(){
  var h=document.querySelector('.site-header'),b=document.querySelector('.menu-btn');
  if(b&&h)b.addEventListener('click',function(){h.classList.toggle('open')});
  // kuukauden lukukokemus: valitaan data/books.json:n featured_from-päivän mukaan
  var f=document.getElementById('featured');
  if(f){fetch('/data/books.json').then(function(r){return r.json()}).then(function(d){
    var today=new Date().toISOString().slice(0,10),cur=null;
    d.books.forEach(function(k){if(k.featured_from&&k.featured_from<=today&&(!cur||k.featured_from>cur.featured_from))cur=k});
    if(!cur)return;
    f.querySelector('[data-f=img]').src=cur.cover;f.querySelector('[data-f=title]').textContent=cur.title;
    f.querySelector('[data-f=blurb]').textContent=cur.blurb;f.querySelector('[data-f=link]').href=cur.url;
  }).catch(function(){});}
})();
