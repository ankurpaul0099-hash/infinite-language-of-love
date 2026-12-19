import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';

/* =====================================================================
   THE INFINITE LANGUAGE OF LOVE
   Realistic botanical red rose + pink/red stars + 117-language
   typography engraved on petals. No HUD text. No footer text.
   ===================================================================== */

const LOVE_PHRASES = [
  ['English', 'I LOVE YOU'], ['English', 'I WILL ALWAYS LOVE YOU'],
  ['English', 'YOU ARE MY UNIVERSE'], ['English', 'YOU ARE MY EVERYTHING'],
  ['English', 'FOREVER AND ALWAYS'], ['English', 'MY HEART IS YOURS'],
  ['English', 'LOVE YOU FOREVER'], ['English', 'ALWAYS AND FOREVER'],
  ['French', "JE T'AIME"], ['French', "JE T'AIME POUR TOUJOURS"], ['French', 'TU ES MON UNIVERS'],
  ['Spanish', 'TE AMO'], ['Spanish', 'TE AMO PARA SIEMPRE'], ['Spanish', 'ERES MI UNIVERSO'],
  ['German', 'ICH LIEBE DICH'], ['German', 'ICH LIEBE DICH FÜR IMMER'],
  ['Italian', 'TI AMO'], ['Italian', 'TI AMO PER SEMPRE'],
  ['Portuguese', 'EU TE AMO'], ['Portuguese', 'EU TE AMO PARA SEMPRE'],
  ['Japanese', '愛してる'], ['Japanese', 'ずっと愛してる'], ['Japanese', 'あなたは私のすべて'],
  ['Korean', '사랑해'], ['Korean', '영원히 사랑해'], ['Korean', '넌 내 전부야'],
  ['Chinese', '我爱你'], ['Chinese', '我永远爱你'], ['Chinese', '你是我的宇宙'],
  ['Arabic', 'أحبك'], ['Arabic', 'أحبك إلى الأبد'], ['Arabic', 'أنت عالمي'],
  ['Hindi', 'मैं तुमसे प्यार करता हूँ'], ['Hindi', 'मैं सदा तुमसे प्रेम करूँगा'],
  ['Russian', 'Я тебя люблю'], ['Russian', 'Я люблю тебя навсегда'],
  ['Turkish', 'Seni seviyorum'], ['Dutch', 'Ik hou van jou'],
  ['Polish', 'Kocham cię'], ['Greek', "Σ' αγαπώ"],
  ['Vietnamese', 'Anh yêu em'], ['Filipino', 'Mahal kita'],
  ['Swedish', 'Jag älskar dig'], ['Norwegian', 'Jeg elsker deg'],
  ['Danish', 'Jeg elsker dig'], ['Finnish', 'Rakastan sinua'],
  ['Czech', 'Miluji tě'], ['Slovak', 'Milujem ťa'],
  ['Hungarian', 'Szeretlek'], ['Romanian', 'Te iubesc'],
  ['Bulgarian', 'Обичам те'], ['Ukrainian', 'Я тебе кохаю'],
  ['Serbian', 'Волим те'], ['Croatian', 'Volim te'], ['Bosnian', 'Volim te'],
  ['Slovenian', 'Ljubim te'], ['Lithuanian', 'Aš tave myliu'],
  ['Latvian', 'Es tevi mīlu'], ['Estonian', 'Ma armastan sind'],
  ['Icelandic', 'Ég elska þig'], ['Irish', 'Is breá liom tú'],
  ['Welsh', "Rwy'n dy garu di"], ['Scottish Gaelic', 'Tha gaol agam ort'],
  ['Basque', 'Maite zaitut'], ['Catalan', "T'estimo"],
  ['Galician', 'Quérote'], ['Indonesian', 'Aku cinta kamu'],
  ['Malay', 'Saya cinta awak'], ['Thai', 'ฉันรักคุณ'],
  ['Tagalog', 'Iniibig kita'], ['Swahili', 'Nakupenda'],
  ['Zulu', 'Ngiyakuthanda'], ['Xhosa', 'Ndiyakuthanda'],
  ['Afrikaans', 'Ek is lief vir jou'], ['Amharic', 'እወድሃለሁ'],
  ['Somali', 'Waan ku jeclahay'], ['Hausa', 'Ina sonka'],
  ['Yoruba', 'Mo nifẹ rẹ'], ['Igbo', "Ahụrụ m gị n'anya"],
  ['Twi', 'Me dɔ wo'], ['Persian', 'دوستت دارم'],
  ['Hebrew', 'אני אוהב אותך'], ['Armenian', 'Ես սիրում եմ քեզ'],
  ['Georgian', 'მე შენ მიყვარხარ'], ['Azerbaijani', 'Səni sevirəm'],
  ['Kazakh', 'Мен сені сүйемін'], ['Uzbek', 'Men seni sevaman'],
  ['Kyrgyz', 'Мен сени сүйөм'], ['Tajik', 'Ман туро дӯст медорам'],
  ['Turkmen', 'Men seni söýýärin'], ['Mongolian', 'Би чамд хайртай'],
  ['Nepali', 'म तिमीलाई माया गर्छु'], ['Bengali', 'আমি তোমাকে ভালোবাসি'],
  ['Punjabi', 'ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ'], ['Gujarati', 'હું તને પ્રેમ કરું છું'],
  ['Marathi', 'मी तुझ्यावर प्रेम करतो'], ['Tamil', 'நான் உன்னை காதலிக்கிறேன்'],
  ['Telugu', 'నేను నిన్ను ప్రేమిస్తున్నాను'], ['Kannada', 'ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ'],
  ['Malayalam', 'ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു'], ['Sinhala', 'මම ඔයාට ආදරෙයි'],
  ['Burmese', 'ငါ မင်းကို ချစ်တယ်'], ['Khmer', 'ខ្ញុំស្រលាញ់អ្នក'],
  ['Lao', 'ຂ້ອຍຮັກເຈົ້າ'], ['Tibetan', 'ང་ཁྱེར་དགའ་'],
  ['Uyghur', 'مەن سىنى سۆيىمەن'], ['Kurdish', 'Ez te hez dikim'],
  ['Pashto', 'زه تا سره مینه لرم'], ['Urdu', 'میں تم سے پیار کرتا ہوں'],
  ['Sindhi', 'مان توکي پيار ٿو ڪريان'], ['Quechua', 'Qanta munani'],
  ['Guarani', 'Rohayhu'], ['Nahuatl', 'Nimitztlazohtla'],
  ['Maori', 'Kei te aroha au ki a koe'], ['Hawaiian', 'Aloha au ia ʻoe'],
  ['Samoan', 'Ou te alofa ia te oe'], ['Tongan', 'ʻOfa atu'],
  ['Fijian', 'Au lomani iko'], ['Maltese', 'Inħobbok'],
  ['Albanian', 'Të dua'], ['Macedonian', 'Те сакам'],
  ['Belarusian', 'Я цябе кахаю'], ['Yiddish', 'איך האב דיך ליב'],
  ['Luxembourgish', 'Ech hunn dech gär'], ['Frisian', 'Ik hâld fan dy'],
  ['Corsican', 'Ti tengu caru'], ['Sardinian', "T'amo"],
  ['Sicilian', 'Ti vogghiu beni'], ['Neapolitan', 'Te voglio bene'],
  ['Venetian', 'Te vòjo ben'], ['Romansh', 'Jau ta giavisch'],
  ['Occitan', "T'aimi"], ['Breton', 'Da garan'],
  ['Cornish', "My a'th kar"], ['Manx', 'Ta graih aym ort'],
  ['Faroese', 'Eg elski teg'], ['Greenlandic', 'Asavakkit'],
];

function pickFont(lang, weight = '400') {
  if (/Japanese|Chinese|Korean/.test(lang))
    return `${weight} 32px "Yu Mincho","Yu Gothic","Malgun Gothic","Noto Serif CJK JP","MS Gothic",serif`;
  if (/Arabic|Persian|Urdu|Uyghur|Kurdish|Pashto|Sindhi/.test(lang))
    return `${weight} 32px "Traditional Arabic","Segoe UI","Arial",sans-serif`;
  if (/Hindi|Marathi|Nepali|Sanskrit/.test(lang))
    return `${weight} 32px "Mangal","Nirmala UI","Noto Serif Devanagari",serif`;
  if (/Tamil|Telugu|Kannada|Malayalam|Bengali|Gujarati|Punjabi/.test(lang))
    return `${weight} 32px "Nirmala UI","Vani",sans-serif`;
  if (/Hebrew|Yiddish/.test(lang))
    return `${weight} 32px "Segoe UI","Arial Hebrew","David",sans-serif`;
  if (/Thai/.test(lang))
    return `${weight} 32px "Leelawadee UI","Tahoma",sans-serif`;
  if (/Russian|Ukrainian|Serbian|Bulgarian|Macedonian|Belarusian|Kazakh|Kyrgyz|Mongolian/.test(lang))
    return `${weight} 32px "Georgia","PT Serif","Times New Roman",serif`;
  return `italic ${weight} 32px "Cormorant Garamond","Georgia","Times New Roman",serif`;
}

/* ---------- TYPOGRAPHY ATLAS ---------- */
function buildTypographyAtlas({ size, tier, fontSize, anisotropy }) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d', { alpha: false });

  const baseColors = {
    macro:     ['#5c0212', '#7a0418', '#4b010e'],
    close:     ['#630212', '#7d0518', '#4f010e'],
    mid:       ['#700315', '#870619', '#5c0111'],
    far:       ['#82061a', '#98081d', '#6e0214'],
    highlight: ['#9a0a20', '#b00c24', '#7e0516'],
  }[tier] || ['#700315', '#870619', '#5c0111'];

  const grad = ctx.createLinearGradient(0, 0, 0, size);
  grad.addColorStop(0, baseColors[0]);
  grad.addColorStop(0.5, baseColors[1]);
  grad.addColorStop(1, baseColors[2]);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const inks = {
    macro:     ['rgba(255,225,236,0.95)', 'rgba(255,196,214,0.86)', 'rgba(255,242,246,0.96)', 'rgba(255,168,194,0.82)'],
    close:     ['rgba(255,212,226,0.86)', 'rgba(255,184,206,0.78)', 'rgba(255,230,238,0.90)', 'rgba(255,154,184,0.74)'],
    mid:       ['rgba(255,180,200,0.66)', 'rgba(255,150,178,0.58)', 'rgba(255,208,222,0.72)', 'rgba(255,128,158,0.54)'],
    far:       ['rgba(240,128,156,0.45)', 'rgba(255,152,180,0.40)', 'rgba(226,110,140,0.38)'],
    highlight: ['rgba(255,232,240,0.90)', 'rgba(255,210,226,0.82)', 'rgba(255,246,249,0.94)'],
  }[tier] || ['rgba(255,210,226,0.8)'];

  const lineGap = fontSize * (
    tier === 'macro' ? 1.16 :
    tier === 'close' ? 1.24 :
    tier === 'mid'   ? 1.38 : 1.58
  );
  const pad = fontSize * 0.7;

  const phrases = LOVE_PHRASES.slice();
  for (let i = phrases.length - 1; i > 0; i--) {
    const j = (i * 73 + tier.length * 17 + 13) % (i + 1);
    [phrases[i], phrases[j]] = [phrases[j], phrases[i]];
  }

  let count = 0;
  let rowIndex = 0;
  let y = pad + fontSize;

  while (y < size - pad) {
    const amplitude = fontSize * (0.30 + (rowIndex % 5) * 0.10);
    const frequency = 0.0018 + (rowIndex % 4) * 0.0003;
    const phase = rowIndex * 0.73;

    let x = pad;
    while (x < size - pad) {
      const [lang, phrase] = phrases[count % phrases.length];
      const fsize = fontSize * (0.86 + ((count * 7) % 10) * 0.03);

      ctx.font = pickFont(lang, count % 3 === 0 ? '600' : '400')
        .replace('32px', `${fsize}px`);

      try { ctx.letterSpacing = `${fsize * 0.04}px`; } catch (_) {}

      const w = ctx.measureText(phrase).width;
      if (x + w > size - pad) break;

      ctx.fillStyle = inks[count % inks.length];
      ctx.textBaseline = 'middle';
      ctx.globalAlpha = 1.0;

      const tilt = (((count * 13) % 11) - 5) * 0.012;
      const curvedY = y + Math.sin(x * frequency + phase) * amplitude;

      ctx.save();
      ctx.translate(x, curvedY);
      ctx.rotate(tilt);
      ctx.fillText(phrase, 0, 0);
      ctx.restore();

      x += w + fsize * (0.65 + ((count * 3) % 7) * 0.08);
      count++;
    }

    y += lineGap;
    rowIndex++;
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = anisotropy;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;

  return { texture, count };
}

/* ---------- PETAL GEOMETRY ---------- */
function createPetalGeometry({
  width = 1.0, height = 1.55, cup = 0.62, curl = 0.42,
  edgeRoll = 0.34, ruffle = 0.038, thickness = 0.014,
  segU = 30, segV = 46,
} = {}) {
  const frontPos = [], backPos = [], uv = [];
  const frontIdx = [], backIdx = [];
  const gridW = segU + 1, gridH = segV + 1;

  for (let iv = 0; iv <= segV; iv++) {
    const v = iv / segV;
    for (let iu = 0; iu <= segU; iu++) {
      const u = iu / segU;
      const uc = u * 2 - 1;

      const shoulder = Math.sin(Math.PI * Math.pow(v, 0.72));
      const tipRound = Math.sqrt(Math.max(0, 1 - Math.pow(Math.max(0, v - 0.70) / 0.30, 2)));
      const notch = 1 - 0.06 * Math.exp(-Math.pow((v - 1) * 18, 2)) * Math.exp(-Math.pow(uc * 3, 2));
      const widthProfile = (0.16 + 0.84 * shoulder) * (v > 0.70 ? 0.42 + 0.58 * tipRound : 1) * notch;
      const halfW = width * 0.5 * widthProfile;

      const x = uc * halfW;
      let y = v * height;
      let z = -cup * (uc * uc) * (0.42 + 0.58 * v);
      z += edgeRoll * Math.pow(Math.abs(uc), 2.7) * Math.pow(v, 1.25);
      const tipCurve = Math.pow(v, 3.1);
      z += curl * tipCurve * 1.15;
      y -= curl * Math.pow(v, 4.4) * 0.38;
      const rim = Math.pow(v, 2.2) * Math.pow(Math.abs(uc), 1.25);
      z += Math.sin(uc * 8.5 + v * 6.0) * ruffle * rim;
      z -= (1 - Math.abs(uc)) * 0.045 * v * cup;

      const idx = iv * gridW + iu;
      frontPos[idx * 3] = x; frontPos[idx * 3 + 1] = y; frontPos[idx * 3 + 2] = z;

      const nx = uc * 0.18 * (0.4 + 0.6 * v);
      const ny = 0.05 * (1 - v);
      const nz = 1.0;
      const len = Math.hypot(nx, ny, nz) || 1;
      backPos[idx * 3] = x - (nx / len) * thickness;
      backPos[idx * 3 + 1] = y - (ny / len) * thickness;
      backPos[idx * 3 + 2] = z - (nz / len) * thickness;

      uv[idx * 2] = u; uv[idx * 2 + 1] = v;
    }
  }

  for (let iv = 0; iv < segV; iv++) {
    for (let iu = 0; iu < segU; iu++) {
      const a = iv * gridW + iu, b = a + 1, c = a + gridW, d = c + 1;
      frontIdx.push(a, c, b, b, c, d);
    }
  }
  const vertOffset = gridW * gridH;
  for (let iv = 0; iv < segV; iv++) {
    for (let iu = 0; iu < segU; iu++) {
      const a = vertOffset + iv * gridW + iu, b = a + 1, c = a + gridW, d = c + 1;
      backIdx.push(a, b, c, b, d, c);
    }
  }
  const rimIdx = [];
  const addRimQuad = (fA, fB, bA, bB) => {
    rimIdx.push(fA, bA, fB, fB, bA, bB);
    rimIdx.push(fA, fB, bA, fB, bB, bA);
  };
  for (let iu = 0; iu < segU; iu++) {
    addRimQuad(iu, iu + 1, vertOffset + iu, vertOffset + iu + 1);
    addRimQuad(segV * gridW + iu, segV * gridW + iu + 1,
               vertOffset + segV * gridW + iu, vertOffset + segV * gridW + iu + 1);
  }
  for (let iv = 0; iv < segV; iv++) {
    addRimQuad(iv * gridW, (iv + 1) * gridW,
               vertOffset + iv * gridW, vertOffset + (iv + 1) * gridW);
    addRimQuad(iv * gridW + segU, (iv + 1) * gridW + segU,
               vertOffset + iv * gridW + segU, vertOffset + (iv + 1) * gridW + segU);
  }

  const positions = new Float32Array(frontPos.length + backPos.length);
  positions.set(frontPos, 0);
  positions.set(backPos, frontPos.length);
  const uvs = new Float32Array(uv.length * 2);
  uvs.set(uv, 0); uvs.set(uv, uv.length);
  const indices = [...frontIdx, ...backIdx, ...rimIdx];

  const colors = new Float32Array(positions.length);
  const cDeep = new THREE.Color('#4a000c');
  const cMid = new THREE.Color('#9b0a21');
  const cTip = new THREE.Color('#e01a36');
  for (let i = 0; i < colors.length / 3; i++) {
    const v = uv[(i % gridH * gridW) * 2 + 1];
    const col = cDeep.clone().lerp(cMid, Math.pow(v, 0.6)).lerp(cTip, Math.pow(v, 2.4) * 0.7);
    colors[i * 3] = col.r; colors[i * 3 + 1] = col.g; colors[i * 3 + 2] = col.b;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function createPetalMaterial(atlasTex, vertexOffsetU, vertexOffsetV) {
  const mat = new THREE.MeshPhysicalMaterial({
    map: atlasTex,
    vertexColors: true,
    color: new THREE.Color('#ffffff'),
    roughness: 0.52,
    metalness: 0.0,
    clearcoat: 0.14,
    clearcoatRoughness: 0.62,
    sheen: 0.85,
    sheenColor: new THREE.Color('#ff5577'),
    sheenRoughness: 0.55,
    emissive: new THREE.Color('#240006'),
    emissiveIntensity: 0.35,
    side: THREE.DoubleSide,
    flatShading: false,
  });

  mat.map = atlasTex.clone();
  mat.map.needsUpdate = true;
  mat.map.wrapS = mat.map.wrapT = THREE.RepeatWrapping;
  mat.map.offset.set(vertexOffsetU, vertexOffsetV);
  mat.map.repeat.set(0.55, 0.55);
  mat.map.anisotropy = atlasTex.anisotropy;
  return mat;
}

/* ---------- GARDEN ROSE ---------- */
function createGardenRose(atlases) {
  const rose = new THREE.Group();
  const petals = [];
  const GOLDEN = Math.PI * (3 - Math.sqrt(5));

  const whorls = [
    { count: 3, radius: 0.028, y: 0.285, scale: 0.38, tilt: -0.30, twist: 0.55, variant: 'inner', cup: 1.25, curl: 1.18, edgeRoll: 0.55, ruffle: 0.018 },
    { count: 4, radius: 0.060, y: 0.250, scale: 0.47, tilt: -0.10, twist: 0.42, variant: 'inner', cup: 1.12, curl: 1.00, edgeRoll: 0.48, ruffle: 0.022 },
    { count: 5, radius: 0.098, y: 0.215, scale: 0.58, tilt:  0.08, twist: 0.32, variant: 'mid',   cup: 0.98, curl: 0.80, edgeRoll: 0.42, ruffle: 0.026 },
    { count: 6, radius: 0.145, y: 0.180, scale: 0.70, tilt:  0.26, twist: 0.24, variant: 'mid',   cup: 0.86, curl: 0.60, edgeRoll: 0.38, ruffle: 0.032 },
    { count: 7, radius: 0.200, y: 0.145, scale: 0.83, tilt:  0.46, twist: 0.18, variant: 'mid',   cup: 0.74, curl: 0.44, edgeRoll: 0.34, ruffle: 0.038 },
    { count: 8, radius: 0.265, y: 0.110, scale: 0.96, tilt:  0.68, twist: 0.12, variant: 'outer', cup: 0.62, curl: 0.30, edgeRoll: 0.30, ruffle: 0.044 },
    { count: 8, radius: 0.335, y: 0.075, scale: 1.09, tilt:  0.92, twist: 0.08, variant: 'outer', cup: 0.52, curl: 0.20, edgeRoll: 0.26, ruffle: 0.050 },
  ];

  const geoCache = {};
  const getPetalGeo = (w) => {
    const key = `${w.cup.toFixed(2)}_${w.curl.toFixed(2)}_${w.edgeRoll.toFixed(2)}_${w.ruffle.toFixed(3)}`;
    if (!geoCache[key]) {
      geoCache[key] = createPetalGeometry({
        width: 1.05, height: 1.55, cup: w.cup, curl: w.curl,
        edgeRoll: w.edgeRoll, ruffle: w.ruffle, thickness: 0.013,
      });
    }
    return geoCache[key];
  };

  let globalIndex = 0;
  whorls.forEach((whorl, wi) => {
    for (let i = 0; i < whorl.count; i++) {
      const angle = globalIndex * GOLDEN + wi * 0.47 + (Math.random() - 0.5) * 0.30;
      const rJitter = whorl.radius * (0.93 + Math.random() * 0.14);
      const sJitter = whorl.scale * (0.92 + Math.random() * 0.16);

      const geo = getPetalGeo(whorl);
      const atlas =
        whorl.variant === 'inner' ? atlases.highlight :
        whorl.variant === 'mid'   ? atlases.mid :
                                    atlases.far;

      const mat = createPetalMaterial(atlas.texture, Math.random(), Math.random());
      const mesh = new THREE.Mesh(geo, mat);
      mesh.scale.setScalar(sJitter * 0.40);

      const x = Math.cos(angle) * rJitter;
      const z = Math.sin(angle) * rJitter;
      const y = whorl.y + (Math.random() - 0.5) * 0.02;
      mesh.position.set(x, y, z);

      mesh.rotation.order = 'YXZ';
      mesh.rotation.y = -angle + Math.PI * 0.5;
      mesh.rotation.x = -Math.PI * 0.5 + whorl.tilt + (Math.random() - 0.5) * 0.10;
      mesh.rotation.z = whorl.twist * (Math.random() > 0.5 ? 1 : -1) * (0.7 + Math.random() * 0.5);

      mesh.userData = {
        basePos: mesh.position.clone(),
        baseRot: mesh.rotation.clone(),
        baseScale: mesh.scale.clone(),
        bloomDelay: wi * 0.11 + (i / whorl.count) * 0.16,
        whorlTilt: whorl.tilt,
        lodMaterials: null,
      };

      rose.add(mesh);
      petals.push(mesh);
      globalIndex++;
    }
  });

  // Sepals
  const sepalMat = new THREE.MeshPhysicalMaterial({
    color: '#2f7a2f', roughness: 0.72, metalness: 0.0,
    sheen: 0.35, sheenColor: new THREE.Color('#88cc88'),
    side: THREE.DoubleSide, vertexColors: false,
  });
  for (let i = 0; i < 5; i++) {
    const g = createPetalGeometry({
      width: 0.52, height: 1.85, cup: 0.10, curl: 0.85,
      edgeRoll: 0.08, ruffle: 0.012, thickness: 0.012,
    });
    g.deleteAttribute('color');
    const s = new THREE.Mesh(g, sepalMat);
    s.scale.setScalar(0.22);
    const a = (i / 5) * Math.PI * 2 + 0.4;
    s.position.set(Math.cos(a) * 0.095, -0.055, Math.sin(a) * 0.095);
    s.rotation.order = 'YXZ';
    s.rotation.y = -a + Math.PI * 0.5;
    s.rotation.x = Math.PI * 0.44;
    s.rotation.z = 0.10 * (i % 2 ? 1 : -1);
    rose.add(s);
  }

  const calyxMat = new THREE.MeshPhysicalMaterial({
    color: '#2c6e2c', roughness: 0.68,
    sheen: 0.25, sheenColor: new THREE.Color('#77bb77'),
  });
  const calyxGeo = new THREE.CylinderGeometry(0.085, 0.045, 0.14, 18, 6, true);
  calyxGeo.translate(0, -0.045, 0);
  rose.add(new THREE.Mesh(calyxGeo, calyxMat));

  return { group: rose, petals, petalCount: petals.length };
}

/* ---------- STEM & LEAVES ---------- */
function createSerratedLeafGeometry() {
  const geo = new THREE.BufferGeometry();
  const segU = 18, segV = 30;
  const pos = [], uv = [], idx = [];
  for (let iv = 0; iv <= segV; iv++) {
    const v = iv / segV;
    for (let iu = 0; iu <= segU; iu++) {
      const u = iu / segU;
      const uc = u * 2 - 1;
      const profile = Math.sin(Math.PI * Math.pow(v, 0.82)) * (1 - Math.pow(v, 2.6) * 0.30);
      const serration = 1 + 0.06 * Math.sin(v * 52) * Math.abs(uc);
      const halfW = 0.40 * profile * serration;
      const x = uc * halfW;
      const y = v * 1.65;
      let z = -Math.abs(uc) * 0.14 + (1 - Math.abs(uc)) * 0.032;
      z += Math.sin(v * Math.PI) * 0.16;
      z -= Math.pow(v, 3) * 0.18;
      pos.push(x, y, z); uv.push(u, v);
    }
  }
  for (let iv = 0; iv < segV; iv++) {
    for (let iu = 0; iu < segU; iu++) {
      const a = iv * (segU + 1) + iu, b = a + 1, c = a + (segU + 1), d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
  }
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

function createLeafletTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(size * 0.5, size * 0.35, 20, size * 0.5, size * 0.5, size * 0.75);
  grad.addColorStop(0, '#3c7a37');
  grad.addColorStop(0.55, '#275e22');
  grad.addColorStop(1, '#143a11');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  ctx.strokeStyle = 'rgba(160, 220, 150, 0.65)';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(size * 0.5, size * 0.02); ctx.lineTo(size * 0.5, size * 0.98); ctx.stroke();
  ctx.strokeStyle = 'rgba(150, 210, 140, 0.42)';
  ctx.lineWidth = 2.4;
  for (let i = 1; i <= 12; i++) {
    const y = (i / 13) * size;
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(size * 0.5, y);
      ctx.quadraticCurveTo(size * 0.5 + dir * size * 0.22, y - size * 0.04,
                           size * 0.5 + dir * size * 0.40, y - size * 0.10);
      ctx.stroke();
    }
  }
  ctx.strokeStyle = 'rgba(130, 190, 120, 0.22)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 90; i++) {
    const x = Math.random() * size, y = Math.random() * size;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (Math.random() - 0.5) * 26, y + (Math.random() - 0.5) * 26);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

function createStemAndLeaves() {
  const group = new THREE.Group();
  const stemCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.0, 0.0, 0.0),
    new THREE.Vector3(0.035, -0.55, 0.025),
    new THREE.Vector3(-0.04, -1.15, -0.02),
    new THREE.Vector3(0.03, -1.85, 0.015),
    new THREE.Vector3(-0.015, -2.55, 0.0),
  ]);
  const stemGeo = new THREE.TubeGeometry(stemCurve, 110, 0.036, 16, false);
  const stemMat = new THREE.MeshPhysicalMaterial({
    color: '#2d6a2a', roughness: 0.72, metalness: 0.0,
    sheen: 0.35, sheenColor: new THREE.Color('#77bb70'),
  });
  group.add(new THREE.Mesh(stemGeo, stemMat));

  const leafletGeo = createSerratedLeafGeometry();
  const leafletMat = new THREE.MeshPhysicalMaterial({
    map: createLeafletTexture(),
    color: new THREE.Color('#ffffff'),
    roughness: 0.55, metalness: 0.0,
    clearcoat: 0.20, clearcoatRoughness: 0.5,
    sheen: 0.30, sheenColor: new THREE.Color('#88cc80'),
    side: THREE.DoubleSide,
    emissive: new THREE.Color('#041404'), emissiveIntensity: 0.35,
  });
  const petioleMat = new THREE.MeshStandardMaterial({ color: '#2d6a2a', roughness: 0.8 });

  const compoundLeafDefs = [
    { t: 0.30, angle: 0.35,  size: 0.30, leafletCount: 5 },
    { t: 0.50, angle: 3.15,  size: 0.34, leafletCount: 5 },
    { t: 0.72, angle: 1.55,  size: 0.36, leafletCount: 3 },
  ];

  compoundLeafDefs.forEach((def) => {
    const attach = stemCurve.getPointAt(def.t);
    const leafRoot = new THREE.Group();
    leafRoot.position.copy(attach);
    const outward = new THREE.Vector3(Math.cos(def.angle), 0.28, Math.sin(def.angle)).normalize();
    const petioleLen = 0.20 + def.size * 0.5;
    const petioleEnd = outward.clone().multiplyScalar(petioleLen);

    const petGeo = new THREE.CylinderGeometry(0.0075, 0.006, petioleLen, 8);
    const petMesh = new THREE.Mesh(petGeo, petioleMat);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), outward);
    petMesh.quaternion.copy(q);
    petMesh.position.copy(outward.clone().multiplyScalar(petioleLen * 0.5));
    leafRoot.add(petMesh);

    for (let j = 0; j < def.leafletCount; j++) {
      const f = def.leafletCount === 1 ? 1 : j / (def.leafletCount - 1);
      const posAlong = new THREE.Vector3().lerpVectors(new THREE.Vector3(), petioleEnd, 0.35 + f * 0.75);
      const isTerminal = j === def.leafletCount - 1;
      const sideAngle = isTerminal ? 0 : (j % 2 === 0 ? 0.7 : -0.7);
      const leaflet = new THREE.Mesh(leafletGeo, leafletMat);
      leaflet.scale.setScalar(def.size * (isTerminal ? 1.15 : 0.85));
      leaflet.position.copy(posAlong);
      leaflet.rotation.order = 'YXZ';
      leaflet.rotation.y = Math.atan2(outward.x, outward.z) + sideAngle;
      leaflet.rotation.x = -Math.PI * 0.38;
      leaflet.rotation.z = 0.25 * (j % 2 === 0 ? 1 : -1);
      leafRoot.add(leaflet);
    }
    group.add(leafRoot);
  });

  const thornMat = new THREE.MeshPhysicalMaterial({
    color: '#4a1f1f', roughness: 0.6,
    clearcoat: 0.3, clearcoatRoughness: 0.4,
  });
  [0.16, 0.40, 0.60, 0.82].forEach((t, i) => {
    const p = stemCurve.getPointAt(t);
    const tangent = stemCurve.getTangentAt(t);
    const lateral = new THREE.Vector3(0, 1, 0).cross(tangent).normalize();
    const dir = lateral.applyAxisAngle(tangent, i * 1.7);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.075, 8), thornMat);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    cone.quaternion.copy(q);
    cone.position.copy(p).add(dir.clone().multiplyScalar(0.025));
    group.add(cone);
  });

  return group;
}

/* ---------- STARS / PARTICLES ---------- */
function createStars() {
  const count = 1600;
  const positions = new Float32Array(count * 3);
  const colours = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const c = new THREE.Color();

  for (let i = 0; i < count; i++) {
    const r = 3.2 + Math.random() * 9.0;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = (Math.random() - 0.5) * 9.0;
    positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

    // pink / red / soft-white stars
    const hue = 0.92 + Math.random() * 0.08;
    c.setHSL(hue, 0.85, 0.55 + Math.random() * 0.30);
    colours[i * 3] = c.r;
    colours[i * 3 + 1] = c.g;
    colours[i * 3 + 2] = c.b;

    sizes[i] = 0.02 + Math.random() * 0.055;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colours, 3));
  geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

  const mat = new THREE.PointsMaterial({
    size: 0.045,
    vertexColors: true,
    transparent: true,
    opacity: 0.95,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true,
  });

  const points = new THREE.Points(geo, mat);
  points.userData.basePositions = positions.slice();
  return points;
}

/* ---------- RENDERER / SCENE / CAMERA ---------- */
const canvas = document.getElementById('scene');
const renderer = new THREE.WebGLRenderer({
  canvas, antialias: true, alpha: false, powerPreference: 'high-performance',
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0x000000, 1);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);

const camera = new THREE.PerspectiveCamera(34, window.innerWidth / window.innerHeight, 0.04, 100);
camera.position.set(1.25, 1.15, 2.55);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 0.15, 0);
controls.enableDamping = true;
controls.dampingFactor = 0.055;
controls.minDistance = 0.45;
controls.maxDistance = 7.0;
controls.enablePan = false;
controls.rotateSpeed = 0.75;
controls.zoomSpeed = 0.8;
controls.autoRotate = true;
controls.autoRotateSpeed = 0.42;

renderer.domElement.addEventListener('dblclick', () => {
  camera.position.set(1.25, 1.15, 2.55);
  controls.target.set(0, 0.15, 0);
});

/* ---------- LIGHTING ---------- */
scene.add(new THREE.AmbientLight(0x1a0a0a, 0.55));
scene.add(new THREE.HemisphereLight(0x33151a, 0x050505, 0.45));

const keyLight = new THREE.DirectionalLight(0xffe5e8, 2.15);
keyLight.position.set(2.6, 3.6, 2.4);
scene.add(keyLight);

const rimLight = new THREE.DirectionalLight(0xff2040, 2.4);
rimLight.position.set(-2.8, 1.8, -2.6);
scene.add(rimLight);

const fillLight = new THREE.PointLight(0xff8faa, 0.95, 7);
fillLight.position.set(-1.2, 0.8, 1.8);
scene.add(fillLight);

const heartGlow = new THREE.PointLight(0xff2244, 1.1, 1.4);
heartGlow.position.set(0, 0.35, 0);
scene.add(heartGlow);

const backGlow = new THREE.PointLight(0xff1230, 1.6, 8);
backGlow.position.set(0, 0.15, -2.2);
scene.add(backGlow);

/* ---------- POST-PROCESSING ---------- */
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  0.42, 0.72, 0.78
);
composer.addPass(bloom);

/* ---------- INIT ---------- */
const statusEl = document.getElementById('loaderStatus');
const nextFrame = () => new Promise((r) => requestAnimationFrame(() => r()));

async function init() {
  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  if (statusEl) statusEl.textContent = 'writing 117 languages…';
  await nextFrame();

  const atlasFar = buildTypographyAtlas({ size: 2048, tier: 'far', fontSize: 26, anisotropy: maxAniso });
  await nextFrame();
  const atlasMid = buildTypographyAtlas({ size: 2048, tier: 'mid', fontSize: 32, anisotropy: maxAniso });
  await nextFrame();
  const atlasHighlight = buildTypographyAtlas({ size: 2048, tier: 'highlight', fontSize: 34, anisotropy: maxAniso });
  await nextFrame();

  if (statusEl) statusEl.textContent = 'writing close-up details…';
  await nextFrame();
  const atlasClose = buildTypographyAtlas({ size: 3072, tier: 'close', fontSize: 42, anisotropy: maxAniso });
  await nextFrame();
  const atlasMacro = buildTypographyAtlas({ size: 3072, tier: 'macro', fontSize: 38, anisotropy: maxAniso });
  await nextFrame();

  const atlases = {
    macro: atlasMacro, close: atlasClose, mid: atlasMid,
    far: atlasFar, highlight: atlasHighlight,
  };

  if (statusEl) statusEl.textContent = 'sculpting petals…';
  await nextFrame();

  const roseData = createGardenRose(atlases);
  const roseRoot = new THREE.Group();
  roseRoot.add(roseData.group);
  roseRoot.add(createStemAndLeaves());
  roseRoot.position.y = 1.15;
  scene.add(roseRoot);

  // per-petal LOD
  roseData.petals.forEach((petal) => {
    const isInner = petal.position.y > 0.20;
    const uOff = Math.random();
    const vOff = Math.random();
    const buildLodMat = (atlas) => {
      const m = petal.material.clone();
      m.map = atlas.texture.clone();
      m.map.needsUpdate = true;
      m.map.wrapS = m.map.wrapT = THREE.RepeatWrapping;
      m.map.anisotropy = maxAniso;
      m.map.offset.set(uOff, vOff);
      m.map.repeat.set(isInner ? 0.72 : 0.55, isInner ? 0.72 : 0.55);
      return m;
    };
    petal.userData.lodMaterials = {
      far:   buildLodMat(isInner ? atlasHighlight : atlasFar),
      mid:   buildLodMat(isInner ? atlasHighlight : atlasMid),
      close: buildLodMat(atlasClose),
      macro: buildLodMat(atlasMacro),
    };
    petal.material = petal.userData.lodMaterials.mid;
  });

  // Stars
  const stars = createStars();
  scene.add(stars);

  // Bloom intro
  const bloomStart = performance.now();
  const bloomDuration = 2400;
  roseData.petals.forEach((p) => p.scale.setScalar(0.0001));
  const easeOutCubic = (x) => 1 - Math.pow(1 - x, 3);

  function animateBloom(now) {
    const t = Math.min((now - bloomStart) / bloomDuration, 1);
    roseData.petals.forEach((p) => {
      const local = Math.max(0, Math.min(1, (t - p.userData.bloomDelay) / (1 - p.userData.bloomDelay + 0.001)));
      const s = easeOutCubic(local);
      p.scale.copy(p.userData.baseScale).multiplyScalar(s);
      p.rotation.x = p.userData.baseRot.x + (1 - s) * 0.42;
    });
  }

  const loader = document.getElementById('loader');
  if (loader) {
    loader.classList.add('hidden');
    setTimeout(() => loader.remove(), 1200);
  }

  /* ---------- LOD ---------- */
  const LOD_FAR_THRESHOLD = 2.4;
  const LOD_MID_THRESHOLD = 1.5;
  const LOD_CLOSE_THRESHOLD = 0.85;
  let currentLod = 'mid';

  function updateLOD() {
    const d = camera.position.distanceTo(controls.target);
    let newLod;
    if (d > LOD_FAR_THRESHOLD) newLod = 'far';
    else if (d > LOD_MID_THRESHOLD) newLod = 'mid';
    else if (d > LOD_CLOSE_THRESHOLD) newLod = 'close';
    else newLod = 'macro';
    if (newLod !== currentLod) {
      currentLod = newLod;
      roseData.petals.forEach((p) => {
        p.material = p.userData.lodMaterials[newLod];
      });
    }
  }

  /* ---------- LOOP ---------- */
  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    const now = performance.now();

    if (t < 2.8) animateBloom(now);

    controls.update();
    updateLOD();

    roseRoot.rotation.z = Math.sin(t * 0.35) * 0.012;
    roseRoot.position.y = 1.15 + Math.sin(t * 0.62) * 0.010;

    // Subtle star drift
    stars.rotation.y = t * 0.015;
    stars.rotation.x = Math.sin(t * 0.1) * 0.02;

    composer.render();
  }
  animate();

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    composer.setSize(window.innerWidth, window.innerHeight);
  });
}

init();