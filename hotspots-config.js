/* =====================================================================
   HOTSPOT MASTER LIST — 42 hotspots, 14 blocks, Cuddalore District
   Recovered from the original hotspot-monitor-live.html registry.
   Same IDs as before, so existing printed QR codes still work.
   ===================================================================== */

const HOTSPOTS = [
  // BLOCK: Annagramam
  { id: "HS-ANG-001", name: "Kilkavarapattu (SH 9)", block: "Annagramam", village: "Kilkavarapattu · Pin 607112", lat: 11.787983, lng: 79.603587 },
  { id: "HS-ANG-002", name: "Opp. Rasi Mahal, Balaji Nagar", block: "Annagramam", village: "Melpattampakkam · Pin 607104", lat: 11.787972, lng: 79.622509 },
  { id: "HS-ANG-003", name: "Roadside near Rajapalayam", block: "Annagramam", village: "Rajapalayam · Pin 607112", lat: 11.809632, lng: 79.568112 },
  // BLOCK: Kumaratchi
  { id: "HS-KMT-001", name: "Thandeswaranallur (near Chidambaram)", block: "Kumaratchi", village: "Chidambaram · Pin 608001", lat: 11.405912, lng: 79.682667 },
  { id: "HS-KMT-002", name: "Mudhaliyar Street", block: "Kumaratchi", village: "Elleri · Pin 608303", lat: 11.303969, lng: 79.569996 },
  { id: "HS-KMT-003", name: "Near Vilathur Thirupaniyapuram", block: "Kumaratchi", village: "Nedumbur GP area · Pin 608302 (approx GPS)", lat: 11.265, lng: 79.555 },
  // BLOCK: Kurinjipadi
  { id: "HS-KRJ-001", name: "Kumaran St", block: "Kurinjipadi", village: "Valudambattu · Pin 607301 (approx GPS)", lat: 11.575, lng: 79.605 },
  { id: "HS-KRJ-002", name: "Roadside dump near fields", block: "Kurinjipadi", village: "Kambalimedu · Pin 608801", lat: 11.616237, lng: 79.731856 },
  { id: "HS-KRJ-003", name: "Ashok Nagar", block: "Kurinjipadi", village: "Neyveli T.S · Pin 607308", lat: 11.619693, lng: 79.55301 },
  // BLOCK: Parangipettai
  { id: "HS-PGT-001", name: "D.T.K Nagar drain", block: "Parangipettai", village: "Pallippadai · Pin 608001", lat: 11.411357, lng: 79.693292 },
  { id: "HS-PGT-002", name: "Roadside near Cpfh+rp8", block: "Parangipettai", village: "Pinnathur · Pin 608102", lat: 11.424576, lng: 79.72967 },
  { id: "HS-PGT-003", name: "Sdagoban Nagar/Vaageesan Nagar", block: "Parangipettai", village: "C.Kothangudi · Pin 608001", lat: 11.399414, lng: 79.701656 },
  // BLOCK: Melbhuvanagiri
  { id: "HS-MBG-001", name: "Near temple (Fjxw+pwq)", block: "Melbhuvanagiri", village: "Chokkankollai · Pin 608601", lat: 11.499941, lng: 79.647617 },
  { id: "HS-MBG-002", name: "MRV Nagar Rd", block: "Melbhuvanagiri", village: "Lalpuram · Pin 608602", lat: 11.4206978, lng: 79.6801801 },
  { id: "HS-MBG-003", name: "East Coast Rd (lakeside)", block: "Melbhuvanagiri", village: "C.Mutlur · Pin 608102", lat: 11.444212, lng: 79.709137 },
  // BLOCK: Nallur
  { id: "HS-NLR-001", name: "South St (H57j+8wf)", block: "Nallur", village: "Nagar · Pin 606302", lat: 11.56243, lng: 79.182775 },
  { id: "HS-NLR-002", name: "Opp. Kaliyamedu (approx GPS)", block: "Nallur", village: "Poolambadi · Pin 606304", lat: 11.555, lng: 79.16 },
  { id: "HS-NLR-003", name: "Near CNG station (approx GPS)", block: "Nallur", village: "Periyanesalur/Veppur · Pin 606304", lat: 11.5381, lng: 79.13 },
  // BLOCK: Srimushnam
  { id: "HS-SMS-001", name: "Roadside (8cwq+6gv)", block: "Srimushnam", village: "Ramapuram · Pin 608701", lat: 11.345904, lng: 79.438677 },
  { id: "HS-SMS-002", name: "Sathavattam (9fx5+3fw)", block: "Srimushnam", village: "Kanur · Pin 608701", lat: 11.397628, lng: 79.45906 },
  { id: "HS-SMS-003", name: "Near banyan tree (9fqp+v92)", block: "Srimushnam", village: "Valasakkadu · Pin 608701", lat: 11.389642, lng: 79.485127 },
  // BLOCK: Mangalur
  { id: "HS-MGL-001", name: "Kallur Road", block: "Mangalur", village: "Podaiyur Ma · Pin 606111", lat: 11.479095, lng: 79.044556 },
  { id: "HS-MGL-002", name: "Roadside dump (Gx6w+rp4)", block: "Mangalur", village: "Malayanur · Pin 606108", lat: 11.511037, lng: 78.997068 },
  { id: "HS-MGL-003", name: "Roadside (G285+893)", block: "Mangalur", village: "Mangalur · Pin 606108", lat: 11.515613, lng: 79.00715 },
  // BLOCK: Kammapuram
  { id: "HS-KMP-001", name: "Manthakarai (F8wx+j59)", block: "Kammapuram", village: "Karkudal · Pin 606003", lat: 11.496809, lng: 79.347687 },
  { id: "HS-KMP-002", name: "Near Rajalakshmi Mandapam", block: "Kammapuram", village: "Periyakurichi · Pin 607802", lat: 11.539613, lng: 79.492737 },
  { id: "HS-KMP-003", name: "Roadside (Fc7q+jr)", block: "Kammapuram", village: "Puthur K. (Siruvarapur) · Pin 606103", lat: 11.46343, lng: 79.43935 },
  // BLOCK: Keerapalayam
  { id: "HS-KRP-001", name: "Vellaru Riv Bridge (approx GPS)", block: "Keerapalayam", village: "Allur/Boothangudi · Pin 608702", lat: 11.43, lng: 79.545 },
  { id: "HS-KRP-002", name: "Near STOP sign (Cmm3+8p)", block: "Keerapalayam", village: "Keerapalayam · Pin 608602", lat: 11.433424, lng: 79.654987 },
  { id: "HS-KRP-003", name: "Sethiyathope-Chidambaram Rd", block: "Keerapalayam", village: "Parathurchavadi (Orathur) · Pin 608201", lat: 11.425729, lng: 79.577392 },
  // BLOCK: Panruti
  { id: "HS-PNR-001", name: "Bus Stop near lake (Kumbakonam-Chennai Rd)", block: "Panruti", village: "Kadampuliyur · Pin 607103", lat: 11.701371, lng: 79.55107 },
  { id: "HS-PNR-002", name: "Roadside (Qhr3+jh)", block: "Panruti", village: "Lakshminarayanpuram · Pin 607106", lat: 11.793188, lng: 79.554078 },
  { id: "HS-PNR-003", name: "Roadside (Rh2c+xjq)", block: "Panruti", village: "Poongunam · Pin 607112", lat: 11.804232, lng: 79.570814 },
  // BLOCK: Cuddalore
  { id: "HS-CDL-001", name: "Plot 36 Podhu Poni Nagar (approx GPS)", block: "Cuddalore", village: "Chinnakanganankuppam · Pin 607402", lat: 11.755, lng: 79.76 },
  { id: "HS-CDL-002", name: "Devanathaswamy Nagar riverbank", block: "Cuddalore", village: "Kumarapettai · Pin 607401", lat: 11.745184, lng: 79.708603 },
  { id: "HS-CDL-003", name: "Mariyamman Koil St (opp. Varakalpattu)", block: "Cuddalore", village: "Parikkalpattu · Pin 607109", lat: 11.7673, lng: 79.705296 },
  // BLOCK: Kattumannarkoil
  { id: "HS-KTM-001", name: "Roadside (6g9v+w6x)", block: "Kattumannarkoil", village: "Ayangudi · Pin 608306", lat: 11.220114, lng: 79.543237 },
  { id: "HS-KTM-002", name: "Roadside dump", block: "Kattumannarkoil", village: "Palanchanallur · Pin 608301", lat: 11.284181, lng: 79.503475 },
  { id: "HS-KTM-003", name: "Village road (7g27+4gh)", block: "Kattumannarkoil", village: "Veeranandapuram · Pin 608301", lat: 11.252427, lng: 79.513388 },
  // BLOCK: Virudhachalam
  { id: "HS-VRD-001", name: "SH 140 (approx GPS)", block: "Virudhachalam", village: "Rajendrapattinam/Chinnathukurichi · Pin 606111", lat: 11.525, lng: 79.355 },
  { id: "HS-VRD-002", name: "Roadside (J6cw+vrc)", block: "Virudhachalam", village: "Kattuparur · Pin 606104", lat: 11.622189, lng: 79.246348 },
  { id: "HS-VRD-003", name: "Field path (G7j9+68w)", block: "Virudhachalam", village: "Paravalur · Pin 606003", lat: 11.531073, lng: 79.268382 },
];

/* =====================================================================
   BACKEND CONFIG
   ===================================================================== */
const CONFIG = {
  CLOUDINARY_CLOUD_NAME: "cf5qh1jx",
  CLOUDINARY_UPLOAD_PRESET: "sodl3cls",
  CLOUDINARY_FOLDER: "hotspot-cleaning",

  WEB_APP_URL: "https://script.google.com/macros/s/AKfycbwsWQ5w1WvtVw3xXjf7RP2RTyMv6uqjQz9sN-okIQz7vkKONEaRkCcMKMb436iUfhUg-Q/exec",

  SHEET_ID: "12c-StK8UABDjTUxc0F2vFhr9hrlgDrC8px8Vi0ejRGM",
  SHEET_TAB: "Submissions",

  // How many days without an update before a hotspot is flagged "stale"
  STALE_DAYS: 7,
};