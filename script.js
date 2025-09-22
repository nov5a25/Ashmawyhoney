// Toggle mobile navigation (hamburger)
(function(){
  const btn = document.querySelector('.hamburger');
  const nav = document.getElementById('main-navigation');
  if(!btn || !nav) return;

  function openNav(){
    btn.classList.add('open');
    nav.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
  }
  function closeNav(){
    btn.classList.remove('open');
    nav.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  }

  btn.addEventListener('click', function(e){
    if(nav.classList.contains('open')) closeNav(); else openNav();
  });

  // Close when clicking outside
  document.addEventListener('click', function(e){
    if(!nav.classList.contains('open')) return;
    if(e.target === btn || btn.contains(e.target)) return;
    if(nav.contains(e.target)) return;
    closeNav();
  });

  // Close on Escape
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape') closeNav();
  });

  // Close when a nav link is clicked
  nav.addEventListener('click', function(e){
    if(e.target.tagName.toLowerCase() === 'a') closeNav();
  });
})();
