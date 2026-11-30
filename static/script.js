// Smooth anchor navigation (skip plain '#' and invalid targets).
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (event) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({behavior: 'smooth'});
  });
});

// Highlight the nav link matching the visible section; Research adds a fourth link.
const navLinks = document.querySelectorAll('.navbar .nav-link');
function updateActiveNav() {
  let activeId = null;
  ['about','research','experience','projects'].forEach(id => {
    const section = document.getElementById(id);
    if (section && section.getBoundingClientRect().top <= 140) activeId = id;
  });
  navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#' + activeId));
}
window.addEventListener('scroll', updateActiveNav, {passive:true});
updateActiveNav();

// ORIGINAL ABOUT ME POPUP COPY.
const factDetails = {
  education: `
    <h4>Education</h4>
    <p>I am currently a senior studying computer science &amp; mathematics at Barnard College, Columbia University. I transferred from Diablo Valley College in the Bay Area! I was also dual enrolled at Cornell University.</p>
  `,
  skills: `
    <h4>Skills</h4>
    <ul><li>UI/UX Design</li><li>Figma</li><li>Research</li><li>Product Managment</li><li>Languages: Python, C/C++, JavaScript, HTML/CSS, SQL</li></ul>
  `,
  interests: `
    <h4>Interests</h4>
    <p>I am passionate about using tech — especially AI — to improve other fields. I've worked at startups and published <a href="https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4989842" style="text-decoration:none"><strong style="color:var(--accent-color)">research</strong></a> on how we can continue to develop current practices.</p>
    <p>I also love connecting with transfer students and joining student clubs!</p>
  `
};
const popupOverlay = document.getElementById('popup-overlay');
const popupText = document.getElementById('popup-text');
const popupClose = document.getElementById('popup-close');
function showCustomPopup(htmlContent) {
  popupText.innerHTML = htmlContent;
  popupOverlay.classList.add('show');
  popupOverlay.setAttribute('aria-hidden','false');
  popupClose.focus();
}
function closeCustomPopup() {
  popupOverlay.classList.remove('show');
  popupOverlay.setAttribute('aria-hidden','true');
}
document.querySelectorAll('.fun-fact').forEach(factEl => {
  const open = () => showCustomPopup(factDetails[factEl.getAttribute('data-fact')] || '<p>No info available.</p>');
  factEl.addEventListener('click', open);
  factEl.addEventListener('keydown', event => {if(event.key==='Enter'||event.key===' ') {event.preventDefault();open();}});
});
popupClose.addEventListener('click',closeCustomPopup);
popupOverlay.addEventListener('click',event => {if(event.target===popupOverlay)closeCustomPopup();});
document.addEventListener('keydown',event => {if(event.key==='Escape')closeCustomPopup();});

// Original clickable photo deck behavior.
const frontPhoto = document.querySelector('.front-photo');
const behindPhoto = document.querySelector('.behind-photo');
if(frontPhoto && behindPhoto) {
  behindPhoto.addEventListener('click',()=>{
    behindPhoto.style.zIndex = '3';
    behindPhoto.style.transform = 'translate(0, 0)';
    frontPhoto.style.zIndex = '2';
    frontPhoto.style.transform = 'translate(20px, 20px)';
  });
}
const navbarBrand = document.querySelector('.navbar-brand');
if(navbarBrand)navbarBrand.addEventListener('click',function(){this.style.color='';});
