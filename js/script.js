

    // Basic UI interactions: nav highlight, hamburger, modal, theme, form
    (function(){
      const navLinks = document.querySelectorAll('.nav-link');
      const sections = [...document.querySelectorAll('main, section')].filter(s=>s.id);
      const hamburger = document.getElementById('hamburger');
      const navLinksContainer = document.getElementById('navLinks');
      const themeToggle = document.getElementById('themeToggle');
      const modal = document.getElementById('modal');
      const modalTitle = document.getElementById('modalTitle');
      const modalDesc = document.getElementById('modalDesc');
      const modalLink = document.getElementById('modalLink');
      const closeModal = document.getElementById('closeModal');
      const openBtns = document.querySelectorAll('.open-project');
      const yearEl = document.getElementById('year');

      yearEl.textContent = new Date().getFullYear();

      // Smooth scroll and active state
      navLinks.forEach(a=>{
        a.addEventListener('click', e=>{
          e.preventDefault();
          const id = a.getAttribute('href').slice(1);
          const el = document.getElementById(id);
          if(!el) return;
          window.scrollTo({top: el.getBoundingClientRect().top + window.scrollY - 16, behavior:'smooth'});
          // close mobile nav if open
          if(window.innerWidth <= 800) navLinksContainer.style.display = 'none';
        })
      });

      // Highlight on scroll (intersection)
      const observer = new IntersectionObserver((entries)=>{
        entries.forEach(entry=>{
          const id = entry.target.id;
          const link = document.querySelector('.nav-link[href="#'+id+'"]');
          if(entry.isIntersecting) {
            document.querySelectorAll('.nav-link').forEach(n=>n.classList.remove('active'));
            if(link) link.classList.add('active');
          }
        });
      }, {root:null, threshold:0.45});

      sections.forEach(s=>observer.observe(s));

      // hamburger
      hamburger.addEventListener('click', ()=>{
        navLinksContainer.style.display = navLinksContainer.style.display === 'flex' ? 'none' : 'flex';
        navLinksContainer.style.flexDirection = 'column';
        navLinksContainer.style.position = 'absolute';
        navLinksContainer.style.right = '12px';
        navLinksContainer.style.top = '66px';
        navLinksContainer.style.background = 'var(--glass)';
        navLinksContainer.style.padding = '8px';
        navLinksContainer.style.borderRadius = '8px';
      });

      // open project modal
      openBtns.forEach(btn=>{
        btn.addEventListener('click', (e)=>{
          const p = e.target.closest('.project');
          if(!p) return;
          modalTitle.textContent = p.dataset.title || 'Project';
          modalDesc.textContent = p.dataset.desc || '';
          modalLink.href = p.dataset.link || '#';
          modal.classList.add('show');
          modal.setAttribute('aria-hidden','false');
        })
      });
      closeModal.addEventListener('click', ()=>{ modal.classList.remove('show'); modal.setAttribute('aria-hidden','true'); });
      modal.addEventListener('click', (e)=>{ if(e.target === modal) { modal.classList.remove('show'); modal.setAttribute('aria-hidden','true'); } });

      // theme toggle (persists)
      const preferred = localStorage.getItem('theme') || (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
      if(preferred === 'light') document.documentElement.setAttribute('data-theme','light');
      themeToggle.addEventListener('click', ()=>{
        const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
        const next = current === 'light' ? 'dark' : 'light';
        if(next === 'light') document.documentElement.setAttribute('data-theme','light'); else document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('theme', next);
      });

      // simple form validation and mailto fallback
      const form = document.getElementById('contactForm');
      const status = document.getElementById('formStatus');
      form.addEventListener('submit', (e)=>{
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        status.textContent = '';
        // basic
        if(!name || !email || !message){
          status.textContent = 'Please fill all fields.';
          return;
        }
        // email pattern
        const re = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
        if(!re.test(email)){
          status.textContent = 'Please enter a valid email.';
          return;
        }
        // open mail client as fallback
        const subject = encodeURIComponent('Portfolio contact from ' + name);
        const body = encodeURIComponent(message + "\\n\\n— " + name + " (" + email + ")");
        window.location.href = 'mailto:youremail@example.com?subject=' + subject + '&body=' + body;
        status.textContent = 'Opening mail client...';
      });

      // Close mobile nav if window resized larger
      window.addEventListener('resize', ()=>{
        if(window.innerWidth > 800){
          navLinksContainer.style.display = 'flex';
          navLinksContainer.style.position = 'static';
          navLinksContainer.style.flexDirection = 'row';
          navLinksContainer.style.padding = '0';
          navLinksContainer.style.background = 'transparent';
        } else {
          navLinksContainer.style.display = 'none';
        }
      });

      // initial mobile state
      if(window.innerWidth <= 800) navLinksContainer.style.display = 'none';
    })();
 