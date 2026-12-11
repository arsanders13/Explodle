/**
 * EXPLODLE — Full Mixed Prompt Bank (Classic Trivia + Modern Culture + Wordplay)
 * ------------------------------------------------------------------------------
 * A huge mix of everything so every bomb feels fresh and unpredictable:
 * science, geography, mythology, history, classic movies/villains, sports,
 * 2020s music, TV, gaming, internet culture, brands, and rule-based wordplay!
 */

window.EXPLODLE_CONFIG = {
  TOTAL_BOMB_ANSWERS: 18,
  ANSWERS_PER_CLUSTER: 6,
  TIMER_SECONDS: 120,
  REWARDED_AD_BONUS_SECONDS: 30,
  PRO_PRICE_DISPLAY: "$3.99"
};

window.EXPLODLE_WIRES = [
  {
    id: "red",
    colorName: "RED WIRE",
    categoryName: "Music & Pop",
    hex: "#ff384c",
    darkHex: "#6e101a",
    prompts: [
      {
        id: "red-2020s-pop-stars",
        shortTitle: "2020s Music Stars",
        prompt: "Name a major pop, rap, or R&B artist dominating charts in the 2020s",
        answers: [
          "taylor swift","sabrina carpenter","chappell roan","charli xcx","billie eilish","olivia rodrigo",
          "kendrick lamar","sza","the weeknd","weeknd","drake","bad bunny","dua lipa","ariana grande",
          "doja cat","beyonce","lady gaga","bruno mars","post malone","morgan wallen","zach bryan","shaboozey",
          "benson boone","teddy swims","gracie abrams","tate mcrae","tyla","doechii","megan thee stallion",
          "cardi b","nicki minaj","ice spice","glorilla","sexxy red","sexyy red","lizzo","miley cyrus",
          "harry styles","justin bieber","ed sheeran","adele","rihanna","frank ocean","tyler the creator",
          "travis scott","future","metro boomin","21 savage","playboi carti","lil uzi vert","lil baby",
          "gunna","young thug","j cole","kanye west","ye","kid cudi","asap rocky","don toliver","yeat",
          "central cee","dave","stormzy","burna boy","rema","tems","wizkid","ayra starr","peso pluma",
          "feid","karol g","rosalia","rauw alejandro","shakira","jungkook","bts","blackpink","jennie",
          "lisa","rose","newjeans","aespa","stray kids","twice","le sserafim","katseye","laufey","clairo",
          "beabadoobee","pinkpantheress","steve lacy","omar apollo","daniel caesar","giveon","brent faiyaz",
          "summer walker","kehlani","victoria monet","coco jones","kali uchis","dominic fike","d4vd",
          "sombr","alex warren","lola young","raye","noah kahan","hozier","mitski","phoebe bridgers",
          "boygenius","lana del rey","lorde","troye sivan","conan gray","renee rapp","addison rae",
          "camila cabello","shawn mendes","selena gomez","demi lovato","katy perry","kesha","halsey",
          "khalid","sam smith","lewis capaldi","coldplay","imagine dragons","twenty one pilots","linkin park",
          "paramore","olivia dean","fred again","john summit","calvin harris","kaytranada","skrillex",
          "charlie puth","the kid laroi","kid laroi","jack harlow","lil nas x","rod wave","nba youngboy",
          "kodak black","lil durk","polo g","juice wrld","xxxtentacion","pop smoke","mac miller","baby keem",
          "vince staples","denzel curry","jid","schoolboy q","pusha t","jelly roll","lainey wilson","luke combs",
          "chris stapleton","kacey musgraves","ella langley","megan moroney","riley green","bailey zimmerman"
        ]
      },
      {
        id: "red-2020s-hit-songs",
        shortTitle: "2020s Hit Songs",
        prompt: "Name a hit song released in the 2020s (2020–2026)",
        answers: [
          "espresso","please please please","taste","good luck babe","hot to go","pink pony club","red wine supernova",
          "not like us","euphoria","luther","tv off","squabble up","like that","die with a smile","apt",
          "birds of a feather","lunch","wildflower","chihiro","what was i made for","bad guy","vampire",
          "drivers license","good 4 u","deja vu","cruel summer","anti hero","fortnight","karma","lavender haze",
          "flowers","as it was","blinding lights","save your tears","levitating","houdini","dance the night",
          "kill bill","snooze","saturn","kiss me more","paint the town red","agora hills","woman","say so",
          "beautiful things","lose control","a bar song","tipsy","too sweet","stick season","greedy","exes",
          "water","360","apple","guess","von dutch","brat","messy","sailor song","thats so true","ordinary",
          "anxiety","denial is a river","nissan altima","timeless","dtmf","titi me pregunto","monaco","peaches",
          "stay","heat waves","industry baby","montero","old town road","wap","savage","positions","yes and",
          "we cant be friends","seven","dynamite","butter","super shy","omg","ditto","cupid","magnetic",
          "pink venom","shut down","golden","unholy","calm down","last night","fast car","i had some help",
          "texas hold em","cuff it","break my soul","about damn time","first class","lovin on me","fukumean",
          "fein","carnival","type shit","redrum","million dollar baby","end of beginning","we dont talk about bruno",
          "surface pressure","feather","nonsense","manchild","abracadabra","midnight rain","bejeweled"
        ]
      },
      {
        id: "red-instruments-6plus",
        shortTitle: "Instruments (6+ Letters)",
        prompt: "Name a musical instrument with 6 or more letters",
        ruleType: "instrument_6plus",
        answers: [
          "guitar","violin","fiddle","ukulele","mandolin","harpsichord","clavichord","zither","dulcimer",
          "balalaika","bouzouki","charango","autoharp","guzheng","shamisen","sarangi","tambura","theorbo","vihuela",
          "double bass","upright bass","electric guitar","acoustic guitar","bass guitar","classical guitar","pedal steel",
          "violoncello","psaltery","nyckelharpa","hurdy gurdy","clarinet","bassoon","saxophone","trumpet","trombone",
          "french horn","piccolo","cornet","flugelhorn","euphonium","didgeridoo","recorder","ocarina","harmonica",
          "bagpipes","accordion","concertina","melodica","panpipes","pan flute","tin whistle","pennywhistle",
          "shakuhachi","shehnai","shofar","sousaphone","sarrusophone","ophicleide","crumhorn","baritone",
          "synthesizer","keyboard","xylophone","marimba","vibraphone","glockenspiel","kalimba","celesta","mellotron",
          "pipe organ","church organ","hammond organ","electric piano","grand piano","theremin","stylophone",
          "tambourine","triangle","cymbals","cymbal","bongos","congas","timpani","cowbell","maracas","castanets",
          "djembe","snare drum","bass drum","steel drum","steelpan","woodblock","rainstick","tubular bells","chimes",
          "cabasa","claves","guiro","shekere","timbales","tom tom","vibraslap","washboard","talking drum","bodhran",
          "darbuka","crotales","handpan","waterphone","glass harmonica","jaw harp","mouth harp"
        ]
      },
      {
        id: "red-vowel-artists",
        shortTitle: "Vowel-Start Artists",
        prompt: "Name a famous singer, rapper, or band whose name starts with a vowel (A, E, I, O, U)",
        ruleType: "artist_starts_with_vowel",
        answers: [
          "adele","abba","acdc","aerosmith","alanis morissette","alicia keys","amy winehouse","ariana grande",
          "arctic monkeys","aretha franklin","ashanti","avril lavigne","avicii","aaliyah","akon","allman brothers",
          "alice in chains","alice cooper","al green","alison krauss","alt j","america","anitta","annie lennox",
          "anthrax","arcade fire","afroman","aha","air","air supply","ajr","alabama","alessia cara","alex warren",
          "anderson paak","andrea bocelli","aphex twin","aqua","asap rocky","audioslave","aurora","avenged sevenfold",
          "awolnation","azealia banks","addison rae","adam levine","adam lambert","a tribe called quest","alec benjamin",
          "alesso","alex g","all time low","aloe blacc","alphaville","amine","andy grammer","animal collective",
          "anne marie","ashnikko","ateez","ayra starr","eminem","elton john","elvis","elvis presley","ed sheeran",
          "eagles","earth wind and fire","enya","eric clapton","erykah badu","evanescence","ella fitzgerald",
          "ellie goulding","elliott smith","elvis costello","empire of the sun","en vogue","enrique iglesias",
          "erasure","eric church","etta james","europe","eurythmics","eve","everclear","everly brothers","eazy e",
          "earl sweatshirt","echosmith","eddie vedder","electric light orchestra","elo","el alfa","ella mai","elle king",
          "emmylou harris","ethel cain","ice cube","ice t","ice spice","iggy pop","iggy azalea","imagine dragons",
          "imogen heap","incubus","india arie","indigo girls","interpol","inxs","iron maiden","isaac hayes",
          "isley brothers","itzy","iu","ive","idina menzel","idles","icona pop","ingrid michaelson","inna",
          "oasis","outkast","olivia rodrigo","one direction","onerepublic","offspring","of monsters and men",
          "oingo boingo","ojays","ok go","olly murs","omarion","opeth","orville peck","otis redding","owl city",
          "ozuna","ozzy osbourne","ozzy","odesza","offset","oh wonder","oliver tree","olivia newton john","olivia dean",
          "omar apollo","omi","u2","usher","ub40","ugk","ultravox","underworld","used","utada hikaru","ufo"
        ]
      },
      {
        id: "red-superbowl-halftime",
        shortTitle: "Super Bowl Halftime Headliners",
        prompt: "Name an artist or band who headlined a Super Bowl Halftime Show",
        answers: [
          "michael jackson","diana ross","stevie wonder","phil collins","christina aguilera","enrique iglesias",
          "aerosmith","nsync","britney spears","u2","shania twain","no doubt","sting","janet jackson",
          "justin timberlake","paul mccartney","rolling stones","the rolling stones","prince","tom petty",
          "bruce springsteen","the who","black eyed peas","madonna","beyonce","bruno mars","red hot chili peppers",
          "katy perry","coldplay","lady gaga","maroon 5","travis scott","shakira","jennifer lopez","jlo",
          "the weeknd","weeknd","dr dre","snoop dogg","eminem","mary j blige","kendrick lamar","50 cent",
          "rihanna","usher","alicia keys","bad bunny","gloria estefan","new kids on the block","zz top","patti labelle"
        ]
      },
      {
        id: "red-broadway-musicals",
        shortTitle: "Broadway & Stage Musicals",
        prompt: "Name a famous Broadway or West End stage musical",
        answers: [
          "hamilton","wicked","the lion king","lion king","phantom of the opera","the phantom of the opera",
          "les miserables","les mis","chicago","cats","mamma mia","rent","book of mormon","the book of mormon",
          "hadestown","dear evan hansen","beetlejuice","heathers","six","mean girls","moulin rouge","aladdin",
          "frozen","beauty and the beast","matilda","waitress","come from away","in the heights","west side story",
          "grease","hairspray","legally blonde","kinky boots","jersey boys","newsies","anastasia","sweeney todd",
          "into the woods","little shop of horrors","rocky horror","cabaret","fiddler on the roof","sound of music",
          "the sound of music","my fair lady","oklahoma","guys and dolls","annie","oliver","mary poppins",
          "billy elliot","spring awakening","next to normal","falsettos","fun home","avenue q","spamalot",
          "the producers","producers","something rotten","be more chill","ride the cyclone","natasha pierre",
          "great comet","the outsiders","outsiders","maybe happy ending","sunset boulevard","death becomes her",
          "suffS","suffs","water for elephants","merrily we roll along","company","sunday in the park","evita",
          "jesus christ superstar","joseph","miss saigon","a chorus line","chorus line","42nd street","pippin",
          "anything goes","singin in the rain","dreamgirls","the color purple","color purple","the wiz","wiz",
          "aida","seussical","shrek","spongebob","spongeBob the musical","school of rock","find neverland",
          "once","american idiot","green day","tina","mj","beautiful","carole king","six the musical","parade"
        ]
      }
    ]
  },
  {
    id: "blue",
    colorName: "BLUE WIRE",
    categoryName: "World & Internet",
    hex: "#1c9cff",
    darkHex: "#0b3d66",
    prompts: [
      {
        id: "blue-landlocked-countries",
        shortTitle: "Landlocked Countries",
        prompt: "Name a landlocked country (a country with zero ocean coastline)",
        answers: [
          "afghanistan","andorra","armenia","austria","azerbaijan","belarus","bhutan","bolivia","botswana",
          "burkina faso","burkina","burundi","central african republic","car","chad","czechia","czech republic",
          "eswatini","swaziland","ethiopia","hungary","kazakhstan","kosovo","kyrgyzstan","laos","lesotho",
          "liechtenstein","luxembourg","malawi","mali","moldova","mongolia","nepal","niger","north macedonia",
          "macedonia","paraguay","rwanda","san marino","serbia","slovakia","south sudan","switzerland",
          "tajikistan","turkmenistan","uganda","uzbekistan","vatican","vatican city","zambia","zimbabwe"
        ]
      },
      {
        id: "blue-world-capitals",
        shortTitle: "World Capital Cities",
        prompt: "Name a World Capital City outside the United States",
        answers: [
          "london","paris","berlin","rome","madrid","lisbon","dublin","edinburgh","cardiff","belfast","reykjavik",
          "oslo","stockholm","helsinki","copenhagen","tallinn","riga","vilnius","warsaw","prague","bratislava",
          "budapest","vienna","bern","brussels","amsterdam","the hague","luxembourg","monaco","andorra la vella",
          "vaduz","san marino","vatican city","valletta","athens","nicosia","ankara","bucharest","sofia","belgrade",
          "zagreb","ljubljana","sarajevo","podgorica","skopje","tirana","pristina","kyiv","kiev","minsk","chisinau",
          "moscow","tbilisi","yerevan","baku","ottawa","mexico city","guatemala city","belmopan","san salvador",
          "tegucigalpa","managua","san jose","panama city","havana","kingston","port au prince","santo domingo",
          "san juan","nassau","bridgetown","port of spain","bogota","caracas","georgetown","paramaribo","quito",
          "lima","la paz","sucre","brasilia","asuncion","montevideo","buenos aires","santiago","tokyo","seoul",
          "pyongyang","beijing","taipei","ulaanbaatar","hanoi","vientiane","phnom penh","bangkok","naypyidaw",
          "yangon","kuala lumpur","singapore","jakarta","manila","dili","new delhi","delhi","islamabad","kabul",
          "kathmandu","thimphu","dhaka","colombo","male","tehran","baghdad","damascus","beirut","jerusalem",
          "amman","riyadh","kuwait city","manama","doha","abu dhabi","muscat","sanaa","astana","bishkek",
          "tashkent","dushanbe","ashgabat","cairo","tripoli","tunis","algiers","rabat","nouakchott","dakar",
          "banjul","bissau","conakry","freetown","monrovia","abidjan","yamoussoukro","accra","lome","abuja",
          "niamey","ouagadougou","bamako","ndjamena","khartoum","juba","asmara","djibouti","addis ababa",
          "mogadishu","nairobi","kampala","kigali","gitega","dodoma","dar es salaam","antananarivo","port louis",
          "yaounde","libreville","brazzaville","kinshasa","bangui","luanda","windhoek","gaborone","pretoria",
          "cape town","bloemfontein","maseru","mbabane","maputo","lilongwe","lusaka","harare","canberra",
          "wellington","suva","port moresby","apia","port vila","honiara"
        ]
      },
      {
        id: "blue-social-apps",
        shortTitle: "Apps & Tech Platforms",
        prompt: "Name a social media app, streaming service, AI tool, or major tech platform",
        answers: [
          "tiktok","instagram","insta","youtube","snapchat","snap","twitter","x","threads","bluesky","reddit",
          "discord","twitch","kick","pinterest","linkedin","facebook","messenger","whatsapp","telegram","signal",
          "wechat","line","bereal","lemon8","substack","tumblr","quora","patreon","onlyfans","cameo","netflix",
          "hulu","disney plus","disney+","max","hbo","hbo max","prime video","amazon prime","apple tv","peacock",
          "paramount plus","crunchyroll","tubi","pluto tv","roku","mubi","shudder","espn+","dazn","fubo","sling",
          "youtube tv","spotify","apple music","tidal","soundcloud","bandcamp","pandora","audible","deezer","shazam",
          "letterboxd","goodreads","chatgpt","openai","claude","anthropic","gemini","perplexity","midjourney","sora",
          "copilot","grok","deepseek","llama","mistral","character ai","suno","runway","canva","figma","notion",
          "slack","zoom","teams","google meet","facetime","skype","dropbox","google drive","icloud","onedrive",
          "github","gitlab","vscode","replit","cursor","vercel","netlify","cloudflare","aws","azure","firebase",
          "supabase","stripe","paypal","venmo","cashapp","cash app","zelle","robinhood","coinbase","uber","lyft",
          "doordash","ubereats","uber eats","instacart","grubhub","airbnb","vrbo","expedia","booking","duolingo",
          "strava","tinder","hinge","bumble","grindr","depop","poshmark","vinted","etsy","ebay","amazon","shopify",
          "temu","shein","aliexpress","stockx","goat","steam","epic games","roblox","playstation","xbox","nintendo"
        ]
      },
      {
        id: "blue-creators-streamers",
        shortTitle: "YouTubers & Streamers",
        prompt: "Name a famous YouTuber, Twitch streamer, podcaster, or TikTok creator",
        answers: [
          "mrbeast","mr beast","kai cenat","ishowspeed","speed","pewdiepie","markiplier","jacksepticeye",
          "logan paul","jake paul","ksi","sidemen","w2s","miniminter","behzinga","zerkaa","vikkstar","tbjzl",
          "caseoh","jynxzi","sketch","adin ross","xqc","pokimane","valkyrae","ludwig","hasanabi","hasan",
          "asmongold","moistcr1tikal","penguinz0","charlie","cr1tikal","ninja","shroud","tfue","timthetatman",
          "nickmercs","dr disrespect","sypherpk","clix","bugha","tarik","tenz","caedrel","tyler1","ibai",
          "auronplay","rubius","quackity","dream","technoblade","tommyinnit","tubbo","ranboo","philza",
          "georgenotfound","sapnap","dantdm","stampy","popularmmos","preston","unspeakable","aphmau","flamingo",
          "emma chamberlain","charli damelio","dixie damelio","addison rae","bella poarch","khaby lame",
          "alix earle","nara smith","keith lee","drew afualo","brittany broski","trixie mattel","katya",
          "trisha paytas","tana mongeau","alex cooper","theo von","joe rogan","andrew schulz","shane gillis",
          "bobby lee","andrew santino","caleb hammer","david dobrik","ethan klein","philip defranco","cody ko",
          "noel miller","danny gonzalez","drew gooden","kurtis conner","jarvis johnson","eddy burback","ted nivison",
          "jschlatt","schlatt","slimecicle","mizkif","emiru","extraemily","cinna","agent 00","fanum","duke dennis",
          "amp","rdcworld","rdc","berleezy","coryxkenshin","cory","dashie","flight","yourrage","plaqueboymax",
          "danny duncan","nelk","airrack","ryan trahan","mark rober","veritasium","vsauce","kurzgesagt",
          "smartereveryday","stuff made here","michael reeves","nilered","hank green","john green","cgp grey",
          "wendover","johnny harris","mkbhd","marques brownlee","linus tech tips","linus","mrwhosetheboss",
          "jerryrigeverything","babish","joshua weissman","nick digiovanni","guga","uncle roger","rhett and link",
          "smosh","try guys","dropout","sam reich","brennan lee mulligan","sean evans","nardwuar","anthony fantano",
          "dunkey","videogamedunkey","coffeezilla","sssniperwolf","james charles","jeffree star","nikkietutorials",
          "bretman rock","liza koshy","zach king","dude perfect","yes theory","beta squad","niko omilana","chunkz"
        ]
      },
      {
        id: "blue-modern-slang",
        shortTitle: "Internet Slang",
        prompt: "Name a modern internet slang term, meme phrase, or Gen Z / Gen Alpha word",
        answers: [
          "rizz","skibidi","sigma","aura","delulu","bet","no cap","cap","bussin","slay","ate","mid","ratio",
          "based","cringe","sus","sussy","gyatt","fanum tax","mewing","looksmaxxing","mog","mogging","cooked",
          "let him cook","cooking","glaze","glazing","brainrot","brain rot","npc","main character","ick","red flag",
          "green flag","beige flag","gaslight","gatekeep","girlboss","girl dinner","girl math","boy math",
          "roman empire","demure","mindful","brat","crash out","crashing out","locked in","lock in","touch grass",
          "yap","yapping","yapper","chat","lowkey","highkey","deadass","fr","ong","ngl","iykyk","fomo","jomo",
          "stan","simp","ghost","ghosting","situationship","soft launch","hard launch","vibe check","rent free",
          "hits different","its giving","giving","period","periodt","tea","spill the tea","shade","receipts",
          "cancelled","woke","boomer","karen","cheugy","basic","pick me","nepo baby","quiet quitting","bed rotting",
          "doomscrolling","doomscroll","fyp","shadowban","clout","flex","drip","fit","fit check","fire","lit",
          "goated","goat","yikes","oof","bruh","bestie","pookie","fam","squad","vibes","valid","unhinged","feral",
          "iconic","mother","serve","snatched","bop","slaps","banger","finna","side eye","ohio","chill guy",
          "nonchalant","poggers","pog","copium","hopium","malding","tilted","skill issue","gg","ez","sweaty",
          "tryhard","bot","nerf","buff","meta","op","lore","canon","canon event","plot armor","ship","fancam"
        ]
      },
      {
        id: "blue-drive-on-left",
        shortTitle: "Countries Driving on the Left",
        prompt: "Name a country or territory where cars drive on the LEFT side of the road",
        answers: [
          "united kingdom","uk","england","scotland","wales","northern ireland","britain","great britain",
          "ireland","japan","australia","new zealand","india","pakistan","bangladesh","sri lanka","nepal","bhutan",
          "thailand","indonesia","malaysia","singapore","brunei","timor leste","east timor","hong kong","macau",
          "south africa","kenya","tanzania","uganda","zambia","zimbabwe","botswana","namibia","malawi","mozambique",
          "lesotho","eswatini","swaziland","mauritius","seychelles","cyprus","malta","jamaica","bahamas","barbados",
          "trinidad and tobago","trinidad","guyana","suriname","fiji","papua new guinea","samoa","tonga","solomon islands",
          "grenada","saint lucia","st lucia","antigua","bermuda","cayman islands","us virgin islands","falkland islands"
        ]
      },
      {
        id: "blue-island-nations",
        shortTitle: "Island Nations",
        prompt: "Name a sovereign island country (completely surrounded by water)",
        answers: [
          "japan","united kingdom","uk","ireland","iceland","cuba","jamaica","haiti","dominican republic","bahamas",
          "barbados","trinidad and tobago","saint lucia","grenada","dominica","antigua and barbuda","saint vincent",
          "saint kitts and nevis","madagascar","mauritius","seychelles","comoros","cape verde","cabo verde",
          "sao tome and principe","sri lanka","maldives","philippines","indonesia","singapore","brunei","timor leste",
          "taiwan","cyprus","malta","bahrain","australia","new zealand","fiji","papua new guinea","samoa","tonga",
          "vanuatu","solomon islands","kiribati","tuvalu","nauru","palau","micronesia","marshall islands"
        ]
      }
    ]
  },
  {
    id: "green",
    colorName: "GREEN WIRE",
    categoryName: "Science & World",
    hex: "#17d96f",
    darkHex: "#09542b",
    prompts: [
      {
        id: "green-latin-elements",
        shortTitle: "Tricky Element Symbols",
        prompt: "Name a Periodic Table element whose chemical symbol does NOT match its English name",
        canonicalGroups: [
          ["sodium", "na", "natrium"],
          ["potassium", "k", "kalium"],
          ["iron", "fe", "ferrum"],
          ["copper", "cu", "cuprum"],
          ["silver", "ag", "argentum"],
          ["tin", "sn", "stannum"],
          ["antimony", "sb", "stibium"],
          ["tungsten", "w", "wolfram"],
          ["gold", "au", "aurum"],
          ["mercury", "hg", "hydrargyrum", "quicksilver"],
          ["lead", "pb", "plumbum"]
        ],
        answers: [
          "sodium","na","natrium","potassium","k","kalium","iron","fe","ferrum","copper","cu","cuprum",
          "silver","ag","argentum","tin","sn","stannum","antimony","sb","stibium","tungsten","w","wolfram",
          "gold","au","aurum","mercury","hg","hydrargyrum","quicksilver","lead","pb","plumbum",
          "magnesium","mg","chlorine","cl","zinc","zn","arsenic","as","strontium","sr","zirconium","zr",
          "niobium","nb","palladium","pd","cadmium","cd","cesium","cs","platinum","pt","radon","rn","plutonium","pu"
        ]
      },
      {
        id: "green-4-letter-animals",
        shortTitle: "4-Letter Animals",
        prompt: "Name an animal with exactly 4 letters in its name",
        ruleType: "animal_4_letters",
        answers: [
          "bear","boar","buck","bull","calf","carp","cavy","chat","chow","chub","clam","colt","cony","coot","crab",
          "crow","dace","deer","dodo","dove","duck","fawn","flea","foal","fowl","frog","gaur","gnat","goat","goby",
          "grub","gull","hare","hart","hawk","hind","ibex","ibis","jack","joey","kite","kiwi","kudu","lamb","lark",
          "ling","lion","loon","lory","lynx","mare","mink","mite","mole","moth","mule","mutt","myna","newt","orca",
          "oryx","oxen","pika","pike","pony","puma","rail","rhea","rook","ruff","seal","shad","shag","skua","slug",
          "sole","stag","swan","tahr","teal","tern","tick","toad","tuna","vole","wasp","wolf","worm","wren","zebu"
        ]
      },
      {
        id: "green-human-anatomy",
        shortTitle: "Bones, Organs & Muscles",
        prompt: "Name a bone, organ, or muscle in the human body",
        answers: [
          "brain","heart","lungs","lung","liver","stomach","kidney","kidneys","spleen","pancreas","gallbladder",
          "bladder","intestine","small intestine","large intestine","colon","appendix","esophagus","trachea","windpipe",
          "larynx","pharynx","throat","thyroid","thymus","skin","eye","eyes","retina","cornea","iris","pupil","lens",
          "ear","ears","eardrum","cochlea","nose","tongue","tonsils","diaphragm","aorta","artery","vein","cerebellum",
          "cerebrum","hippocampus","amygdala","pituitary","adrenal","prostate","uterus","ovary","placenta","rectum",
          "skull","cranium","mandible","jaw","jawbone","clavicle","collarbone","scapula","shoulder blade","sternum",
          "breastbone","rib","ribs","ribcage","spine","backbone","vertebra","vertebrae","coccyx","tailbone","pelvis",
          "hip","humerus","radius","ulna","carpal","metacarpal","phalanx","phalanges","femur","thighbone","patella",
          "kneecap","tibia","shinbone","fibula","tarsal","metatarsal","calcaneus","malleus","incus","stapes","hyoid",
          "sacrum","ilium","ischium","pubis","maxilla","zygomatic","cheekbone","bicep","biceps","tricep","triceps",
          "deltoid","delts","pectoral","pecs","pectoralis","abdominals","abs","obliques","quadriceps","quads",
          "hamstring","hamstrings","glutes","gluteus","calf","calves","gastrocnemius","soleus","achilles","trapezius",
          "traps","latissimus","lats","masseter","sartorius","rotator cuff"
        ]
      },
      {
        id: "green-fast-food-chains",
        shortTitle: "Fast Food & Drink Chains",
        prompt: "Name a fast food restaurant, coffee chain, or casual dining chain",
        answers: [
          "mcdonalds","burger king","wendys","taco bell","subway","kfc","chick fil a","chickfila","popeyes",
          "chipotle","starbucks","dunkin","dunkin donuts","dominos","pizza hut","papa johns","little caesars",
          "sonic","arbys","dairy queen","dq","jack in the box","in n out","five guys","shake shack","whataburger",
          "culvers","carls jr","hardees","white castle","panda express","panera","panera bread","jimmy johns",
          "jersey mikes","firehouse subs","wingstop","buffalo wild wings","bdubs","zaxbys","raising canes","canes",
          "bojangles","churchs","el pollo loco","qdoba","moes","del taco","tim hortons","krispy kreme",
          "baskin robbins","cold stone","dutch bros","scooters","peets","caribou","7 brew","olive garden","applebees",
          "chilis","ihop","dennys","waffle house","outback","texas roadhouse","longhorn","red lobster",
          "cheesecake factory","cracker barrel","red robin","tgi fridays","ruby tuesday","pf changs","benihana",
          "nandos","wagamama","greggs","pret","costa","jollibee","bonchon","cava","sweetgreen","mod pizza",
          "blaze pizza","marcos","jets pizza","sbarro","auntie annes","cinnabon","crumbl","insomnia cookies",
          "jamba","smoothie king","tropical smoothie","kung fu tea","gong cha","checkers","rallys","cookout",
          "freddys","steak n shake","smashburger","portillos","wawa","sheetz","bucees","7 eleven","krystal",
          "noodles and company","potbelly","schlotzskys","which wich","mcalisters","first watch","bob evans",
          "dave and busters","topgolf","yard house","bjs","california pizza kitchen","cpk","maggianos","golden corral"
        ]
      },
      {
        id: "green-global-brands",
        shortTitle: "Clothing & Sneaker Brands",
        prompt: "Name a clothing, sneaker, streetwear, or luxury fashion brand",
        answers: [
          "nike","adidas","jordan","air jordan","puma","new balance","asics","reebok","under armour","vans",
          "converse","crocs","birkenstock","ugg","uggs","timberland","dr martens","doc martens","hoka","on",
          "on running","brooks","saucony","salomon","skechers","fila","champion","carhartt","dickies","levis",
          "wrangler","lee","gap","old navy","banana republic","j crew","abercrombie","hollister","american eagle",
          "aerie","urban outfitters","anthropologie","free people","zara","h&m","hm","uniqlo","mango","bershka",
          "primark","forever 21","shein","fashion nova","boohoo","asos","princess polly","brandy melville","aritzia",
          "lululemon","alo","alo yoga","vuori","gymshark","fabletics","athleta","patagonia","the north face",
          "north face","columbia","arcteryx","cotopaxi","ll bean","eddie bauer","supreme","stussy","bape","palace",
          "kith","off white","fear of god","essentials","corteiz","chrome hearts","gallery dept","amiri","rhude",
          "aime leon dore","sp5der","hellstar","ralph lauren","polo","tommy hilfiger","calvin klein","lacoste",
          "fred perry","brooks brothers","hugo boss","boss","armani","diesel","true religion","ed hardy",
          "juicy couture","victorias secret","skims","fenty","yeezy","gucci","louis vuitton","lv","chanel","dior",
          "prada","miu miu","balenciaga","saint laurent","ysl","bottega veneta","fendi","versace","burberry",
          "hermes","celine","loewe","givenchy","valentino","alexander mcqueen","rick owens","comme des garcons",
          "maison margiela","margiela","acne studios","jacquemus","coach","kate spade","michael kors","tory burch",
          "marc jacobs","vivienne westwood","moncler","canada goose","stone island","all saints","cos","reformation"
        ]
      },
      {
        id: "green-phobias",
        shortTitle: "Phobias (-phobia)",
        prompt: "Name a recognized phobia (ending in -phobia)",
        ruleType: "phobia_word",
        answers: [
          "arachnophobia","claustrophobia","acrophobia","agoraphobia","hydrophobia","aquaphobia","nyctophobia",
          "trypophobia","thalassophobia","coulrophobia","hemophobia","trypanophobia","aerophobia","aviophobia",
          "ophidiophobia","cynophobia","ailurophobia","entomophobia","mysophobia","germaphobia","germophobia",
          "emetophobia","glossophobia","social phobia","xenophobia","pyrophobia","astraphobia","brontophobia",
          "autophobia","monophobia","atychiphobia","thanatophobia","necrophobia","chronophobia","nomophobia",
          "megalophobia","submechanophobia","hippopotomonstrosesquippedaliophobia","anatidaephobia","photophobia",
          "phonophobia","misophonia","dentophobia","iatrophobia","nosophobia","hypochondria","belonephobia",
          "taphophobia","automatonophobia","pediophobia","barophobia","bathophobia","bibliophobia","botanophobia",
          "cacophobia","catoptrophobia","cibophobia","decidophobia","dystychiphobia","eisoptrophobia","ergophobia",
          "gamophobia","gynophobia","androphobia","haphephobia","heliophobia","ichthyophobia","kinemortophobia",
          "katsaridaphobia","ligyrophobia","melissophobia","musophobia","murophobia","neophobia","noctiphobia",
          "obesophobia","octophobia","ommetaphobia","ornithophobia","osmophobia","panophobia","papaphobia",
          "phasmophobia","philophobia","pogonophobia","pteromerhanophobia","ranidaphobia","scolionophobia",
          "scopophobia","selachophobia","siderodromophobia","somniphobia","spectrophobia","spheksophobia",
          "tachophobia","technophobia","telephonophobia","teratophobia","tetraphobia","tokophobia","tomophobia",
          "tonitrophobia","triskaidekaphobia","urophobia","vehophobia","verminophobia","vestiphobia","zoophobia"
        ]
      },
      {
        id: "green-liquid-gas-elements",
        shortTitle: "Gas or Liquid Elements",
        prompt: "Name a Periodic Table element that is a GAS or LIQUID at room temperature",
        canonicalGroups: [
          ["hydrogen", "h"],
          ["helium", "he"],
          ["nitrogen", "n"],
          ["oxygen", "o"],
          ["fluorine", "f"],
          ["neon", "ne"],
          ["chlorine", "cl"],
          ["argon", "ar"],
          ["krypton", "kr"],
          ["xenon", "xe"],
          ["radon", "rn"],
          ["mercury", "hg"],
          ["bromine", "br"]
        ],
        answers: [
          "hydrogen","h","helium","he","nitrogen","n","oxygen","o","fluorine","f","neon","ne","chlorine","cl",
          "argon","ar","krypton","kr","xenon","xe","radon","rn","mercury","hg","bromine","br","oganesson","og"
        ]
      }
    ]
  },
  {
    id: "yellow",
    colorName: "YELLOW WIRE",
    categoryName: "History, Myth & Screen",
    hex: "#ffca18",
    darkHex: "#695104",
    prompts: [
      {
        id: "yellow-mythology",
        shortTitle: "Mythology Figures",
        prompt: "Name a god, goddess, or hero from Greek, Roman, Norse, or Egyptian mythology",
        answers: [
          "zeus","hera","poseidon","demeter","athena","apollo","artemis","ares","aphrodite","hephaestus","hermes",
          "hestia","dionysus","hades","persephone","hecate","eros","pan","nike","iris","nemesis","morpheus","hypnos",
          "thanatos","nyx","erebus","gaia","uranus","cronus","kronos","rhea","atlas","prometheus","helios","selene",
          "achilles","heracles","hercules","perseus","theseus","odysseus","ulysses","jason","orpheus","medusa",
          "minotaur","pegasus","cerberus","chimera","hydra","cyclops","siren","sphinx","icarus","daedalus","midas",
          "pandora","narcissus","adonis","psyche","hector","helen","agamemnon","circe","calypso","charon","kraken",
          "jupiter","juno","neptune","ceres","minerva","mars","venus","vulcan","mercury","vesta","bacchus","pluto",
          "cupid","saturn","janus","diana","romulus","remus","odin","thor","loki","freya","freyja","freyr","frigg",
          "baldur","balder","tyr","heimdall","hel","hela","njord","skadi","idunn","fenrir","jormungandr","valkyrie",
          "ymir","surtr","sleipnir","ra","amun","osiris","isis","horus","seth","set","anubis","thoth","bastet",
          "bast","sekhmet","hathor","ptah","sobek","nut","geb","maat","apophis"
        ]
      },
      {
        id: "yellow-us-presidents",
        shortTitle: "U.S. Presidents",
        prompt: "Name a U.S. President (last name or full name)",
        answers: [
          "washington","george washington","adams","john adams","john quincy adams","jefferson","thomas jefferson",
          "madison","james madison","monroe","james monroe","jackson","andrew jackson","van buren","martin van buren",
          "harrison","william henry harrison","benjamin harrison","tyler","john tyler","polk","james polk","taylor",
          "zachary taylor","fillmore","millard fillmore","pierce","franklin pierce","buchanan","james buchanan",
          "lincoln","abraham lincoln","johnson","andrew johnson","lyndon johnson","lbj","grant","ulysses grant",
          "hayes","rutherford hayes","garfield","james garfield","arthur","chester arthur","cleveland","grover cleveland",
          "mckinley","william mckinley","roosevelt","theodore roosevelt","teddy roosevelt","franklin roosevelt","fdr",
          "taft","william taft","wilson","woodrow wilson","harding","warren harding","coolidge","calvin coolidge",
          "hoover","herbert hoover","truman","harry truman","eisenhower","dwight eisenhower","kennedy","jfk",
          "john f kennedy","nixon","richard nixon","ford","gerald ford","carter","jimmy carter","reagan","ronald reagan",
          "bush","george bush","george w bush","george hw bush","clinton","bill clinton","obama","barack obama",
          "trump","donald trump","biden","joe biden"
        ]
      },
      {
        id: "yellow-2020s-tv-shows",
        shortTitle: "2020s Hit TV Shows",
        prompt: "Name a hit TV, streaming, or anime series from the 2020s",
        answers: [
          "severance","squid game","the white lotus","white lotus","the last of us","last of us","the bear","bear",
          "wednesday","stranger things","euphoria","house of the dragon","bridgerton","the boys","invincible",
          "fallout","shogun","arcane","yellowjackets","ted lasso","shrinking","silo","slow horses","the pitt","pitt",
          "adolescence","baby reindeer","ripley","beef","abbott elementary","only murders in the building","only murders",
          "succession","barry","better call saul","ozark","andor","the mandalorian","mandalorian","ahsoka","loki",
          "wandavision","agatha all along","daredevil","the penguin","penguin","peacemaker","gen v","reacher",
          "yellowstone","1883","1923","landman","tulsa king","the diplomat","the night agent","emily in paris",
          "ginny and georgia","outer banks","cobra kai","one piece","you","dahmer","the crown","the queens gambit",
          "queens gambit","cyberpunk edgerunners","blue eye samurai","hazbin hotel","helluva boss","digital circus",
          "smiling friends","xmen 97","the studio","paradise","ghosts","hacks","righteous gemstones","true detective",
          "fargo","black mirror","3 body problem","dark","money heist","lupin","alice in borderland","all of us are dead",
          "love is blind","love island","the traitors","traitors","survivor","big brother","vanderpump rules",
          "mormon wives","beast games","jujutsu kaisen","jjk","demon slayer","chainsaw man","dandadan","solo leveling",
          "frieren","spy x family","oshi no ko","blue lock","kaiju no 8","sakamoto days","attack on titan",
          "vinland saga","mob psycho","one punch man","my hero academia","apothecary diaries","dungeon meshi",
          "heartstopper","normal people","nobody wants this","tell me lies","the summer i turned pretty","tsitp",
          "never have i ever","sex education","from","what we do in the shadows","atlanta","rick and morty","south park"
        ]
      },
      {
        id: "yellow-2020s-movies",
        shortTitle: "2020s Hit Movies",
        prompt: "Name a popular movie released in the 2020s (2020–2026)",
        answers: [
          "barbie","oppenheimer","dune","dune part two","dune 2","wicked","wicked for good","sinners","anora",
          "the substance","substance","challengers","saltburn","poor things","past lives","everything everywhere all at once",
          "everything everywhere","top gun maverick","top gun","avatar the way of water","avatar 2","inside out 2",
          "deadpool and wolverine","deadpool 3","spider man no way home","no way home","across the spider verse",
          "spider verse","the batman","batman","superman","fantastic four","thunderbolts","wakanda forever",
          "guardians of the galaxy 3","super mario bros","mario movie","minecraft","a minecraft movie","fnaf",
          "five nights at freddys","sonic 2","sonic 3","moana 2","zootopia 2","encanto","turning red","luca","soul",
          "elemental","the wild robot","wild robot","puss in boots","the last wish","kung fu panda 4","despicable me 4",
          "minions","flow","the boy and the heron","suzume","godzilla minus one","godzilla x kong","jurassic world",
          "mission impossible","john wick 4","john wick","the fall guy","furiosa","gladiator 2","napoleon",
          "killers of the flower moon","the holdovers","anatomy of a fall","the brutalist","conclave","a complete unknown",
          "emilia perez","marty supreme","f1","28 years later","weapons","nosferatu","longlegs","heretic","talk to me",
          "smile","smile 2","m3gan","megan","scream 6","terrifier 3","alien romulus","a quiet place","nope","barbarian",
          "pearl","x","maxxxine","bodies bodies bodies","companion","knives out","glass onion","bullet train",
          "anyone but you","it ends with us","twisters","beetlejuice 2","wonka","the hunger games","mean girls",
          "lilo and stitch","how to train your dragon","mufasa","civil war","the iron claw","the menu","tar",
          "the banshees of inisherin","aftersun","babylon","elvis","rrr","tenet","no time to die","shang chi",
          "transformers one","bad boys","ghostbusters","a real pain","sing sing","kpop demon hunters","the odyssey"
        ]
      },
      {
        id: "yellow-oscar-best-picture",
        shortTitle: "Best Picture Winners",
        prompt: "Name a movie that won the Academy Award (Oscar) for Best Picture",
        answers: [
          "wings","broadway melody","all quiet on the western front","cimarron","grand hotel","cavalcade",
          "it happened one night","mutiny on the bounty","the great ziegfeld","life of emile zola","gone with the wind",
          "rebecca","how green was my valley","mrs miniver","casablanca","going my way","the lost weekend",
          "best years of our lives","gentlemans agreement","hamlet","all the kings men","all about eve",
          "an american in paris","greatest show on earth","from here to eternity","on the waterfront","marty",
          "around the world in 80 days","bridge on the river kwai","gigi","ben hur","the apartment","west side story",
          "lawrence of arabia","tom jones","my fair lady","the sound of music","sound of music","a man for all seasons",
          "in the heat of the night","oliver","midnight cowboy","patton","the french connection","the godfather",
          "godfather","the sting","godfather 2","the godfather part ii","one flew over the cuckoos nest","rocky",
          "annie hall","the deer hunter","kramer vs kramer","ordinary people","chariots of fire","gandhi",
          "terms of endearment","amadeus","out of africa","platoon","the last emperor","rain man","driving miss daisy",
          "dances with wolves","the silence of the lambs","silence of the lambs","unforgiven","schindlers list",
          "forrest gump","braveheart","the english patient","titanic","shakespeare in love","american beauty",
          "gladiator","a beautiful mind","chicago","lord of the rings","return of the king","million dollar baby",
          "crash","the departed","departed","no country for old men","slumdog millionaire","the hurt locker",
          "hurt locker","the kings speech","kings speech","the artist","argo","12 years a slave","birdman",
          "spotlight","moonlight","the shape of water","shape of water","green book","parasite","nomadland","coda",
          "everything everywhere all at once","everything everywhere","oppenheimer","anora","one battle after another"
        ]
      },
      {
        id: "yellow-world-wonders",
        shortTitle: "Ancient Ruins & Landmarks",
        prompt: "Name a World Wonder, famous ancient ruin, or iconic historical monument",
        answers: [
          "great pyramid","pyramids","pyramids of giza","giza","sphinx","great sphinx","colosseum","roman colosseum",
          "parthenon","acropolis","machu picchu","petra","taj mahal","great wall","great wall of china","chichen itza",
          "christ the redeemer","stonehenge","angkor wat","alhambra","hagia sophia","pompeii","easter island","moai",
          "hanging gardens","colossus of rhodes","lighthouse of alexandria","temple of artemis","statue of zeus",
          "mausoleum at halicarnassus","terracotta army","forbidden city","eiffel tower","statue of liberty",
          "big ben","leaning tower of pisa","pisa","sagrada familia","notre dame","versailles","palace of versailles",
          "neuschwanstein","mount rushmore","golden gate bridge","sydney opera house","burj khalifa","empire state building",
          "kremlin","red square","brandenburg gate","arc de triomphe","pantheon","trevi fountain","sistine chapel",
          "st peters basilica","tikal","teotihuacan","nazca lines","mesa verde","cahokia","borobudur","bagan",
          "persepolis","luxor","karnak","abu simbel","valley of the kings","timbuktu","great zimbabwe","lalibela"
        ]
      }
    ]
  },
  {
    id: "purple",
    colorName: "PURPLE WIRE",
    categoryName: "Movies & Gaming",
    hex: "#b242ff",
    darkHex: "#49156b",
    prompts: [
      {
        id: "purple-animated-movies",
        shortTitle: "Animated Movies",
        prompt: "Name an animated movie (Disney, Pixar, DreamWorks, Illumination, Sony, or Ghibli)",
        answers: [
          "toy story","toy story 2","toy story 3","toy story 4","a bugs life","bugs life","monsters inc",
          "monsters university","finding nemo","nemo","finding dory","the incredibles","incredibles","cars","cars 2",
          "ratatouille","wall e","walle","up","brave","inside out","inside out 2","coco","onward","soul","luca",
          "turning red","lightyear","elemental","snow white","pinocchio","fantasia","dumbo","bambi","cinderella",
          "alice in wonderland","peter pan","lady and the tramp","sleeping beauty","101 dalmatians","the jungle book",
          "jungle book","the aristocats","robin hood","the little mermaid","little mermaid","beauty and the beast",
          "aladdin","the lion king","lion king","pocahontas","hunchback of notre dame","hercules","mulan","tarzan",
          "emperors new groove","atlantis","lilo and stitch","treasure planet","brother bear","chicken little",
          "meet the robinsons","bolt","princess and the frog","tangled","wreck it ralph","frozen","frozen 2",
          "big hero 6","zootopia","moana","moana 2","raya","encanto","wish","goofy movie","nightmare before christmas",
          "corpse bride","shrek","shrek 2","shrek 3","prince of egypt","el dorado","chicken run","spirit","shark tale",
          "madagascar","over the hedge","bee movie","kung fu panda","how to train your dragon","megamind",
          "puss in boots","rise of the guardians","the croods","croods","turbo","trolls","boss baby","the bad guys",
          "the wild robot","wallace and gromit","despicable me","minions","the lorax","lorax","secret life of pets",
          "sing","the grinch","grinch","super mario bros","mario movie","into the spider verse","across the spider verse",
          "spider verse","cloudy with a chance of meatballs","hotel transylvania","open season","surfs up","angry birds",
          "mitchells vs the machines","kpop demon hunters","spirited away","my neighbor totoro","totoro",
          "princess mononoke","howls moving castle","ponyo","kikis delivery service","boy and the heron",
          "grave of the fireflies","castle in the sky","nausicaa","porco rosso","your name","suzume","akira",
          "ice age","rio","ferdinand","robots","anastasia","iron giant","space jam","lego movie","happy feet",
          "coraline","paranorman","kubo","fantastic mr fox","flow","land before time","spongebob movie","simpsons movie",
          "rango","polar express","monster house","tintin","demon slayer"
        ]
      },
      {
        id: "purple-villains",
        shortTitle: "Movie & Game Villains",
        prompt: "Name a Movie, TV, or Video Game Villain",
        answers: [
          "darth vader","vader","palpatine","emperor palpatine","sidious","kylo ren","darth maul","maul","dooku",
          "grievous","jabba","boba fett","tarkin","thrawn","joker","the joker","lex luthor","luthor","bane",
          "harley quinn","penguin","riddler","two face","scarecrow","ras al ghul","catwoman","poison ivy","mr freeze",
          "darkseid","zod","deathstroke","cheetah","black manta","sinestro","reverse flash","brainiac","doomsday",
          "thanos","loki","ultron","magneto","green goblin","goblin","doc ock","doctor octopus","venom","carnage",
          "kingpin","wilson fisk","red skull","hela","killmonger","kang","doctor doom","dr doom","doom","galactus",
          "mystique","apocalypse","juggernaut","sabretooth","mysterio","vulture","electro","sandman","lizard","kraven",
          "voldemort","lord voldemort","tom riddle","bellatrix","malfoy","draco malfoy","umbridge","grindelwald",
          "sauron","saruman","gollum","smaug","balrog","scar","maleficent","ursula","jafar","gaston","cruella",
          "hades","captain hook","hook","shere khan","yzma","mother gothel","syndrome","lotso","hopper","randall",
          "hans","frollo","dr facilier","shan yu","queen of hearts","chernabog","king candy","tamatoa","zurg",
          "oogie boogie","tai lung","lord shen","kai","lord farquaad","farquaad","fairy godmother","rumpelstiltskin",
          "jack horner","vector","hannibal","hannibal lecter","norman bates","leatherface","michael myers","jason",
          "jason voorhees","freddy","freddy krueger","chucky","pennywise","ghostface","jigsaw","pinhead","candyman",
          "annabelle","m3gan","megan","art the clown","predator","xenomorph","alien","terminator","skynet","hal 9000",
          "agent smith","immortan joe","hans gruber","anton chigurh","hans landa","commodus","patrick bateman",
          "miranda priestly","regina george","biff","dr evil","goldfinger","blofeld","ivan drago","wicked witch",
          "miss trunchbull","count olaf","president snow","davy jones","barbossa","blackbeard","dracula","godzilla",
          "ghidorah","megatron","starscream","shredder","krang","skeletor","bowser","king boo","wario","waluigi",
          "king k rool","ganondorf","ganon","eggman","dr eggman","robotnik","ridley","mother brain","king dedede",
          "giovanni","sephiroth","kefka","wesker","nemesis","dimitrescu","pyramid head","glados","wheatley","vaas",
          "handsome jack","shao kahn","shang tsung","akuma","m bison","kazuya","heihachi","dr wily","springtrap",
          "william afton","flowey","king dice","homelander","omni man","vecna","demogorgon","mind flayer","gus fring",
          "walter white","heisenberg","lalo","cersei","joffrey","ramsay","tywin","littlefinger","night king","negan",
          "moriarty","ozai","fire lord ozai","azula","amon","zaheer","bill cipher","aku","mojo jojo","plankton",
          "mr burns","sideshow bob","cartman","slade","vilgax","doofenshmirtz","lich","ice king","shigaraki",
          "all for one","muzan","sukuna","mahito","frieza","cell","majin buu","madara","obito","pain","orochimaru",
          "blackbeard","doflamingo","kaido","big mom","aizen","dio","light yagami","kira","meruem","hisoka","griffith","makima"
        ]
      },
      {
        id: "purple-popular-games",
        shortTitle: "Popular Video Games",
        prompt: "Name a popular video game (modern or classic)",
        answers: [
          "minecraft","fortnite","roblox","valorant","league of legends","lol","counter strike","cs2","csgo",
          "apex legends","apex","overwatch","overwatch 2","marvel rivals","call of duty","cod","warzone","black ops",
          "gta","gta 5","gta v","gta 6","grand theft auto","red dead redemption","red dead","rdr2","elden ring",
          "dark souls","bloodborne","sekiro","baldurs gate 3","bg3","cyberpunk 2077","cyberpunk","witcher 3",
          "skyrim","oblivion","starfield","fallout","fallout 4","fallout new vegas","doom","halo","gears of war",
          "forza","zelda","breath of the wild","botw","tears of the kingdom","totk","mario kart","super mario",
          "mario odyssey","mario wonder","mario party","smash bros","super smash bros","splatoon","animal crossing",
          "pokemon","metroid","kirby","pikmin","fire emblem","xenoblade","donkey kong","luigis mansion","wii sports",
          "god of war","the last of us","last of us","spider man","ghost of tsushima","ghost of yotei","horizon",
          "uncharted","astro bot","ratchet and clank","death stranding","helldivers","helldivers 2","gran turismo",
          "genshin impact","genshin","honkai star rail","zenless zone zero","palworld","lethal company","repo",
          "content warning","among us","phasmophobia","dead by daylight","dbd","outlast","resident evil","silent hill",
          "alan wake","five nights at freddys","fnaf","poppy playtime","dress to impress","balatro","vampire survivors",
          "hades","hades 2","hollow knight","silksong","celeste","stardew valley","terraria","undertale","deltarune",
          "cuphead","omori","disco elysium","outer wilds","subnautica","factorio","rimworld","satisfactory","valheim",
          "rust","ark","dayz","escape from tarkov","tarkov","rainbow six siege","r6","siege","pubg","destiny",
          "destiny 2","warframe","world of warcraft","wow","final fantasy","ff7","ff14","persona","persona 5",
          "yakuza","monster hunter","street fighter","tekken","mortal kombat","guilty gear","dragon ball",
          "black myth wukong","wukong","expedition 33","split fiction","it takes two","blue prince","schedule 1",
          "brawl stars","clash royale","clash of clans","candy crush","subway surfers","temple run","geometry dash",
          "angry birds","plants vs zombies","pvz","bloons","pokemon go","monopoly go","wordle","connections",
          "krillion","kabloom","tetris","pac man","pacman","sonic","rocket league","fifa","ea fc","nba 2k","madden",
          "college football","mlb the show","sims","the sims","civilization","cities skylines","age of empires",
          "starcraft","diablo","path of exile","dota","dota 2","team fortress 2","tf2","half life","portal","portal 2",
          "left 4 dead","garrys mod","gmod","bioshock","dishonored","borderlands","mass effect","dragon age",
          "assassins creed","far cry","metal gear solid","devil may cry","bayonetta","tomb raider","hitman",
          "hogwarts legacy","sea of thieves","no mans sky","osu","beat saber","guitar hero","fall guys"
        ]
      },
      {
        id: "purple-minecraft",
        shortTitle: "Minecraft Mobs & Items",
        prompt: "Name a Minecraft mob, boss, block, ore, or item",
        answers: [
          "creeper","zombie","skeleton","spider","cave spider","enderman","witch","slime","magma cube","blaze",
          "ghast","wither skeleton","piglin","hoglin","strider","warden","breeze","creaking","drowned","husk",
          "stray","phantom","pillager","vindicator","evoker","ravager","vex","guardian","shulker","silverfish",
          "ender dragon","wither","cow","pig","sheep","chicken","horse","donkey","mule","llama","wolf","cat",
          "ocelot","fox","bee","axolotl","frog","tadpole","allay","sniffer","armadillo","camel","goat","panda",
          "polar bear","turtle","dolphin","squid","cod","salmon","pufferfish","parrot","bat","rabbit","villager",
          "iron golem","snow golem","mooshroom","diamond","iron","gold","coal","emerald","redstone","lapis",
          "copper","quartz","netherite","ancient debris","amethyst","obsidian","bedrock","dirt","grass","stone",
          "cobblestone","deepslate","sand","gravel","clay","wood","oak","spruce","birch","jungle","acacia",
          "dark oak","mangrove","cherry","bamboo","planks","log","leaves","glass","wool","concrete","terracotta",
          "brick","bricks","netherrack","soul sand","basalt","blackstone","glowstone","end stone","prismarine",
          "sponge","ice","snow","tnt","chest","ender chest","shulker box","crafting table","furnace","anvil",
          "enchanting table","brewing stand","beacon","conduit","bell","campfire","lantern","torch","bed","door",
          "fence","ladder","stairs","piston","observer","hopper","dropper","dispenser","lever","button","repeater",
          "comparator","minecart","rail","boat","bookshelf","sword","pickaxe","axe","shovel","hoe","bow","crossbow",
          "arrow","trident","mace","shield","elytra","totem","helmet","chestplate","leggings","boots","armor",
          "apple","golden apple","bread","steak","porkchop","cake","cookie","carrot","potato","melon","pumpkin",
          "bucket","water bucket","lava bucket","flint and steel","shears","fishing rod","compass","clock","map",
          "spyglass","lead","name tag","saddle","ender pearl","eye of ender","blaze rod","gunpowder","bone",
          "bone meal","string","feather","leather","egg","milk","sugar","wheat","seeds","stick","paper","book",
          "potion","firework","nether star","dragon egg"
        ]
      },
      {
        id: "purple-gen1-pokemon",
        shortTitle: "Original 151 Pokemon",
        prompt: "Name any Pokémon from Generation 1 (the Original 151)",
        answers: [
          "bulbasaur","ivysaur","venusaur","charmander","charmeleon","charizard","squirtle","wartortle","blastoise",
          "caterpie","metapod","butterfree","weedle","kakuna","beedrill","pidgey","pidgeotto","pidgeot","rattata",
          "raticate","spearow","fearow","ekans","arbok","pikachu","raichu","sandshrew","sandslash","nidoran",
          "nidorina","nidoqueen","nidorino","nidoking","clefairy","clefable","vulpix","ninetales","jigglypuff",
          "wigglytuff","zubat","golbat","oddish","gloom","vileplume","paras","parasect","venonat","venomoth",
          "diglett","dugtrio","meowth","persian","psyduck","golduck","mankey","primeape","growlithe","arcanine",
          "poliwag","poliwhirl","poliwrath","abra","kadabra","alakazam","machop","machoke","machamp","bellsprout",
          "weepinbell","victreebel","tentacool","tentacruel","geodude","graveler","golem","ponyta","rapidash",
          "slowpoke","slowbro","magnemite","magneton","farfetchd","doduo","dodrio","seel","dewgong","grimer","muk",
          "shellder","cloyster","gastly","haunter","gengar","onix","drowzee","hypno","krabby","kingler","voltorb",
          "electrode","exeggcute","exeggutor","cubone","marowak","hitmonlee","hitmonchan","lickitung","koffing",
          "weezing","rhyhorn","rhydon","chansey","tangela","kangaskhan","horsea","seadra","goldeen","seaking",
          "staryu","starmie","mr mime","scyther","jynx","electabuzz","magmar","pinsir","tauros","magikarp",
          "gyarados","lapras","ditto","eevee","vaporeon","jolteon","flareon","porygon","omanyte","omastar",
          "kabuto","kabutops","aerodactyl","snorlax","articuno","zapdos","moltres","dratini","dragonair",
          "dragonite","mewtwo","mew"
        ]
      },
      {
        id: "purple-a24-ghibli",
        shortTitle: "A24 & Studio Ghibli Films",
        prompt: "Name a Studio Ghibli film OR an A24 movie",
        answers: [
          "spirited away","my neighbor totoro","totoro","princess mononoke","mononoke","howls moving castle",
          "ponyo","kikis delivery service","kiki","the boy and the heron","boy and the heron","grave of the fireflies",
          "castle in the sky","laputa","nausicaa","porco rosso","the wind rises","wind rises","whisper of the heart",
          "the cat returns","arrietty","from up on poppy hill","pom poko","only yesterday","tales from earthsea",
          "when marnie was there","tale of the princess kaguya","kaguya",
          "everything everywhere all at once","everything everywhere","moonlight","hereditary","midsommar",
          "lady bird","uncut gems","good time","ex machina","the lighthouse","lighthouse","the witch","vvitch",
          "past lives","aftersun","the whale","whale","talk to me","bring her back","civil war","warfare",
          "the iron claw","iron claw","pearl","x","maxxxine","bodies bodies bodies","beau is afraid","marcel the shell",
          "the florida project","florida project","eighth grade","minari","the green knight","green knight",
          "room","spring breakers","the lobster","lobster","killing of a sacred deer","saint maud","lamb","men",
          "close","the zone of interest","zone of interest","priscilla","dream scenario","love lies bleeding",
          "i saw the tv glow","heretic","we live in time","babygirl","queer","a different man","sing sing",
          "the brutalist","brutalist","marty supreme","materialists","friendship","eddiington","eddington"
        ]
      }
    ]
  },
  {
    id: "orange",
    colorName: "ORANGE WIRE",
    categoryName: "Sports & Games",
    hex: "#ff7a14",
    darkHex: "#6e3104",
    prompts: [
      {
        id: "orange-current-athletes",
        shortTitle: "Current Sports Stars",
        prompt: "Name a famous current athlete (NBA, NFL, MLB, Soccer, Tennis, F1, UFC, Olympics)",
        answers: [
          "lebron","lebron james","steph curry","stephen curry","curry","kevin durant","kd","giannis",
          "nikola jokic","jokic","luka doncic","luka","shai gilgeous alexander","sga","jayson tatum","tatum",
          "jaylen brown","anthony edwards","ant","victor wembanyama","wemby","joel embiid","embiid","anthony davis",
          "devin booker","kyrie irving","kyrie","ja morant","jimmy butler","kawhi leonard","james harden",
          "damian lillard","jalen brunson","donovan mitchell","tyrese haliburton","paolo banchero","chet holmgren",
          "cooper flagg","caitlin clark","angel reese","aja wilson","breanna stewart","sabrina ionescu","paige bueckers",
          "patrick mahomes","mahomes","josh allen","lamar jackson","joe burrow","jalen hurts","cj stroud",
          "jayden daniels","brock purdy","justin herbert","dak prescott","jordan love","jared goff","baker mayfield",
          "aaron rodgers","travis kelce","kelce","justin jefferson","jamarr chase","tyreek hill","ceedee lamb",
          "amon ra st brown","aj brown","christian mccaffrey","cmc","saquon barkley","saquon","derrick henry",
          "bijan robinson","jahmyr gibbs","george kittle","myles garrett","tj watt","micah parsons","nick bosa",
          "chris jones","sauce gardner","travis hunter","shohei ohtani","ohtani","aaron judge","judge","juan soto",
          "mookie betts","freddie freeman","bryce harper","bobby witt jr","elly de la cruz","ronald acuna","mike trout",
          "paul skenes","tarik skubal","francisco lindor","fernando tatis","messi","lionel messi","ronaldo",
          "cristiano ronaldo","mbappe","kylian mbappe","erling haaland","haaland","jude bellingham","bellingham",
          "vinicius jr","vini jr","lamine yamal","yamal","bukayo saka","saka","cole palmer","phil foden","rodri",
          "mohamed salah","salah","virgil van dijk","harry kane","kane","neymar","lewandowski","pedri","pulisic",
          "trinity rodman","carlos alcaraz","alcaraz","jannik sinner","sinner","novak djokovic","djokovic","nadal",
          "coco gauff","gauff","iga swiatek","sabalenka","naomi osaka","ben shelton","taylor fritz","max verstappen",
          "verstappen","lewis hamilton","hamilton","charles leclerc","leclerc","lando norris","norris","oscar piastri",
          "george russell","carlos sainz","fernando alonso","simone biles","biles","noah lyles","shacarri richardson",
          "katie ledecky","ledecky","leon marchand","mondo duplantis","sydney mclaughlin","suni lee","ilona maher",
          "connor mcdavid","mcdavid","auston matthews","nathan mackinnon","alex ovechkin","ovechkin","sidney crosby",
          "connor bedard","scottie scheffler","rory mcilroy","tiger woods","bryson dechambeau","jon jones",
          "islam makhachev","alex pereira","ilia topuria","sean omalley","israel adesanya","conor mcgregor",
          "max holloway","canelo","terence crawford","tyson fury","usyk"
        ]
      },
      {
        id: "orange-animal-teams",
        shortTitle: "Animal Sports Teams",
        prompt: "Name a pro or college sports team named after an animal or bird",
        answers: [
          "cardinals","falcons","ravens","orioles","bills","panthers","bears","bulls","cubs","bengals","broncos",
          "lions","tigers","colts","jaguars","dolphins","marlins","timberwolves","wolves","pelicans","eagles",
          "penguins","seahawks","kraken","rams","hornets","bucks","hawks","blackhawks","grizzlies","raptors",
          "blue jays","jays","mavericks","diamondbacks","dbacks","rays","sharks","ducks","bruins","coyotes",
          "red wings","predators","wild","mammoth","bulldogs","gators","huskies","cougars","wildcats","wolverines",
          "badgers","gophers","longhorns","razorbacks","gamecocks","terrapins","jayhawks","owls","foxes","swans",
          "magpies","bees","seagulls","mustangs","buffaloes","bison","beavers","horned frogs","frogs","bearcats",
          "bobcats","greyhounds","jackrabbits","leopards","lobos","lynx","ospreys","otters","peacocks","pythons",
          "rattlers","roadrunners","roosters","scorpions","seawolves","skyhawks","spiders","stags","stallions",
          "stingrays","toucans","vipers","warhawks","wasps","wombats","zebras"
        ]
      },
      {
        id: "orange-olympic-sports",
        shortTitle: "Olympic & World Sports",
        prompt: "Name an Olympic sport or major competitive sport",
        answers: [
          "soccer","football","basketball","baseball","softball","tennis","volleyball","beach volleyball","swimming",
          "diving","water polo","gymnastics","track","track and field","sprinting","marathon","running","cycling",
          "bmx","rowing","canoeing","kayaking","sailing","surfing","skateboarding","climbing","sport climbing",
          "fencing","archery","shooting","boxing","wrestling","judo","taekwondo","karate","weightlifting","golf",
          "rugby","hockey","ice hockey","field hockey","figure skating","speed skating","curling","skiing",
          "snowboarding","bobsled","luge","skeleton","biathlon","badminton","table tennis","ping pong","handball",
          "lacrosse","cricket","polo","equestrian","triathlon","decathlon","breaking","breakdancing","squash",
          "pickleball","bowling","darts","snooker","billiards","pool","mma","ufc","kickboxing","muay thai",
          "jiu jitsu","bjj","nascar","formula 1","f1","motocross","cheerleading","synchronized swimming"
        ]
      },
      {
        id: "orange-board-card-games",
        shortTitle: "Board & Card Games",
        prompt: "Name a board game, tabletop game, or card game",
        answers: [
          "chess","checkers","monopoly","scrabble","risk","clue","cluedo","catan","settlers of catan","ticket to ride",
          "pandemic","carcassonne","battleship","connect four","connect 4","jenga","sorry","trouble","life",
          "game of life","candy land","candyland","chutes and ladders","snakes and ladders","pictionary",
          "trivial pursuit","twister","yahtzee","boggle","stratego","backgammon","go","mahjong","dominoes","uno",
          "poker","texas holdem","blackjack","solitaire","hearts","spades","rummy","gin rummy","bridge","euchre",
          "cribbage","go fish","crazy eights","war","bs","slapjack","old maid","phase 10","skip bo","exploding kittens",
          "cards against humanity","apples to apples","codenames","wavelength","dixit","azul","wingspan","splendor",
          "dominion","7 wonders","betrayal","gloomhaven","root","terraforming mars","scythe","secret hitler",
          "werewolf","mafia","avalon","coup","love letter","sushi go","munchkin","scattergories","taboo","catch phrase",
          "telestrations","bananagrams","rummikub","sequence","mancala","othello","reversi","chinese checkers",
          "operation","mousetrap","hungry hungry hippos","guess who","perfection","mastermind","othello","blokus",
          "dungeons and dragons","dnd","magic the gathering","mtg","yugioh","pokemon tcg"
        ]
      },
      {
        id: "orange-chess-terms",
        shortTitle: "Chess Pieces, Openings & Terms",
        prompt: "Name a chess piece, chess opening, or official chess term",
        answers: [
          "king","queen","rook","castle","bishop","knight","horse","pawn","check","checkmate","mate","stalemate",
          "draw","resign","castling","en passant","promotion","fork","pin","skewer","discovered attack","double check",
          "sacrifice","gambit","queens gambit","kings gambit","sicilian","sicilian defense","french defense",
          "caro kann","ruy lopez","italian game","london","london system","english opening","scandinavian",
          "kings indian","nimzo indian","slav","grunfeld","alekhine","pirc","petroff","vienna","scotch","bongcloud",
          "scholars mate","fools mate","smothered mate","back rank mate","zugzwang","fianchetto","tempo","blunder",
          "brilliant","inaccuracy","mistake","elo","fide","grandmaster","gm","im","blitz","bullet","rapid",
          "classical","endgame","middlegame","opening","file","rank","diagonal","center","passed pawn","isolated pawn",
          "doubled pawns","battery","outpost","opposition","triangulation","perpetual check","threefold repetition",
          "fifty move rule","touch move","clock","flag","premove","magnus carlsen","hikaru","kasparov","fischer"
        ]
      },
      {
        id: "orange-world-cup-winners",
        shortTitle: "FIFA World Cup Winners",
        prompt: "Name a country that has won the Men's OR Women's FIFA World Cup",
        answers: [
          "brazil","germany","west germany","italy","argentina","france","uruguay","england","spain",
          "united states","usa","us","uswnt","america","norway","japan"
        ]
      }
    ]
  },
  {
    id: "white",
    colorName: "WHITE WIRE",
    categoryName: "Daily Wildcard",
    hex: "#f8fafc",
    darkHex: "#334155",
    isWildcard: true,
    prompts: [
      {
        id: "white-same-start-end",
        shortTitle: "Same First & Last Letter",
        prompt: "Type any 4+ letter English word that starts and ends with the SAME letter",
        ruleType: "same_start_end_4plus",
        answers: ["bomb", "area", "level", "window", "kick", "eagle", "tent", "test", "radar", "river", "toast", "trust"]
      },
      {
        id: "white-double-letters",
        shortTitle: "Double Letter Words",
        prompt: "Type any 5+ letter English word containing consecutive DOUBLE letters",
        ruleType: "double_letter_5plus",
        answers: ["apple", "balloon", "coffee", "green", "letter", "yellow", "puzzle", "button", "summer"]
      },
      {
        id: "white-vowel-bookends",
        shortTitle: "Vowel Start & End",
        prompt: "Type any 5+ letter English word that starts and ends with a VOWEL",
        ruleType: "vowel_start_end_5plus",
        answers: ["apple", "orange", "olive", "eagle", "ignore", "escape", "avenue", "awake", "above"]
      },
      {
        id: "white-tricky-us-states",
        shortTitle: "Two-Word / Loop States",
        prompt: "Name a U.S. State with a two-word name, OR one that starts and ends with the same letter",
        answers: [
          "new hampshire","nh","new jersey","nj","new mexico","nm","new york","ny","north carolina","nc",
          "north dakota","nd","rhode island","ri","south carolina","sc","south dakota","sd","west virginia","wv",
          "alabama","al","alaska","ak","arizona","az","ohio","oh"
        ]
      },
      {
        id: "white-no-letter-e",
        shortTitle: "5+ Letters With NO 'E'",
        prompt: "Type any 5+ letter English word that does NOT contain the letter 'E'",
        ruleType: "no_letter_e_5plus",
        answers: ["world", "music", "light", "watch", "plant", "brain", "ghost", "crown", "storm", "shark", "clock", "magic"]
      },
      {
        id: "white-palindromes",
        shortTitle: "Palindromes (3+ Letters)",
        prompt: "Type a palindrome (3+ letters that reads the exact same forward and backward)",
        ruleType: "palindrome_3plus",
        answers: ["kayak", "radar", "level", "civic", "madam", "racecar", "noon", "refer", "rotor", "tenet", "stats", "pop", "mom", "dad"]
      }
    ]
  }
];

window.ExplodleRuleValidator = (function () {
  function looksLikeEnglishWord(cleanWord, minLen) {
    if (cleanWord.length < minLen) return false;
    if (!/[aeiouy]/.test(cleanWord)) return false;
    if (/(.)\1\1/.test(cleanWord)) return false;
    return true;
  }

  function checkRule(ruleType, normalizedInput, wire) {
    if (wire.validAnswers.has(normalizedInput)) return true;

    const cleanWord = normalizedInput.replace(/[^a-z]/g, "");
    if (!cleanWord) return false;

    if (ruleType === "same_start_end_4plus") {
      return looksLikeEnglishWord(cleanWord, 4) && cleanWord[0] === cleanWord[cleanWord.length - 1];
    }

    if (ruleType === "double_letter_5plus") {
      return looksLikeEnglishWord(cleanWord, 5) && /([a-z])\1/.test(cleanWord);
    }

    if (ruleType === "vowel_start_end_5plus") {
      const vowels = new Set(["a", "e", "i", "o", "u"]);
      return (
        looksLikeEnglishWord(cleanWord, 5) &&
        vowels.has(cleanWord[0]) &&
        vowels.has(cleanWord[cleanWord.length - 1])
      );
    }

    if (ruleType === "animal_4_letters") {
      return cleanWord.length === 4 && wire.validAnswers.has(cleanWord);
    }

    if (ruleType === "instrument_6plus") {
      return cleanWord.length >= 6 && wire.validAnswers.has(normalizedInput);
    }

    if (ruleType === "artist_starts_with_vowel") {
      const stripped = normalizedInput.startsWith("the ")
        ? normalizedInput.slice(4).trim()
        : normalizedInput;
      return /^[aeiou]/.test(stripped) && wire.validAnswers.has(stripped);
    }

    if (ruleType === "no_letter_e_5plus") {
      return looksLikeEnglishWord(cleanWord, 5) && !cleanWord.includes("e");
    }

    if (ruleType === "palindrome_3plus") {
      if (!looksLikeEnglishWord(cleanWord, 3)) return false;
      const reversed = cleanWord.split("").reverse().join("");
      return cleanWord === reversed;
    }

    if (ruleType === "phobia_word") {
      return cleanWord.endsWith("phobia") && cleanWord.length >= 9 && looksLikeEnglishWord(cleanWord, 9);
    }

    return false;
  }

  return { checkRule };
})();
