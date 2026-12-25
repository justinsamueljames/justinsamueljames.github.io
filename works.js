/* All the work on the site lives here. To add something, copy a line and change it.
   id   = the part of a YouTube link after "watch?v="
   type = Ad film, Documentary, Music video or Short film
   tall = true for vertical films (Shorts), square = true for square ones
   pic  = a still from the assets folder, used instead of the YouTube one
   links = optional buttons shown under the film
   clip = a silent moving preview in the assets folder (assets/name.mp4 and assets/name.jpg)
   res  = "hq" if YouTube has no large still for that film */
const FILMS = [
  { id: "POh0GsAT87A", clip: "ramanathapuram", title: "100 Years of Legacy", client: "Bhima Jewellery, Ramanathapuram", type: "Ad film", credit: "Directed and edited. Music composed and produced with Arvind Mahadevan", text: "The launch film for the Ramanathapuram store, joining a hundred-year legacy to the place it was opening in." },
  { id: "S3d9P2W-HTU", clip: "theni-field", pic: "thumb-theni", title: "Theni Launch", client: "Bhima Jewellery, Theni", type: "Ad film", credit: "Directed and edited. Music composed and produced by Justin Samuel James, with Benjamin Joe as co-composer", text: "Classical elegance and an emotive story for the opening of the Theni store." },
  { id: "u1MAUhL6oMg", clip: "tere-liye", pic: "thumb-tere", title: "Tere Liye (Kaadhangal Thaandi)", client: "Mindcraft Records", type: "Music video", credit: "Directed and edited. Music composed, produced and written with Arvind Mahadevan", text: "A Hindi and Malayalam love song, sung by Reshma Raghavendra and Asit Tripathy.",
    links: [["Listen on Spotify", "https://open.spotify.com/track/2GJcrMi1PNDOzg05QXiY3M"], ["Watch on YouTube", "https://www.youtube.com/watch?v=u1MAUhL6oMg"]] },
  { id: "wtXTFKPZOk0", clip: "interior-designer", title: "Interior Designer, Director's Cut", client: "Happenstance", type: "Ad film", credit: "Directed and edited", text: "Everyday moments and distinct personalities, from a footwear campaign made with Urbage Creators." },
  { id: "aHYQtN-nU3c", clip: "game-over", title: "Game Over: And the Winner Is…", client: "Short film", type: "Short film", credit: "Directed and edited", text: "Couples argue on points. A satire on modern relationships, therapy and the need to win." },
  { id: "imy1kKQ8e_A", clip: "armatham", title: "Armatham", client: "BNI Meridian", type: "Short film", credit: "Directed and edited", text: "A high-energy spoof of Aavesham, with members of the BNI Meridian chapter staging a dramatic rescue." },
  { id: "Xw6BIhKKKeM", clip: "signature-cocktails", title: "Signature Cocktails", client: "Hyatt Regency Trivandrum", type: "Ad film", credit: "Directed and edited", square: true },
  { id: "CXql436FNtM", clip: "the-very-first", title: "The Very First", client: "M.O.D Signature Jewellery", type: "Ad film", credit: "Directed and edited", text: "A modern jewellery campaign about individuality and grace, set in a stylised, colour-rich space." },
  { id: "nAsTzvF5qPo", clip: "mafia-woodbury", title: "Mafia Woodbury", client: "Happenstance", type: "Ad film", credit: "Directed and edited" },
  { id: "VE2csJGp8wA", clip: "doctor", pic: "thumb-doctor", title: "Doctor, Director's Cut", client: "Happenstance", type: "Ad film", credit: "Directed and edited" },
  { id: "YaT-5ZzW-0U", clip: "kolhapuri", title: "Kolhapuri Flats", client: "Happenstance", type: "Ad film", credit: "Directed and edited" },
  { id: "2_8FO1tLRX0", clip: "lab-grown", title: "Lab Grown Shoes", client: "Happenstance", type: "Ad film", credit: "Directed and edited" },
  { id: "TD_EQmlDEtY", title: "IT Professional", client: "Sangeetha Jewellery", type: "Ad film", credit: "Directed and edited", text: "Made with Urbage Creators." },
  { id: "_s_ayJ2YzVA", title: "Ollathu Kond Onam Pole", client: "Cee Vee x Farhash", type: "Music video", credit: "Directed and edited", text: "A festive Onam anthem about community, nostalgia and joy." },
  { id: "Dhr_5WOtizs", title: "The Hyatt Experience", client: "Hyatt, Trivandrum", type: "Ad film", credit: "Directed and edited", res: "hq", text: "One year of the hotel, told through its milestones and moments." },
  { id: "bnzqfdnQY-8", title: "One Year of Excellence", client: "Hyatt Regency Trivandrum", type: "Ad film", credit: "Directed and edited", res: "hq" },
  { id: "RpiqUn39b8E", title: "Wayanad Wild", client: "CGH Earth", type: "Ad film", credit: "Directed and edited", res: "hq" },
  { id: "Uo334NgnCv8", title: "Brio", client: "Happenstance", type: "Ad film", credit: "Directed and edited", res: "hq" },
  { id: "cPTWOpUMTjI", title: "Medico", client: "Sangeetha Jewellery", type: "Ad film", credit: "Directed and edited", res: "hq" },
  { id: "IYotgcU6zGQ", title: "Steak", client: "Imperial Kitchen, Trivandrum", type: "Ad film", credit: "Directed and edited" },
  { id: "cbxI5bi06qo", title: "The Ultimate GP Kit", client: "Notespaedia", type: "Ad film", credit: "Directed and edited" },
  { id: "Ntsa4KzKt1s", title: "The Artist Jeweller", client: "M.O.D Signature Jewellery", type: "Ad film", credit: "Directed and edited", res: "hq" },
  { id: "hoN4q570A3A", title: "Priyanka", client: "M.O.D Signature Jewellery", type: "Ad film", credit: "Directed and edited" },
  { id: "pqwqP-7oPgQ", title: "Swathy", client: "M.O.D Signature Jewellery", type: "Ad film", credit: "Directed and edited" },
  { id: "3I_9ZmDyaV8", title: "Chithu Susan", client: "M.O.D Signature Jewellery", type: "Ad film", credit: "Directed and edited" },
  { id: "2KURsKIoRaY", title: "Maria Dominic", client: "M.O.D Signature Jewellery", type: "Ad film", credit: "Directed and edited" }
];

const FIFA = [
  { id: "Q0p2u37auy8", clip: "fifa", title: "Celebrating the greatest show on earth", res: "hq" },
  { id: "WimR9xOauA8", pic: "fifa-WimR9xOauA8", title: "How Messi, Ronaldo and Neymar ended up in a river in Kerala" },
  { id: "ErhkUkPydrk", pic: "fifa-ErhkUkPydrk", title: "Rufus D'Souza, the 90-year-old coach" },
  { id: "oysCqBvGlZ8", pic: "fifa-oysCqBvGlZ8", title: "Rahmanikka, the mad football fan" },
  { id: "41ehFYR5dUk", pic: "fifa-41ehFYR5dUk", title: "Nainam Valappu, the FIFA village" },
  { id: "vcP-WIbKQUk", pic: "fifa-vcP-WIbKQUk", title: "How Messi's signed football got to Chellanam" },
  { id: "RtMRg1YlYeM", pic: "fifa-RtMRg1YlYeM", title: "The life of foreign football players in Kerala" },
  { id: "YOzXoL1bQB8", pic: "fifa-YOzXoL1bQB8", title: "Voy Voy, the Indian blind football team" },
  { id: "1rFhzhzyVNA", pic: "fifa-1rFhzhzyVNA", title: "The dream final: Brazil vs Argentina, Malappuram" },
  { id: "OPnQKCsP49M", pic: "fifa-OPnQKCsP49M", title: "Football, the great equaliser" }
].map(f => ({ ...f, client: "Viacom18, FIFA World Cup 2022", type: "Documentary", credit: "Directed and edited" }));

const MUSIC = [
  { name: "Music Mojo", note: "Twelve songs for Kappa TV's Music Mojo, Season 5, by Meet the JB, the band founded by Benjamin Joe and Justin Samuel James. Compositions by both; music produced by Justin Samuel James.",
    tracks: [
      ["3YcfFN2hPus","Melle Melle","Meet the JB"],
      ["syVfewoEu9U","Mullai Poovo","Meet the JB"],
      ["mMo119psThA","6 O'clock Morning","Meet the JB"],
      ["9pkw-fK7zGA","Ee Pakal","Meet the JB"],
      ["nPC5bzIO_Kc","Regrets","Meet the JB"],
      ["mGdsmniJJ1A","Be Intehaan","Meet the JB"],
      ["wZ5bmNARXgo","Theyyam Tharo","Meet the JB"],
      ["ZnZkpKlvgLI","Uyire","Meet the JB"],
      ["singda_qv1I","Oh Yara","Meet the JB"],
      ["eXJldZqYOcU","Moments","Meet the JB"],
      ["7l8HJyoR1iQ","Venn Kanavupol","Meet the JB"],
      ["VWd-tXsDFaE","Hey Nila","Meet the JB"]] },
  { name: "JB Jamz and LOFT", note: "Sessions by Benjamin Joe and Justin Samuel James: JB Jamz with guest singers, and LOFT Sessions at WonderWall Media.",
    tracks: [
      ["zyRF-PUtBY0","Nenjukkul Peidhidum","Ahaana Krishna"],
      ["5h4KaEKlRqE","Mizhiyil","Anarkali Marikar"],
      ["bCA_UQt4Hks","Ee Pakal","Ahaana Krishna"],
      ["Mi8BzHCgaQs","Peeliyezhum","Anarkali Marikar"],
      ["_GQ3jld2epA","Parayathe Ariyathe","Vidhya Vijay"],
      ["QYI853A2nDk","Ethu Kari Raavilum","LOFT Sessions"],
      ["XjoxAKg-B0I","Arikil Ini Njaan Varaam","LOFT Sessions"]] },
  { name: "Covers", note: "Cover versions with Zonobia Safar and Ahaana Krishna.",
    tracks: [
      ["O7_p7OYwJnk","Rumaal Ambili","Zonobia Safar"],
      ["lXjhtRt4vXg","Chaanjaadi Aadi","Ahaana Krishna"],
      ["xIacbkWDDOM","Ambalapuzhe Unnikannanodu Nee","Ahaana Krishna"],
      ["EM2k4-WdNdc","Akasham Pole","Ahaana Krishna"],
      ["AV3B-YyLSRc","Pakaliravukal","Ahaana Krishna"],
      ["d2gnOboA-7g","Mizhikalkkinnenthu Velicham","Ahaana Krishna"],
      ["8YjagpCfzxo","Neeyilla Neram, Ore Kannal","Ahaana Krishna"],
      ["H18mYZd_JnM","Kesariya","Ahaana Krishna"],
      ["C_Pw0fqeyMw","Ennodu Nee Irundhaal","Zonobia Safar"],
      ["pbgatD_r2Qo","Mazhaye","Zonobia Safar"],
      ["RlbAs7sFLI4","Ore Pakal (Reprise)","Zonobia Safar"],
      ["0BkC5Aqkjp0","Raave","Zonobia Safar"],
      ["MXDXt0pW0Fc","Meri Maa, You Raise Me Up","Zonobia Safar"]] }
];
