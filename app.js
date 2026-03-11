/**
 * LOGICA PRINCIPALE SITO EDIL 360
 * Questo file legge 'dati.js' e inietta i contenuti nell'HTML.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Controllo base
    if (typeof sitoData === 'undefined') {
        console.error("ERRORE: Impossibile caricare i dati. Assicurati che 'dati.js' sia incluso correttamente prima di 'app.js'.");
        return;
    }

    const data = window.sitoData;

    // 2. Popolamento Testi e Immagini Singole
    const setElemHtml = (id, html) => {
        const el = document.getElementById(id);
        if (el) el.innerHTML = html;
    };
    
    const setElemSrc = (id, src) => {
        const el = document.getElementById(id);
        if (el && src) el.src = src;
    };

    const setElemHref = (id, href) => {
        const el = document.getElementById(id);
        if (el && href) el.href = href;
    };

    // Hero Section
    setElemSrc('logo-header', data.loghi.header);
    const heroSec = document.getElementById('hero');
    if (heroSec && data.loghi.sfondoHero) {
        heroSec.style.backgroundImage = `url('${data.loghi.sfondoHero}')`;
    }
    setElemHtml('hero-title', data.testi.titoloPrincipale);
    setElemHtml('hero-subtitle', data.testi.sottotitoloHero);
    setElemHtml('hero-btn', data.testi.bottoneHero);

    // Chi Siamo
    setElemHtml('about-title', data.testi.chiSiamoTitolo);
    setElemHtml('about-text', data.testi.chiSiamoTesto);

    // Servizi
    const servicesContainer = document.getElementById('services-container');
    if (servicesContainer && data.testi.serviziLista) {
        let servicesHtml = '';
        data.testi.serviziLista.forEach((servizio, index) => {
            servicesHtml += `
                <div class="feature-card fade-in-up delay-${index % 3 + 1}">
                    <div class="icon-wrapper">
                        <i class="fas ${servizio.icona}"></i>
                    </div>
                    <h3>${servizio.titolo}</h3>
                    <p>${servizio.desc}</p>
                </div>
            `;
        });
        servicesContainer.innerHTML = servicesHtml;
    }

    // Portfolio
    setElemHtml('portfolio-title', data.testi.portfolioTitolo);
    setElemHtml('portfolio-subtitle', data.testi.portfolioSottotitolo);
    
    const galleryContainer = document.getElementById('portfolio-gallery');
    if (galleryContainer && data.progetti) {
        let galleryHtml = '';
        data.progetti.forEach((progetto, index) => {
            galleryHtml += `
                <div class="portfolio-item group" data-index="${index}">
                    <img src="${progetto.immagine}" alt="${progetto.titolo}">
                    <div class="portfolio-overlay">
                        <div class="portfolio-info">
                            <h4>${progetto.titolo}</h4>
                            <p>${progetto.desc}</p>
                        </div>
                    </div>
                </div>
            `;
        });
        galleryContainer.innerHTML = galleryHtml;

        // --- Logica Lightbox / Modale Portfolio ---
        const modal = document.getElementById('project-modal');
        const closeModal = document.getElementById('close-modal');
        const modalImage = document.getElementById('modal-image');
        const modalTitle = document.getElementById('modal-title');
        const modalDesc = document.getElementById('modal-desc');
        const modalCounter = document.getElementById('modal-counter');
        const prevModalBtn = document.getElementById('modal-prev');
        const nextModalBtn = document.getElementById('modal-next');
        
        let currProjIndex = 0;
        let currImgIndex = 0;

        const updateModal = () => {
            const proj = data.progetti[currProjIndex];
            const gallery = proj.galleria || [proj.immagine];
            modalImage.src = gallery[currImgIndex];
            modalTitle.innerText = proj.titolo;
            modalDesc.innerText = proj.desc;
            modalCounter.innerText = `${currImgIndex + 1} / ${gallery.length}`;
            
            // Nascondi frecce se c'è solo un'immagine nella galleria
            if (prevModalBtn) prevModalBtn.style.display = gallery.length > 1 ? 'block' : 'none';
            if (nextModalBtn) nextModalBtn.style.display = gallery.length > 1 ? 'block' : 'none';
        };

        const openModal = (index) => {
            currProjIndex = index;
            currImgIndex = 0;
            updateModal();
            if (modal) {
                // Rimuoviamo il display: none inline che blocca tutto
                modal.style.display = '';
                modal.classList.add('active');
            }
        };

        // Usa delegation o assicurati che il target catturi l'indice
        document.querySelectorAll('.portfolio-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault(); // Previeni eventuali comportamenti dei link
                const idx = parseInt(item.getAttribute('data-index'));
                if (!isNaN(idx)) {
                    openModal(idx);
                }
            });
        });

        if (closeModal) {
            closeModal.addEventListener('click', () => {
                modal.classList.remove('active');
                setTimeout(() => modal.style.display = 'none', 300); // Nascondi dopo transizione
            });
        }
        
        if (modal) {
            modal.addEventListener('click', (e) => {
                // Chiudi se si clicca fuori dall'immagine/contenuto
                if (e.target === modal || e.target.classList.contains('modal-gallery')) {
                    modal.classList.remove('active');
                    setTimeout(() => modal.style.display = 'none', 300);
                }
            });
        }

        if (prevModalBtn) {
            prevModalBtn.addEventListener('click', (e) => {
                e.stopPropagation(); // Evita di chiudere il modale cliccando la freccia
                const gallery = data.progetti[currProjIndex].galleria || [data.progetti[currProjIndex].immagine];
                currImgIndex = currImgIndex > 0 ? currImgIndex - 1 : gallery.length - 1;
                updateModal();
            });
        }
        if (nextModalBtn) {
            nextModalBtn.addEventListener('click', (e) => {
                e.stopPropagation(); // Evita di chiudere il modale cliccando la freccia
                const gallery = data.progetti[currProjIndex].galleria || [data.progetti[currProjIndex].immagine];
                currImgIndex = currImgIndex < gallery.length - 1 ? currImgIndex + 1 : 0;
                updateModal();
            });
        }
    }

    // --- Prima e Dopo (Carosello Logic) ---
    setElemHtml('pd-title', data.testi.primaDopoTitolo);
    setElemHtml('pd-text', data.testi.primaDopoTesto);

    const pdArray = Array.isArray(data.primaDopo) ? data.primaDopo : (data.primaDopo ? [data.primaDopo] : []);
    let currentPdIndex = 0;

    const renderPdCarousel = () => {
        if (pdArray.length === 0) return;
        const currentPd = pdArray[currentPdIndex];
        
        setElemSrc('pd-img-before', currentPd.primaImmagine);
        setElemSrc('pd-img-after', currentPd.dopoImmagine);
        setElemHtml('pd-desc', currentPd.descrizioneLavoro);
        
        // Reset slider to 50%
        const overlay = document.getElementById('img-comp-overlay');
        const sliderHandle = document.getElementById('img-comp-slider');
        if (overlay && sliderHandle) {
            overlay.style.width = "50%";
            sliderHandle.style.left = "50%";
        }

        // Fissa la larghezza dell'immagine before per evitare scaling
        const innerImg = document.getElementById('pd-img-before');
        const wrapper = document.getElementById('pd-comparison-wrap');
        if (innerImg && wrapper) {
            innerImg.style.width = wrapper.offsetWidth + "px";
        }

        // Aggiorna puntini indicatori (dots)
        const dotsContainer = document.getElementById('pd-dots');
        if (dotsContainer) {
            dotsContainer.innerHTML = pdArray.map((_, i) => 
                `<span class="dot" data-index="${i}" style="height: 12px; width: 12px; background-color: ${i === currentPdIndex ? 'var(--color-primary)' : '#ccc'}; border-radius: 50%; display: inline-block; margin: 0 6px; cursor: pointer; transition: 0.3s;"></span>`
            ).join('');
            
            dotsContainer.querySelectorAll('.dot').forEach(dot => {
                dot.addEventListener('click', (e) => {
                    currentPdIndex = parseInt(e.target.getAttribute('data-index'));
                    renderPdCarousel();
                });
            });
        }
    };

    renderPdCarousel();

    const pdPrev = document.getElementById('pd-prev');
    const pdNext = document.getElementById('pd-next');
    
    if (pdPrev) {
        pdPrev.addEventListener('click', () => {
            if (pdArray.length <= 1) return;
            currentPdIndex = currentPdIndex > 0 ? currentPdIndex - 1 : pdArray.length - 1;
            renderPdCarousel();
        });
    }
    if (pdNext) {
        pdNext.addEventListener('click', () => {
            if (pdArray.length <= 1) return;
            currentPdIndex = currentPdIndex < pdArray.length - 1 ? currentPdIndex + 1 : 0;
            renderPdCarousel();
        });
    }

    if (pdArray.length <= 1) {
        if (pdPrev) pdPrev.style.display = 'none';
        if (pdNext) pdNext.style.display = 'none';
    }

    // Contatti
    setElemHtml('contact-title', data.testi.contattiTitolo);
    setElemHtml('contact-subtitle', data.testi.contattiSottotitolo);
    
    setElemHtml('info-address', data.contatti.indirizzo);
    setElemHtml('info-phone', data.contatti.telefono);
    setElemHtml('info-email', data.contatti.email);
    setElemHtml('info-hours', data.contatti.orari);

    setElemHref('info-phone', `tel:${data.contatti.telefono.replace(/\s+/g, '')}`);
    setElemHref('info-email', `mailto:${data.contatti.email}`);
    
    const instagramLink = document.getElementById('info-instagram');
    if (instagramLink && data.contatti.instagram) {
        instagramLink.href = data.contatti.instagram;
    } else if (instagramLink) {
        // Nascondi se non presente in dati
        instagramLink.closest('li').style.display = 'none';
    }
    
    const whatsappBtn = document.getElementById('btn-whatsapp');
    if (whatsappBtn && data.contatti.whatsapp) {
        whatsappBtn.href = `https://wa.me/${data.contatti.whatsapp}?text=${encodeURIComponent('Salve, vorrei richiedere informazioni/preventivo.')}`;
    }

    // Action Form Email
    const quoteForm = document.getElementById('quoteForm');
    if (quoteForm) {
        quoteForm.action = `mailto:${data.contatti.email}`;
    }

    // Anno Footer
    const yearElem = document.getElementById('current-year');
    if (yearElem) {
        yearElem.innerText = new Date().getFullYear();
    }

    // --- LOGICA UI AGGIUNTIVA ---

    // 1. Navbar Sticky
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu
    const menuIcon = document.getElementById('mobile-menu-icon');
    const closeIcon = document.getElementById('close-menu');
    const overlay = document.getElementById('mobile-menu-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (menuIcon && closeIcon && overlay) {
        menuIcon.addEventListener('click', () => {
            overlay.classList.add('active');
        });
        closeIcon.addEventListener('click', () => {
            overlay.classList.remove('active');
        });
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                overlay.classList.remove('active');
            });
        });
    }

    // 3. Prima / Dopo Slider (Logica di trascinamento)
    initComparisons();

    function initComparisons() {
        var x, i;
        /* trova tutte le classi "img-comp-overlay" */
        x = document.getElementsByClassName("img-comp-overlay");
        for (i = 0; i < x.length; i++) {
            compareImages(x[i]);
        }
        
        function compareImages(img) {
            var slider, imgNode, clicked = 0, w, h;
            /* l'elemento img (wrapper) prima del lavoro ("Prima") */
            
            // Assegna la larghezza al 50% all'inizio
            img.style.width = "50%";
            /* crea lo slider element */
            slider = document.getElementById("img-comp-slider");
            if (!slider) return;
            
            // Set dynamic width on inner image
            const innerImg = img.querySelector('img');
            if (innerImg && img.parentElement) {
                innerImg.style.width = img.parentElement.offsetWidth + "px";
            }

            w = img.offsetWidth;
            /* posiziona lo slider al centro all'inizio */
            slider.style.left = "50%";
            
            /* ascoltatori eventi (mouse e touch) */
            slider.addEventListener("mousedown", slideReady);
            window.addEventListener("mouseup", slideFinish);
            slider.addEventListener("touchstart", slideReady);
            window.addEventListener("touchend", slideFinish);
            
            function slideReady(e) {
                e.preventDefault();
                clicked = 1;
                window.addEventListener("mousemove", slideMove);
                window.addEventListener("touchmove", slideMove);
            }
            function slideFinish() {
                clicked = 0;
            }
            function slideMove(e) {
                var pos;
                if (clicked == 0) return false;
                pos = getCursorPos(e);
                /* evita che il cursore esca dall'immagine */
                const imgWrap = img.parentElement;
                w = imgWrap.offsetWidth;
                if (pos < 0) pos = 0;
                if (pos > w) pos = w;
                /* esegui il movimento / ridimensionamento */
                slide(pos, w);
            }
            function getCursorPos(e) {
                var a, x = 0;
                e = (e.changedTouches) ? e.changedTouches[0] : e;
                /* l'immagine padre - box comparison */
                a = img.parentElement.getBoundingClientRect();
                /* calcola distanza x */
                x = e.pageX - a.left;
                x = x - window.pageXOffset;
                return x;
            }
            function slide(x, w) {
                img.style.width = x + "px";
                slider.style.left = img.offsetWidth + "px";
            }
            
            // Responsive update of slider and inner img width
            window.addEventListener('resize', () => {
                img.style.width = "50%";
                slider.style.left = "50%";
                if (innerImg && img.parentElement) {
                    innerImg.style.width = img.parentElement.offsetWidth + "px";
                }
            });
        }
    }
});
