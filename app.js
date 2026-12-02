/* ============================================================
   MoodFlix
   For your own website: paste a YouTube Data API v3 key below
   so songs play inside the app for every visitor. Restrict the
   key to your website's address in Google Cloud Console.
   ============================================================ */
const YOUTUBE_API_KEY = "AIzaSyDR2WIbNvrbDTF7evfj_XeRKxvGpjm2-ms";

/* Paste your Firebase web app config here (Firebase console →
   Project settings → Your apps → SDK setup and configuration → Config).
   When it's filled in, accounts, diary and saved songs are stored in
   Firebase and work on every device. Leave it empty to keep accounts
   in the visitor's browser only. */
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyAkR6lhw8Qh9DAzog9kgtf2Rr6LxiOHN5w",
  authDomain: "moodflix-26d9e.firebaseapp.com",
  projectId: "moodflix-26d9e",
  storageBucket: "moodflix-26d9e.firebasestorage.app",
  messagingSenderId: "1015183147776",
  appId: "1:1015183147776:web:3d098c31cd21cc15a129e5",
  measurementId: "G-RYH5RGNRSG"
};

/* ===================== DATA ===================== */
const LANGS = ["Tamil","Sinhala","English","Hindi","Malayalam","Telugu","Korean","Arabic","Spanish","Japanese"];

const S = (title, artist, lang, from, year) => ({ title, artist, language: lang, album: from || "", year: year || "" });
const V = (title, kind, query) => ({ title, kind, query });

const MOODS = [
  { id:"angry", emoji:"😠", en:"Angry", ta:"கோபம்", color:"#ff6b8b",
    goal:"Let's cool you down. Calm songs first, then something to laugh at.",
    card:"Calm songs + comedy", vt:"Cool-down & comedy", breathe:true,
    songs:[ S("Three Little Birds","Bob Marley & The Wailers","English","Exodus",1977), S("Kun Faya Kun","A.R. Rahman, Javed Ali, Mohit Chauhan","Hindi","Rockstar",2011), S("Ilaya Nila","Ilaiyaraaja, S.P. Balasubrahmanyam","Tamil","Payanangal Mudivathillai",1982), S("Let It Be","The Beatles","English","Let It Be",1970), S("Vaseegara","Harris Jayaraj, Bombay Jayashri","Tamil","Minnale",2001), S("Spring Day","BTS","Korean","You Never Walk Alone",2017), S("Here Comes the Sun","The Beatles","English","Abbey Road",1969), S("Don't Worry, Be Happy","Bobby McFerrin","English","Simple Pleasures",1988), S("Imagine","John Lennon","English","Imagine",1971), S("Vennilave Vennilave","A.R. Rahman, Hariharan, Sadhana Sargam","Tamil","Minsara Kanavu",1997), S("Tum Se Hi","Mohit Chauhan","Hindi","Jab We Met",2007), S("Somewhere Over the Rainbow","Israel Kamakawiwo'ole","English","Facing Future",1993) ],
    videos:[ V("Vadivelu best comedy scenes","Comedy","vadivelu best comedy scenes"), V("Mr. Bean classic moments","Comedy","mr bean funny clips"), V("Goundamani & Senthil comedy","Comedy","goundamani senthil comedy"), V("4-7-8 breathing, guided","Relax","4 7 8 breathing exercise guided") ],
    kav:{ ta:"கொதிக்கும் நெருப்பும் ஒரு நாள் அணையும்,\nகொஞ்சம் மூச்சு விடு, மனம் தானாய் தணியும்.\nஎறியும் வார்த்தையை விட மௌனம் வலிது,\nநீ அமைதியானால் உலகமே உனது.", en:"Even a raging fire burns out. Breathe a little and the mind cools by itself. Silence is stronger than words thrown in anger." },
    tip:"Before you reply to anyone, breathe 4-7-8 three times: in for 4, hold for 7, out for 8." },
  { id:"sad", emoji:"😢", en:"Sad", ta:"சோகம்", color:"#7fa4ff",
    goal:"It's okay to feel low. Here's music, words and talks to lift you back up.",
    card:"Motivation + kavithai", vt:"Speeches that lift you",
    quote:{ text:"Fall seven times, stand up eight.", by:"Japanese proverb" },
    songs:[ S("Oruvan Oruvan Mudhalali","A.R. Rahman, S.P. Balasubrahmanyam","Tamil","Muthu",1995), S("Fight Song","Rachel Platten","English","Wildfire",2015), S("Zinda","Siddharth Mahadevan","Hindi","Bhaag Milkha Bhaag",2013), S("Kannaana Kanney","D. Imman, Sid Sriram","Tamil","Viswasam",2019), S("Hall of Fame","The Script ft. will.i.am","English","#3",2012), S("Answer: Love Myself","BTS","Korean","Love Yourself: Answer",2018), S("Unstoppable","Sia","English","This Is Acting",2016), S("Kar Har Maidaan Fateh","Sukhwinder Singh, Shreya Ghoshal","Hindi","Sanju",2018), S("Don't Stop Believin'","Journey","English","Escape",1981), S("Roar","Katy Perry","English","Prism",2013), S("Aal Izz Well","Sonu Nigam, Shaan, Swanand Kirkire","Hindi","3 Idiots",2009), S("Titanium","David Guetta ft. Sia","English","Nothing but the Beat",2011) ],
    videos:[ V("Dr. A.P.J. Abdul Kalam speaks to students","Speech","abdul kalam motivational speech students"), V("Steve Jobs, Stanford commencement 2005","Speech","steve jobs stanford commencement speech 2005"), V("Suki Sivam, Tamil motivational talk","Speech","suki sivam motivational speech"), V("Nick Vujicic: never give up","Speech","nick vujicic motivational speech") ],
    kav:{ ta:"விழுந்த விதைதான் மரமாய் எழுகிறது,\nஇருண்ட இரவுதான் விடியலைத் தருகிறது.\nஇன்று அழுதால் பரவாயில்லை தோழா,\nநாளை உன் சிரிப்பு உலகை வெல்லும்.", en:"Only a fallen seed rises as a tree; only a dark night brings the dawn. It's okay to cry today, friend. Tomorrow your smile wins." },
    tip:"Write down one small thing that went right today. Then message one person you trust." },
  { id:"happy", emoji:"😄", en:"Happy", ta:"மகிழ்ச்சி", color:"#ffd166",
    goal:"Keep the good vibe going with songs to dance to and clips to share.",
    card:"Party songs + fun", vt:"Keep smiling",
    songs:[ S("Vaathi Coming","Anirudh Ravichander","Tamil","Master",2020), S("Manike Mage Hithe","Yohani, Satheeshan","Sinhala","Single",2021), S("Happy","Pharrell Williams","English","G I R L",2013), S("Arabic Kuthu","Anirudh Ravichander, Jonita Gandhi","Tamil","Beast",2022), S("Gallan Goodiyaan","Shankar–Ehsaan–Loy","Hindi","Dil Dhadakne Do",2015), S("Uptown Funk","Mark Ronson ft. Bruno Mars","English","Uptown Special",2014), S("Dynamite","BTS","Korean","Single",2020), S("Despacito","Luis Fonsi ft. Daddy Yankee","Spanish","Vida",2017), S("Chaiyya Chaiyya","Sukhwinder Singh, Sapna Awasthi","Hindi","Dil Se..",1998), S("Balam Pichkari","Vishal Dadlani, Shalmali Kholgade","Hindi","Yeh Jawaani Hai Deewani",2013), S("Levitating","Dua Lipa","English","Future Nostalgia",2020), S("Jimikki Kammal","Vineeth Sreenivasan, Renjith Unni","Malayalam","Velipadinte Pusthakam",2017) ],
    videos:[ V("Best dance challenge videos","Fun","dance challenge compilation"), V("Vivek comedy scenes","Comedy","vivek comedy scenes tamil"), V("Feel-good flash mob surprises","Fun","best flash mob dance surprise"), V("Babies laughing compilation","Comedy","babies laughing compilation") ],
    kav:{ ta:"சிரிப்பு ஒரு விளக்கு, பகிர்ந்தால் கூடும்,\nமகிழ்ச்சி ஒரு பாடல், பாடினால் நீளும்.\nஇந்த நொடியை இறுகப் பிடி,\nஇதுதான் வாழ்க்கையின் இனிய படி.", en:"A smile is a lamp that grows brighter when shared. Joy is a song that lasts longer when sung. Hold this moment tight." },
    tip:"Share it. Send one of these songs to a friend and save today in your diary." },
  { id:"stressed", emoji:"😰", en:"Stressed", ta:"மன அழுத்தம்", color:"#6fe3c6",
    goal:"Slow down. Soft music, a breathing exercise and a reset.",
    card:"Relaxing music", vt:"Reset your mind", breathe:true,
    songs:[ S("Weightless","Marconi Union","Instrumental","Weightless",2011), S("Thendral Vandhu Theendum Bodhu","Ilaiyaraaja, S. Janaki","Tamil","Avatharam",1995), S("River Flows in You","Yiruma","Instrumental","First Love",2001), S("Iktara","Amit Trivedi, Kavita Seth","Hindi","Wake Up Sid",2009), S("Pachai Nirame","A.R. Rahman, Hariharan","Tamil","Alaipayuthey",2000), S("Clair de Lune","Claude Debussy","Instrumental","Suite bergamasque",1905), S("Nuvole Bianche","Ludovico Einaudi","Instrumental","Una Mattina",2004), S("Comptine d'un autre été","Yann Tiersen","Instrumental","Amélie",2001), S("Experience","Ludovico Einaudi","Instrumental","In a Time Lapse",2013), S("Aaromale","Alphons Joseph","Malayalam","Vinnaithaandi Varuvaayaa",2010), S("Kabira","Tochi Raina, Rekha Bhardwaj","Hindi","Yeh Jawaani Hai Deewani",2013), S("Spiegel im Spiegel","Arvo Pärt","Instrumental","Alina",1999) ],
    videos:[ V("10-minute guided meditation","Relax","10 minute guided meditation for stress"), V("Rain sounds for focus","Relax","rain sounds relaxing 1 hour"), V("Box breathing, guided","Relax","box breathing guided exercise"), V("Funny animals to reset","Comedy","funny animals compilation") ],
    kav:{ ta:"எல்லாம் ஒரே நாளில் முடிய வேண்டாம்,\nஒவ்வொரு அடியாய் நடந்தால் போதும்.\nமூச்சை இழு, மெதுவாய் விடு,\nபாரம் குறையும், பாதை தெரியும்.", en:"It doesn't all have to be done today. One step at a time is enough. Breathe in, let it out slowly, and the path appears." },
    tip:"Pick the one task that matters most. Do only that for 25 minutes, then take a 5-minute break." },
  { id:"lonely", emoji:"🥺", en:"Lonely", ta:"தனிமை", color:"#a78bfa",
    goal:"You're not alone. Songs about friendship and people who stay.",
    card:"Friendship songs", vt:"Warm & wholesome",
    songs:[ S("Mustafa Mustafa","A.R. Rahman","Tamil","Kadhal Desam",1996), S("Count on Me","Bruno Mars","English","Doo-Wops & Hooligans",2010), S("Yaaron","KK","Hindi","Pal",1999), S("Lean on Me","Bill Withers","English","Still Bill",1972), S("Fix You","Coldplay","English","X&Y",2005), S("You've Got a Friend in Me","Randy Newman","English","Toy Story",1995), S("Rise Up","Andra Day","English","Cheers to the Fall",2015), S("Stand By Me","Ben E. King","English","Don't Play That Song!",1961), S("You've Got a Friend","James Taylor","English","Mud Slide Slim and the Blue Horizon",1971), S("Yeh Dosti Hum Nahin Todenge","Kishore Kumar, Manna Dey","Hindi","Sholay",1975), S("With a Little Help from My Friends","The Beatles","English","Sgt. Pepper's Lonely Hearts Club Band",1967), S("Tere Jaisa Yaar Kahan","Kishore Kumar","Hindi","Yaarana",1981) ],
    videos:[ V("Strangers helping strangers","Fun","wholesome acts of kindness compilation"), V("Friendship scenes from Tamil movies","Fun","tamil movie friendship scenes"), V("Santhanam comedy scenes","Comedy","santhanam comedy scenes"), V("Simon Sinek on friendship","Speech","simon sinek friendship") ],
    kav:{ ta:"நிலவும் தனியாகத்தான் வானில் நிற்கிறது,\nஆனாலும் அது இரவு முழுதும் ஒளிர்கிறது.\nஉன்னை நினைக்கும் நெஞ்சங்கள் உண்டு,\nஒரு அழைப்பு போதும், தூரம் குறையும்.", en:"The moon stands alone in the sky, yet it shines all night. There are hearts that think of you. One call is enough to close the distance." },
    tip:"Message someone you haven't talked to in a while. \"Thought of you today\" is enough." },
  { id:"romantic", emoji:"🥰", en:"Romantic", ta:"காதல்", color:"#ff86d6",
    goal:"Love songs from every language for this feeling.",
    card:"Love songs", vt:"For the heart",
    songs:[ S("Munbe Vaa","A.R. Rahman, Shreya Ghoshal, Naresh Iyer","Tamil","Sillunu Oru Kaadhal",2006), S("Perfect","Ed Sheeran","English","÷ (Divide)",2017), S("Kanmani Anbodu Kadhalan","Ilaiyaraaja, Kamal Haasan, S. Janaki","Tamil","Guna",1991), S("Tum Hi Ho","Arijit Singh","Hindi","Aashiqui 2",2013), S("Hosanna","A.R. Rahman, Vijay Prakash","Tamil","Vinnaithaandi Varuvaayaa",2010), S("All of Me","John Legend","English","Love in the Future",2013), S("Nenjukkul Peidhidum","Harris Jayaraj, Hariharan","Tamil","Vaaranam Aayiram",2008), S("Thinking Out Loud","Ed Sheeran","English","x",2014), S("Tujhe Dekha Toh","Kumar Sanu, Lata Mangeshkar","Hindi","Dilwale Dulhania Le Jayenge",1995), S("Pehla Nasha","Udit Narayan, Sadhana Sargam","Hindi","Jo Jeeta Wohi Sikandar",1992), S("Can't Help Falling in Love","Elvis Presley","English","Blue Hawaii",1961), S("Photograph","Ed Sheeran","English","x",2014) ],
    videos:[ V("Best surprise proposals","Fun","best marriage proposals surprise"), V("Tamil romantic BGMs","Relax","tamil romantic bgm"), V("Old couples share their love story","Fun","old couples love story interview"), V("A.R. Rahman love songs live","Fun","ar rahman love songs live concert") ],
    kav:{ ta:"உன் பெயரைச் சொல்லும் போதெல்லாம்\nஎன் இதயம் ஒரு பாடல் பாடுகிறது.\nமழைத்துளி மண்ணைத் தேடுவது போல்\nஎன் நினைவுகள் உன்னைத் தேடுகின்றன.", en:"Every time I say your name, my heart sings a song. Like raindrops seeking the earth, my thoughts keep finding you." },
    tip:"Make a 5-song playlist from this list and send it with one line about why." },
  { id:"bored", emoji:"😐", en:"Bored", ta:"சலிப்பு", color:"#c4b5fd",
    goal:"Wake up! Fun songs, comedy and something new to try.",
    card:"Fun songs + comedy", vt:"Comedy & cool stuff",
    songs:[ S("Rowdy Baby","Yuvan Shankar Raja, Dhanush, Dhee","Tamil","Maari 2",2018), S("Why This Kolaveri Di","Dhanush, Anirudh Ravichander","Tamil","3",2011), S("Gangnam Style","PSY","Korean","Psy 6 (Six Rules)",2012), S("Can't Stop the Feeling!","Justin Timberlake","English","Trolls",2016), S("Jai Ho","A.R. Rahman, Sukhwinder Singh","Hindi","Slumdog Millionaire",2008), S("Waka Waka","Shakira","Spanish","Sale el Sol",2010), S("Butter","BTS","English","Butter",2021), S("Shape of You","Ed Sheeran","English","÷ (Divide)",2017), S("Blinding Lights","The Weeknd","English","After Hours",2020), S("Kala Chashma","Badshah, Neha Kakkar, Indeep Bakshi","Hindi","Baar Baar Dekho",2016), S("Naatu Naatu","Rahul Sipligunj, Kaala Bhairava","Telugu","RRR",2022), S("Chellamma","Anirudh Ravichander, Jonita Gandhi","Tamil","Doctor",2021) ],
    videos:[ V("Yogi Babu comedy scenes","Comedy","yogi babu comedy scenes"), V("Clean stand-up comedy","Comedy","clean stand up comedy"), V("Amazing science experiments at home","Fun","amazing science experiments at home"), V("Learn a magic trick in 5 minutes","Fun","easy magic tricks tutorial") ],
    kav:{ ta:"சலிப்பு என்பது ஒரு கதவு,\nபுதிதாய் ஏதாவது செய்யச் சொல்லும் அழைப்பு.\nஒரு பாட்டு, ஒரு சிரிப்பு, ஒரு சின்ன நடை,\nஇன்றைய நாள் இன்னும் முடியவில்லை!", en:"Boredom is a door, an invitation to try something new. A song, a laugh, a short walk. Today isn't over yet!" },
    tip:"Try something for 10 minutes you've never done: a new music genre, a quick sketch, a walk outside." },
  { id:"tired", emoji:"😴", en:"Tired", ta:"சோர்வு", color:"#93a8d6",
    goal:"Rest is allowed. Soft songs and gentle visuals to recharge.",
    card:"Soft & slow", vt:"Rest & recharge",
    songs:[ S("Kaatrin Mozhi","Vidyasagar, Balram","Tamil","Mozhi",2007), S("Banana Pancakes","Jack Johnson","English","In Between Dreams",2005), S("Lag Ja Gale","Lata Mangeshkar","Hindi","Woh Kaun Thi?",1964), S("Raja Raja Chozhan","Ilaiyaraaja, K.J. Yesudas","Tamil","Rettai Vaal Kuruvi",1987), S("Yellow","Coldplay","English","Parachutes",2000), S("Gymnopédie No. 1","Erik Satie","Instrumental","Trois Gymnopédies",1888), S("Chasing Cars","Snow Patrol","English","Eyes Open",2006), S("Better Together","Jack Johnson","English","In Between Dreams",2005), S("Moon River","Audrey Hepburn","English","Breakfast at Tiffany's",1961), S("What a Wonderful World","Louis Armstrong","English","What a Wonderful World",1967), S("Raindrops Keep Fallin' on My Head","B.J. Thomas","English","Raindrops Keep Fallin' on My Head",1969), S("Sunday Morning","Maroon 5","English","Songs About Jane",2002) ],
    videos:[ V("20-minute power nap music","Relax","20 minute power nap music"), V("5-minute desk stretches","Relax","5 minute desk stretches"), V("Lo-fi beats to rest","Relax","lofi beats relax"), V("Calm nature film","Relax","4k nature relaxing film") ],
    kav:{ ta:"ஓய்வு என்பது தோல்வி அல்ல,\nஅடுத்த ஓட்டத்துக்கான தயாரிப்பு.\nகண்களை மூடு, கொஞ்சம் தூங்கு,\nநாளை சூரியன் உனக்காக உதிக்கும்.", en:"Rest isn't failure, it's getting ready for the next run. Close your eyes and sleep a little. Tomorrow the sun rises for you." },
    tip:"Drink a glass of water. Every 20 minutes, look away from the screen for 20 seconds. Sleep beats one more episode." },
  { id:"heartbroken", emoji:"💔", en:"Heartbroken", ta:"மனமுடைவு", color:"#f472b6",
    goal:"Feel it first, then move on. Songs that understand, then songs that heal.",
    card:"Healing songs", vt:"Heal & move on", breathe:false,
    songs:[ S("Someone Like You","Adele","English","21",2011), S("Kanave Kanave","Anirudh Ravichander","Tamil","David",2013), S("Channa Mereya","Arijit Singh","Hindi","Ae Dil Hai Mushkil",2016), S("Po Nee Po","Anirudh Ravichander, Mohit Chauhan","Tamil","3",2012), S("Stronger (What Doesn't Kill You)","Kelly Clarkson","English","Stronger",2011), S("Shake It Off","Taylor Swift","English","1989",2014), S("Hello","Adele","English","25",2015), S("Let Her Go","Passenger","English","All the Little Lights",2012), S("Thalli Pogathey","A.R. Rahman, Sid Sriram","Tamil","Achcham Yenbadhu Madamaiyada",2016), S("Agar Tum Saath Ho","Arijit Singh, Alka Yagnik","Hindi","Tamasha",2015), S("Someone You Loved","Lewis Capaldi","English","Divinely Uninspired to a Hellish Extent",2019), S("Back to December","Taylor Swift","English","Speak Now",2010) ],
    videos:[ V("Jay Shetty on moving on","Speech","jay shetty moving on after breakup"), V("Vadivelu comedy scenes","Comedy","vadivelu comedy scenes"), V("A talk on self-love","Speech","self love motivational speech"), V("Funny cats compilation","Comedy","funny cats compilation") ],
    kav:{ ta:"உடைந்த கண்ணாடியிலும் ஒளி தெரியும்,\nஉடைந்த இதயமும் மீண்டும் துடிக்கும்.\nபோனவர் கொண்டு போனது ஒரு பகுதி மட்டும்,\nமுழு நீயும் இன்னும் இங்கேதான் இருக்கிறாய்.", en:"Light still shines through broken glass; a broken heart still beats. They took only a part of you. All of you is still here." },
    tip:"Let yourself feel it. Mute their profile for a while and spend time with people who make you laugh." },
  { id:"motivated", emoji:"🔥", en:"Motivated", ta:"உற்சாகம்", color:"#ff9f5a",
    goal:"You're on fire. Power songs and speeches to keep you going.",
    card:"Power songs", vt:"Fuel for your goals",
    quote:{ text:"You have to dream before your dreams can come true.", by:"Dr. A.P.J. Abdul Kalam" },
    songs:[ S("Vetri Kodi Kattu","A.R. Rahman","Tamil","Padayappa",1999), S("Eye of the Tiger","Survivor","English","Eye of the Tiger",1982), S("Believer","Imagine Dragons","English","Evolve",2017), S("Chak De! India","Sukhwinder Singh","Hindi","Chak De! India",2007), S("Aaluma Doluma","Anirudh Ravichander","Tamil","Vedalam",2015), S("Lose Yourself","Eminem","English","8 Mile",2002), S("Stronger","Kanye West","English","Graduation",2007), S("Till I Collapse","Eminem ft. Nate Dogg","English","The Eminem Show",2002), S("Don't Stop Me Now","Queen","English","Jazz",1978), S("Neruppu Da","Santhosh Narayanan, Arunraja Kamaraj","Tamil","Kabali",2016), S("Waving Flag","K'naan","English","Troubadour",2009), S("Dangal","Daler Mehndi","Hindi","Dangal",2016) ],
    videos:[ V("Arnold Schwarzenegger: 6 rules of success","Speech","arnold schwarzenegger 6 rules of success"), V("Dr. A.P.J. Abdul Kalam: dream big","Speech","abdul kalam dream speech"), V("Kobe Bryant: Mamba mentality","Speech","kobe bryant mamba mentality speech"), V("Workout motivation mix","Fun","workout motivation video") ],
    kav:{ ta:"இலக்கை நோக்கி ஓடும் நதி\nபாறையைக் கண்டு நிற்பதில்லை.\nஉன் கனவுக்கு நீயே காவல்,\nஇன்று தொடங்கு, நாளை வெற்றி.", en:"A river running to its goal doesn't stop at a rock. You are the guardian of your dream. Start today, win tomorrow." },
    tip:"Write your goal in one sentence and do the first 15 minutes of it right now." },
];
const MOOD = Object.fromEntries(MOODS.map(m => [m.id, m]));
const MOOD_KW = { angry:"calm relaxing", sad:"motivational", happy:"party dance", stressed:"relaxing peaceful", lonely:"friendship", romantic:"love", bored:"fun hit", tired:"soft slow", heartbroken:"healing breakup", motivated:"motivational workout" };
const KIND_COLOR = { Comedy:"#ffd166", Speech:"#ff9f5a", Relax:"#6fe3c6", Fun:"#ff86d6" };

/* ===================== HELPERS ===================== */
const $ = s => document.querySelector(s);
function h(tag, props, ...kids){
  const el = document.createElement(tag);
  if (props) for (const [k,v] of Object.entries(props)){
    if (v == null || v === false) continue;
    if (k === "class") el.className = v;
    else if (k === "text") el.textContent = v;
    else if (k === "style") el.style.cssText = v;
    else if (k.startsWith("on") && typeof v === "function") el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? "" : String(v));
  }
  for (const c of kids.flat(Infinity)){
    if (c == null || c === false) continue;
    el.append(c.nodeType ? c : String(c));
  }
  return el;
}
function svg(path, opts = {}){
  const s = document.createElementNS("http://www.w3.org/2000/svg","svg");
  s.setAttribute("viewBox","0 0 24 24"); s.setAttribute("fill", opts.fill || "none");
  s.setAttribute("stroke", opts.fill ? "none" : "currentColor"); s.setAttribute("stroke-width","2");
  s.setAttribute("stroke-linecap","round"); s.setAttribute("stroke-linejoin","round"); s.setAttribute("aria-hidden","true");
  s.innerHTML = path; return s;
}
const ICON = {
  play:'<path d="M7 4.5v15l12-7.5z" fill="currentColor" stroke="none"/>',
  pause:'<path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" stroke="none"/>',
  heart:'<path d="M12 20s-7-4.4-9.2-8.6C1.2 8.2 3 4.8 6.4 4.5c2-.2 3.6 1 4.6 2.6 1-1.6 2.6-2.8 4.6-2.6 3.4.3 5.2 3.7 3.6 6.9C19 15.6 12 20 12 20z"/>',
  ext:'<path d="M14 4h6v6"/><path d="M20 4 11 13"/><path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  back:'<path d="M15 18l-6-6 6-6"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>',
  pen:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  key:'<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3M15 8l2 2"/>',
};
const enc = encodeURIComponent;
const ytUrl = s => s.videoId ? "https://www.youtube.com/watch?v=" + enc(s.videoId) : "https://www.youtube.com/results?search_query=" + enc(s.query || `${s.title} ${s.artist} full song`);
const ytmUrl = s => "https://music.youtube.com/search?q=" + enc(`${s.title} ${s.artist}`);
const spUrl = s => "https://open.spotify.com/search/" + enc(`${s.title} ${s.artist}`);
const ytQuery = q => "https://www.youtube.com/results?search_query=" + enc(q);

function hash(str){ let x = 5381; for (const ch of str) x = ((x << 5) + x + ch.codePointAt(0)) >>> 0; return x.toString(36); }
function favKey(s){
  const slug = (s.title + "-" + s.artist).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,80);
  return "f-" + (slug ? slug + "-" : "") + hash(s.title + "|" + s.artist);
}
const clip = (v, n) => String(v ?? "").trim().slice(0, n);
const decode = str => new DOMParser().parseFromString(String(str || ""), "text/html").documentElement.textContent;
const dayKey = ts => { const d = new Date(ts); return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate(); };
const fmtDate = ts => new Date(ts).toLocaleDateString(undefined,{weekday:"short",day:"numeric",month:"short",year:"numeric"});
const fmtTime = ts => new Date(ts).toLocaleTimeString(undefined,{hour:"numeric",minute:"2-digit"});
const mmss = t => { t = Math.max(0, Math.floor(t || 0)); return Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0"); };

let toastTimer;
function toast(msg){ const t = $("#toast"); t.textContent = msg; t.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => t.hidden = true, 3000); }

/* ===================== ENVIRONMENT ===================== */
const IN_CLAUDE = !!(window.claude && typeof window.claude.use === "function");
const CAN_EMBED = !IN_CLAUDE;   // a Claude page can't host the YouTube player; a normal website can

/* ===================== STORAGE ===================== */
const LS = {
  get(k, d){ try { const v = localStorage.getItem("mf_" + k); return v ? JSON.parse(v) : d; } catch(e){ return d; } },
  set(k, v){ try { localStorage.setItem("mf_" + k, JSON.stringify(v)); } catch(e){} },
  del(k){ try { localStorage.removeItem("mf_" + k); } catch(e){} },
};
const ytKey = () => YOUTUBE_API_KEY || LS.get("ytkey", "");
const inAppPlayer = () => CAN_EMBED && !!ytKey();

const state = {
  user: null, profile: null, diary: [], favs: [], history: [],
  claudeId: null, sync: "local",
  ai: {}, useAi: {}, aiLoading: null, kavLoading: null, more: {}, moreIdx: {}, moreLoading: null,
  langFilter: "All", quickLogOpen: false, diaryMood: null,
  search: { q: "", status: "idle", results: [], ctl: null, source: "" },
  now: null,
};
const uk = k => "u_" + state.user + "_" + k;
let db = null, remote = null, sampleFn = null, warnedLocal = false;

function cloud(fn){
  if (!remote) return;
  fn().catch(() => { if (!warnedLocal){ warnedLocal = true; toast("Saved on this device. Cloud save isn't available right now."); } });
}
/* ---------- Firebase (website version with FIREBASE_CONFIG filled in) ---------- */
const FB_ON = !IN_CLAUDE && !!(FIREBASE_CONFIG && FIREBASE_CONFIG.apiKey && FIREBASE_CONFIG.projectId);
let FB = null;
async function loadFirebase(){
  const base = "https://www.gstatic.com/firebasejs/10.12.2/";
  const [appM, A, F] = await Promise.all([import(base + "firebase-app.js"), import(base + "firebase-auth.js"), import(base + "firebase-firestore.js")]);
  const app = appM.initializeApp(FIREBASE_CONFIG);
  FB = { auth: A.getAuth(app), db: F.getFirestore(app), A, F };
}
function authOnce(){
  return new Promise(res => { const off = FB.A.onAuthStateChanged(FB.auth, u => { off(); res(u); }); });
}
function cloudFail(e){
  if (warnedLocal) return; warnedLocal = true;
  toast(e?.code === "permission-denied" ? "Firebase blocked the save. Check your Firestore rules." : "Couldn't save online right now. Check your internet.");
}
/* Send one change to whichever online store is active. body = null deletes. */
function syncOut(kind, id, body){
  if (FB_ON && FB && state.user){
    const F = FB.F;
    const ref = kind === "profile" ? F.doc(FB.db, "users", state.user) : F.doc(FB.db, "users", state.user, kind, id);
    const p = !body ? F.deleteDoc(ref) : kind === "profile" ? F.setDoc(ref, body, { merge: true }) : F.setDoc(ref, body);
    p.catch(cloudFail);
  }
  if (remote){
    const ref = kind === "profile" ? remote.base : remote.base.collection(kind).doc(id);
    (body ? ref.set(body) : ref.delete()).catch(cloudFail);
  }
}
const handle = () => FB_ON ? (state.email || "") : "@" + state.user;

async function loadUserData(){
  state.ai = {}; state.useAi = {};
  state.search = { q: "", status: "idle", results: [], ctl: null, source: "" };
  state.history = LS.get(uk("history"), []);
  if (FB_ON){
    const F = FB.F, uid = state.user;
    state.profile = { name: FB.auth.currentUser?.displayName || "Friend", langs: state.pendingLangs || [], since: Date.now() };
    state.diary = []; state.favs = [];
    try {
      const wait = new Promise((_, rej) => setTimeout(() => rej({ code: "timeout" }), 8000));
      const [p, d, f] = await Promise.race([Promise.all([
        F.getDoc(F.doc(FB.db, "users", uid)),
        F.getDocs(F.query(F.collection(FB.db, "users", uid, "diary"), F.orderBy("ts", "desc"), F.limit(500))),
        F.getDocs(F.query(F.collection(FB.db, "users", uid, "favs"), F.orderBy("ts", "desc"), F.limit(300))),
      ]), wait]);
      const pd = p.exists() ? p.data() : null;
      if (pd) state.profile = { name: pd.name || state.profile.name, langs: pd.langs || [], since: pd.since || Date.now() };
      else syncOut("profile", null, { ...state.profile });
      state.diary = d.docs.map(x => ({ id: x.id, ...x.data() }));
      state.favs = f.docs.map(x => ({ id: x.id, ...x.data() }));
      state.sync = "cloud";
    } catch(e){
      state.sync = "local";
      toast(e?.code === "permission-denied" ? "Firebase blocked loading your data. Check your Firestore rules." : "Can't reach your Firestore database. In Firebase, create the Firestore Database and publish the rules.");
    }
    return;
  }
  const acc = LS.get("accounts", {})[state.user];
  state.profile = acc ? { name: acc.name, langs: acc.langs || [], since: acc.since } : null;
  state.diary = LS.get(uk("diary"), []);
  state.favs = LS.get(uk("favs"), []);
}
function saveProfile(p){
  state.profile = p;
  if (!FB_ON){
    const accts = LS.get("accounts", {});
    if (accts[state.user]){ accts[state.user] = { ...accts[state.user], name: p.name, langs: p.langs }; LS.set("accounts", accts); }
  } else if (FB?.auth.currentUser) FB.A.updateProfile(FB.auth.currentUser, { displayName: p.name }).catch(() => {});
  syncOut("profile", null, { name: p.name, langs: p.langs, since: p.since });
}
function addDiary(mood, note){
  const e = { id: "d" + Date.now().toString(36) + Math.random().toString(36).slice(2,6), mood, note: clip(note, 2000), ts: Date.now() };
  state.diary.unshift(e); if (!FB_ON) LS.set(uk("diary"), state.diary);
  syncOut("diary", e.id, { mood: e.mood, note: e.note, ts: e.ts });
}
function deleteDiary(id){
  state.diary = state.diary.filter(e => e.id !== id); if (!FB_ON) LS.set(uk("diary"), state.diary);
  syncOut("diary", id, null);
}
const isFav = s => state.favs.some(f => f.id === favKey(s));
function toggleFav(s){
  const id = favKey(s);
  if (isFav(s)){
    state.favs = state.favs.filter(f => f.id !== id);
    syncOut("favs", id, null);
    toast("Removed from saved songs");
  } else {
    const f = { id, title: clip(s.title,200), artist: clip(s.artist,200), language: clip(s.language,40), album: clip(s.album,200), year: clip(s.year,10), videoId: clip(s.videoId,20), thumb: /^https:\/\//.test(s.thumb || "") ? clip(s.thumb,300) : "", ts: Date.now() };
    state.favs.unshift(f);
    const { id: _, ...body } = f;
    syncOut("favs", id, body);
    toast("Saved to your profile");
  }
  if (!FB_ON) LS.set(uk("favs"), state.favs);
}
function addHistory(s){
  state.history = [{ title:s.title, artist:s.artist, language:s.language||"", album:s.album||"", year:s.year||"", videoId:s.videoId||"", thumb:s.thumb||"", query:s.query||"", ts:Date.now() },
    ...state.history.filter(x => !(x.title === s.title && x.artist === s.artist))].slice(0, 20);
  LS.set(uk("history"), state.history);
}

/* Claude page extras: private cloud copy of the diary + Claude-powered picks and search */
async function initClaude(){
  if (!IN_CLAUDE) return;
  claude.use("sample").then(s => { sampleFn = s || null; if (sampleFn && state.user) render(); }).catch(() => {});
  const [d, user] = await Promise.all([claude.use("db").catch(() => null), claude.use("user").catch(() => null)]);
  if (!d || !user) return;
  const id = await user.id();
  if (!id) return;
  db = d; state.claudeId = id;
  if (state.user) connectCloud();
}
async function connectCloud(){
  if (!db || !state.claudeId || !state.user) return;
  const user = state.user;
  const base = db.doc("data/users/" + state.claudeId + "/acct-" + user);
  remote = { base };
  const timeout = new Promise((_, rej) => setTimeout(() => rej({ code: "timeout" }), 10000));
  try {
    const [p, dd, f] = await Promise.race([Promise.all([
      base.get(),
      base.collection("diary").orderBy("ts","desc").limit(500).get(),
      base.collection("favs").orderBy("ts","desc").limit(300).get(),
    ]), timeout]);
    if (state.user !== user) return;
    if (p.exists && (dd.size || f.size)){
      state.diary = dd.docs.map(x => ({ id: x.id, ...x.data() }));
      state.favs = f.docs.map(x => ({ id: x.id, ...x.data() }));
      LS.set(uk("diary"), state.diary); LS.set(uk("favs"), state.favs);
    } else {
      await base.set({ name: state.profile.name, langs: state.profile.langs, since: state.profile.since });
      for (const e of state.diary.slice(0,200)) await base.collection("diary").doc(e.id).set({ mood:e.mood, note:e.note, ts:e.ts });
      for (const x of state.favs.slice(0,200)){ const { id, ...b } = x; await base.collection("favs").doc(id).set(b); }
    }
    state.sync = "cloud";
  } catch(e){ state.sync = "local"; }
  if (state.user === user) render();
}

/* ===================== ACCOUNTS & LOGIN ===================== */
async function hashPw(pw, salt){
  const data = new TextEncoder().encode(salt + ":" + pw);
  try {
    if (window.crypto?.subtle){
      const buf = await crypto.subtle.digest("SHA-256", data);
      return "s" + [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2,"0")).join("");
    }
  } catch(e){}
  let a = 0x811c9dc5, b = 0x1b873593;
  for (const x of data){ a = Math.imul(a ^ x, 16777619) >>> 0; b = Math.imul(b ^ x, 2246822507) >>> 0; }
  return "f" + a.toString(16) + b.toString(16);
}
const normUser = u => u.trim().toLowerCase();
const validUser = u => /^[a-z0-9_]{3,20}$/.test(u);

let signupLangs = new Set(["Tamil","English"]);
function showTab(which){
  const login = which === "login";
  $("#tab-login").setAttribute("aria-selected", login); $("#tab-signup").setAttribute("aria-selected", !login);
  $("#form-login").hidden = !login; $("#form-signup").hidden = login;
  $("#li-err").hidden = true; $("#su-err").hidden = true;
  setTimeout(() => (login ? $("#li-user") : $("#su-name")).focus(), 0);
}
function renderLogin(){
  $("#su-langs").replaceChildren(...LANGS.map(l => h("button", { type:"button", class:"chip", "aria-pressed": signupLangs.has(l) ? "true" : "false",
    onclick: e => { signupLangs.has(l) ? signupLangs.delete(l) : signupLangs.add(l); e.currentTarget.setAttribute("aria-pressed", signupLangs.has(l) ? "true" : "false"); } }, l)));
  $("#acct-note").textContent = FB_ON ? "Your account works on any device. Only you can see your diary."
    : IN_CLAUDE ? "Accounts are saved in this browser. Your diary is also kept privately in your Claude account." : "Accounts are saved in this browser.";
}
function fieldErr(errEl, msg, input){
  errEl.textContent = msg; errEl.hidden = false;
  document.querySelectorAll(".login .input").forEach(i => i.removeAttribute("aria-invalid"));
  if (input){ input.setAttribute("aria-invalid","true"); input.focus(); }
}
$("#tab-login").addEventListener("click", () => showTab("login"));
$("#tab-signup").addEventListener("click", () => showTab("signup"));
document.querySelectorAll("[data-go-tab]").forEach(b => b.addEventListener("click", () => showTab(b.dataset.goTab)));
document.querySelectorAll("[data-show]").forEach(b => b.addEventListener("click", () => {
  const i = document.getElementById(b.dataset.show); const show = i.type === "password";
  i.type = show ? "text" : "password"; b.textContent = show ? "Hide" : "Show";
}));

const validEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const FB_ERR = {
  "auth/invalid-credential": "Email or password is wrong. Try again.",
  "auth/wrong-password": "Wrong password. Try again.",
  "auth/user-not-found": "No account with that email. Check it or sign up.",
  "auth/invalid-email": "That email address doesn't look right.",
  "auth/email-already-in-use": "An account with this email already exists. Log in instead.",
  "auth/weak-password": "Password needs at least 6 characters.",
  "auth/too-many-requests": "Too many tries. Wait a few minutes, then try again.",
  "auth/network-request-failed": "No internet connection. Check it and try again.",
  "auth/operation-not-allowed": "Email/Password sign-in isn't turned on in Firebase yet.",
};
FB_ERR["auth/operation-not-supported-in-this-environment"] = "Open MoodFlix through Live Server (http://127.0.0.1:5500) or your website link. Firebase doesn't work when the file is opened by double-clicking.";
FB_ERR["timeout"] = "This is taking too long. Check your internet. If it keeps happening, make sure Email/Password sign-in is turned on in Firebase.";
FB_ERR["auth/unauthorized-domain"] = "This web address isn't allowed in Firebase. Add it under Authentication → Settings → Authorized domains.";
FB_ERR["auth/api-key-not-valid.-please-pass-a-valid-api-key."] = "The Firebase apiKey in the code isn't valid. Copy the config again from Firebase.";
FB_ERR["auth/configuration-not-found"] = "Authentication isn't set up in Firebase yet. Open Build → Authentication → Get started.";
const fbMsg = e => FB_ERR[e?.code] || ("Something went wrong" + (e?.code ? " (" + e.code + ")" : "") + ". Try again.");
function busy(form, on, label){
  const b = form.querySelector('button[type="submit"]');
  if (on){ b.dataset.label = b.textContent; b.textContent = label; b.disabled = true; }
  else { b.textContent = b.dataset.label || b.textContent; b.disabled = false; }
}
function adaptLoginForFirebase(){
  for (const id of ["li-user","su-user"]){
    const i = document.getElementById(id);
    i.type = "email"; i.autocomplete = "email"; i.maxLength = 100; i.placeholder = "you@example.com";
    document.querySelector(`label[for="${id}"]`).textContent = "Email";
  }
  $("#li-forgot").hidden = false;
}
$("#li-forgot").addEventListener("click", async () => {
  const err = $("#li-err"), ok = $("#li-ok"), uIn = $("#li-user");
  ok.hidden = true;
  const email = uIn.value.trim();
  if (!validEmail(email)) return fieldErr(err, "Type your email above, then tap Forgot password.", uIn);
  if (!FB) return fieldErr(err, "Can't reach Firebase right now.");
  try {
    await FB.A.sendPasswordResetEmail(FB.auth, email);
    err.hidden = true; ok.textContent = "If an account exists for that email, a reset link is on its way. Check your inbox."; ok.hidden = false;
  } catch(e){ fieldErr(err, fbMsg(e), uIn); }
});

$("#form-login").addEventListener("submit", async e => {
  e.preventDefault();
  const form = e.currentTarget, err = $("#li-err"), uIn = $("#li-user"), pIn = $("#li-pass");
  $("#li-ok").hidden = true;
  const pw = pIn.value;
  if (FB_ON){
    const email = uIn.value.trim();
    if (!validEmail(email)) return fieldErr(err, "Enter a valid email address.", uIn);
    if (!pw) return fieldErr(err, "Enter your password.", pIn);
    if (!FB) return fieldErr(err, "Can't reach Firebase. Check your internet, or the FIREBASE_CONFIG in the code.");
    busy(form, true, "Logging in…");
    try {
      const cred = await Promise.race([FB.A.signInWithEmailAndPassword(FB.auth, email, pw), new Promise((_, rej) => setTimeout(() => rej({ code: "timeout" }), 20000))]);
      err.hidden = true; pIn.value = "";
      state.email = cred.user.email;
      await loginAs(cred.user.uid, p => `Welcome back, ${p.name}!`, "Login successful");
    } catch(ex){ fieldErr(err, fbMsg(ex), ex?.code === "auth/invalid-email" || ex?.code === "auth/user-not-found" ? uIn : pIn); }
    busy(form, false);
    return;
  }
  const u = normUser(uIn.value);
  if (!u) return fieldErr(err, "Enter your username.", uIn);
  if (!pw) return fieldErr(err, "Enter your password.", pIn);
  const acc = LS.get("accounts", {})[u];
  if (!acc) return fieldErr(err, "No account with that username. Check the spelling or sign up.", uIn);
  if (await hashPw(pw, acc.salt) !== acc.hash) return fieldErr(err, "Wrong password. Try again.", pIn);
  err.hidden = true; pIn.value = "";
  loginAs(u, `Welcome back, ${acc.name}!`, "Login successful");
});

$("#form-signup").addEventListener("submit", async e => {
  e.preventDefault();
  const form = e.currentTarget, err = $("#su-err");
  const nIn = $("#su-name"), uIn = $("#su-user"), pIn = $("#su-pass"), p2In = $("#su-pass2");
  const name = clip(nIn.value, 40), pw = pIn.value;
  if (!name) return fieldErr(err, "Enter your name.", nIn);
  if (FB_ON){
    const email = uIn.value.trim();
    if (!validEmail(email)) return fieldErr(err, "Enter a valid email address.", uIn);
    if (pw.length < 6) return fieldErr(err, "Password needs at least 6 characters.", pIn);
    if (pw !== p2In.value) return fieldErr(err, "The two passwords don't match.", p2In);
    if (!FB) return fieldErr(err, "Can't reach Firebase. Check your internet, or the FIREBASE_CONFIG in the code.");
    busy(form, true, "Creating account…");
    try {
      const cred = await Promise.race([FB.A.createUserWithEmailAndPassword(FB.auth, email, pw), new Promise((_, rej) => setTimeout(() => rej({ code: "timeout" }), 20000))]);
      await Promise.race([FB.A.updateProfile(cred.user, { displayName: name }).catch(() => {}), new Promise(r => setTimeout(r, 4000))]);
      state.pendingLangs = [...signupLangs];
      FB.F.setDoc(FB.F.doc(FB.db, "users", cred.user.uid), { name, langs: state.pendingLangs, since: Date.now() }).catch(cloudFail);
      err.hidden = true; pIn.value = ""; p2In.value = "";
      state.email = cred.user.email;
      await loginAs(cred.user.uid, p => `Account created. Welcome to MoodFlix, ${p.name}!`, "Login successful");
    } catch(ex){ fieldErr(err, fbMsg(ex), ex?.code === "auth/weak-password" ? pIn : uIn); }
    busy(form, false);
    return;
  }
  const u = normUser(uIn.value);
  if (!validUser(u)) return fieldErr(err, "Username must be 3–20 characters: letters, numbers or _.", uIn);
  const accts = LS.get("accounts", {});
  if (accts[u]) return fieldErr(err, "That username is taken. Try another one, or log in.", uIn);
  if (pw.length < 6) return fieldErr(err, "Password needs at least 6 characters.", pIn);
  if (pw !== p2In.value) return fieldErr(err, "The two passwords don't match.", p2In);
  const salt = Math.random().toString(36).slice(2) + Date.now().toString(36);
  accts[u] = { name, langs: [...signupLangs], since: Date.now(), salt, hash: await hashPw(pw, salt) };
  LS.set("accounts", accts);
  err.hidden = true; pIn.value = ""; p2In.value = "";
  loginAs(u, `Account created. Welcome to MoodFlix, ${name}!`, "Login successful");
});

let successTimer = null;
async function loginAs(u, msg, title){
  state.user = u;
  if (!FB_ON) LS.set("session", u);
  await loadUserData();
  $("#success-title").textContent = title;
  $("#success-msg").textContent = typeof msg === "function" ? msg(state.profile) : msg;
  const bar = $("#success .progress i"); bar.style.animation = "none"; void bar.offsetWidth; bar.style.animation = "";
  $("#success").hidden = false;
  $("#success-go").focus();
  clearTimeout(successTimer);
  successTimer = setTimeout(enterHome, 2000);
  if (!FB_ON) connectCloud();
}
function enterHome(){
  clearTimeout(successTimer);
  $("#success").hidden = true;
  if (location.hash === "#home") render(); else location.hash = "home";
}
$("#success-go").addEventListener("click", enterHome);

function logout(){
  Player.stop();
  if (FB_ON && FB) FB.A.signOut(FB.auth).catch(() => {});
  state.user = null; state.email = null; state.diary = []; state.favs = []; state.profile = null; remote = null; state.sync = "local"; state.now = null;
  LS.del("session");
  $("#li-user").value = ""; $("#li-pass").value = "";
  location.hash = "login"; render(); showTab("login");
}

/* ===================== ROUTER ===================== */
function currentRoute(){ return (location.hash || "").replace(/^#/, "") || "home"; }
let cleanup = null;
const view = n => document.querySelector(`.view[data-view="${n}"]`);
const fill = (el, ...kids) => el.replaceChildren(...kids.flat().filter(k => k != null && k !== false));
function render(){
  if (cleanup){ cleanup(); cleanup = null; }
  let r = currentRoute();
  if (!state.user || !state.profile){
    $("#shell").hidden = true; $("#login").hidden = false; renderLogin();
    if (!$("#success").hidden) return;
    return;
  }
  if (!$("#success").hidden) return; // wait for the success message
  if (r === "login"){ history.replaceState(null, "", "#home"); r = "home"; }
  $("#login").hidden = true; $("#shell").hidden = false;
  let name = r, moodId = null;
  if (r.startsWith("mood-")){ moodId = r.slice(5); name = MOOD[moodId] ? "mood" : "home"; }
  if (!["home","mood","search","diary","profile"].includes(name)) name = "home";
  document.querySelectorAll(".view").forEach(v => v.hidden = v.dataset.view !== name);
  document.querySelectorAll("[data-nav]").forEach(a => { if (a.dataset.nav === name) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current"); });
  renderChrome();
  ({ home: renderHome, mood: () => renderMood(moodId), search: renderSearch, diary: renderDiary, profile: renderProfile })[name]();
  renderNow();
}
let lastRoute = "";
window.addEventListener("hashchange", () => {
  const r = currentRoute();
  if (r !== lastRoute){ state.langFilter = "All"; state.quickLogOpen = false; window.scrollTo(0,0); }
  lastRoute = r; render();
});

function avatarEl(cls = ""){
  const n = state.profile?.name || "?";
  return h("span", { class: "avatar " + cls, "aria-hidden": "true", text: n.trim().charAt(0).toUpperCase() || "?" });
}
function syncLabel(){ return state.sync === "cloud" ? (FB_ON ? "Saved to your account" : "Synced to your Claude account") : "Saved in this browser"; }
function renderChrome(){
  if (!state.profile) return;
  $("#side-foot").replaceChildren(avatarEl(), h("div", { style:"min-width:0" },
    h("div", { style:"color:var(--fg);font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap", text: state.profile.name }),
    h("div", { style:"font-size:.8rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap", text: handle() })));
  $("#top-avatar").replaceChildren(avatarEl());
}

/* ===================== PLAYER ===================== */
async function ytSearch(q, n, music){
  const params = new URLSearchParams({ part:"snippet", type:"video", videoEmbeddable:"true", videoSyndicated:"true", maxResults:String(n), q, key: ytKey() });
  if (music) params.set("videoCategoryId", "10");
  const rc = regionCode(); if (rc) params.set("regionCode", rc);
  let r, j;
  try { r = await fetch("https://www.googleapis.com/youtube/v3/search?" + params); j = await r.json().catch(() => ({})); }
  catch(e){ throw { msg: "Couldn't reach YouTube. Check your internet connection." }; }
  if (!r.ok){
    const reason = j?.error?.errors?.[0]?.reason || "";
    if (reason === "quotaExceeded" || reason === "dailyLimitExceeded") throw { msg: "Today's YouTube search limit is used up. It resets tomorrow." };
    if (r.status === 400 || r.status === 403) throw { msg: "Your YouTube API key isn't working. Check it in Profile.", key: true };
    throw { msg: "YouTube didn't answer. Try again in a moment." };
  }
  return (j.items || []).filter(it => it.id?.videoId).map(it => ({
    videoId: it.id.videoId, title: decode(it.snippet.title), artist: decode(it.snippet.channelTitle),
    thumb: it.snippet.thumbnails?.medium?.url || it.snippet.thumbnails?.default?.url || "",
    year: (it.snippet.publishedAt || "").slice(0,4), language: "",
  }));
}
/* Country of the viewer, so YouTube only returns videos that can be watched there */
const TZ_REGION = { "Asia/Colombo":"LK","Asia/Kolkata":"IN","Asia/Calcutta":"IN","Asia/Dhaka":"BD","Asia/Kathmandu":"NP","Asia/Karachi":"PK","Asia/Dubai":"AE","Asia/Singapore":"SG","Asia/Kuala_Lumpur":"MY","Asia/Tokyo":"JP","Asia/Seoul":"KR","Europe/London":"GB","America/New_York":"US","America/Chicago":"US","America/Denver":"US","America/Los_Angeles":"US","America/Toronto":"CA","Australia/Sydney":"AU","Australia/Melbourne":"AU","Europe/Paris":"FR","Europe/Berlin":"DE" };
function regionCode(){
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (TZ_REGION[tz]) return TZ_REGION[tz];
    const m = (navigator.language || "").match(/-([A-Z]{2})$/);
    return m ? m[1] : "";
  } catch(e){ return ""; }
}
/* Keep only videos YouTube says can be embedded and watched in the viewer's country (1 quota unit for the whole list) */
async function onlyPlayable(ids){
  if (!ids.length) return ids;
  try {
    const params = new URLSearchParams({ part:"status,contentDetails", id: ids.join(","), key: ytKey() });
    const r = await fetch("https://www.googleapis.com/youtube/v3/videos?" + params);
    if (!r.ok) return ids;
    const j = await r.json(), rc = regionCode();
    const ok = new Set((j.items || []).filter(v => {
      if (v.status?.embeddable === false || v.status?.privacyStatus === "private") return false;
      const rr = v.contentDetails?.regionRestriction;
      if (rc && rr?.blocked?.includes(rc)) return false;
      if (rc && rr?.allowed && !rr.allowed.includes(rc)) return false;
      return true;
    }).map(v => v.id));
    const out = ids.filter(id => ok.has(id));
    return out;
  } catch(e){ return ids; }
}
const cacheKey = s => "v3:" + (s.query || favKey(s));
function forgetVideos(s){ const c = LS.get("vidcache", {}); delete c[cacheKey(s)]; LS.set("vidcache", c); }
async function findVideos(s){
  if (s.videoId) return [s.videoId];
  const key = cacheKey(s);
  const cache = LS.get("vidcache", {});
  if (cache[key]?.length) return cache[key];
  const res = await ytSearch(s.query || `${s.title} ${s.artist} song`, 15, false);
  const ids = await onlyPlayable(res.map(x => x.videoId));
  if (ids.length){ cache[key] = ids; const keys = Object.keys(cache); if (keys.length > 400) delete cache[keys[0]]; LS.set("vidcache", cache); }
  return ids;
}

const Player = {
  yt: null, ready: null, queue: [], idx: -1, tried: new Set(), stage: 0, cands: [], ci: 0, tick: null, playing: false, seeking: false,
  loadApi(){
    if (window.YT?.Player) return Promise.resolve();
    if (this.ready) return this.ready;
    this.ready = new Promise((res, rej) => {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { prev?.(); res(); };
      const s = document.createElement("script");
      s.src = "https://www.youtube.com/iframe_api";
      s.onerror = () => { this.ready = null; rej({ msg: "Couldn't load the YouTube player. Check your internet connection." }); };
      document.head.append(s);
    });
    return this.ready;
  },
  async play(list, i){
    this.queue = list; this.idx = i; this.tried = new Set(); this.stage = 0;
    const s = list[i];
    state.now = { ...s, where: "MoodFlix" };
    addHistory(s);
    this.show(s, "Finding the song…");
    markPlaying();
    try {
      const ids = await findVideos(s);
      if (this.queue[this.idx] !== s) return;
      if (!ids.length) throw { msg: "Couldn't find this song on YouTube." };
      this.cands = ids; this.ci = 0;
      await this.loadApi();
      if (this.queue[this.idx] !== s) return;
      this.load(ids[0]);
    } catch(e){ this.fail(e.msg || "Couldn't play this song.", s); if (e.key) openSetup(); }
  },
  load(id){
    $("#pl-msg").hidden = true;
    if (!this.yt){
      this.yt = new YT.Player("yt-frame", {
        width: "100%", height: "100%", videoId: id,
        playerVars: Object.assign({ autoplay: 1, playsinline: 1, rel: 0 }, /^https?:$/.test(location.protocol) ? { origin: location.origin } : {}),
        events: {
          onReady: e => e.target.playVideo(),
          onStateChange: e => this.onState(e.data),
          onError: e => this.onError(e.data),
        },
      });
    } else this.yt.loadVideoById(id);
    this.startTick();
  },
  onState(st){
    this.playing = st === 1;
    if (st === 1){
      const s = this.queue[this.idx], id = this.cands[this.ci];
      if (s && !s.videoId && id && (this.stage > 0 || this.ci > 0)){ const c = LS.get("vidcache", {}); c[cacheKey(s)] = [id]; LS.set("vidcache", c); }
    }
    $("#pl-status").textContent = st === 3 ? "Loading…" : st === 2 ? "Paused" : "Now playing";
    $("#pl-eq").classList.toggle("live", this.playing);
    this.setToggle();
    if (st === 0) this.next(true);
  },
  async onError(code){
    const s = this.queue[this.idx];
    this.tried.add(this.cands[this.ci]);
    if (this.ci < this.cands.length - 1){ this.ci++; this.yt.loadVideoById(this.cands[this.ci]); return; }
    /* Official videos often block embedding. Try lyric / audio uploads of the same song. */
    if (s && this.stage < 2 && ytKey()){
      this.stage++;
      try {
        const res = await ytSearch(`${s.title} ${s.artist} ${this.stage === 1 ? "lyrics" : "audio"}`, 10, false);
        if (this.queue[this.idx] !== s) return;
        const ids = (await onlyPlayable(res.map(x => x.videoId))).filter(id => !this.tried.has(id));
        if (ids.length){ this.cands = ids; this.ci = 0; this.yt.loadVideoById(ids[0]); return; }
        return this.onError(code);
      } catch(e){}
    }
    if (s) forgetVideos(s);
    this.fail(`This song can't be played inside the app (YouTube error ${code ?? "?"}, ${this.tried.size} videos tried). Try another song, or open it on YouTube.`, s);
  },
  fail(msg, s){
    const box = $("#pl-msg");
    fill(box, h("span", { text: msg }),
      h("div", { style:"display:flex;gap:8px;flex-wrap:wrap;justify-content:center" },
        this.idx < this.queue.length - 1 ? h("button", { class:"btn small primary", type:"button", onclick: () => this.next() }, "Play next song") : null,
        s ? h("a", { class:"btn small", href: ytUrl(s), target:"_blank", rel:"noopener" }, "Open on YouTube", svg(ICON.ext)) : null));
    box.hidden = false;
    $("#pl-status").textContent = "Couldn't play";
    $("#pl-eq").classList.remove("live");
  },
  show(s, status){
    $("#player").hidden = false; document.body.classList.add("player-open");
    $("#pl-title").textContent = s.title; $("#pl-artist").textContent = s.artist || "";
    $("#pl-status").textContent = status || "Now playing";
    $("#pl-prev").disabled = this.idx <= 0; $("#pl-next").disabled = this.idx >= this.queue.length - 1;
    $("#pl-cur").textContent = "0:00"; $("#pl-dur").textContent = "0:00"; $("#pl-seek").value = 0;
    this.setToggle();
  },
  setToggle(){
    const b = $("#pl-toggle"); b.replaceChildren(svg(this.playing ? ICON.pause : ICON.play)); b.setAttribute("aria-label", this.playing ? "Pause" : "Play");
  },
  toggle(){ if (!this.yt?.getPlayerState) return; this.playing ? this.yt.pauseVideo() : this.yt.playVideo(); },
  next(auto){ if (this.idx < this.queue.length - 1) this.play(this.queue, this.idx + 1); else if (auto){ this.playing = false; this.setToggle(); } },
  prev(){
    if (this.yt?.getCurrentTime && this.yt.getCurrentTime() > 5){ this.yt.seekTo(0, true); return; }
    if (this.idx > 0) this.play(this.queue, this.idx - 1);
  },
  startTick(){
    clearInterval(this.tick);
    this.tick = setInterval(() => {
      if (!this.yt?.getDuration || this.seeking) return;
      const d = this.yt.getDuration() || 0, c = this.yt.getCurrentTime() || 0;
      $("#pl-cur").textContent = mmss(c); $("#pl-dur").textContent = mmss(d);
      $("#pl-seek").value = d ? Math.round(c / d * 1000) : 0;
    }, 500);
  },
  stop(){
    clearInterval(this.tick);
    try { this.yt?.stopVideo(); } catch(e){}
    this.playing = false; this.queue = []; this.idx = -1;
    $("#player").hidden = true; document.body.classList.remove("player-open");
    state.now = null; markPlaying();
  },
};
$("#pl-toggle").addEventListener("click", () => Player.toggle());
$("#pl-next").addEventListener("click", () => Player.next());
$("#pl-prev").addEventListener("click", () => Player.prev());
$("#pl-close").addEventListener("click", () => Player.stop());
$("#pl-seek").addEventListener("input", () => { Player.seeking = true; });
$("#pl-seek").addEventListener("change", e => {
  Player.seeking = false;
  const d = Player.yt?.getDuration?.() || 0;
  if (d) Player.yt.seekTo(e.target.value / 1000 * d, true);
});

function markPlaying(){
  const n = state.now;
  document.querySelectorAll(".song").forEach(r => r.classList.toggle("on", !!n && r.dataset.key === favKey(n)));
}

/* Called by every Play control */
function playSong(e, list, i){
  const s = list[i];
  if (inAppPlayer()){ e.preventDefault(); Player.play(list, i); return; }
  if (CAN_EMBED){ e.preventDefault(); openSetup(list, i); return; }
  setNow(s);   // inside Claude: the link opens YouTube in a new tab
}

/* API key setup dialog (website version) */
function openSetup(list, i){
  const s = list?.[i];
  const input = h("input", { class:"input", id:"setup-key", type:"password", placeholder:"Paste your API key", autocomplete:"off", spellcheck:"false", value: LS.get("ytkey", "") });
  const err = h("p", { class:"err", hidden: true });
  const close = () => $("#modal-root").replaceChildren();
  const card = h("div", { class:"modal-card", role:"dialog", "aria-modal":"true", "aria-labelledby":"setup-title" },
    h("div", null, h("p", { class:"eyebrow", text:"One-time setup" }), h("h2", { id:"setup-title", text:"Play full songs inside MoodFlix" })),
    h("p", { class:"muted", text:"MoodFlix plays songs through YouTube's official player. It needs a free YouTube API key, which takes about 3 minutes to get:" }),
    h("ol", { class:"steps" },
      h("li", null, "Open ", h("b", { text:"console.cloud.google.com" }), " and sign in with a Google account. Create a new project."),
      h("li", null, "Go to ", h("b", { text:"APIs & Services → Library" }), ", search ", h("b", { text:"YouTube Data API v3" }), " and click ", h("b", { text:"Enable" }), "."),
      h("li", null, "Go to ", h("b", { text:"Credentials → Create credentials → API key" }), ". Copy the key."),
      h("li", null, "Paste it below and press ", h("b", { text:"Save key" }), ".")),
    h("div", { class:"field" }, h("label", { for:"setup-key", text:"YouTube API key" }), input, err),
    h("p", { class:"form-note", text:"The key is stored only in this browser. You can change it any time in Profile." }),
    h("div", { class:"row-end" },
      s ? h("a", { class:"btn ghost", href: ytUrl(s), target:"_blank", rel:"noopener", onclick: close }, "Open on YouTube instead") : h("button", { class:"btn ghost", type:"button", onclick: close }, "Cancel"),
      h("button", { class:"btn primary", type:"button", onclick: () => {
        const k = input.value.trim();
        if (!/^[A-Za-z0-9_\-]{20,60}$/.test(k)){ err.textContent = "That doesn't look like an API key. It's usually 39 characters starting with AIza."; err.hidden = false; return; }
        LS.set("ytkey", k); LS.set("vidcache", {}); close(); toast("Key saved. Enjoy the music!");
        if (s) Player.play(list, i); else render();
      } }, svg(ICON.key), "Save key")));
  $("#modal-root").replaceChildren(h("div", { class:"modal", onclick: e => { if (e.target === e.currentTarget) close(); } }, card));
  setTimeout(() => input.focus(), 0);
}
document.addEventListener("keydown", e => { if (e.key === "Escape" && $("#modal-root").firstChild) $("#modal-root").replaceChildren(); });

/* Inside Claude: a small bar for the song that was opened on YouTube */
function setNow(s){ state.now = { ...s, where: "YouTube" }; addHistory(s); renderNow(); markPlaying(); }
function renderNow(){
  const bar = $("#nowbar");
  if (CAN_EMBED){ bar.hidden = true; return; }
  const s = state.now;
  if (!s){ bar.hidden = true; return; }
  bar.hidden = false;
  bar.replaceChildren(h("div", { class:"in" },
    h("div", { class:"eq live", "aria-hidden":"true" }, h("i"), h("i"), h("i"), h("i")),
    h("div", { class:"txt" }, h("small", { text: "Playing on YouTube" }), h("div", { text: `${s.title} · ${s.artist}` })),
    h("button", { class:"icon-btn", type:"button", "aria-label":"Close", onclick: () => { state.now = null; renderNow(); markPlaying(); } }, svg(ICON.x))));
}

/* ===================== COMPONENTS ===================== */
function searchForm(value, big){
  const input = h("input", { id: big ? "q" : "home-q", type:"search", placeholder:"Search any song, artist or movie, in any language", value, "aria-label":"Search songs", autocomplete:"off" });
  return h("form", { class: big ? "big-search" : "", role:"search",
    onsubmit: e => { e.preventDefault(); const q = input.value.trim(); if (!q) return; runSearch(q); if (currentRoute() !== "search") location.hash = "search"; else renderSearch(); } },
    h("div", { class:"searchbar" }, svg(ICON.search), input, h("button", { class:"btn primary small", type:"submit" }, "Search")));
}

function songRow(s, i, list){
  const fav = isFav(s);
  const a = [s.artist, s.album, s.year].filter(Boolean).join(" · ");
  return h("div", { class:"song" + (state.now && favKey(state.now) === favKey(s) ? " on" : ""), "data-key": favKey(s) },
    s.thumb && /^https:\/\//.test(s.thumb) ? h("img", { class:"th", src: s.thumb, alt:"", loading:"lazy" }) : h("span", { class:"n", text: String(i + 1).padStart(2, "0") }),
    h("div", { style:"min-width:0" }, h("div", { class:"t", text: s.title }), h("div", { class:"a", text: a }), s.why ? h("div", { class:"why", text: s.why }) : null),
    h("span", { class:"lang" }, s.language ? h("span", { class:"tag", text: s.language }) : null),
    h("div", { class:"acts" },
      h("a", { class:"play", href: ytUrl(s), target:"_blank", rel:"noopener", "aria-label": `Play ${s.title}`, onclick: e => playSong(e, list, i) }, svg(ICON.play), "Play"),
      h("button", { class:"icon-btn", type:"button", "aria-pressed": fav ? "true" : "false", title: fav ? "Remove from saved" : "Save song", "aria-label": (fav ? "Remove " : "Save ") + s.title,
        onclick: e => { toggleFav(s); e.currentTarget.setAttribute("aria-pressed", isFav(s) ? "true" : "false"); } }, svg(ICON.heart))));
}
function songList(list){ return h("div", { class:"songs" }, list.map((s, i) => songRow(s, i, list))); }

function videoCard(v, i, all){
  const list = all.map(x => ({ title: x.title, artist: x.kind, query: x.query || x.title }));
  return h("a", { class:"video", href: ytQuery(v.query || v.title), target:"_blank", rel:"noopener", onclick: e => playSong(e, list, i) },
    h("div", { class:"thumb", style:`--k:${KIND_COLOR[v.kind] || "#b993ff"}` }, h("span", { class:"tag", text: v.kind }), h("span", { class:"pl" }, svg(ICON.play, { fill:"#fff" }))),
    h("div", { class:"vb" }, h("strong", { text: v.title }), h("span", { text: v.kind + (CAN_EMBED ? " · plays here" : " · opens on YouTube") })));
}

function breather(m){
  const count = h("span", { text:"" }), ring = h("div", { class:"ring", style:`--m:${m.color}` }, count);
  const label = h("div", { class:"ring-label", text:"Breathe with the circle" });
  const btn = h("button", { class:"btn small", type:"button" }, "Start");
  const phases = [["Breathe in", 4, "in"], ["Hold", 4, "hold"], ["Breathe out", 6, "out"]];
  let t1 = null, t2 = null, running = false;
  function stop(msg){ running = false; clearTimeout(t1); clearInterval(t2); ring.dataset.phase = "out"; count.textContent = ""; btn.textContent = "Start again"; label.textContent = msg || "Breathe with the circle"; }
  function step(i, cycle){
    if (!running) return;
    if (cycle >= 4) return stop("Done. Feeling a little lighter?");
    const [txt, secs, ph] = phases[i];
    ring.style.transitionDuration = secs + "s"; ring.dataset.phase = ph; label.textContent = `${txt} · round ${cycle + 1} of 4`;
    let left = secs; count.textContent = left; clearInterval(t2);
    t2 = setInterval(() => { left--; if (left > 0) count.textContent = left; }, 1000);
    t1 = setTimeout(() => step((i + 1) % 3, i === 2 ? cycle + 1 : cycle), secs * 1000);
  }
  btn.addEventListener("click", () => { if (running) return stop(); running = true; btn.textContent = "Stop"; step(0, 0); });
  cleanup = () => stop();
  return h("div", { class:"card breathe" }, h("h3", { text:"Calm down in one minute" }), ring, label, btn);
}

function sampleErr(e){
  const c = e?.code;
  if (c === "cancelled") return;
  if (["not_granted","sampling_disabled","not_declared","capability_disabled","capability_removed"].includes(c)){ sampleFn = null; toast("Claude picks are off for this page. MoodFlix picks are still here."); return; }
  toast({ rate_limited:"Too many requests right now. Try again in a minute.", invalid_json:"That answer came back garbled. Try again.", refused:"Claude couldn't answer that. Try different words.", session_expired:"Sign in to Claude again to use fresh picks." }[c] || "Couldn't reach Claude. Try again.");
}
const normSongs = arr => (Array.isArray(arr) ? arr : []).filter(x => x && x.title).slice(0, 14).map(x => ({ title: clip(x.title,160), artist: clip(x.artist,160), language: clip(x.language,30), album: clip(x.album || x.movie,160), year: clip(x.year,6), why: clip(x.why,160) }));

async function freshPicks(m){
  if (!sampleFn || state.aiLoading) return;
  const ctl = new AbortController();
  state.aiLoading = { mood: m.id, ctl }; renderMood(m.id);
  const langs = state.profile.langs?.length ? state.profile.langs.join(", ") : "a mix of world languages";
  const prompt = `You are the music curator for MoodFlix, an app that suggests entertainment based on mood.
The listener feels: ${m.en}. Goal: ${m.goal}
Preferred languages: ${langs}. Mostly use these, plus 1-2 songs from other parts of the world.
Rules: suggest only real, released songs you are certain exist, with the correct artist. Never quote lyrics. Mix eras.
Reply with only JSON in this shape:
{"songs":[{"title":"","artist":"","language":"","album":"film or album name","year":"","why":"max 10 words, in English, on why it helps this mood"}],
 "videos":[{"title":"short English title","kind":"Comedy|Speech|Relax|Fun","query":"YouTube search query"}],
 "kavithai":{"ta":"an ORIGINAL 4-line Tamil kavithai for this mood, lines separated by \\n","en":"one-sentence English meaning"},
 "tip":"one short practical tip in English"}
Give 10 songs and 4 videos.`;
  try {
    const d = await sampleFn.json(prompt, { cache: false, signal: ctl.signal });
    const songs = normSongs(d?.songs);
    if (!songs.length) throw { code: "invalid_json" };
    state.ai[m.id] = {
      songs,
      videos: (Array.isArray(d.videos) ? d.videos : []).filter(v => v && v.title).slice(0, 4).map(v => ({ title: clip(v.title,90), kind: ["Comedy","Speech","Relax","Fun"].includes(v.kind) ? v.kind : "Fun", query: clip(v.query || v.title,120) })),
      kav: d.kavithai?.ta ? { ta: clip(d.kavithai.ta, 600), en: clip(d.kavithai.en, 300) } : null,
      tip: clip(d.tip, 240),
    };
    state.useAi[m.id] = true; state.langFilter = "All";
  } catch(e){ sampleErr(e); }
  state.aiLoading = null;
  if (currentRoute() === "mood-" + m.id) renderMood(m.id);
}
async function newKavithai(m){
  if (!sampleFn || state.kavLoading) return;
  state.kavLoading = m.id; renderMood(m.id);
  try {
    const d = await sampleFn.json(`Write an ORIGINAL short Tamil kavithai (4 lines) for someone who feels ${m.en}. Aim: ${m.goal} Simple, warm, modern Tamil. Reply with only JSON: {"ta":"4 lines separated by \\n","en":"one-sentence English meaning"}`, { cache: false });
    if (d?.ta){ const cur = state.ai[m.id] || {}; state.ai[m.id] = { ...cur, kavOnly: { ta: clip(d.ta,600), en: clip(d.en,300) } }; }
  } catch(e){ sampleErr(e); }
  state.kavLoading = null;
  if (currentRoute() === "mood-" + m.id) renderMood(m.id);
}

async function loadMore(m){
  if (state.moreLoading) return;
  const prof = state.profile.langs?.length ? state.profile.langs : ["Tamil","English","Hindi"];
  const n = state.moreIdx[m.id] || 0;
  const lang = state.langFilter !== "All" ? state.langFilter : prof[n % prof.length];
  state.moreIdx[m.id] = n + 1;
  state.moreLoading = m.id; renderMood(m.id);
  try {
    let res = await ytSearch(`${lang} ${MOOD_KW[m.id] || m.en} songs`, 15, true);
    const ok = new Set(await onlyPlayable(res.map(x => x.videoId)));
    const have = new Set((state.more[m.id] || []).map(x => x.videoId));
    res = res.filter(x => ok.has(x.videoId) && !have.has(x.videoId)).map(x => ({ ...x, language: lang }));
    state.more[m.id] = (state.more[m.id] || []).concat(res);
    if (!res.length) toast("No more playable songs found. Try another language.");
  } catch(e){ toast(e.msg || "Couldn't load more songs."); if (e.key) openSetup(); }
  state.moreLoading = null;
  if (currentRoute() === "mood-" + m.id) renderMood(m.id);
}

/* ===================== HOME ===================== */
function renderHome(){
  const hr = new Date().getHours();
  const part = hr < 12 ? "Good morning" : hr < 17 ? "Good afternoon" : "Good evening";
  fill(view("home"), 
    h("header", { class:"page-head" },
      h("p", { class:"eyebrow", text: `${part}, ${state.profile.name}` }),
      h("h1", { class:"display" }, "How are you ", h("span", { class:"hl" }, "feeling"), " today?"),
      h("p", { class:"lede", text:"Pick a mood. MoodFlix brings songs, videos, poems and speeches that fit it, or help you feel better." })),
    searchForm(""),
    h("section", null,
      h("div", { class:"section-head" }, h("h2", { text:"Choose your mood" }), h("span", { class:"muted", text:"10 moods" })),
      h("div", { class:"mood-grid" }, MOODS.map(m => h("a", { class:"mood-card", href:"#mood-" + m.id, style:`--m:${m.color}` },
        h("span", { class:"emo", "aria-hidden":"true", text: m.emoji }), h("strong", { text: m.en }), h("small", { text: m.card }))))),
    weekStrip(),
    state.favs.length ? h("section", null,
      h("div", { class:"section-head" }, h("h2", { text:"Your saved songs" }), h("a", { href:"#profile", text:"See all" })),
      songList(state.favs.slice(0, 4))) : null
  );
}
function weekStrip(){
  const today = new Date(); today.setHours(0,0,0,0);
  const byDay = {};
  for (const e of state.diary){ const k = dayKey(e.ts); if (!byDay[k]) byDay[k] = e; }
  const days = [];
  for (let i = 6; i >= 0; i--){
    const d = new Date(today); d.setDate(today.getDate() - i);
    const e = byDay[dayKey(d)]; const m = e && MOOD[e.mood];
    days.push(h("a", { class:"day" + (i === 0 ? " today" : ""), href:"#diary", "aria-label": d.toLocaleDateString(undefined,{weekday:"long"}) + (m ? ": " + m.en : ": no entry") },
      h("span", { class:"d", text: i === 0 ? "Today" : d.toLocaleDateString(undefined,{weekday:"short"}) }),
      m ? h("span", { class:"e", text: m.emoji }) : h("span", { class:"e none", text:"+" })));
  }
  return h("section", null, h("div", { class:"section-head" }, h("h2", { text:"Your week" }), h("a", { href:"#diary", text:"Open My Diary" })), h("div", { class:"week" }, days));
}

/* ===================== MOOD RESULT ===================== */
function renderMood(id){
  const m = MOOD[id]; if (!m) return;
  if (cleanup){ cleanup(); cleanup = null; }
  const ai = state.ai[m.id];
  const usingAi = !!(state.useAi[m.id] && ai?.songs);
  const songs = usingAi ? ai.songs : m.songs;
  const videos = usingAi && ai.videos?.length ? ai.videos : m.videos;
  const kav = ai?.kavOnly || (usingAi && ai.kav) || m.kav;
  const tip = (usingAi && ai.tip) || m.tip;
  const loading = state.aiLoading?.mood === m.id;

  const langs = ["All", ...new Set(songs.map(s => s.language).filter(Boolean))];
  if (!langs.includes(state.langFilter)) state.langFilter = "All";
  const extra = (state.more[m.id] || []).filter(s => state.langFilter === "All" || s.language === state.langFilter);
  const shown = (state.langFilter === "All" ? songs : songs.filter(s => s.language === state.langFilter)).concat(extra);

  const quick = state.quickLogOpen ? (() => {
    const ta = h("textarea", { class:"input", id:"quick-note", placeholder:`What made you feel ${m.en.toLowerCase()} today? (optional)`, maxlength:"2000" });
    setTimeout(() => ta.focus(), 0);
    return h("div", { class:"quicklog" }, h("label", { for:"quick-note", style:"font-weight:700", text:`Add "${m.emoji} ${m.en}" to My Diary` }), ta,
      h("div", { class:"row" }, h("button", { class:"btn ghost small", type:"button", onclick: () => { state.quickLogOpen = false; renderMood(id); } }, "Cancel"),
        h("button", { class:"btn primary small", type:"button", onclick: () => { addDiary(m.id, ta.value); state.quickLogOpen = false; toast("Saved to My Diary"); renderMood(id); } }, "Save entry")));
  })() : null;

  const playNote = inAppPlayer() ? "Full songs play right here" : CAN_EMBED ? "Tap Play to set up the in-app player" : "Play opens the full song on YouTube";

  fill(view("mood"), 
    h("a", { class:"back", href:"#home" }, svg(ICON.back), "All moods"),
    h("section", { class:"mood-hero", style:`--m:${m.color}` },
      h("div", { class:"big", "aria-hidden":"true", text: m.emoji }),
      h("div", { style:"min-width:0" },
        h("h1", { text: `Feeling ${m.en.toLowerCase()}?` }),
        h("p", { class:"goal", text: m.goal }),
        h("div", { class:"hero-actions" },
          h("button", { class:"btn primary", type:"button", onclick: e => playSong(e, shown, 0) }, svg(ICON.play), "Play all"),
          h("button", { class:"btn", type:"button", onclick: () => { state.quickLogOpen = !state.quickLogOpen; renderMood(id); } }, svg(ICON.pen), "Log this mood"),
          sampleFn ? h("button", { class:"btn", type:"button", disabled: loading ? true : null, onclick: () => freshPicks(m) }, svg(ICON.spark), usingAi ? "Get more picks" : "Fresh picks from Claude") : null,
          usingAi ? h("button", { class:"btn ghost small", type:"button", onclick: () => { state.useAi[m.id] = false; renderMood(id); } }, "Show MoodFlix picks") : null))),
    quick,
    loading ? h("div", { class:"ai-banner", role:"status" }, h("span", { class:"pulse" }), h("span", { style:"flex:1", text:`Claude is choosing songs for a ${m.en.toLowerCase()} mood in your languages…` }),
      h("button", { class:"btn small ghost", type:"button", onclick: () => state.aiLoading?.ctl.abort() }, "Stop")) : null,
    usingAi && !loading ? h("div", { class:"ai-banner" }, svg(ICON.spark), h("span", { text:"Fresh picks chosen by Claude just now." })) : null,
    h("section", null,
      h("div", { class:"section-head" }, h("h2", { text:"Songs for you" }), h("span", { class:"songs-note", text: playNote })),
      langs.length > 2 ? h("div", { class:"chips", style:"margin-bottom:14px" }, langs.map(l => h("button", { type:"button", class:"chip", "aria-pressed": state.langFilter === l ? "true" : "false", onclick: () => { state.langFilter = l; renderMood(id); } }, l))) : null,
      songList(shown),
      inAppPlayer() ? h("div", { style:"display:flex;justify-content:center;margin-top:14px" }, h("button", { class:"btn", type:"button", disabled: state.moreLoading ? true : null, onclick: () => loadMore(m) }, svg(ICON.search), state.moreLoading === m.id ? "Finding songs…" : "Show more songs")) : null),
    h("section", null,
      h("div", { class:"section-head" }, h("h2", { text: m.vt })),
      h("div", { class:"videos" }, videos.map(videoCard))),
    h("section", null,
      h("div", { class:"section-head" }, h("h2", { text:"Words for this moment" })),
      h("div", { class:"words" },
        h("div", { class:"kav" },
          h("p", { class:"eyebrow", text:"Kavithai · Tamil poem" }),
          h("pre", { lang:"ta", text: kav.ta }),
          kav.en ? h("p", { class:"en", text: kav.en }) : null,
          h("div", { style:"display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap" },
            h("span", { class:"by", text: ai?.kavOnly || (usingAi && ai.kav) ? "Written by Claude for you" : "A MoodFlix original" }),
            sampleFn ? h("button", { class:"btn small ghost", type:"button", disabled: state.kavLoading ? true : null, onclick: () => newKavithai(m) }, svg(ICON.pen), state.kavLoading === m.id ? "Writing…" : "Write me a new one") : null)),
        h("div", { class:"side-col" },
          m.quote ? h("div", { class:"card" }, h("p", { class:"eyebrow", text:"Quote" }), h("p", { class:"quote", text: m.quote.text }), h("p", { class:"muted", text:"— " + m.quote.by })) : null,
          h("div", { class:"card" }, h("p", { class:"eyebrow", text:"Try this" }), h("p", { text: tip })),
          m.breathe ? breather(m) : null)))
  );
}

/* ===================== SEARCH ===================== */
async function runSearch(q){
  const s = state.search;
  s.ctl?.abort?.();
  s.q = q; s.results = [];
  const token = {}; s.ctl = token;
  if (inAppPlayer()){
    s.status = "loading"; s.source = "youtube";
    try {
      let res = await ytSearch(q, 15, true);
      if (!res.length) res = await ytSearch(q, 15, false);
      const okIds = new Set(await onlyPlayable(res.map(x => x.videoId)));
      res = res.filter(x => okIds.has(x.videoId));
      if (s.ctl !== token) return;
      s.results = res; s.status = "done";
    } catch(e){ if (s.ctl !== token) return; s.status = "error"; s.err = e.msg; }
  } else if (sampleFn){
    const ctl = new AbortController(); s.ctl = ctl; s.status = "loading"; s.source = "claude";
    const prompt = `Find songs that match this search: "${q.slice(0,200)}"
It may be a song title, an artist, a film or album, a few remembered words, a genre, a mood, a country or a language. Search across all countries and languages.
Rules: list only real, released songs you are certain exist, with the correct artist. Put the most likely match first. Never quote lyrics.
Reply with only a JSON array of up to 12 objects: [{"title":"","artist":"","album":"film or album","year":"","language":""}]. Reply [] if nothing matches.`;
    try {
      const d = await sampleFn.json(prompt, { signal: ctl.signal });
      if (s.ctl !== ctl) return;
      s.results = normSongs(Array.isArray(d) ? d : d?.songs || d?.results); s.status = "done";
    } catch(e){
      if (s.ctl !== ctl) return;
      s.status = e?.code === "cancelled" ? "idle" : "error"; s.err = "Search didn't finish."; sampleErr(e);
      if (!sampleFn) s.status = "nosource";
    }
  } else { s.status = "nosource"; return; }
  if (currentRoute() === "search") renderSearch();
}
function renderSearch(){
  const s = state.search, q = s.q;
  const quick = ["New Tamil songs","Sinhala love songs","Ilaiyaraaja melodies","K-pop dance","Bollywood 90s","Arabic pop","Latin hits","Lo-fi study"];
  let body;
  if (s.status === "loading") body = h("div", { class:"ai-banner", role:"status" }, h("span", { class:"pulse" }), h("span", { style:"flex:1", text:`Searching songs worldwide for "${q}"…` }),
    s.source === "claude" ? h("button", { class:"btn small ghost", type:"button", onclick: () => s.ctl?.abort?.() }, "Stop") : null);
  else if (s.status === "done" && s.results.length) body = h("section", null, h("div", { class:"section-head" }, h("h2", { text:`Results for "${q}"` }), h("span", { class:"songs-note", text: s.results.length + " songs" })), songList(s.results));
  else if (s.status === "done") body = h("div", { class:"empty" }, h("span", { class:"em", text:"🔎" }), h("strong", { text:"No matches" }), h("p", { text:"Try the artist's name or the movie name." }));
  else if (s.status === "nosource" && CAN_EMBED) body = h("div", { class:"empty" }, h("span", { class:"em", text:"🎧" }), h("strong", { text:"Search every song on YouTube" }),
    h("p", { text:"Add your free YouTube API key once and you can search and play any song in the world, in any language, right here." }),
    h("button", { class:"btn primary", type:"button", onclick: () => openSetup() }, svg(ICON.key), "Set up search & player"));
  else if (s.status === "nosource") body = h("div", { class:"empty" }, h("span", { class:"em", text:"🌍" }), h("strong", { text:"Search the full catalogues" }), h("p", { text:"Use the buttons above to search every song on YouTube, Spotify and Apple Music." }));
  else if (s.status === "error") body = h("div", { class:"empty" }, h("span", { class:"em", text:"⚠️" }), h("strong", { text: s.err || "Search didn't finish" }), h("button", { class:"btn small", type:"button", onclick: () => { runSearch(q); renderSearch(); } }, "Try again"));
  else body = h("div", { class:"empty" }, h("span", { class:"em", text:"🎧" }), h("strong", { text:"Any song, any language" }), h("p", { text:"Tamil, Sinhala, Hindi, Korean, Arabic, Spanish and more. Search by song, artist, movie, or the few words you remember." }));

  fill(view("search"), 
    h("header", { class:"page-head" }, h("p", { class:"eyebrow", text:"Search" }), h("h1", { class:"display", text:"Find any song in the world" })),
    searchForm(q, true),
    q && !inAppPlayer() ? h("div", { class:"outlinks" }, h("span", { class:"label", text:"Search everywhere:" }),
      h("a", { class:"btn small", href: ytQuery(q + " song"), target:"_blank", rel:"noopener" }, "YouTube", svg(ICON.ext)),
      h("a", { class:"btn small", href:"https://open.spotify.com/search/" + enc(q), target:"_blank", rel:"noopener" }, "Spotify", svg(ICON.ext)),
      h("a", { class:"btn small", href:"https://music.apple.com/search?term=" + enc(q), target:"_blank", rel:"noopener" }, "Apple Music", svg(ICON.ext))) : null,
    h("div", { class:"chips" }, quick.map(t => h("button", { class:"chip", type:"button", onclick: () => { runSearch(t); renderSearch(); } }, t))),
    body,
    s.status === "done" && s.source === "claude" ? h("p", { class:"songs-note", text:"Results come from Claude's music knowledge, so very new releases may be missing. The buttons above search the live catalogues." }) : null
  );
}

/* ===================== DIARY ===================== */
function renderDiary(){
  const ta = h("textarea", { class:"input", id:"diary-note", placeholder:"What happened today? How did it make you feel?", maxlength:"2000" });
  const err = h("p", { class:"err", hidden: true });
  const pick = h("div", { class:"mood-pick", role:"group", "aria-label":"Choose a mood" }, MOODS.map(m => h("button", { type:"button", style:`--m:${m.color}`, "aria-pressed": state.diaryMood === m.id ? "true" : "false",
    onclick: () => { state.diaryMood = m.id; pick.querySelectorAll("button").forEach((b, i) => b.setAttribute("aria-pressed", MOODS[i].id === m.id ? "true" : "false")); err.hidden = true; } },
    h("span", { "aria-hidden":"true", text: m.emoji }), m.en)));
  const composer = h("div", { class:"card" },
    h("h3", { text:"Write today's entry" }), pick, ta, err,
    h("div", { style:"display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap" },
      h("span", { class:"sync" + (state.sync === "cloud" ? " on" : "") }, h("i"), syncLabel()),
      h("button", { class:"btn primary", type:"button", onclick: () => {
        if (!state.diaryMood){ err.textContent = "Pick a mood first."; err.hidden = false; return; }
        addDiary(state.diaryMood, ta.value); state.diaryMood = null; renderDiary(); toast("Entry saved"); } }, "Save entry")));

  const now = new Date(), y = now.getFullYear(), mo = now.getMonth();
  const first = new Date(y, mo, 1), daysIn = new Date(y, mo + 1, 0).getDate();
  const offset = (first.getDay() + 6) % 7;
  const byDay = {}; for (const e of state.diary){ const k = dayKey(e.ts); if (!byDay[k]) byDay[k] = e; }
  const cells = ["M","T","W","T","F","S","S"].map(d => h("span", { class:"wd", text:d }));
  for (let i = 0; i < offset; i++) cells.push(h("span", { class:"c blank" }));
  for (let d = 1; d <= daysIn; d++){
    const e = byDay[dayKey(new Date(y, mo, d))], m = e && MOOD[e.mood];
    cells.push(h("span", { class:"c" + (m ? " has" : "") + (d === now.getDate() ? " today" : ""), title: m ? `${d}: ${m.en}` : String(d), text: m ? m.emoji : String(d) }));
  }
  const monthEntries = state.diary.filter(e => { const d = new Date(e.ts); return d.getMonth() === mo && d.getFullYear() === y; });
  const counts = {}; for (const e of monthEntries) counts[e.mood] = (counts[e.mood] || 0) + 1;
  const top = Object.entries(counts).sort((a,b) => b[1] - a[1]).slice(0, 5);
  const max = top[0]?.[1] || 1;

  const cal = h("div", { class:"card" },
    h("div", { class:"cal-head" }, h("h3", { text: now.toLocaleDateString(undefined,{month:"long",year:"numeric"}) }), h("span", { class:"muted", style:"font-size:.85rem", text: monthEntries.length + " entries" })),
    h("div", { class:"cal" }, cells),
    top.length ? h("div", { class:"bars", style:"margin-top:8px" }, top.map(([id, n]) => h("div", { class:"bar", style:`--m:${MOOD[id]?.color}` },
      h("span", { "aria-hidden":"true", text: MOOD[id]?.emoji || "•" }), h("div", { class:"track", title: MOOD[id]?.en }, h("div", { class:"fill", style:`width:${Math.round(n / max * 100)}%` })), h("span", { class:"ct", text: n })))) : null);

  const entries = state.diary.length ? h("div", { class:"entries" }, state.diary.slice(0, 200).map(e => {
    const m = MOOD[e.mood] || { emoji:"•", en: e.mood };
    const del = h("button", { class:"del", type:"button", text:"Delete" });
    let armed = false, t;
    del.addEventListener("click", () => {
      if (!armed){ armed = true; del.textContent = "Tap again to delete"; del.classList.add("confirm"); t = setTimeout(() => { armed = false; del.textContent = "Delete"; del.classList.remove("confirm"); }, 3000); return; }
      clearTimeout(t); deleteDiary(e.id); renderDiary(); toast("Entry deleted");
    });
    return h("article", { class:"entry" }, h("span", { class:"em", "aria-hidden":"true", text: m.emoji }),
      h("div", { style:"min-width:0" }, h("div", { class:"meta" }, h("strong", { text: m.en }), h("span", { text: fmtDate(e.ts) + " · " + fmtTime(e.ts) })),
        e.note ? h("p", { text: e.note }) : h("p", { class:"muted", text:"No note" }),
        MOOD[e.mood] ? h("a", { href:"#mood-" + e.mood, style:"color:var(--accent);font-weight:700;font-size:.85rem;text-decoration:none;display:inline-block;margin-top:6px", text:"Songs for this mood →" }) : null),
      del);
  })) : h("div", { class:"empty" }, h("span", { class:"em", text:"📔" }), h("strong", { text:"Your diary is empty" }), h("p", { text:"Pick a mood above and write a line about your day. Your entries show up here and on the calendar." }));

  fill(view("diary"), 
    h("header", { class:"page-head" }, h("p", { class:"eyebrow", text:"My Diary" }), h("h1", { class:"display", text:"How was your day?" })),
    h("div", { class:"diary-top" }, composer, cal),
    h("section", null, h("div", { class:"section-head" }, h("h2", { text:"Entries" }), h("span", { class:"muted", text: state.diary.length + " total" })), entries)
  );
}

/* ===================== PROFILE ===================== */
function renderProfile(){
  const p = state.profile;
  const counts = {}; for (const e of state.diary) counts[e.mood] = (counts[e.mood] || 0) + 1;
  const topId = Object.entries(counts).sort((a,b) => b[1] - a[1])[0]?.[0];
  const langSet = new Set(p.langs || []);
  const nameIn = h("input", { class:"input", id:"prof-name", value: p.name, maxlength:"40" });
  const langChips = h("div", { class:"chips" }, LANGS.map(l => h("button", { type:"button", class:"chip", "aria-pressed": langSet.has(l) ? "true" : "false",
    onclick: e => { langSet.has(l) ? langSet.delete(l) : langSet.add(l); e.currentTarget.setAttribute("aria-pressed", langSet.has(l) ? "true" : "false"); } }, l)));
  let armed = false;
  const out = h("button", { class:"btn ghost", type:"button", text:"Log out" });
  out.addEventListener("click", () => {
    if (!armed){ armed = true; out.textContent = "Tap again to log out"; setTimeout(() => { armed = false; out.textContent = "Log out"; }, 3000); return; }
    logout();
  });

  const playerCard = CAN_EMBED ? h("section", { class:"card" },
    h("h3", { text:"Song player" }),
    YOUTUBE_API_KEY ? h("p", { class:"muted", text:"Songs play inside MoodFlix. The YouTube key is set in the website's code." })
      : ytKey() ? h("p", { class:"muted", text:"Your YouTube API key is saved in this browser. Songs play inside MoodFlix." })
      : h("p", { class:"muted", text:"Add a free YouTube API key to search every song and play it inside MoodFlix." }),
    YOUTUBE_API_KEY ? null : h("div", { style:"display:flex;gap:10px;flex-wrap:wrap" },
      h("button", { class:"btn", type:"button", onclick: () => openSetup() }, svg(ICON.key), ytKey() ? "Change key" : "Add key"),
      ytKey() ? h("button", { class:"btn ghost", type:"button", onclick: () => { LS.del("ytkey"); Player.stop(); renderProfile(); toast("Key removed"); } }, "Remove key") : null)) : null;

  fill(view("profile"), 
    h("div", { class:"prof-head" }, avatarEl("lg"),
      h("div", { style:"min-width:0" }, h("h1", { text: p.name }),
        h("p", { class:"muted", text: handle() + " · Member since " + new Date(p.since || Date.now()).toLocaleDateString(undefined,{month:"long",year:"numeric"}) }),
        h("span", { class:"sync" + (state.sync === "cloud" ? " on" : "") }, h("i"), "Diary and saved songs: " + syncLabel().toLowerCase()))),
    h("div", { class:"stats" },
      h("div", { class:"stat" }, h("b", { text: state.diary.length }), h("span", { text:"Diary entries" })),
      h("div", { class:"stat" }, h("b", { text: topId ? MOOD[topId]?.emoji || "–" : "–" }), h("span", { text: topId ? "Top mood: " + (MOOD[topId]?.en || topId) : "Top mood" })),
      h("div", { class:"stat" }, h("b", { text: state.favs.length }), h("span", { text:"Saved songs" }))),
    h("section", { class:"card" },
      h("h3", { text:"Edit profile" }),
      h("div", { class:"field" }, h("label", { for:"prof-name", text:"Name" }), nameIn),
      h("div", { class:"field" }, h("span", { class:"label", text:"Languages for fresh picks" }), langChips),
      h("div", { style:"display:flex;gap:10px;flex-wrap:wrap;justify-content:space-between" }, out,
        h("button", { class:"btn primary", type:"button", onclick: () => { const n = clip(nameIn.value, 40); if (!n){ toast("Name can't be empty"); return; } saveProfile({ ...p, name: n, langs: [...langSet] }); renderChrome(); renderProfile(); toast("Profile saved"); } }, "Save changes"))),
    playerCard,
    h("section", null, h("div", { class:"section-head" }, h("h2", { text:"Saved songs" }), h("span", { class:"muted", text: state.favs.length + " songs" })),
      state.favs.length ? songList(state.favs) : h("div", { class:"empty" }, h("span", { class:"em", text:"💜" }), h("strong", { text:"No saved songs yet" }), h("p", { text:"Tap the heart on any song to keep it here." }))),
    state.history.length ? h("section", null, h("div", { class:"section-head" }, h("h2", { text:"Recently played" })), songList(state.history.slice(0, 8))) : null
  );
}

/* ===================== BOOT ===================== */
(async function boot(){
  lastRoute = currentRoute();
  if (FB_ON){
    adaptLoginForFirebase();
    $("#boot").hidden = false;
    try {
      await loadFirebase();
      const u = await authOnce();
      if (u){ state.user = u.uid; state.email = u.email; await loadUserData(); }
    } catch(e){
      FB = null;
      setTimeout(() => fieldErr($("#li-err"), "Can't reach Firebase. Check your internet, or the FIREBASE_CONFIG in the code."), 0);
    }
    $("#boot").hidden = true;
    showTab("login");
    if (location.protocol === "file:") setTimeout(() => fieldErr($("#li-err"), FB_ERR["auth/operation-not-supported-in-this-environment"]), 0);
  } else {
    const sess = LS.get("session", null);
    if (sess && LS.get("accounts", {})[sess]){ state.user = sess; await loadUserData(); }
    showTab(Object.keys(LS.get("accounts", {})).length ? "login" : "signup");
  }
  render();
  initClaude();
})();
