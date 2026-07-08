/**
 * HOSTEL DATA MANIFEST
 * =====================
 * Single source of truth for the 9 hostels.
 *
 * HOW AUTO-PHOTO-REFLECTION WORKS:
 * Each hostel has its own folder under: assets/media/images/<folder>/
 * Simply drop image files into that folder named photo1.jpg, photo2.jpg, ... photo8.jpg
 * (jpg, jpeg, png, or webp). The page automatically checks which numbered files
 * exist (up to MAX_PHOTOS_PER_HOSTEL) and displays only the ones present —
 * no code changes needed when you add or remove photos.
 *
 * To add a 10th hostel later: add one object below and create its matching folder.
 */

const MAX_PHOTOS_PER_HOSTEL = 8;
const IMAGE_EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp'];

const HOSTELS = [
  { id: 'patel',      name: 'Patel Hostel',      folder: 'patel',      tag: 'New Hostel Block 1', blurb: 'Named in honour of Sardar Vallabhbhai Patel, India\'s first Deputy Prime Minister and the "Iron Man of India," celebrated for uniting the princely states into one nation. The name reflects the unity and integrity the hostel community aims to embody. It is one of the newer residential blocks added as the campus expanded.' },
  { id: 'tilak',      name: 'Tilak Hostel',      folder: 'tilak',      tag: 'New Hostel Block 2', blurb: 'Named after Bal Gangadhar Tilak, a fiery freedom fighter and social reformer known for the call "Swaraj is my birthright." His spirit of discipline and self-reliance inspires the hostel\'s ethos. Part of the newer cluster of hostel blocks on campus.' },
  { id: 'azad',       name: 'Azad Hostel',       folder: 'azad',       tag: 'New Hostel Block 3', blurb: 'Named after Chandrashekhar Azad, the revolutionary freedom fighter whose name literally means "free." He symbolizes courage and an unbreakable resolve, values the hostel community aspires to. Part of the newer hostel block cluster nearer the Vatika park.' },
  { id: 'atri',       name: 'Atri Hostel',       folder: 'atri',       tag: 'New Hostel Block 4', blurb: 'Named after Atri, one of the revered Saptarishi (Seven Great Sages) of Indian tradition, known for wisdom and deep meditative focus. The name evokes a spirit of learning and introspection. It rounds out the new hostel block cluster on campus.' },
  { id: 'ashoka',     name: 'Ashoka Hostel',     folder: 'ashoka',     tag: 'Hostel H4',          blurb: 'Named after Emperor Ashoka the Great, whose reign transformed conquest into compassion and whose edicts still guide principles of governance today. The name reflects growth, transformation, and responsibility. Home to a vibrant, close-knit student community.' },
  { id: 'aryabhatta', name: 'Aryabhatta Hostel', folder: 'aryabhatta', tag: 'Hostel H2',          blurb: 'Named after Aryabhatta, the pioneering 5th-century mathematician-astronomer who calculated the value of pi and explained the rotation of the Earth. The name celebrates scientific curiosity and academic excellence. Located centrally within the older hostel cluster.' },
  { id: 'bhaskara',   name: 'Bhaskara Hostel',   folder: 'bhaskara',   tag: 'Hostel H3',          blurb: 'Named after Bhaskara (Bhaskaracharya), the renowned mathematician-astronomer known for his work on algebra and calculus centuries ahead of his time. The name honours precision and analytical thinking. Positioned adjacent to the sports courts.' },
  { id: 'gargi',      name: 'Gargi Hostel',      folder: 'gargi',      tag: 'Hostel H6',          blurb: 'Named after Gargi Vachaknavi, one of ancient India\'s most respected woman philosophers and scholars, celebrated for her command over Vedic knowledge and fearless intellectual debate. Fittingly, this is the institute\'s dedicated women\'s hostel, with an in-house mess for added safety and comfort.' },
  { id: 'siang',      name: 'Siang Hostel',      folder: 'siang',      tag: 'Hostel H7',          blurb: 'Named after the Siang river of Arunachal Pradesh, one of the major tributaries that becomes the Brahmaputra. The name reflects the flow, continuity, and calm that define hostel life. Known for its close, community-driven atmosphere.' },
];
