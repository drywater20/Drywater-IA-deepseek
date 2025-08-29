document.addEventListener('DOMContentLoaded', () => {
    const galleryContainer = document.getElementById('galleryContainer');
    const loadingMessage = document.getElementById('loadingMessage');
    const errorMessage = document.getElementById('errorMessage');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const languageSelect = document.getElementById('languageSelect');
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxDescription = document.getElementById('lightboxDescription');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');
    const commentForm = document.getElementById('commentForm');
    const commentInput = document.getElementById('commentInput');
    const commentsList = document.getElementById('commentsList');

    const readMainTitleBtn = document.getElementById('readMainTitleBtn');
    const readMainDescriptionBtn = document.getElementById('readMainDescriptionBtn');
    const readLightboxTitleBtn = document.getElementById('readLightboxTitleBtn');
    const readLightboxDescriptionBtn = document.getElementById('readLightboxDescriptionBtn');

    let allArtworks = [];
    let currentFilteredArtworks = [];
    let currentLightboxIndex = 0;
    let currentLanguage = localStorage.getItem('lang') || 'es';

    // Objeto de traducciones
    const translations = {
        es: {
            pageTitle: "Galería de Arte Marino",
            metaDescription: "Explora una impresionante galería de arte inspirada en la vida marina.",
            mainHeaderTitle: "Galería de Arte Marino",
            mainHeaderDescription: "Sumérgete en la belleza del océano a través de estas obras de arte únicas.",
            selectLanguageLabel: "Selecciona Idioma",
            filterAll: "Todas",
            filterFish: "Peces",
            filterSquids: "Calamares",
            filterVarious: "Varios",
            filterOthers: "Otros",
            loadingWorks: "Cargando obras...",
            errorLoading: "No se pudieron cargar las obras. Inténtalo de nuevo más tarde.",
            closeLightboxBtn: "Cerrar lightbox",
            prevWorkBtn: "Obra anterior",
            nextWorkBtn: "Obra siguiente",
            commentsSectionTitle: "Comentarios",
            commentInputLabel: "Escribe tu comentario",
            submitCommentBtn: "Enviar Comentario",
            commentPlaceholder: "Añade un comentario...",
            noComments: "Sé el primero en comentar esta obra.",
            footerText: "&copy; 2023 Galería de Arte Marino. Todos los derechos reservados.",
            readTitle: "Leer título",
            readDescription: "Leer descripción",
            postedBy: "Publicado por Anónimo el",
            emptyCommentError: "El comentario no puede estar vacío."
        },
        en: {
            pageTitle: "Marine Art Gallery",
            metaDescription: "Explore a stunning art gallery inspired by marine life.",
            mainHeaderTitle: "Marine Art Gallery",
            mainHeaderDescription: "Immerse yourself in the ocean's beauty through these unique artworks.",
            selectLanguageLabel: "Select Language",
            filterAll: "All",
            filterFish: "Fish",
            filterSquids: "Squids",
            filterVarious: "Various",
            filterOthers: "Others",
            loadingWorks: "Loading artworks...",
            errorLoading: "Could not load artworks. Please try again later.",
            closeLightboxBtn: "Close lightbox",
            prevWorkBtn: "Previous artwork",
            nextWorkBtn: "Next artwork",
            commentsSectionTitle: "Comments",
            commentInputLabel: "Write your comment",
            submitCommentBtn: "Submit Comment",
            commentPlaceholder: "Add a comment...",
            noComments: "Be the first to comment on this artwork.",
            footerText: "&copy; 2023 Marine Art Gallery. All rights reserved.",
            readTitle: "Read title",
            readDescription: "Read description",
            postedBy: "Posted by Anonymous on",
            emptyCommentError: "Comment cannot be empty."
        },
        fr: {
            pageTitle: "Galerie d'Art Marin",
            metaDescription: "Explorez une magnifique galerie d'art inspirée de la vie marine.",
            mainHeaderTitle: "Galerie d'Art Marin",
            mainHeaderDescription: "Plongez dans la beauté de l'océan à travers ces œuvres d'art uniques.",
            selectLanguageLabel: "Sélectionner la Langue",
            filterAll: "Toutes",
            filterFish: "Poissons",
            filterSquids: "Calamars",
            filterVarious: "Divers",
            filterOthers: "Autres",
            loadingWorks: "Chargement des œuvres...",
            errorLoading: "Impossible de charger les œuvres. Veuillez réessayer plus tard.",
            closeLightboxBtn: "Fermer la lightbox",
            prevWorkBtn: "Œuvre précédente",
            nextWorkBtn: "Œuvre suivante",
            commentsSectionTitle: "Commentaires",
            commentInputLabel: "Écrivez votre commentaire",
            submitCommentBtn: "Envoyer le commentaire",
            commentPlaceholder: "Ajouter un commentaire...",
            noComments: "Soyez le premier à commenter cette œuvre.",
            footerText: "&copy; 2023 Galerie d'Art Marin. Tous droits réservés.",
            readTitle: "Lire le titre",
            readDescription: "Lire la description",
            postedBy: "Publié par Anonyme le",
            emptyCommentError: "Le commentaire ne peut pas être vide."
        },
        ja: {
            pageTitle: "海洋アートギャラリー",
            metaDescription: "海洋生物にインスパイアされた素晴らしいアートギャラリーを探索してください。",
            mainHeaderTitle: "海洋アートギャラリー",
            mainHeaderDescription: "これらのユニークな芸術作品を通して、海の美しさに没頭してください。",
            selectLanguageLabel: "言語を選択",
            filterAll: "すべて",
            filterFish: "魚",
            filterSquids: "イカ",
            filterVarious: "その他",
            filterOthers: "その他",
            loadingWorks: "作品を読み込み中...",
            errorLoading: "作品を読み込めませんでした。後でもう一度お試しください。",
            closeLightboxBtn: "ライトボックスを閉じる",
            prevWorkBtn: "前の作品",
            nextWorkBtn: "次の作品",
            commentsSectionTitle: "コメント",
            commentInputLabel: "コメントを書く",
            submitCommentBtn: "コメントを送信",
            commentPlaceholder: "コメントを追加...",
            noComments: "この作品に最初のコメントを投稿してください。",
            footerText: "&copy; 2023 海洋アートギャラリー。すべての著作権は予約されています。",
            readTitle: "タイトルを読む",
            readDescription: "説明を読む",
            postedBy: "投稿者: 匿名 （",
            emptyCommentError: "コメントは空にできません。"
        }
    };

    // --- Funciones de Internacionalización ---

    /**
     * Aplica las traducciones a los elementos del DOM.
     * Utiliza atributos `data-translate` para identificar los elementos.
     */
    function applyTranslations() {
        const elementsToTranslate = document.querySelectorAll('[data-translate]');
        elementsToTranslate.forEach(element => {
            const key = element.dataset.translate;
            if (translations[currentLanguage] && translations[currentLanguage][key]) {
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = translations[currentLanguage][key];
                } else if (element.tagName === 'META') {
                     if (element.name === 'description' || element.getAttribute('property') === 'og:description' || element.getAttribute('property') === 'twitter:description') {
                        element.content = translations[currentLanguage][key];
                    } else if (element.name === 'title' || element.getAttribute('property') === 'og:title' || element.getAttribute('property') === 'twitter:title') {
                        document.title = translations[currentLanguage][key];
                        element.content = translations[currentLanguage][key];
                    }
                }
                else {
                    element.textContent = translations[currentLanguage][key];
                }
            }
        });

        // Actualizar placeholders y títulos de botones específicos
        commentInput.placeholder = translations[currentLanguage].commentPlaceholder;

        // Actualizar el título de la página y las metaetiquetas
        document.title = translations[currentLanguage].pageTitle;
        document.querySelector('meta[name="description"]').content = translations[currentLanguage].metaDescription;
        document.querySelector('meta[property="og:title"]').content = translations[currentLanguage].pageTitle;
        document.querySelector('meta[property="og:description"]').content = translations[currentLanguage].metaDescription;
        document.querySelector('meta[property="twitter:title"]').content = translations[currentLanguage].pageTitle;
        document.querySelector('meta[property="twitter:description"]').content = translations[currentLanguage].metaDescription;
    }

    /**
     * Inicializa el selector de idioma y carga la preferencia del usuario.
     */
    function initializeLanguageSelector() {
        languageSelect.value = currentLanguage;
        languageSelect.addEventListener('change', (event) => {
            currentLanguage = event.target.value;
            localStorage.setItem('lang', currentLanguage);
            applyTranslations();
            renderArtworks(currentFilteredArtworks); // Volver a renderizar para aplicar traducciones en tarjetas
            if (lightbox.classList.contains('open')) {
                // Si el lightbox está abierto, recargar su contenido para aplicar traducciones
                showLightbox(currentLightboxIndex);
            }
        });
        applyTranslations(); // Aplicar traducciones al cargar la página
    }

    // --- Funciones de Carga de Obras ---

    /**
     * Carga las obras desde el archivo JSON.
     * @returns {Promise<Array>} Una promesa que resuelve con un array de obras.
     */
    async function fetchArtworks() {
        loadingMessage.classList.remove('hidden');
        errorMessage.classList.add('hidden');
        try {
            const response = await fetch('obras.json');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            loadingMessage.classList.add('hidden');
            return data;
        } catch (error) {
            console.error('Error al cargar las obras:', error);
            loadingMessage.classList.add('hidden');
            errorMessage.classList.remove('hidden');
            return [];
        }
    }

    /**
     * Renderiza las tarjetas de las obras en el contenedor de la galería.
     * @param {Array} artworks - El array de obras a renderizar.
     */
    function renderArtworks(artworks) {
        galleryContainer.innerHTML = ''; // Limpiar el contenedor antes de renderizar
        if (artworks.length === 0) {
            galleryContainer.innerHTML = `<p data-translate="noWorksFound">No se encontraron obras para esta categoría.</p>`;
            applyTranslations(); // Asegurar que el mensaje de "no obras" se traduzca
            return;
        }
        artworks.forEach((artwork, index) => {
            const artworkCard = document.createElement('article');
            artworkCard.className = 'artwork-card';
            artworkCard.setAttribute('tabindex', '0'); // Hacer la tarjeta enfocable
            artworkCard.setAttribute('role', 'group'); // Semántica para grupo de contenido
            artworkCard.setAttribute('aria-label', `${artwork.titulo[currentLanguage]} por ${artwork.categoria}`);


            artworkCard.innerHTML = `
                <img src="${artwork.imagen}" alt="${artwork.titulo[currentLanguage]}" loading="lazy">
                <div class="artwork-info">
                    <h3>${artwork.titulo[currentLanguage]}</h3>
                    <p>${artwork.descripcion[currentLanguage]}</p>
                    <span class="category">${artwork.categoria}</span>
                </div>
            `;
            artworkCard.addEventListener('click', () => showLightbox(index));
            artworkCard.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    showLightbox(index);
                }
            });
            galleryContainer.appendChild(artworkCard);
        });
    }

    // --- Funciones de Filtrado ---

    /**
     * Maneja el filtrado de las obras por categoría.
     * @param {string} category - La categoría por la que filtrar ('all', 'peces', etc.).
     */
    function filterArtworks(category) {
        // Actualizar clases de botones de filtro
        filterButtons.forEach(button => {
            button.classList.remove('active');
            if (button.dataset.filter === category) {
                button.classList.add('active');
            }
        });

        if (category === 'all') {
            currentFilteredArtworks = [...allArtworks];
        } else {
            currentFilteredArtworks = allArtworks.filter(artwork => artwork.categoria === category);
        }
        renderArtworks(currentFilteredArtworks);
    }

    /**
     * Inicializa los botones de filtro con sus event listeners.
     */
    function initializeFilterButtons() {
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                filterArtworks(button.dataset.filter);
            });
        });
    }

    // --- Funciones del Lightbox ---

    /**
     * Muestra el lightbox con la obra seleccionada.
     * @param {number} index - El índice de la obra a mostrar en el array de obras filtradas.
     */
    function showLightbox(index) {
        if (index < 0 || index >= currentFilteredArtworks.length) return;

        currentLightboxIndex = index;
        const artwork = currentFilteredArtworks[currentLightboxIndex];

        lightboxImage.src = artwork.imagen;
        lightboxImage.alt = artwork.titulo[currentLanguage];
        lightboxTitle.textContent = artwork.titulo[currentLanguage];
        lightboxDescription.textContent = artwork.descripcion[currentLanguage];

        loadComments(artwork.id);

        lightbox.classList.add('open');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.classList.add('no-scroll'); // Prevenir scroll del body

        // Enfocar el botón de cerrar para accesibilidad
        lightboxClose.focus();
    }

    /**
     * Cierra el lightbox.
     */
    function closeLightbox() {
        lightbox.classList.remove('open');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('no-scroll'); // Restaurar scroll del body
        // Limpiar contenido para accesibilidad (si es necesario)
        lightboxImage.src = '';
        lightboxImage.alt = '';
        lightboxTitle.textContent = '';
        lightboxDescription.textContent = '';
        commentsList.innerHTML = '';
    }

    /**
     * Muestra la obra anterior en el lightbox.
     */
    function showPrevArtwork() {
        showLightbox((currentLightboxIndex - 1 + currentFilteredArtworks.length) % currentFilteredArtworks.length);
    }

    /**
     * Muestra la obra siguiente en el lightbox.
     */
    function showNextArtwork() {
        showLightbox((currentLightboxIndex + 1) % currentFilteredArtworks.length);
    }

    /**
     * Inicializa los event listeners para el lightbox.
     */
    function initializeLightboxEvents() {
        lightboxClose.addEventListener('click', closeLightbox);
        lightboxPrev.addEventListener('click', showPrevArtwork);
        lightboxNext.addEventListener('click', showNextArtwork);

        // Cerrar con Escape, navegar con flechas
        document.addEventListener('keydown', (e) => {
            if (lightbox.classList.contains('open')) {
                if (e.key === 'Escape') {
                    closeLightbox();
                } else if (e.key === 'ArrowLeft') {
                    showPrevArtwork();
                } else if (e.key === 'ArrowRight') {
                    showNextArtwork();
                }
            }
        });

        // Cerrar haciendo clic fuera del contenido del lightbox
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }

    // --- Funciones de Comentarios Persistentes ---

    /**
     * Carga los comentarios para una obra específica desde localStorage.
     * @param {string} artworkId - El ID de la obra.
     */
    function loadComments(artworkId) {
        const comments = JSON.parse(localStorage.getItem(`comments_${artworkId}`)) || [];
        commentsList.innerHTML = ''; // Limpiar lista
        if (comments.length === 0) {
            const noCommentsItem = document.createElement('li');
            noCommentsItem.classList.add('comment-item', 'no-comments');
            noCommentsItem.textContent = translations[currentLanguage].noComments;
            commentsList.appendChild(noCommentsItem);
            return;
        }
        comments.forEach(comment => {
            addCommentToDOM(comment);
        });
    }

    /**
     * Añade un comentario al DOM (lista de comentarios).
     * @param {object} comment - Objeto comentario con {text, timestamp}.
     */
    function addCommentToDOM(comment) {
        const listItem = document.createElement('li');
        listItem.className = 'comment-item';
        // Prevención básica de XSS: escapar el contenido del comentario
        const sanitizedCommentText = DOMPurify.sanitize(comment.text);

        const date = new Date(comment.timestamp);
        const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
        const formattedDate = date.toLocaleDateString(currentLanguage, options);

        listItem.innerHTML = `
            <strong>${translations[currentLanguage].postedBy}</strong> <small>${formattedDate}</small>
            <p>${sanitizedCommentText}</p>
        `;
        commentsList.prepend(listItem); // Añadir los comentarios más recientes primero

        // Eliminar el mensaje de "no comments" si existe
        const noCommentsMessage = commentsList.querySelector('.no-comments');
        if (noCommentsMessage) {
            noCommentsMessage.remove();
        }
    }


    /**
     * Maneja el envío del formulario de comentarios.
     * @param {Event} e - El evento del formulario.
     */
    function handleCommentSubmit(e) {
        e.preventDefault();
        const commentText = commentInput.value.trim();
        if (commentText === '') {
            alert(translations[currentLanguage].emptyCommentError);
            return;
        }

        const artworkId = currentFilteredArtworks[currentLightboxIndex].id;
        const comments = JSON.parse(localStorage.getItem(`comments_${artworkId}`)) || [];
        const newComment = {
            text: commentText,
            timestamp: new Date().toISOString(),
            author: 'Anónimo' // Podría ser un campo de entrada si se desea
        };

        comments.push(newComment);
        localStorage.setItem(`comments_${artworkId}`, JSON.stringify(comments));
        addCommentToDOM(newComment); // Añadir el nuevo comentario al principio de la lista
        commentInput.value = ''; // Limpiar el input
    }

    // --- Funciones de Texto a Voz (TTS) ---

    // Verificar si la API de SpeechSynthesis está disponible
    const synth = window.speechSynthesis;
    let voice = null; // Para almacenar la voz preferida

    /**
     * Carga la voz de TTS preferida una vez que están disponibles.
     */
    function loadPreferredVoice() {
        if (synth.getVoices().length > 0) {
            setVoiceForLanguage();
        } else {
            synth.onvoiceschanged = () => {
                setVoiceForLanguage();
            };
        }
    }

    /**
     * Selecciona una voz adecuada para el idioma actual.
     */
    function setVoiceForLanguage() {
        const voices = synth.getVoices();
        const langCode = currentLanguage.split('-')[0]; // Ej. 'es' de 'es-ES'
        voice = voices.find(v => v.lang.startsWith(langCode)) || voices.find(v => v.default) || voices[0];
    }

    /**
     * Lee un texto en voz alta.
     * @param {string} text - El texto a leer.
     */
    function speakText(text) {
        if (!synth) {
            console.warn('Speech Synthesis API no soportada en este navegador.');
            return;
        }

        if (synth.speaking) {
            synth.cancel(); // Detener cualquier lectura en curso
        }

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = currentLanguage;
        if (voice) {
            utterance.voice = voice;
        } else {
            setVoiceForLanguage(); // Intentar cargar la voz de nuevo
            if (voice) utterance.voice = voice;
        }
        utterance.pitch = 1; // Tono (0 a 2)
        utterance.rate = 1;  // Velocidad (0.1 a 10)

        synth.speak(utterance);
    }

    /**
     * Inicializa los botones de TTS.
     */
    function initializeTTSButtons() {
        readMainTitleBtn.addEventListener('click', () => {
            const title = document.querySelector('.main-title').textContent;
            speakText(title);
        });

        readMainDescriptionBtn.addEventListener('click', () => {
            const description = document.querySelector('.main-description').textContent;
            speakText(description);
        });

        readLightboxTitleBtn.addEventListener('click', () => {
            speakText(lightboxTitle.textContent);
        });

        readLightboxDescriptionBtn.addEventListener('click', () => {
            speakText(lightboxDescription.textContent);
        });
    }

    // --- Lazy Loading de Imágenes ---

    /**
     * Configura el IntersectionObserver para la carga lazy de imágenes.
     */
    function setupLazyLoading() {
        if ('IntersectionObserver' in window) {
            const lazyImages = document.querySelectorAll('img[loading="lazy"]');
            const observer = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src || img.src; // Asegurarse de que el src esté correcto
                        img.removeAttribute('loading'); // Remover el atributo una vez cargada
                        observer.unobserve(img);
                    }
                });
            });

            lazyImages.forEach(img => {
                // Si la imagen ya tiene un src, podemos usarlo. Si no, debería venir de un data-src.
                // Para las tarjetas, el src ya está puesto en el HTML, el 'loading="lazy"' se encarga.
                // Para el lightbox, la imagen se actualiza dinámicamente.
                observer.observe(img);
            });
        } else {
            // Fallback para navegadores sin Intersection Observer: cargar todas las imágenes inmediatamente
            const lazyImages = document.querySelectorAll('img[loading="lazy"]');
            lazyImages.forEach(img => {
                img.src = img.dataset.src || img.src;
                img.removeAttribute('loading');
            });
        }
    }


    // --- Inicialización General ---

    /**
     * Función principal para inicializar la aplicación.
     */
    async function init() {
        initializeLanguageSelector(); // Primero configurar el idioma
        allArtworks = await fetchArtworks();
        currentFilteredArtworks = [...allArtworks]; // Mostrar todas las obras al inicio
        renderArtworks(currentFilteredArtworks);
        initializeFilterButtons();
        initializeLightboxEvents();
        commentForm.addEventListener('submit', handleCommentSubmit);
        initializeTTSButtons();
        loadPreferredVoice(); // Cargar la voz para TTS
        setupLazyLoading(); // Configurar la carga lazy
    }

    // Iniciar la aplicación
    init();

});

// --- DOMPurify para prevención de XSS en comentarios ---
// En un entorno real, DOMPurify se cargaría como una librería externa.
// Para este ejercicio, lo incluimos de forma simplificada.
// Si esto fuera una aplicación de producción, asegúrate de importarlo correctamente.
const DOMPurify = {
    sanitize: function(html) {
        const div = document.createElement('div');
        div.textContent = html; // Usa textContent para escapar HTML
        return div.innerHTML;
    }
};

// Pequeña mejora para el objeto DOMPurify: si no se carga externamente,
// esta es una versión muy básica y **no debe usarse en producción**.
// En un escenario real, deberías incluir la librería DOMPurify desde un CDN o npm.
if (typeof window.DOMPurify === 'undefined') {
    window.DOMPurify = {
        sanitize: function(input) {
            // Una implementación muy básica y no segura para producción
            const div = document.createElement('div');
            div.textContent = input; // Escapa todo el HTML al texto
            return div.innerHTML;
        }
    };
    console.warn("DOMPurify no está cargado. Usando una versión de respaldo MUY BÁSICA (NO SEGURA PARA PRODUCCIÓN).");
}