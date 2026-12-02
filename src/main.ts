import './style.css'

const photos = [
  'IMG_20261201_114522294_MFNR~2 (1).jpg',
  'IMG_20261201_114553752_MFNR (1).jpg',
  'IMG_20261201_114619676_SR (1).jpg',
  'IMG_20261201_114629525_SR (1).jpg',
  'IMG_20261201_114651334_SR (1).jpg',
  'IMG_20261201_114736202_HDR (1).jpg',
  'IMG_20261201_114744428_MFNR (1).jpg',
  'IMG_20261201_114754502_MFNR (1).jpg',
  'IMG_20261201_114801085_MFNR (1).jpg',
  'IMG_20261201_114807490_MFNR.jpg',
  'IMG_20261201_131917672_MFNR (1).jpg',
  'IMG_20261201_131936080_MFNR (1).jpg',
  'IMG_20261201_131941825_MFNR (1).jpg',
  'IMG_20261201_131959368_MFNR (1).jpg',
  'IMG_20261201_132010716_MFNR (1).jpg'
]

const categories = [
  {
    name: 'Quesos',
    icon: '🧀',
    intro: 'Un mundo de sabores, texturas y variedades para disfrutar en cada ocasión.',
    products: ['Queso cremoso','Por salut','Gouda','Reggianito','Provolone','Provoletas','Mozzarella y muzzarella','Queso sardo','Queso romanito','Roquefort','Queso azul','Cheddar','Fontina','Queso Mar del Plata','Ricota','Queso de campo','Queso de máquina']
  },
  {
    name: 'Fiambres y embutidos',
    icon: '🥓',
    intro: 'Clásicos infaltables para sándwiches, picadas, reuniones y gastronomía.',
    products: ['Jamón cocido','Jamón crudo','Salame','Salamines','Longanizas','Salchichón','Mortadela','Lomito','Bondiola','Matambre','Panceta ahumada','Pastrón']
  },
  {
    name: 'Panes y panificados',
    icon: '🥖',
    intro: 'Opciones para acompañar tus comidas, preparar sándwiches y disfrutar algo rico.',
    products: ['Pan lactal','Pan de salvado','Pan integral','Pan amasado con leche','Pan para hamburguesas','Panes saborizados con queso','Panes para sándwiches','Medialunas rellenas de jamón y queso','Prepizzas','Pizzetas']
  },
  {
    name: 'Lácteos',
    icon: '🥛',
    intro: 'Productos esenciales para tu mesa y para todos los días.',
    products: ['Manteca','Leche','Ricota','Cremas','Quesos untables','Quesitos Adler']
  },
  {
    name: 'Snacks y aperitivos',
    icon: '🥨',
    intro: 'El complemento ideal para compartir, disfrutar y preparar una buena picada.',
    products: ['Papas fritas','Chizitos','Maníes','Palitos salados','Snacks variados','Chocolates','Mantecol']
  },
  {
    name: 'Almacén',
    icon: '🛒',
    intro: 'Todo lo que necesitás para abastecer tu hogar o tu comercio en un mismo lugar.',
    products: ['Harinas','Yerba','Azúcar','Sal','Aceite de oliva','Aceite de girasol','Mayonesas','Aderezos','Puré de tomates','Salchichas','Productos variados de almacén']
  },
  {
    name: 'Conservas y encurtidos',
    icon: '🥫',
    intro: 'Una gran variedad de productos para acompañar tus comidas y recetas.',
    products: ['Duraznos enlatados','Peras enlatadas','Ananá en lata','Cóctel de frutas','Tomates enlatados','Pepinos en conserva','Pickles','Encurtidos','Conservas variadas']
  },
  {
    name: 'Dulces y golosinas',
    icon: '🍫',
    intro: 'Esos sabores clásicos que siempre tienen un lugar en la mesa.',
    products: ['Alfajores de chocolate','Alfajores de maicena','Alfajores de dulce de leche','Dulce de leche','Dulce de batata','Dulce de membrillo','Mermeladas','Chocolates','Mantecol']
  },
  {
    name: 'Bebidas',
    icon: '🍷',
    intro: 'Opciones para acompañar tus comidas y momentos especiales.',
    products: ['Vinos']
  },
  {
    name: 'Picadas',
    icon: '🍽️',
    intro: 'Todo lo necesario para armar una picada abundante y llena de sabor.',
    products: ['Selección de quesos','Variedad de fiambres','Salames y salamines','Bondiola','Longanizas','Panceta ahumada','Aceitunas y encurtidos','Acompañamientos para picadas']
  }
]

const app = document.querySelector<HTMLDivElement>('#app')!

app.innerHTML = `
  <header class="top">
    <img class="brand-banner" src="/images/logo.jpg" alt="EL REY - Venta de quesos y fiambres">
    <nav class="nav">
      <a href="#inicio">INICIO</a>
      <a href="#productos">PRODUCTOS</a>
      <a href="#mayorista">MAYORISTAS</a>
      <a href="#galeria">CONOCENOS</a>
      <a href="#ubicacion">UBICACIÓN</a>
    </nav>
  </header>

  <main>
    <section id="inicio" class="intro-section">
      <div class="front-photo">
        <img src="/images/portada.jpg" alt="Conocé el local de EL REY">
        <div class="photo-label">CONOCÉ NUESTRO LOCAL</div>
      </div>
      <div class="hero-copy">
        <span class="eyebrow">CALIDAD · VARIEDAD · CONFIANZA</span>
        <h1>¡TODO LO QUE BUSCÁS, <em>ESTÁ EN EL REY!</em></h1>
        <p class="hero-lead">Mucho más que una fiambrería. Un lugar donde encontrás una enorme variedad de quesos, fiambres, embutidos, panificados, lácteos, conservas, snacks y productos de almacén.</p>
        <p>Para tu mesa, para compartir con amigos, para tu familia o para abastecer tu comercio. En EL REY reunimos una gran variedad de productos para que encuentres todo en un solo lugar.</p>
        <div class="hero-stamps">
          <span>✦ VENTA POR MAYOR</span>
          <span>✦ VENTA POR MENOR</span>
          <span>✦ GRAN VARIEDAD</span>
        </div>
        <a class="gold-button" href="#productos">DESCUBRÍ NUESTROS PRODUCTOS <b>↓</b></a>
      </div>
    </section>

    <section class="promo-strip">
      <span>🧀 QUESOS</span><i>✦</i><span>🥓 FIAMBRES</span><i>✦</i>
      <span>🥖 PANIFICADOS</span><i>✦</i><span>🛒 ALMACÉN</span><i>✦</i>
      <span>🍽️ PICADAS</span><i>✦</i><span>¡Y MUCHO MÁS!</span>
    </section>

    <section class="welcome section-pad">
      <span class="eyebrow">BIENVENIDOS A EL REY</span>
      <h2>EL LUGAR DONDE <em>LA VARIEDAD</em><br>SE ENCUENTRA CON EL SABOR</h2>
      <div class="gold-line"></div>
      <p>Hay compras de todos los días y hay momentos especiales que merecen algo rico. En EL REY queremos acompañarte en ambos. Desde los productos clásicos de tu mesa hasta esos ingredientes que hacen especial una comida, una picada o una reunión.</p>
      <p>Encontrá distintas variedades de quesos, fiambres y embutidos, panes para cada preparación, productos dulces, snacks, conservas y artículos de almacén. Una propuesta amplia para que puedas elegir, combinar y llevar lo que necesitás.</p>
      <p>Y si tenés un comercio o emprendimiento gastronómico, también podés acercarte a conocer nuestra propuesta de venta mayorista. En EL REY atendemos tanto al consumidor particular como a quienes necesitan abastecer su negocio.</p>
    </section>

    <section id="productos" class="products-section section-pad">
      <div class="section-heading">
        <span class="eyebrow">NUESTRO CATÁLOGO</span>
        <h2>¡DESCUBRÍ TODO LO QUE <em>TENEMOS PARA VOS!</em></h2>
        <p>Una gran variedad de productos, muchas opciones para elegir y todo en un mismo lugar. Explorá nuestras categorías.</p>
      </div>
      <div class="category-tabs" id="categoryTabs">
        <button class="filter active" data-category="Todos">TODOS</button>
        ${categories.map(c => `<button class="filter" data-category="${c.name}">${c.icon} ${c.name.toUpperCase()}</button>`).join('')}
      </div>
      <div class="category-grid" id="categoryGrid">
        ${categories.map((c,i) => `
          <article class="category-card" data-name="${c.name}">
            <div class="category-top"><span>${c.icon}</span><small>EL REY · ${String(i+1).padStart(2,'0')}</small></div>
            <h3>${c.name}</h3>
            <p>${c.intro}</p>
            <ul>${c.products.map(p => `<li>${p}</li>`).join('')}</ul>
            <div class="card-bottom">VARIEDAD PARA ELEGIR <span>✦</span></div>
          </article>
        `).join('')}
      </div>
      <p class="catalog-note">La disponibilidad de cada producto y variedad puede variar. Consultá en el local.</p>
    </section>

    <section id="mayorista" class="wholesale">
      <div class="wholesale-inner">
        <span class="eyebrow">PARA COMERCIANTES Y EMPRENDEDORES</span>
        <h2>¿TENÉS UN NEGOCIO?<br><em>¡EL REY ES TU ALIADO!</em></h2>
        <div class="gold-line"></div>
        <p class="wholesale-big">¡ABASTECÉ TU COMERCIO CON UNA GRAN VARIEDAD DE PRODUCTOS!</p>
        <p>Si tenés un almacén, fiambrería, rotisería, restaurante, bar, cafetería o emprendimiento gastronómico, en EL REY podés encontrar una amplia selección de productos para tu actividad.</p>
        <p>Quesos, fiambres, embutidos, panificados, lácteos, conservas, snacks y mucho más. Una propuesta pensada tanto para compras particulares como para quienes necesitan comprar en cantidad.</p>
        <div class="wholesale-points">
          <div><b>01</b><span>VENTA MAYORISTA</span><small>Para comercios y emprendimientos.</small></div>
          <div><b>02</b><span>GRAN VARIEDAD</span><small>Distintas categorías en un mismo lugar.</small></div>
          <div><b>03</b><span>VENTA MINORISTA</span><small>También para tu hogar y tu familia.</small></div>
        </div>
        <p class="wholesale-call">TU NEGOCIO NECESITA BUENOS PRODUCTOS. ¡VENÍ A CONOCER EL REY!</p>
      </div>
    </section>

    <section class="why section-pad">
      <span class="eyebrow">ELEGIR EL REY</span>
      <h2>¡MUCHAS RAZONES PARA <em>VOLVER!</em></h2>
      <div class="reasons">
        <article><span>🧀</span><h3>GRAN VARIEDAD</h3><p>Una amplia selección de quesos, fiambres, panificados, conservas, snacks y productos de almacén.</p></article>
        <article><span>🛍️</span><h3>PARA CADA NECESIDAD</h3><p>Compras para tu hogar, reuniones, picadas, comidas familiares o para tu actividad comercial.</p></article>
        <article><span>🤝</span><h3>MAYOR Y MENOR</h3><p>Una propuesta que contempla tanto al cliente particular como a comerciantes y emprendedores.</p></article>
      </div>
    </section>

    <section id="galeria" class="gallery-section section-pad">
      <div class="section-heading">
        <span class="eyebrow">UNA MIRADA A EL REY</span>
        <h2>¡CONOCÉ NUESTRO <em>NEGOCIO!</em></h2>
        <p>Queremos que conozcas más de cerca nuestro espacio y la variedad de productos que tenemos para ofrecerte. Recorré nuestra galería y descubrí todo lo que podés encontrar en EL REY.</p>
      </div>
      <h3 class="gallery-subtitle">NUESTRO NEGOCIO Y NUESTROS PRODUCTOS</h3>
      <div class="gallery-grid">
        ${photos.map((photo,i) => `
          <button class="gallery-item" data-photo="/images/${encodeURIComponent(photo)}" aria-label="Ampliar fotografía ${i+1}">
            <img loading="lazy" src="/images/${encodeURIComponent(photo)}" alt="Fotografía ${i+1} de EL REY">
            <span>EL REY <b>+</b></span>
          </button>
        `).join('')}
      </div>
    </section>

    <section class="instagram-band">
      <span class="eyebrow">SEGUINOS EN REDES</span>
      <h2>¡EL REY TAMBIÉN ESTÁ EN <em>INSTAGRAM!</em></h2>
      <p>Seguinos para conocer novedades, productos y todo lo que tenemos para ofrecerte.</p>
      <a class="gold-button" href="https://www.instagram.com/elrey_oficial/" target="_blank" rel="noopener">📷 SEGUINOS EN @ELREY_OFICIAL</a>
    </section>

    <section id="ubicacion" class="location-section section-pad">
      <span class="eyebrow">TE ESPERAMOS</span>
      <h2>¡VENÍ A CONOCER <em>EL REY!</em></h2>
      <div class="location-card">
        <div class="location-icon">📍</div>
        <div><h3>NUESTRA SUCURSAL</h3><p>Famatina 3701<br>Buenos Aires, Argentina</p></div>
      </div>
      <div class="hours">
        <h3>HORARIOS DE ATENCIÓN</h3>
        <p><span>Lunes a sábado</span><b>09:00 a 19:00 hs</b></p>
        <p><span>Feriados</span><b>09:00 a 14:00 hs</b></p>
        <p><span>Domingos</span><b class="closed">CERRADO</b></p>
      </div>
      <a class="outline-button" href="https://www.google.com/maps/search/?api=1&query=Famatina+3701+Buenos+Aires+Argentina" target="_blank" rel="noopener">CÓMO LLEGAR ↗</a>
    </section>
  </main>

  <footer>
    <img src="/images/logo.jpg" alt="EL REY">
    <h2>EL REY</h2>
    <p>VENTA DE QUESOS Y FIAMBRES</p>
    <strong>POR MAYOR Y MENOR</strong>
    <div class="footer-line"></div>
    <p>Famatina 3701 · Buenos Aires</p>
    <a href="https://www.instagram.com/elrey_oficial/" target="_blank" rel="noopener">@elrey_oficial</a>
    <small>© ${new Date().getFullYear()} EL REY · Todos los derechos reservados.</small>
    <small class="made">Diseño y desarrollo · DC DIGITAL</small>
  </footer>

  <div class="lightbox" id="lightbox" aria-hidden="true">
    <button class="lightbox-close" aria-label="Cerrar">×</button>
    <img id="lightboxImage" src="" alt="Fotografía ampliada de EL REY">
  </div>
`

document.querySelectorAll<HTMLButtonElement>('.filter').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(b => b.classList.remove('active'))
    button.classList.add('active')
    const selected = button.dataset.category
    document.querySelectorAll<HTMLElement>('.category-card').forEach(card => {
      card.hidden = selected !== 'Todos' && card.dataset.name !== selected
    })
  })
})

const lightbox = document.querySelector<HTMLDivElement>('#lightbox')!
const lightboxImage = document.querySelector<HTMLImageElement>('#lightboxImage')!

document.querySelectorAll<HTMLButtonElement>('.gallery-item').forEach(button => {
  button.addEventListener('click', () => {
    lightboxImage.src = button.dataset.photo || ''
    lightbox.classList.add('open')
    lightbox.setAttribute('aria-hidden', 'false')
  })
})

function closeLightbox() {
  lightbox.classList.remove('open')
  lightbox.setAttribute('aria-hidden', 'true')
  lightboxImage.src = ''
}

lightbox.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox)
lightbox.addEventListener('click', event => {
  if (event.target === lightbox) closeLightbox()
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeLightbox()
})
