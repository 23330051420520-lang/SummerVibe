const app = Vue.createApp({
    name: 'SummerVibeApp',

    data() {
        return {
            // Estado del idioma (es: español, en: inglés)
            currentLang: 'es',

            // Objeto de mensajes para las traducciones
            messages: {
                es: {
                    // Header
                    tagline: 'Tu guía definitiva para disfrutar al máximo la temporada más vibrante del año',
                    explore_destinations: 'Explora Destinos',
                    view_tips: 'Ver Consejos',
                    // Navbar
                    nav_tips: 'Consejos',
                    nav_activities: 'Actividades',
                    nav_destinations: 'Destinos',
                    nav_fashion: 'Moda',
                    nav_events: 'Eventos',
                    // Secciones
                    tips_title: 'Consejos Esenciales',
                    tips_subtitle: 'Recomendaciones importantes para que disfrutes el verano de forma segura y saludable',
                    activities_title: 'Actividades de Verano',
                    activities_subtitle: 'Infinitas opciones para llenar tus días de diversión y aventura',
                    destinations_title: 'Destinos Imperdibles',
                    destinations_subtitle: 'Los mejores lugares para vivir un verano inolvidable',
                    fashion_title: '👗 Moda de Verano',
                    fashion_subtitle: 'Qué llevar para estar cómodo, protegido y con estilo',
                    events_title: '🎉 Eventos Veraniegos',
                    events_subtitle: 'No te pierdas los mejores eventos y festivales de la temporada',
                    // Otros
                    main_attractions: 'Atractivos principales',
                    footer_text: 'Todos los derechos reservados.',
                },
                en: {
                    // Header
                    tagline: 'Your ultimate guide to enjoy the most vibrant season of the year',
                    explore_destinations: 'Explore Destinations',
                    view_tips: 'View Tips',
                    // Navbar
                    nav_tips: 'Tips',
                    nav_activities: 'Activities',
                    nav_destinations: 'Destinations',
                    nav_fashion: 'Fashion',
                    nav_events: 'Events',
                    // Secciones
                    tips_title: 'Essential Tips',
                    tips_subtitle: 'Important recommendations to enjoy summer safely and healthily',
                    activities_title: 'Summer Activities',
                    activities_subtitle: 'Endless options to fill your days with fun and adventure',
                    destinations_title: 'Must-See Destinations',
                    destinations_subtitle: 'The best places to live an unforgettable summer',
                    fashion_title: '👗 Summer Fashion',
                    fashion_subtitle: 'What to wear to be comfortable, protected, and stylish',
                    events_title: '🎉 Summer Events',
                    events_subtitle: 'Don\'t miss the best events and festivals of the season',
                    // Otros
                    main_attractions: 'Main attractions',
                    footer_text: 'All rights reserved.',
                }
            },

            // Datos para las secciones (traducibles)
            consejos_data: {
                es: [
                    { id: 1, icon: '💧', title: 'Mantente Hidratado', text: 'Bebe al menos 2-3 litros de agua al día. Lleva siempre una botella contigo.' },
                    { id: 2, icon: '☀️', title: 'Protección Solar', text: 'Usa protector solar SPF 50+ cada 2 horas. Los rayos UV son más intensos en verano.' },
                    { id: 3, icon: '🍎', title: 'Cuida tu Salud', text: 'Come ligero y fresco (frutas, ensaladas). Evita las horas de mayor calor para ejercitarte.' },
                    { id: 4, icon: '🏊', title: 'Seguridad en el Agua', text: 'Respeta las banderas. Nunca nades solo. Espera 2 horas después de comer.' }
                ],
                en: [
                    { id: 1, icon: '💧', title: 'Stay Hydrated', text: 'Drink at least 2-3 liters of water a day. Always carry a bottle with you.' },
                    { id: 2, icon: '☀️', title: 'Sun Protection', text: 'Use SPF 50+ sunscreen every 2 hours. UV rays are more intense in summer.' },
                    { id: 3, icon: '🍎', title: 'Take Care of Your Health', text: 'Eat light and fresh (fruits, salads). Avoid the hottest hours for exercise.' },
                    { id: 4, icon: '🏊', title: 'Water Safety', text: 'Respect the flags. Never swim alone. Wait 2 hours after eating.' }
                ],
            },

            actividades_data: {
                es: [
                    { id: 1, icon: '🏖️', title: 'Playa y Sol', text: 'Disfruta de las olas, toma el sol y construye castillos de arena.' },
                    { id: 2, icon: '🚴', title: 'Ciclismo', text: 'Recorre senderos y rutas panorámicas en bicicleta.' },
                    { id: 3, icon: '📸', title: 'Fotografía', text: 'Captura atardeceres inolvidables y paisajes espectaculares.' },
                    { id: 4, icon: '🍦', title: 'Gastronomía', text: 'Prueba helados artesanales y cócteles refrescantes.' },
                    { id: 5, icon: '🏐', title: 'Deportes', text: 'Juega voleibol playero, surf, paddleboard y más.' },
                    { id: 6, icon: '🎵', title: 'Festivales', text: 'Disfruta de conciertos al aire libre y eventos culturales.' }
                ],
                en: [
                    { id: 1, icon: '🏖️', title: 'Beach and Sun', text: 'Enjoy the waves, sunbathe, and build sandcastles.' },
                    { id: 2, icon: '🚴', title: 'Cycling', text: 'Explore trails and scenic routes by bike.' },
                    { id: 3, icon: '📸', title: 'Photography', text: 'Capture unforgettable sunsets and spectacular landscapes.' },
                    { id: 4, icon: '🍦', title: 'Gastronomy', text: 'Try artisan ice creams and refreshing cocktails.' },
                    { id: 5, icon: '🏐', title: 'Sports', text: 'Play beach volleyball, surf, paddleboard, and more.' },
                    { id: 6, icon: '🎵', title: 'Festivals', text: 'Enjoy outdoor concerts and cultural events.' }
                ],
            },

            destinos_data: {
                es: [
                    { id: 1, title: 'Playas Tropicales', region: 'Caribe y Pacífico', description: 'Arena blanca, aguas cristalinas y palmeras que mecen con la brisa', temp: '28-32°C', bestSeason: 'Mejor época', attractions: ['Buceo', 'Relax', 'Palmeras'] },
                    { id: 2, title: 'Montañas Frescas', region: 'Alpes y Pirineos', description: 'Escapa del calor en lagos de montaña y bosques frondosos', temp: '15-22°C', bestSeason: 'Junio-Septiembre', attractions: ['Senderismo', 'Aire puro', 'Lagos de montaña'] },
                    { id: 3, title: 'Ciudades Costeras', region: 'Mediterráneo', description: 'Combina playa, cultura, gastronomía y vida nocturna vibrante', temp: '25-30°C', bestSeason: 'Mayo-Octubre', attractions: ['Tours gastronómicos', 'Museos', 'Vida nocturna'] },
                    { id: 4, title: 'Islas Paradisíacas', region: 'Océano Pacífico e Índico', description: 'Escapa a islas remotas con playas vírgenes y naturaleza pura', temp: '26-30°C', bestSeason: 'Diciembre-Abril', attractions: ['Buceo en aguas profundas', 'Avistamiento de tortugas', 'Paseos en velero'] }
                ],
                en: [
                    { id: 1, title: 'Tropical Beaches', region: 'Caribbean & Pacific', description: 'White sand, crystal clear waters, and palm trees swaying in the breeze', temp: '28-32°C', bestSeason: 'Best Season', attractions: ['Diving', 'Relaxation', 'Palm Trees'] },
                    { id: 2, title: 'Cool Mountains', region: 'Alps & Pyrenees', description: 'Escape the heat in mountain lakes and lush forests', temp: '15-22°C', bestSeason: 'June-September', attractions: ['Hiking', 'Fresh Air', 'Mountain Lakes'] },
                    { id: 3, title: 'Coastal Cities', region: 'Mediterranean', description: 'Combine beach, culture, gastronomy, and vibrant nightlife', temp: '25-30°C', bestSeason: 'May-October', attractions: ['Gastronomic Tours', 'Museums', 'Nightlife'] },
                    { id: 4, title: 'Paradise Islands', region: 'Pacific & Indian Ocean', description: 'Escape to remote islands with pristine beaches and pure nature', temp: '26-30°C', bestSeason: 'December-April', attractions: ['Deep-sea Diving', 'Turtle Watching', 'Sailboat Rides'] }
                ],
            },

            moda_data: {
                es: [
                    { category: 'Ropa Ligera', items: ['Camisetas de algodón', 'Vestidos frescos', 'Shorts y faldas', 'Ropa de colores claros'] },
                    { category: 'Accesorios', items: ['Gafas de sol UV', 'Gorras y viseras', 'Mochilas ligeras', 'Protector labial'] },
                    { category: 'Protección', items: ['Sombreros de ala ancha', 'Ropa con protección UV', 'Pañuelos y bandanas', 'Gorras con visera'] },
                    { category: 'Calzado', items: ['Sandalias cómodas', 'Zapatos para agua', 'Tenis transpirables', 'Chanclas de playa'] }
                ],
                en: [
                    { category: 'Light Clothing', items: ['Cotton t-shirts', 'Fresh dresses', 'Shorts and skirts', 'Light-colored clothes'] },
                    { category: 'Accessories', items: ['UV sunglasses', 'Caps and visors', 'Light backpacks', 'Lip balm'] },
                    { category: 'Protection', items: ['Wide-brimmed hats', 'UV protection clothing', 'Scarves and bandanas', 'Visor caps'] },
                    { category: 'Footwear', items: ['Comfortable sandals', 'Water shoes', 'Breathable sneakers', 'Beach flip-flops'] }
                ],
            },

            eventos_data: {
                es: [
                    { id: 1, title: 'Festivales de Música', text: 'Grandes escenarios al aire libre con los mejores artistas (Rock, pop, electrónica y más).' },
                    { id: 2, title: 'Cine de Verano', text: 'Proyecciones bajo las estrellas en playas, parques y terrazas. Una experiencia cinematográfica única.' },
                    { id: 3, title: 'Ferias y Festividades', text: 'Celebraciones locales, mercados artesanales, fuegos artificiales y tradiciones culturales.' },
                    { id: 4, title: 'Conciertos en Vivo', text: 'Actuaciones íntimas en pequeños venues y grandes shows en estadios.' }
                ],
                en: [
                    { id: 1, title: 'Music Festivals', text: 'Large outdoor stages with the best artists (Rock, pop, electronic, and more).' },
                    { id: 2, title: 'Summer Cinema', text: 'Screenings under the stars on beaches, parks, and terraces. A unique cinematic experience.' },
                    { id: 3, title: 'Fairs and Festivities', text: 'Local celebrations, craft markets, fireworks, and cultural traditions.' },
                    { id: 4, title: 'Live Concerts', text: 'Intimate performances in small venues and large shows in stadiums.' }
                ],
            },
        };
    },

    // Propiedades computadas para acceder a los datos traducidos fácilmente
    computed: {
        // Función general de traducción
        t() {
            return (key) => this.messages[this.currentLang][key];
        },
        // Datos específicos traducidos
        consejos() { return this.consejos_data[this.currentLang]; },
        actividades() { return this.actividades_data[this.currentLang]; },
        destinos() { return this.destinos_data[this.currentLang]; },
        moda() { return this.moda_data[this.currentLang]; },
        eventos() { return this.eventos_data[this.currentLang]; }
    },

    methods: {
        // Método para alternar entre 'es' y 'en'
        toggleLang() {
            this.currentLang = this.currentLang === 'es' ? 'en' : 'es';
        }
    },

    // El template con las clases del CSS avanzado y el v-bind para las traducciones
    template: `
        <button @click="toggleLang" class="lang-toggle">
            {{ currentLang === 'es' ? 'English' : 'Español' }} 🌐
        </button>

        <header class="header" style="background-image: url('banner_verano.jpg'); /* Reemplaza con una imagen de banner */">
            <h1>☀️ Summervibe</h1>
            <p>{{ t('tagline') }}</p>
            <button>{{ t('explore_destinations') }}</button>
            <button>{{ t('view_tips') }}</button>
        </header>

        <nav class="navbar">
            <a href="#consejos">{{ t('nav_tips') }}</a>
            <a href="#actividades">{{ t('nav_activities') }}</a>
            <a href="#destinos">{{ t('nav_destinations') }}</a>
            <a href="#moda">{{ t('nav_fashion') }}</a>
            <a href="#eventos">{{ t('nav_events') }}</a>
        </nav>

        <section id="consejos" class="section-content">
            <h2>{{ t('tips_title') }}</h2>
            <p>{{ t('tips_subtitle') }}</p>
            <div class="grid-container">
                <div class="card" v-for="c in consejos" :key="c.id">
                    <div class="card-icon">{{ c.icon }}</div>
                    <h3>{{ c.title }}</h3>
                    <p>{{ c.text }}</p>
                </div>
            </div>
        </section>
        
        <section id="actividades" class="section-content">
            <h2>{{ t('activities_title') }}</h2>
            <p>{{ t('activities_subtitle') }}</p>
            <div class="grid-container">
                <div class="card" v-for="a in actividades" :key="a.id">
                    <div class="card-icon">{{ a.icon }}</div>
                    <h3>{{ a.title }}</h3>
                    <p>{{ a.text }}</p>
                </div>
            </div>
        </section>

        <section id="destinos" class="section-content">
            <h2>{{ t('destinations_title') }}</h2>
            <p>{{ t('destinations_subtitle') }}</p>
            <div class="grid-container">
                <div class="card" v-for="d in destinos" :key="d.id">
                    <h3>{{ d.title }}</h3>
                    <h4>{{ d.region }}</h4>
                    <div class="destination-details">
                        <p>{{ d.description }}</p>
                        <p>🌡️ **{{ d.temp }}** | 📅 **{{ d.bestSeason }}**</p>
                        <details style="text-align: left; margin-top: 10px;">
                            <summary>{{ t('main_attractions') }}</summary>
                            <ul>
                                <li v-for="attr in d.attractions" :key="attr">{{ attr }}</li>
                            </ul>
                        </details>
                    </div>
                </div>
            </div>
        </section>

        <section id="moda" class="section-content">
            <h2>{{ t('fashion_title') }}</h2>
            <p>{{ t('fashion_subtitle') }}</p>
            <div class="grid-container">
                <div class="card" v-for="m in moda" :key="m.category">
                    <h3>{{ m.category }}</h3>
                    <ul>
                        <li v-for="item in m.items" :key="item">{{ item }}</li>
                    </ul>
                </div>
            </div>
        </section>

        <section id="eventos" class="section-content">
            <h2>{{ t('events_title') }}</h2>
            <p>{{ t('events_subtitle') }}</p>
            <div class="grid-container">
                <div class="card" v-for="e in eventos" :key="e.id">
                    <h3>{{ e.title }}</h3>
                    <p>{{ e.text }}</p>
                </div>
            </div>
        </section>
        
        <footer>
            <p>&copy; 2025 Summervibe. {{ t('footer_text') }}</p>
        </footer>
    `
});

// Montar la aplicación en el contenedor #app
app.mount('#app');