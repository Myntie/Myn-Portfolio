const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});
document.querySelectorAll('.nav-link').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');}));
const revealObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target);}});},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));
const filters=document.querySelectorAll('.filter');
const cards=document.querySelectorAll('.project-card');
filters.forEach(btn=>btn.addEventListener('click',()=>{filters.forEach(item=>item.classList.remove('active'));btn.classList.add('active');const filter=btn.dataset.filter;cards.forEach(card=>{card.classList.toggle('is-hidden',filter!=='all'&&card.dataset.category!==filter);});}));

// Each project card opens its own case-study gallery.
// Add your real project images in the matching images/<folder>/ directory.
const projectData={
  "01":{folder:"packaging",images:["01-cover.jpg","02-overview.jpg","03-detail.jpg"],alts:["Ảnh bìa Packaging","Tổng quan thiết kế Packaging","Chi tiết thiết kế Packaging"]},
  "02":{folder:"campaign",images:["01-cover.jpg","02-key-visual.jpg","03-applications.jpg"],alts:["Ảnh bìa Campaign","Key visual Campaign","Ứng dụng Campaign"]},
  "03":{folder:"poster-social",images:["01-cover.jpg","02-poster.jpg","03-social-posts.jpg"],alts:["Ảnh bìa Poster và Social Post","Poster","Các bài đăng mạng xã hội"]},
  "04":{folder:"tvc-ads",images:["01-cover.jpg","02-storyboard.jpg","03-frames.jpg"],alts:["Ảnh bìa TVC và Ads","Storyboard","Các khung hình TVC"]},
  "05":{folder:"calendar",images:["01-cover.jpg","02-illustrations.jpg","03-layout.jpg"],alts:["Ảnh bìa Calendar","Minh họa lịch","Bố cục lịch"]},
  "06":{folder:"branding",images:["01-cover.jpg","02-logo-system.jpg","03-applications.jpg"],alts:["Ảnh bìa Branding","Hệ thống logo","Ứng dụng nhận diện"]},
  "07":{folder:"ux-ui",images:["01-cover.jpg","02-wireframes.jpg","03-screens.jpg"],alts:["Ảnh bìa UX UI","Wireframe","Các màn hình giao diện"]},
  "08":{folder:"artbook",images:["01-cover.jpg","02-spreads.jpg","03-details.jpg"],alts:["Ảnh bìa Artbook","Các trang mở của Artbook","Chi tiết Artbook"]}
};
const modal=document.querySelector('.modal');
const modalTitle=document.querySelector('#modal-title');
const modalDesc=document.querySelector('.modal-description');
const modalNumber=document.querySelector('.modal-number');
const gallery=document.querySelector('#project-gallery');

function closeModal(){
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden','true');
  document.body.style.overflow='';
}
function addGalleryImage(src,alt,index){
  const figure=document.createElement('figure');
  figure.className='gallery-item'+(index===0?' gallery-featured':'');
  const img=document.createElement('img');
  img.src=src;
  img.alt=alt;
  img.loading=index===0?'eager':'lazy';
  img.addEventListener('error',()=>{
    figure.classList.add('image-missing');
    figure.innerHTML='<div class="missing-image-icon">＋</div><p>Thêm ảnh dự án tại</p><code>'+src+'</code>';
  },{once:true});
  figure.appendChild(img);
  gallery.appendChild(figure);
}
document.querySelectorAll('.project-card').forEach(card=>{
  card.querySelector('.project-open').addEventListener('click',()=>{
    const number=card.dataset.number;
    const data=projectData[number];
    modalTitle.textContent=card.dataset.title;
    modalDesc.textContent=card.dataset.desc;
    modalNumber.textContent='PROJECT / '+number;
    gallery.innerHTML='';
    data.images.forEach((file,index)=>addGalleryImage('images/'+data.folder+'/'+file,data.alts[index],index));
    modal.classList.add('open');
    modal.setAttribute('aria-hidden','false');
    document.body.style.overflow='hidden';
    document.querySelector('.modal-close').focus();
  });
});
document.querySelector('.modal-close').addEventListener('click',closeModal);
document.querySelector('.modal-done').addEventListener('click',closeModal);
document.querySelector('.modal-backdrop').addEventListener('click',closeModal);
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();});
const sections=[...document.querySelectorAll('main section[id]')];
const navLinks=[...document.querySelectorAll('.nav-link')];
const activeObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){navLinks.forEach(link=>link.classList.toggle('active',link.getAttribute('href')==='#'+entry.target.id));}});},{rootMargin:'-35% 0px -55% 0px'});
sections.forEach(section=>activeObserver.observe(section));
