/* Shared data + helpers (loaded on every page) */
const IMG = "assets/images/";
const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const OFFICIAL = "See the official record on gem.eg";

const CATS = ["All", "Treasures", "Statues", "Jewelry", "Funerary"];

const DEFAULT_ARTIFACTS = [
  { id: 1, name: "Golden Burial Mask of Tutankhamun", cat: "Treasures", period: "New Kingdom, 18th Dynasty",
    img: IMG + "tutankhamun-mask.jpg", pos: "center 30%",
    short: "The solid gold mask placed over the head and shoulders of the young king.",
    desc: "This solid gold mask is one of the most famous objects in the world. It covered the head and shoulders of Tutankhamun's mummy and shows the king as the gods Osiris and Re, while also being a true portrait of his face. An inscription on the back links parts of the mask to different gods for protection.",
    material: "Gold, glass, lapis lazuli, obsidian, carnelian, faience, quartzite. Width 39.3 cm",
    meaning: "It joins royal portraiture with divine protection.",
    src: "https://gem.eg/en/collection/artefacts/the-golden-burial-mask-of-tutankhamun" },
  { id: 2, name: "Colossal Statue of Ramesses II", cat: "Statues", period: "New Kingdom, 19th Dynasty",
    img: IMG + "ramses-ii.jpg", pos: "center 20%",
    short: "A towering royal statue standing inside the museum's great hall.",
    desc: "A colossal statue of King Ramesses II, shown standing and wearing a tall crown. Large royal statues like this one were made to display the power and permanence of the king.",
    material: OFFICIAL, meaning: "Large royal statues showed the power of the king.",
    src: "https://gem.eg/en/collection/artefacts/" },
  { id: 3, name: "Royal Diadem", cat: "Jewelry", period: "New Kingdom, 18th Dynasty",
    img: IMG + "royal-diadem.jpg", pos: "center",
    short: "A gold headband that was found under Tutankhamun's golden mask.",
    desc: "This diadem was hidden under the golden mask and circled the king's head. The headband is solid gold with red carnelian discs and blue glass squares. A removable vulture and uraeus cobra, symbols of rule over Upper and Lower Egypt, fitted onto the front. Two ribbons and two uraeus snakes hang from a bow at the back.",
    material: "Gold. Height 39 cm, width 11 cm, length 19 cm",
    meaning: "The vulture and cobra stood for sovereignty over the two lands.",
    src: "https://gem.eg/en/collection/artefacts/royal-diadem" },
  { id: 4, name: "Funerary Boat Model of Ukhhotep", cat: "Funerary", period: "Check the official record",
    img: IMG + "funerary-boat.jpg", pos: "center",
    short: "A small model boat with a canopy, a seated figure and crew.",
    desc: "A model boat with a canopy, a seated figure and small standing figures, linked to a person named Ukhhotep. Model boats were placed in tombs to carry the dead on their journey in the afterlife.",
    material: OFFICIAL, meaning: OFFICIAL, src: "https://gem.eg/en/collection/artefacts/" },
  { id: 5, name: "Gold-covered Falcon Statuette", cat: "Treasures", period: "Check the official record",
    img: IMG + "falcon-statue.jpg", pos: "center 30%",
    short: "A falcon with a gold-covered body and a sun disc on its head.",
    desc: "A falcon statuette with a gold-covered body and a disc above its head, standing on a wooden base. The falcon was linked to kingship and to the sky god.",
    material: OFFICIAL, meaning: OFFICIAL, src: "https://gem.eg/en/collection/artefacts/" },
  { id: 6, name: "Gallery of Ancient Statues", cat: "Statues", period: "Various periods",
    img: IMG + "statue-gallery.jpg", pos: "center",
    short: "Seated and standing figures displayed together in a dedicated gallery.",
    desc: "A row of statues of seated and standing figures, shown on dark stands in a gallery designed to let each piece be seen up close.",
    material: OFFICIAL, meaning: "Statues let a person's image and name live on.",
    src: "https://gem.eg/en/collection/artefacts/" }
];

/* Artifacts can be edited from the admin panel (saved in localStorage) */
let ARTIFACTS = load("gem_art_v3", DEFAULT_ARTIFACTS);
const refOf = b => "GEM-" + String(b.id).slice(-6);
