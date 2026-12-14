/* Sriya & Mukul: site content. Edit the text here and the page updates itself. */

const CONFIG = {
  // RSVPs open WhatsApp addressed to this number (country code, no +).
  whatsapp: "919824441469",
  // Optional: a Google Apps Script or Formspree URL to also log every RSVP to a spreadsheet.
  sheetEndpoint: "",
  weddingDate: "2027-02-11T18:00:00+05:30",
  ahmedabadDate: "2027-02-19T00:00:00+05:30",
};

/* Small animated drawings used where there is no illustration yet. */
const ICONS = {
  mehndi: `<svg viewBox="0 0 200 150" role="img" aria-label="A hand with henna"><g fill="#f1c9a0" stroke="#b9855a" stroke-width="1.5"><rect x="124" y="70" width="12" height="38" rx="6" transform="rotate(-38 130 100)"/><rect x="72" y="62" width="56" height="70" rx="20"/><rect x="73" y="30" width="12" height="46" rx="6"/><rect x="87" y="18" width="12" height="56" rx="6"/><rect x="101" y="14" width="12" height="60" rx="6"/><rect x="115" y="24" width="12" height="52" rx="6"/></g><g fill="none" stroke="#8a2f1c" stroke-width="2" stroke-linecap="round"><circle class="draw" pathLength="100" cx="100" cy="96" r="14"/><circle class="draw" pathLength="100" cx="100" cy="96" r="7"/><path class="draw" pathLength="100" d="M79 40v20M93 28v30M107 24v32M121 34v24"/><path class="draw" pathLength="100" d="M82 120q18 10 36 0"/></g><circle cx="100" cy="96" r="2.5" fill="#8a2f1c"/></svg>`,
  sangeet: `<svg viewBox="0 0 200 150" role="img" aria-label="A dhol drum"><rect x="55" y="60" width="90" height="56" fill="#c8452c"/><path d="M57 62L78 114L99 62L120 114L141 62" fill="none" stroke="#e0a52f" stroke-width="3"/><ellipse cx="55" cy="88" rx="12" ry="28" fill="#fff6e3" stroke="#1f3350" stroke-width="2"/><ellipse cx="145" cy="88" rx="12" ry="28" fill="#e9cfa0" stroke="#1f3350" stroke-width="2"/><path class="bt" d="M18 50L44 72" stroke="#1f3350" stroke-width="4" stroke-linecap="round"/><path class="bt2" d="M182 50L156 72" stroke="#1f3350" stroke-width="4" stroke-linecap="round"/><text class="up" x="88" y="50" font-size="22" fill="#c8452c">♪</text><text class="up2" x="108" y="54" font-size="22" fill="#e0a52f">♫</text></svg>`,
  haldi: `<svg viewBox="0 0 200 150" role="img" aria-label="A bowl of turmeric with marigolds"><path d="M48 84a52 44 0 0 0 104 0z" fill="#e0a52f"/><path d="M80 126h40l6 9H74z" fill="#c98a1e"/><ellipse cx="100" cy="84" rx="52" ry="14" fill="#f6d04a" stroke="#c98a1e" stroke-width="2"/><g class="tw"><circle cx="40" cy="46" r="12" fill="#f08a1c"/><circle cx="40" cy="46" r="6" fill="#f6b13a"/></g><g class="tw" style="animation-delay:-.6s"><circle cx="160" cy="52" r="10" fill="#f08a1c"/><circle cx="160" cy="52" r="5" fill="#f6b13a"/></g><g class="tw" style="animation-delay:-1.1s"><circle cx="100" cy="32" r="9" fill="#f08a1c"/><circle cx="100" cy="32" r="4.5" fill="#f6b13a"/></g></svg>`,
  chooda: `<svg viewBox="0 0 200 150" role="img" aria-label="Bridal bangles with hanging kalire"><g stroke="#8a2f1c" stroke-width="1.5"><ellipse cx="100" cy="22" rx="36" ry="9" fill="#c8452c"/><ellipse cx="100" cy="31" rx="36" ry="9" fill="#fff6e3"/><ellipse cx="100" cy="40" rx="36" ry="9" fill="#c8452c"/><ellipse cx="100" cy="49" rx="36" ry="9" fill="#fff6e3"/><ellipse cx="100" cy="58" rx="36" ry="9" fill="#c8452c"/></g><g class="sw" fill="#e0a52f" stroke="#e0a52f" stroke-width="2"><path d="M100 66v20"/><path d="M85 100a15 15 0 0 1 30 0z"/><path d="M100 100v14"/><path d="M90 126a10 10 0 0 1 20 0z"/><circle cx="100" cy="132" r="3"/></g><g class="sw2" fill="#e0a52f" stroke="#e0a52f" stroke-width="2"><path d="M72 64v14"/><path d="M61 90a11 11 0 0 1 22 0z"/><circle cx="72" cy="96" r="3"/></g><g class="sw2" fill="#e0a52f" stroke="#e0a52f" stroke-width="2"><path d="M128 64v14"/><path d="M117 90a11 11 0 0 1 22 0z"/><circle cx="128" cy="96" r="3"/></g></svg>`,
  baraat: `<svg viewBox="0 0 200 150" role="img" aria-label="A groom's turban with sehra"><path d="M52 92q-6-58 48-62q54 4 48 62z" fill="#d6457a"/><path d="M55 78q45-30 90 0M60 60q40-24 80 0" stroke="#b02f5f" fill="none" stroke-width="3"/><g class="tw"><path d="M100 36q-5-20 7-30q5 16-7 30z" fill="#e0a52f"/></g><circle cx="100" cy="40" r="6" fill="#e0a52f"/><g class="sw" stroke="#e0a52f" stroke-width="2" fill="#f08a1c"><path d="M64 98v30M76 98v36M88 98v40M100 98v42M112 98v40M124 98v36M136 98v30"/><circle cx="64" cy="130" r="3"/><circle cx="76" cy="136" r="3"/><circle cx="88" cy="140" r="3"/><circle cx="100" cy="142" r="3"/><circle cx="112" cy="140" r="3"/><circle cx="124" cy="136" r="3"/><circle cx="136" cy="130" r="3"/></g><ellipse cx="100" cy="94" rx="50" ry="8" fill="#b02f5f"/></svg>`,
  jaimala: `<svg viewBox="0 0 200 150" role="img" aria-label="Two flower garlands"><g class="sw" fill="none" stroke-linecap="round"><path d="M26 16q0 108 38 108q38 0 38-108" stroke="#f08a1c" stroke-width="13" stroke-dasharray="0 15"/><path d="M26 16q0 108 38 108q38 0 38-108" stroke="#c8452c" stroke-width="8" stroke-dasharray="0 45"/></g><g class="sw2" fill="none" stroke-linecap="round"><path d="M98 16q0 108 38 108q38 0 38-108" stroke="#d6457a" stroke-width="13" stroke-dasharray="0 15"/><path d="M98 16q0 108 38 108q38 0 38-108" stroke="#f6d04a" stroke-width="8" stroke-dasharray="0 45"/></g></svg>`,
  pheras: `<svg viewBox="0 0 200 150" role="img" aria-label="The sacred fire"><path class="fl" d="M100 22q28 34 18 62q-6 18-18 18q-12 0-18-18q-10-28 18-62z" fill="#f08a1c"/><path class="fl2" d="M100 52q14 20 9 36q-3 12-9 12q-6 0-9-12q-5-16 9-36z" fill="#f6d04a"/><rect x="54" y="102" width="92" height="12" fill="#e0a52f"/><path d="M60 114h80l-10 24H70z" fill="#c8452c"/><path d="M70 126h60" stroke="#e0a52f" stroke-width="2" stroke-dasharray="4 5"/><circle class="up" cx="74" cy="58" r="2.5" fill="#f08a1c"/><circle class="up2" cx="128" cy="64" r="2.5" fill="#f08a1c"/></svg>`,
  joota: `<svg viewBox="0 0 200 150" role="img" aria-label="A jutti shoe running away"><g class="hop"><path d="M38 108q4-28 42-24q30 4 58 14q16 6 22-8q8 28-14 32H46q-10 0-8-14z" fill="#c8452c"/><path d="M46 122h100" stroke="#e0a52f" stroke-width="4" stroke-linecap="round"/><path d="M70 88q22 8 46 14" stroke="#e0a52f" stroke-width="3" fill="none"/><circle cx="94" cy="103" r="5" fill="#e0a52f"/></g><text class="tw" x="150" y="54" font-size="36" fill="#1f3350" font-family="Georgia, serif">?</text></svg>`,
};

/* Rituals in the order they happen. */
const TRADITIONS = {
  bengali: [
      { name: "Aiburobhaat", sub: "The Pre-Wedding Meal", img: "assets/art/aiburobhaat.webp",
        text: "A special meal for the bride and groom, lovingly hosted by their families, to bless them with health, happiness, and prosperity before marriage." },
      { name: "Gaye Holud", sub: "The Haldi Ceremony", img: "assets/art/gaye-holud.webp",
        text: "A joyful ritual where family and friends apply turmeric paste to the bride and groom, wishing them a life filled with good health, bright beginnings, and protection from all negativity." },
      { name: "Subho Drishti", sub: "The First Look", img: "assets/art/subho-drishti.webp",
        text: "The bride and groom set eyes on each other for the first time during the wedding, a moment that marks the beginning of their new journey together." },
      { name: "Mala Badal", sub: "Exchange of Garlands", img: "assets/art/mala-badal.webp",
        text: "The couple exchange garlands, accepting each other as life partners in the presence of their loved ones." },
      { name: "Saat Paak", sub: "Seven Circuits", img: "assets/art/saat-paak.webp",
        text: "The bride circles the groom seven times, bound by a sacred thread, symbolising their lifelong companionship." },
      { name: "Sindoor Daan", sub: "The Vermilion Ritual", img: "assets/art/sindoor-daan.webp",
        text: "The groom applies vermilion on the bride's hair parting, a sacred ritual that signifies their marriage and a lifelong bond." },
      { name: "Bashor Raat", sub: "The Wedding Night", img: "assets/art/bashor-raat.webp",
        text: "After the wedding, the couple and their younger relatives stay awake all night, sharing songs, games, laughter and playful teasing." },
      { name: "Bidaai", sub: "The Bride's Farewell", img: "assets/art/bidaai.webp",
        text: "The following morning, after any family-specific Bashi Biye rituals, the bride bids farewell to her family before beginning her new journey." },
  ],
  punjabi: [
      { name: "Mehendi", sub: "The Henna Ceremony", img: "assets/art/pj-mehendi.webp",
        text: "A celebratory ritual where intricate henna is applied on the bride's hands and feet, symbolising love, prosperity, and good luck for her married life." },
      { name: "Sangeet", sub: "The Night of Music & Dance", img: "assets/art/pj-sangeet.webp",
        text: "A fun-filled evening of music, dance, and celebration with family and friends, as both sides come together to cheer for the couple." },
      { name: "Haldi", sub: "The Turmeric Ceremony", img: "assets/art/pj-haldi.webp",
        text: "A joyful ritual where family and friends apply turmeric paste to the bride and groom, wishing them a life filled with good health, happiness, and a radiant new beginning." },
      { name: "Chooda Ceremony", sub: "The Bridal Bangle Ritual", img: "assets/art/pj-chooda.webp",
        text: "The bride's maternal uncle (mama) gifts her the traditional red and white chooda, which she wears for her new journey, symbolising protection, prosperity, and the blessings of her family." },
      { name: "Sehra Bandi", sub: "The Groom's Adornment", img: "assets/art/pj-sehra.webp",
        text: "The groom is adorned with a sehra (a decorative veil) by his family, a ritual that marks his readiness for the wedding and seeks blessings for a happy union." },
      { name: "Varmala", sub: "The Exchange of Garlands", img: "assets/art/pj-varmala.webp",
        text: "The couple exchange garlands, accepting each other as life partners and beginning their wedding rituals together." },
      { name: "Pheras", sub: "The Sacred Fire Rounds", img: "assets/art/pj-pheras.webp",
        text: "The couple takes seven sacred rounds around the fire, each representing a promise of love, trust, respect, and a lifetime of togetherness." },
      { name: "Vidai", sub: "The Emotional Farewell", img: "assets/art/pj-vidai.webp",
        text: "A bittersweet moment as the bride bids farewell to her family, heading to her new home with their blessings and love." },
  ],
};

/* ar = width / height of the picture. */
const PLACES = {
  kolkata: [
    { name: "Eat phuchka", img: "assets/art/phuchka.webp", ar: "1/1", tall: true,
      text: "Crisp shells filled with spiced potato and dunked in tangy tamarind water. Try Vivekananda Park or the stalls outside Victoria Memorial, and eat each one in a single bite.",
      map: "Vivekananda Park phuchka Kolkata" },
    { name: "Visit Victoria Memorial", img: "assets/art/victoria.webp", ar: "2/3", tall: true,
      text: "The white marble landmark of the city, set in 64 acres of gardens. Go in the late afternoon and stay for the golden light.",
      map: "Victoria Memorial Kolkata" },
    { name: "Stroll around Park Street", img: "assets/art/parkstreet.webp", ar: "3/4", tall: true,
      text: "Old-world restaurants, bakeries and live music. Stop at Flurys for tea and pastry, or Peter Cat for chelo kebab.",
      map: "Park Street Kolkata" },
    { name: "Take a ferry and see Howrah Bridge", img: "assets/art/howrah.webp", ar: "669/459",
      text: "For a few rupees, the public ferry from Babughat crosses the Hooghly right beside the great bridge. Sunset is the time to go.",
      map: "Babughat Ferry Ghat Kolkata" },
  ],
  ahmedabad: [
    { name: "Coffee at Zen Café", img: "assets/art/zen.webp", ar: "1172/881", blend: true,
      text: "A leafy garden café beside the cave-like Amdavad ni Gufa gallery. Perfect for a slow coffee between functions.",
      map: "Zen Cafe Amdavad ni Gufa Ahmedabad" },
    { name: "Walk the Sabarmati Riverfront", img: "assets/art/riverfront.webp", ar: "1373/709", blend: true,
      text: "A long promenade along the river. Cross the colourful Atal Bridge after dark, when it is all lit up.",
      map: "Atal Bridge Sabarmati Riverfront Ahmedabad" },
    { name: "Marvel at Adalaj Stepwell", img: "assets/art/adalaj.webp", ar: "891/1151", tall: true, blend: true,
      text: "A five-storey stepwell from 1498, carved from top to bottom. About 30 minutes from the city.",
      map: "Adalaj Stepwell" },
    { name: "Eat at Manek Chowk", img: "assets/art/manek.webp", ar: "1124/881", blend: true,
      text: "A jewellery market by day that becomes the city's favourite street-food square after 9 pm.",
      map: "Manek Chowk Ahmedabad" },
  ],
};
