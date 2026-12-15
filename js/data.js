/**
 * Site content. To add a project, append an object to PROJECTS.
 *
 * Fields
 *   id           unique slug (required)
 *   category     id from CATEGORIES (required)
 *   title        { en, nl }                       (required)
 *   description  { en, nl }  basic HTML allowed   (required)
 *   note         { en, nl }  small italic footnote
 *   badge        { en, nl }
 *   image        path under assets/images/
 *   imageAlt     { en, nl }
 *   tags         { en: [...], nl: [...] }
 *   link         URL
 *   linkText     { en, nl }
 *   accent       "#hex" colour for the card
 */
const PROJECTS = [
  {
    id: "webkitten",
    category: "software",
    title: { en: "WebKitten", nl: "WebKitten" },
    description: {
      en: "My personal web development service. I build custom websites for <strong>€2 per page</strong> (up to 10 pages), aimed at hobbies, small businesses and personal portfolios.",
      nl: "Mijn persoonlijke webontwikkelservice. Ik bouw websites op maat voor <strong>€2 per pagina</strong> (maximaal 10 pagina's), voor hobby's, kleine bedrijven en persoonlijke portfolio's.",
    },
    badge: { en: "Service", nl: "Dienst" },
    tags: { en: ["Web design", "HTML/CSS", "Affordable"], nl: ["Webdesign", "HTML/CSS", "Betaalbaar"] },
    link: "https://littendekitten.github.io/webkitten",
    linkText: { en: "Visit WebKitten", nl: "Bezoek WebKitten" },
    accent: "#ff7a1a",
  },
  {
    id: "orbit",
    category: "software",
    title: { en: "Orbit AI", nl: "Orbit AI" },
    description: {
      en: "An AI chat app with Google sign-in, conversations stored in Firebase and a custom space-themed interface. It supports collapsible reasoning blocks and streams responses from the AI backend.",
      nl: "Een AI-chatapp met Google-login, gesprekken opgeslagen in Firebase en een eigen ruimtethema. De app ondersteunt inklapbare redeneerblokken en streamt antwoorden van de AI-backend.",
    },
    badge: { en: "App", nl: "App" },
    tags: { en: ["AI", "Firebase", "HTML / CSS / JS"], nl: ["AI", "Firebase", "HTML / CSS / JS"] },
    link: "https://littendekitten.github.io/orbit",
    linkText: { en: "Visit Orbit AI", nl: "Bezoek Orbit AI" },
    accent: "#3ed6c0",
  },
  {
    id: "aqualectra-canteen",
    category: "school",
    title: { en: "Miniature Aqualectra Canteen", nl: "Miniatuur Aqualectra Kantine" },
    description: {
      en: "A detailed miniature of the Aqualectra canteen. The project covered planning, design and construction of a scale model. Created together with Ivan, Julian and Joas.",
      nl: "Een gedetailleerde miniatuur van de Aqualectra kantine. Het project omvatte de planning, het ontwerp en de bouw van een schaalmodel. Gemaakt samen met Ivan, Julian en Joas.",
    },
    badge: { en: "Group project", nl: "Groepsproject" },
    image: "assets/images/aqualectra-canteen.png",
    imageAlt: { en: "Scale model of the Aqualectra canteen", nl: "Schaalmodel van de Aqualectra kantine" },
    tags: { en: ["Scale model", "Design", "Teamwork"], nl: ["Schaalmodel", "Ontwerp", "Samenwerken"] },
  },
  {
    id: "zuiderzee-museum",
    category: "school",
    title: { en: "Blue-green Algae Solution for the Zuiderzee Museum", nl: "Oplossing Blauwalg Zuiderzeemuseum" },
    description: {
      en: "A detailed miniature design of a solution to the blue-green algae problem at the Zuiderzee Museum. Created together with Fleur Neeven, Elize Epke and Felice Visser.",
      nl: "Een gedetailleerd miniatuurontwerp van een oplossing voor het blauwalgprobleem bij het Zuiderzeemuseum. Gemaakt samen met Fleur Neeven, Elize Epke en Felice Visser.",
    },
    badge: { en: "Group project", nl: "Groepsproject" },
    image: "assets/images/zuiderzee-museum.png",
    imageAlt: { en: "Scale model of the Zuiderzee Museum design", nl: "Schaalmodel van het Zuiderzeemuseum-ontwerp" },
    tags: { en: ["Scale model", "Design", "Problem solving"], nl: ["Schaalmodel", "Ontwerp", "Probleemoplossend"] },
  },
  {
    id: "antiwolf-fence",
    category: "school",
    title: { en: "AntiWolf-Fence", nl: "AntiWolvenHek" },
    description: {
      en: "A scale model of a fence designed to keep wolves out. It combines a wire-mesh panel on a bamboo frame with a warning sign, a sensor-style unit and angled barrier plates, all mounted on a grass base.",
      nl: "Een schaalmodel van een hek dat wolven moet weren. Het combineert een gaaspaneel op een bamboe frame met een waarschuwingsbord, een sensorachtige unit en schuine afschermplaten, allemaal op een grasondergrond.",
    },
    image: "assets/images/antiwolf-fence.png",
    imageAlt: { en: "AntiWolf-Fence scale model, front and side view", nl: "Schaalmodel van het AntiWolvenHek, voor- en zijaanzicht" },
    tags: { en: ["Scale model", "Design", "Prototype"], nl: ["Schaalmodel", "Ontwerp", "Prototype"] },
  },
  {
    id: "tent-canvas-roller",
    category: "school",
    title: { en: "Automatic Tent Canvas Roller", nl: "Automatische tentdoekroller" },
    description: {
      en: "A mechanical design for rolling a tent canvas up and down automatically.",
      nl: "Een mechanisch ontwerp om een tentdoek automatisch op en af te rollen.",
    },
    note: {
      en: "Note: the original photo was lost, so the image shown is AI-generated.",
      nl: "Let op: de originele foto is verloren gegaan, daarom is de getoonde afbeelding met AI gegenereerd.",
    },
    image: "assets/images/tent-canvas-roller.png",
    imageAlt: { en: "AI-generated illustration of the tent canvas roller", nl: "AI-gegenereerde illustratie van de tentdoekroller" },
    tags: { en: ["Mechanical design", "Prototype"], nl: ["Mechanisch ontwerp", "Prototype"] },
  },
  {
    id: "voice-assistant",
    category: "school",
    title: {
      en: "Voice-Controlled AI Assistant (micro:bit + Raspberry Pi)",
      nl: "Spraakgestuurde AI-assistent (micro:bit + Raspberry Pi)",
    },
    description: {
      en: "A prototype that combined a BBC micro:bit with a Raspberry Pi 4B. I programmed the micro:bit so the left button toggles the unit on and off with an audible cue, while the right button starts voice capture. The Pi was meant to convert the speech to text and pass it to an AI that answers back. The full pipeline was not completed: the AI software was not installed on the Pi and we had no headset available. Built with Ivan and Lenon.",
      nl: "Een prototype dat een BBC micro:bit combineert met een Raspberry Pi 4B. Ik programmeerde de micro:bit zo dat de linkerknop het apparaat met een geluidssignaal aan- en uitzet, en de rechterknop spraakopname start. De Pi moest de spraak naar tekst omzetten en doorgeven aan een AI die antwoord geeft. De volledige keten is niet afgerond: de AI-software was niet geïnstalleerd op de Pi en we hadden geen headset beschikbaar. Gemaakt met Ivan en Lenon.",
    },
    badge: { en: "Group project", nl: "Groepsproject" },
    image: "assets/images/voice-assistant.png",
    imageAlt: { en: "micro:bit and Raspberry Pi voice assistant prototype", nl: "Prototype van de micro:bit en Raspberry Pi spraakassistent" },
    tags: { en: ["micro:bit", "Raspberry Pi", "AI", "Prototyping"], nl: ["micro:bit", "Raspberry Pi", "AI", "Prototyping"] },
    accent: "#3ed6c0",
  },
];

const CATEGORIES = [
  { id: "software", label: { en: "Software", nl: "Software" } },
  { id: "school",   label: { en: "School projects", nl: "Schoolprojecten" } },
];
