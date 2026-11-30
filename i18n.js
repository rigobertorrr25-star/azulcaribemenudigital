// ============ TEXTOS DE INTERFAZ (ES / EN / PT) ============
// Para agregar un idioma nuevo: copia uno de estos bloques, tradúcelo,
// y agrega su código (ej. "fr") a LANGS más abajo.

const LANGS = [
  { code: "es", label: "ES", name: "Español" },
  { code: "en", label: "EN", name: "English" },
  { code: "pt", label: "PT", name: "Português" },
  { code: "fr", label: "FR", name: "Français" },
];

const UI = {
  es: {
    tagline: "Cocina caribeña · Cartagena de Indias, Colombia",
    venueEyebrow: "Coctelería de autor",
    infoBtn: "Información",
    reserveBtn: "Reservar",
    searchPlaceholder: "Buscar en el menú… (ej. camarones, café, ron)",
    catAll: "Todo",
    catDestacados: "★ Destacados",
    destacadosTitle: "★ Destacados",
    productWord: "producto",
    productWordPlural: "productos",
    emptyState: "No encontramos productos con esos filtros.<br>Prueba quitando alguno.",
    addToOrder: "Agregar al pedido",
    inOrder: "En pedido",
    trago: "Trago",
    botella: "Botella",
    yourOrder: "Tu pedido",
    total: "Total",
    notePlaceholder: "Notas del pedido (mesa, alergias, etc.) — opcional",
    sendWhatsapp: "Enviar pedido por WhatsApp",
    clearCart: "Vaciar pedido",
    emptyCart: "Tu pedido está vacío.<br>Agrega productos del menú para empezar.",
    each: "c/u",
    remove: "Quitar",
    confirmClear: "¿Vaciar todo el pedido?",
    footNote: "Precios en pesos colombianos (COP) · Disfrute con moderación",
    toastAdded: "Agregado al pedido",
    infoHeader: "Información",
    infoWhatsapp: "Pedidos por WhatsApp al enviar tu carrito",
    infoPrices: "Precios en pesos colombianos (COP)",
    infoCuisine: "Cocina caribeña con raíces haitianas, colombianas y canadienses",
    splashLoading: "Cargando el menú…",
    splashSub: "Lounge · Bienvenidos",
    statusOpen: "Abierto ahora",
    langBtn: "Idioma",
    pourEyebrow: "Coctelería de autor",
    pourTitle: "El arte de servir <span>Azul Caribe</span>",
    pourNote: "Descúbrelos en la carta",
  },
  en: {
    tagline: "Caribbean cuisine · Cartagena de Indias, Colombia",
    venueEyebrow: "Craft Cocktails",
    infoBtn: "Info",
    reserveBtn: "Book a Table",
    searchPlaceholder: "Search the menu… (e.g. shrimp, coffee, rum)",
    catAll: "All",
    catDestacados: "★ Featured",
    destacadosTitle: "★ Featured",
    productWord: "item",
    productWordPlural: "items",
    emptyState: "We couldn't find products with those filters.<br>Try removing one.",
    addToOrder: "Add to order",
    inOrder: "In order",
    trago: "Shot",
    botella: "Bottle",
    yourOrder: "Your Order",
    total: "Total",
    notePlaceholder: "Order notes (table, allergies, etc.) — optional",
    sendWhatsapp: "Send order via WhatsApp",
    clearCart: "Clear order",
    emptyCart: "Your order is empty.<br>Add products from the menu to get started.",
    each: "each",
    remove: "Remove",
    confirmClear: "Clear the whole order?",
    footNote: "Prices in Colombian pesos (COP) · Please enjoy responsibly",
    toastAdded: "Added to order",
    infoHeader: "Info",
    infoWhatsapp: "Orders via WhatsApp when you send your cart",
    infoPrices: "Prices in Colombian pesos (COP)",
    infoCuisine: "Caribbean cuisine with Haitian, Colombian and Canadian roots",
    splashLoading: "Loading the menu…",
    splashSub: "Lounge · Welcome",
    statusOpen: "Open now",
    langBtn: "Language",
    pourEyebrow: "Craft Cocktails",
    pourTitle: "The art of serving <span>Azul Caribe</span>",
    pourNote: "Discover them on the menu",
  },
  pt: {
    tagline: "Cozinha caribenha · Cartagena de Indias, Colômbia",
    venueEyebrow: "Coquetelaria Autoral",
    infoBtn: "Informações",
    reserveBtn: "Reservar",
    searchPlaceholder: "Buscar no cardápio… (ex. camarão, café, rum)",
    catAll: "Tudo",
    catDestacados: "★ Destaques",
    destacadosTitle: "★ Destaques",
    productWord: "produto",
    productWordPlural: "produtos",
    emptyState: "Não encontramos produtos com esses filtros.<br>Tente remover algum.",
    addToOrder: "Adicionar ao pedido",
    inOrder: "No pedido",
    trago: "Dose",
    botella: "Garrafa",
    yourOrder: "Seu pedido",
    total: "Total",
    notePlaceholder: "Notas do pedido (mesa, alergias, etc.) — opcional",
    sendWhatsapp: "Enviar pedido pelo WhatsApp",
    clearCart: "Esvaziar pedido",
    emptyCart: "Seu pedido está vazio.<br>Adicione produtos do cardápio para começar.",
    each: "cada",
    remove: "Remover",
    confirmClear: "Esvaziar todo o pedido?",
    footNote: "Preços em pesos colombianos (COP) · Aproveite com moderação",
    toastAdded: "Adicionado ao pedido",
    infoHeader: "Informações",
    infoWhatsapp: "Pedidos pelo WhatsApp ao enviar seu carrinho",
    infoPrices: "Preços em pesos colombianos (COP)",
    infoCuisine: "Cozinha caribenha com raízes haitianas, colombianas e canadenses",
    splashLoading: "Carregando o cardápio…",
    splashSub: "Lounge · Bem-vindos",
    statusOpen: "Aberto agora",
    langBtn: "Idioma",
    pourEyebrow: "Coquetelaria Autoral",
    pourTitle: "A arte de servir <span>Azul Caribe</span>",
    pourNote: "Descubra-os no cardápio",
  },
  fr: {
    tagline: "Cuisine caraïbe · Carthagène des Indes, Colombie",
    venueEyebrow: "Cocktails d'Auteur",
    infoBtn: "Infos",
    reserveBtn: "Réserver",
    searchPlaceholder: "Rechercher dans le menu… (ex. crevettes, café, rhum)",
    catAll: "Tout",
    catDestacados: "★ À la Une",
    destacadosTitle: "★ À la Une",
    productWord: "produit",
    productWordPlural: "produits",
    emptyState: "Nous n'avons trouvé aucun produit avec ces filtres.<br>Essayez d'en retirer un.",
    addToOrder: "Ajouter à la commande",
    inOrder: "Dans la commande",
    trago: "Verre",
    botella: "Bouteille",
    yourOrder: "Votre commande",
    total: "Total",
    notePlaceholder: "Notes de commande (table, allergies, etc.) — facultatif",
    sendWhatsapp: "Envoyer la commande via WhatsApp",
    clearCart: "Vider la commande",
    emptyCart: "Votre commande est vide.<br>Ajoutez des produits du menu pour commencer.",
    each: "chacun",
    remove: "Retirer",
    confirmClear: "Vider toute la commande ?",
    footNote: "Prix en pesos colombiens (COP) · Consommez avec modération",
    toastAdded: "Ajouté à la commande",
    infoHeader: "Infos",
    infoWhatsapp: "Commandes par WhatsApp en envoyant votre panier",
    infoPrices: "Prix en pesos colombiens (COP)",
    infoCuisine: "Cuisine caraïbe aux racines haïtiennes, colombiennes et canadiennes",
    splashLoading: "Chargement du menu…",
    splashSub: "Lounge · Bienvenue",
    statusOpen: "Ouvert maintenant",
    langBtn: "Langue",
    pourEyebrow: "Cocktails d'Auteur",
    pourTitle: "L'art de servir <span>Azul Caribe</span>",
    pourNote: "Découvrez-les sur la carte",
  },
};

// ============ MENSAJES DE WHATSAPP (pedido y reserva) ============
// Se arman en el idioma que el cliente tiene seleccionado en la página
// (currentLang), no siempre en español.
const WA = {
  es: {
    orderHeader: "🌴 *Nuevo pedido — Azul Caribe Lounge* 🌊",
    myOrder: "🧾 *Mi pedido*",
    variantBottle: " (Botella)",
    variantShot: " (Trago)",
    subtotal: "🧮 Subtotal:",
    tip: "🙏 Servicio voluntario (10%):",
    total: "💰 *Total con servicio:",
    tipNote: "_El servicio es voluntario; si prefieres no incluirlo, avísanos._",
    noteLabel: "📝 *Nota:*",
    orderClosing: "🙌 ¡Gracias! Quedo atento/a a la confirmación.",
    reservation: `🌴 ¡Hola! Quiero hacer una reserva en *Azul Caribe Lounge* 🌊

Estos son mis datos:

📋 *1. Datos principales*
👤 Nombre completo (titular de la reserva):
👥 Número de personas:
📅 Fecha y hora deseada:
🎉 Motivo de la celebración: (Cena casual / Aniversario / Reunión de negocios / Despedida de soltero/a / Cumpleaños / Otro)

🎂 *2. Si es un cumpleaños*
🥳 Nombre de quien cumple años:
✨ Preparación especial que me gustaría: (pastel de la casa, decoración temática, brindis sorpresa, etc.)

🍴 *3. Restricciones alimentarias*
❗ Alergias o restricciones de algún asistente: (intolerancias, vegetariano/vegano, sin gluten, sin lactosa… o "Ninguna")

🙌 Quedo atento/a a la confirmación de disponibilidad. ¡Gracias!`,
  },
  en: {
    orderHeader: "🌴 *New order — Azul Caribe Lounge* 🌊",
    myOrder: "🧾 *My order*",
    variantBottle: " (Bottle)",
    variantShot: " (Shot)",
    subtotal: "🧮 Subtotal:",
    tip: "🙏 Voluntary service (10%):",
    total: "💰 *Total with service:",
    tipNote: "_Service is voluntary; let us know if you'd rather not include it._",
    noteLabel: "📝 *Note:*",
    orderClosing: "🙌 Thank you! I'll be waiting for confirmation.",
    reservation: `🌴 Hi! I'd like to make a reservation at *Azul Caribe Lounge* 🌊

Here are my details:

📋 *1. Main details*
👤 Full name (reservation holder):
👥 Number of guests:
📅 Preferred date and time:
🎉 Occasion: (Casual dinner / Anniversary / Business meeting / Bachelor(ette) party / Birthday / Other)

🎂 *2. If it's a birthday*
🥳 Name of the birthday person:
✨ Special touch I'd like: (house cake, themed decoration, surprise toast, etc.)

🍴 *3. Dietary restrictions*
❗ Allergies or restrictions for any guest: (intolerances, vegetarian/vegan, gluten-free, dairy-free… or "None")

🙌 Looking forward to the confirmation. Thank you!`,
  },
  pt: {
    orderHeader: "🌴 *Novo pedido — Azul Caribe Lounge* 🌊",
    myOrder: "🧾 *Meu pedido*",
    variantBottle: " (Garrafa)",
    variantShot: " (Dose)",
    subtotal: "🧮 Subtotal:",
    tip: "🙏 Serviço voluntário (10%):",
    total: "💰 *Total com serviço:",
    tipNote: "_O serviço é voluntário; avise-nos se preferir não incluí-lo._",
    noteLabel: "📝 *Nota:*",
    orderClosing: "🙌 Obrigado! Fico no aguardo da confirmação.",
    reservation: `🌴 Olá! Gostaria de fazer uma reserva no *Azul Caribe Lounge* 🌊

Aqui estão meus dados:

📋 *1. Dados principais*
👤 Nome completo (titular da reserva):
👥 Número de pessoas:
📅 Data e horário desejados:
🎉 Motivo da comemoração: (Jantar casual / Aniversário de casamento / Reunião de negócios / Despedida de solteiro(a) / Aniversário / Outro)

🎂 *2. Se for um aniversário*
🥳 Nome do aniversariante:
✨ Preparação especial que eu gostaria: (bolo da casa, decoração temática, brinde surpresa, etc.)

🍴 *3. Restrições alimentares*
❗ Alergias ou restrições de algum convidado: (intolerâncias, vegetariano/vegano, sem glúten, sem lactose… ou "Nenhuma")

🙌 Fico no aguardo da confirmação de disponibilidade. Obrigado!`,
  },
  fr: {
    orderHeader: "🌴 *Nouvelle commande — Azul Caribe Lounge* 🌊",
    myOrder: "🧾 *Ma commande*",
    variantBottle: " (Bouteille)",
    variantShot: " (Verre)",
    subtotal: "🧮 Sous-total :",
    tip: "🙏 Service volontaire (10 %) :",
    total: "💰 *Total avec service :",
    tipNote: "_Le service est volontaire ; dites-le-nous si vous préférez ne pas l'inclure._",
    noteLabel: "📝 *Note :*",
    orderClosing: "🙌 Merci ! J'attends la confirmation.",
    reservation: `🌴 Bonjour ! Je souhaite réserver une table au *Azul Caribe Lounge* 🌊

Voici mes informations :

📋 *1. Informations principales*
👤 Nom complet (titulaire de la réservation) :
👥 Nombre de personnes :
📅 Date et heure souhaitées :
🎉 Motif de la célébration : (Dîner décontracté / Anniversaire de mariage / Réunion d'affaires / Enterrement de vie de garçon/fille / Anniversaire / Autre)

🎂 *2. S'il s'agit d'un anniversaire*
🥳 Nom de la personne fêtée :
✨ Préparation spéciale souhaitée : (gâteau maison, décoration à thème, toast surprise, etc.)

🍴 *3. Restrictions alimentaires*
❗ Allergies ou restrictions d'un invité : (intolérances, végétarien/végan, sans gluten, sans lactose… ou "Aucune")

🙌 J'attends la confirmation de disponibilité. Merci !`,
  },
};
function wa(key) { return (WA[currentLang] && WA[currentLang][key]) || WA.es[key]; }

// Nombre corto del tag para las etiquetas dentro de tarjetas/modal (sin emoji)

const BADGE_LABELS = {
  es: { favorito: "Favorito", mustTry: "Imperdible", chef: "Selección del Chef", bartender: "Selección del Bartender", nuevo: "Nuevo" },
  en: { favorito: "Favorite", mustTry: "Must Try", chef: "Chef's Pick", bartender: "Bartender's Pick", nuevo: "New" },
  pt: { favorito: "Favorito", mustTry: "Imperdível", chef: "Escolha do Chef", bartender: "Escolha do Bartender", nuevo: "Novo" },
  fr: { favorito: "Favori", mustTry: "Incontournable", chef: "Choix du Chef", bartender: "Choix du Barman", nuevo: "Nouveau" },
};

// ============ IDIOMA ACTUAL ============
let currentLang = localStorage.getItem("azulcaribe_lang") || "es";
if (!UI[currentLang]) currentLang = "es";

function t(key) { return UI[currentLang][key]; }
function setLang(lang) {
  if (!UI[lang]) return;
  currentLang = lang;
  localStorage.setItem("azulcaribe_lang", lang);
  document.documentElement.lang = lang;
}

// ============ TEXTOS DEL DISEÑO v17 (portada, menú, nosotros y contacto) ============
Object.assign(UI.es, {
  journey0: "Bienvenido a Azul Caribe", journey4: "Coctelería de autor", journey5: "Arte del Caribe en cada rincón", journey1: "Baja al lounge", journey2: "Pasa por la barra", journey3: "Y empieza la fiesta", journeyHint: "Desliza hacia abajo", navLounge: "El Lounge", navRewards: "Premios", navLocation: "Ubicación", reserveTable: "Reservar mesa", exploreMenu: "Explorar el menú", heroSub: "Alma Haitiana, Ritmo Caribeño y Coctelería de Autor · Cartagena", loungeTitle: "Entra al lounge", tasteTitle: "Un sabor de nuestra cocina y bar", fullMenuBtn: "Ver menú completo y precios", navMenu: "Menú", navAbout: "Nosotros", navStory: "Historia", storyBtn: "Conoce nuestra historia", navStamps: "Sellos", stampsBtn: "Tarjeta de sellos: gana premios", navContact: "Contacto", cartBtn: "Pedido",
  heroText: "Cocina caribeña con raíces haitianas, colombianas y canadienses, café desde el desayuno y cócteles de autor en La Matuna. Mira la carta, arma tu pedido y envíalo por WhatsApp.",
  heroCta: "Ver el menú",
  menuTitle: "Nuestro menú", menuSub: "Platos y bebidas con foto y precio en pesos colombianos.",
  addBtn: "Agregar", chooseBtn: "Elegir",
  aboutEyebrow: "Nuestra cocina", aboutTitle: "El Caribe en una mesa de La Matuna",
  aboutText: "Azul Caribe nace de la unión de tres culturas: Haití, Colombia y Canadá. Aquí encuentras griot con chicharrón, sancocho, patacones y pesca del día, con invitados del Perú como el ceviche y el lomo saltado; en la barra, mojitos, margaritas de maracuyá y clásicos como el Negroni.",
  aboutB1: "Desayunos, platos fuertes y aperitivos para compartir",
  aboutB2: "Café, jugos naturales y limonadas",
  aboutB3: "Coctelería de autor, vinos y cervezas",
  contactTitle: "Ubicación y reservas", cAddress: "Dirección", cReserve: "Reservas", cOrders: "Pedidos",
});
Object.assign(UI.en, {
  journey0: "Welcome to Azul Caribe", journey4: "Signature cocktails", journey5: "Caribbean art in every corner", journey1: "Step down into the lounge", journey2: "Stop by the bar", journey3: "And the party begins", journeyHint: "Scroll down", navLounge: "The Lounge", navRewards: "Rewards", navLocation: "Location", reserveTable: "Reserve a table", exploreMenu: "Explore the menu", heroSub: "Haitian Soul, Caribbean Rhythm & Signature Cocktails · Cartagena", loungeTitle: "Step inside the lounge", tasteTitle: "A taste of the kitchen & bar", fullMenuBtn: "View full menu & prices", navMenu: "Menu", navAbout: "About", navStory: "Our story", storyBtn: "Read our story", navStamps: "Rewards", stampsBtn: "Stamp card: earn rewards", navContact: "Contact", cartBtn: "Order",
  heroText: "Caribbean cooking with Haitian, Colombian and Canadian roots, coffee from breakfast on and signature cocktails in La Matuna. Browse the menu, build your order and send it on WhatsApp.",
  heroCta: "See the menu",
  menuTitle: "Our menu", menuSub: "Dishes and drinks with photos and prices in Colombian pesos.",
  addBtn: "Add", chooseBtn: "Choose",
  aboutEyebrow: "Our kitchen", aboutTitle: "The Caribbean at a table in La Matuna",
  aboutText: "Azul Caribe was born from three cultures coming together: Haiti, Colombia and Canada. You'll find griot with chicharrón, sancocho, patacones and the catch of the day, with guests from Peru like ceviche and lomo saltado; at the bar, mojitos, passion fruit margaritas and classics like the Negroni.",
  aboutB1: "Breakfast, mains and starters to share",
  aboutB2: "Coffee, fresh juices and lemonades",
  aboutB3: "Signature cocktails, wine and beer",
  contactTitle: "Location & reservations", cAddress: "Address", cReserve: "Reservations", cOrders: "Orders",
});
Object.assign(UI.pt, {
  journey0: "Bem-vindo ao Azul Caribe", journey4: "Coquetelaria autoral", journey5: "Arte do Caribe em cada canto", journey1: "Desça ao lounge", journey2: "Passe pelo bar", journey3: "E a festa começa", journeyHint: "Deslize para baixo", navLounge: "O Lounge", navRewards: "Prêmios", navLocation: "Localização", reserveTable: "Reservar mesa", exploreMenu: "Explorar o cardápio", heroSub: "Alma Haitiana, Ritmo Caribenho e Coquetelaria Autoral · Cartagena", loungeTitle: "Entre no lounge", tasteTitle: "Um gostinho da nossa cozinha e bar", fullMenuBtn: "Ver cardápio completo e preços", navMenu: "Cardápio", navAbout: "Sobre nós", navStory: "Nossa história", storyBtn: "Conheça nossa história", navStamps: "Selos", stampsBtn: "Cartão de selos: ganhe prêmios", navContact: "Contato", cartBtn: "Pedido",
  heroText: "Cozinha caribenha com raízes haitianas, colombianas e canadenses, café desde o café da manhã e coquetéis autorais em La Matuna. Veja o cardápio, monte seu pedido e envie pelo WhatsApp.",
  heroCta: "Ver o cardápio",
  menuTitle: "Nosso cardápio", menuSub: "Pratos e bebidas com foto e preço em pesos colombianos.",
  addBtn: "Adicionar", chooseBtn: "Escolher",
  aboutEyebrow: "Nossa cozinha", aboutTitle: "O Caribe em uma mesa de La Matuna",
  aboutText: "O Azul Caribe nasce da união de três culturas: Haiti, Colômbia e Canadá. Aqui você encontra griot com chicharrón, sancocho, patacones e o peixe do dia, com convidados do Peru como o ceviche e o lomo saltado; no bar, mojitos, margaritas de maracujá e clássicos como o Negroni.",
  aboutB1: "Café da manhã, pratos principais e aperitivos para dividir",
  aboutB2: "Café, sucos naturais e limonadas",
  aboutB3: "Coquetelaria autoral, vinhos e cervejas",
  contactTitle: "Localização e reservas", cAddress: "Endereço", cReserve: "Reservas", cOrders: "Pedidos",
});
Object.assign(UI.fr, {
  journey0: "Bienvenue à Azul Caribe", journey4: "Cocktails signature", journey5: "L’art caribéen à chaque recoin", journey1: "Descendez au lounge", journey2: "Passez au bar", journey3: "Et la fête commence", journeyHint: "Faites défiler", navLounge: "Le Lounge", navRewards: "Cadeaux", navLocation: "Adresse", reserveTable: "Réserver une table", exploreMenu: "Explorer le menu", heroSub: "Âme haïtienne, rythme caribéen et cocktails signature · Carthagène", loungeTitle: "Entrez dans le lounge", tasteTitle: "Un avant-goût de notre cuisine et de notre bar", fullMenuBtn: "Voir le menu complet et les prix", navMenu: "Menu", navAbout: "À propos", navStory: "Notre histoire", storyBtn: "Découvrez notre histoire", navStamps: "Fidélité", stampsBtn: "Carte de fidélité : gagnez des cadeaux", navContact: "Contact", cartBtn: "Commande",
  heroText: "Cuisine caribéenne aux racines haïtiennes, colombiennes et canadiennes, café dès le petit-déjeuner et cocktails signature à La Matuna. Parcourez la carte, composez votre commande et envoyez-la sur WhatsApp.",
  heroCta: "Voir le menu",
  menuTitle: "Notre menu", menuSub: "Plats et boissons avec photo et prix en pesos colombiens.",
  addBtn: "Ajouter", chooseBtn: "Choisir",
  aboutEyebrow: "Notre cuisine", aboutTitle: "Les Caraïbes à une table de La Matuna",
  aboutText: "Azul Caribe est né de la rencontre de trois cultures : Haïti, la Colombie et le Canada. Vous y trouverez du griot au chicharrón, du sancocho, des patacones et la pêche du jour, avec des invités du Pérou comme le ceviche et le lomo saltado ; au bar, des mojitos, des margaritas au fruit de la passion et des classiques comme le Negroni.",
  aboutB1: "Petits-déjeuners, plats et entrées à partager",
  aboutB2: "Café, jus naturels et limonades",
  aboutB3: "Cocktails signature, vins et bières",
  contactTitle: "Adresse et réservations", cAddress: "Adresse", cReserve: "Réservations", cOrders: "Commandes",
});

// Franja de reseñas en Tripadvisor
Object.assign(UI.es, { reviewText: "¿Te gustó tu visita? Déjanos tu reseña en Tripadvisor", reviewBtn: "Ver en Tripadvisor" });
Object.assign(UI.en, { reviewText: "Enjoyed your visit? Leave us a review on Tripadvisor", reviewBtn: "See on Tripadvisor" });
Object.assign(UI.pt, { reviewText: "Gostou da visita? Deixe sua avaliação no Tripadvisor", reviewBtn: "Ver no Tripadvisor" });
Object.assign(UI.fr, { reviewText: "Vous avez aimé votre visite ? Laissez-nous un avis sur Tripadvisor", reviewBtn: "Voir sur Tripadvisor" });

// Franja de reseñas con Google y Tripadvisor
Object.assign(UI.es, { reviewText: "¿Te gustó tu visita? Déjanos tu reseña", reviewGoogle: "Reseña en Google" });
Object.assign(UI.en, { reviewText: "Enjoyed your visit? Leave us a review", reviewGoogle: "Review on Google" });
Object.assign(UI.pt, { reviewText: "Gostou da visita? Deixe sua avaliação", reviewGoogle: "Avaliar no Google" });
Object.assign(UI.fr, { reviewText: "Vous avez aimé votre visite ? Laissez-nous un avis", reviewGoogle: "Avis sur Google" });
