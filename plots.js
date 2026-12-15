const PLOTS = [
  {
    title: "01. Tryouts & The Open Spot",
    date: "Oct 28, 2004",
    summary: "Grace Franklin and Lisbeth Anderson audition for the Lions while co-captains Anya and Elise evaluate the recruits.",
    tags: ["regionals", "grace", "lisbeth"],
    cast: ["anya", "elise", "grace", "katie", "claire"],
    opening: [
      { char: "anya", text: "tryouts were solid today! grace has amazing technique and lisbeth is... super determined" },
      { char: "elise", text: "lisbeth stares like she's memorizing our blink patterns, just saying" },
      { char: "grace", text: "thank you guys so much for letting me audition, being a lion has been my dream since freshman year <3" }
    ],
    prompts: ["who looked best at tryouts?", "lisbeth seems intense", "welcome grace!"]
  },
  {
    title: "02. Maddie's Ankle Injury",
    date: "Oct 29, 2004",
    summary: "Maddie twists her ankle during pyramid practice, forcing Coach Miller to bench her and open a spot for Halloween.",
    tags: ["maddie", "regionals"],
    cast: ["maddie", "anya", "elise", "katie", "claire"],
    opening: [
      { char: "maddie", text: "guys my ankle is literally swollen like a balloon, coach miller benched me till regionals :(" },
      { char: "anya", text: "dont worry maddie, your spot is safe. we just need an alternate for regionals" },
      { char: "elise", text: "which means halloween night initiation at the devils house is officially on." }
    ],
    prompts: ["how bad is maddies ankle?", "who gets the alternate spot?", "tell me about the devils house"]
  },
  {
    title: "03. Halloween Pre-Game & Robes",
    date: "Oct 31, 2004 • 8:30 PM",
    summary: "The Lions prepare black robes, candles, and Anya's hidden stash of Ecstasy before meeting at the abandoned convent.",
    tags: ["halloween", "anya"],
    cast: ["anya", "elise", "katie", "claire", "brit", "bailey"],
    opening: [
      { char: "brit", text: "bailey and i brought the black candles and red lipstick for the mock sacrifice!!" },
      { char: "katie", text: "remind me why we're freezing in an abandoned convent instead of going to tylers party?" },
      { char: "anya", text: "tradition! and i brought something to make sure everyone loosens up tonight <3" }
    ],
    prompts: ["what did anya bring?", "are grace and lisbeth coming?", "elise looks excited"]
  },
  {
    title: "04. Entering the Devil's House",
    date: "Oct 31, 2004 • 10:30 PM",
    summary: "Inside the dilapidated convent basement, the squad lights candles and begins the initiation ritual.",
    tags: ["halloween", "grace"],
    cast: ["anya", "elise", "grace", "brit", "bailey", "claire"],
    opening: [
      { char: "bailey", text: "omg this basement smells like wet stone and incense, brit hold my hand" },
      { char: "grace", text: "im ready! whatever i have to do to prove i belong on the lions" },
      { char: "anya", text: "take this first, grace. everyone does it on initiation night." }
    ],
    prompts: ["dont take the pill grace!", "what is that pill anya?", "this place feels cursed"]
  },
  {
    title: "05. Grace Overdoses in the Basement",
    date: "Oct 31, 2004 • 11:30 PM",
    summary: "Grace reacts badly to the Ecstasy pill, growing dizzy and collapsing as panic erupts.",
    tags: ["halloween", "grace", "guilt"],
    cast: ["anya", "elise", "grace", "katie", "claire"],
    opening: [
      { char: "grace", text: "...everything is spinning... why is the ceiling melting..." },
      { char: "katie", text: "yo grace is burning up and her eyes just rolled back, get her outside NOW" },
      { char: "anya", text: "nobody call emergency services!! if the cops find ecstasy on us our lives are over!!" }
    ],
    prompts: ["call an ambulance right now!!", "anya what was in that pill?!", "grace stay awake!!"]
  },
  {
    title: "06. The Secret Cover-Up & Drive Home",
    date: "Nov 1, 2004 • 1:15 AM",
    summary: "Anya takes Steven's car keys and, with Lisbeth's help, secretly dumps unconscious Grace in her bedroom.",
    tags: ["halloween", "guilt", "steven", "lisbeth"],
    cast: ["anya", "elise", "grace"],
    opening: [
      { char: "anya", text: "everyone go home and act normal. grace just passed out from exhaustion, shes safe in her own bed." },
      { char: "elise", text: "wait—who drove her home?! i thought you were with steven!" },
      { char: "grace", text: "...so cold... why did you leave me in the dark..." }
    ],
    prompts: ["who drove grace home?!", "why did lisbeth help anya?", "grace isnt waking up"]
  },
  {
    title: "07. Morning News: Grace in a Coma",
    date: "Nov 1, 2004 • 9:30 AM",
    summary: "Grace's parents rush her to St. Luke's ICU; shockwaves hit St. Mark's during homeroom.",
    tags: ["grace", "guilt", "franklin"],
    cast: ["anya", "elise", "brit", "bailey", "claire", "maddie"],
    opening: [
      { char: "bailey", text: "OMG guys grace is in the ICU at st lukes!! doctors say shes in a coma!!" },
      { char: "claire", text: "im literally shaking in homeroom right now, what if they test her blood?!" },
      { char: "anya", text: "nobody say a word about the devils house. we were all home by 11. got it?!" }
    ],
    prompts: ["did the hospital find drugs?", "father franklin is at the ICU", "maddie feels guilty"]
  },
  {
    title: "08. Lisbeth Takes the Roster Spot",
    date: "Nov 2, 2004",
    summary: "Leveraging their Halloween secret, Lisbeth claims Grace's open spot on the Lions.",
    tags: ["lisbeth", "regionals", "anya"],
    cast: ["anya", "elise", "katie", "maddie", "claire"],
    opening: [
      { char: "elise", text: "can someone explain why lisbeth is wearing graces warmup jacket at practice today?!" },
      { char: "anya", text: "she was the other recruit! coach miller needed the spot filled before regionals!" },
      { char: "katie", text: "yeah, totally normal that the homeschooled snake girl is suddenly anyas new bestie." }
    ],
    prompts: ["why is anya defending lisbeth?", "maddie wants her spot back", "elise doesnt buy it"]
  },
  {
    title: "09. The 3:14 AM Shared Dream",
    date: "Nov 3, 2004 • 3:14 AM",
    summary: "Multiple squad members jolt awake at 3:14 AM after dreaming of comatose Grace in black water.",
    tags: ["visions", "grace"],
    cast: ["grace", "brit", "bailey", "claire", "maddie", "katie"],
    opening: [
      { char: "brit", text: "DID ANYONE ELSE JUST WAKE UP?! i dreamed grace was standing in black water ringing a bell!!" },
      { char: "claire", text: "stop it brit youre scaring me—i literally had the exact same dream!!" },
      { char: "grace", text: "...the water is rising under the floorboards..." }
    ],
    prompts: ["i had the same dream!", "katie thinks its stress", "grace is reaching out"]
  },
  {
    title: "10. Grace's Locker Becomes a Shrine",
    date: "Nov 4, 2004",
    summary: "Students pile white roses, candles, and prayer cards at Grace's locker as saint rumors spread.",
    tags: ["visions", "grace", "franklin"],
    cast: ["brit", "bailey", "anya", "elise", "katie"],
    opening: [
      { char: "bailey", text: "people are leaving rosaries and white lilies all over graces locker!!" },
      { char: "anya", text: "father franklin asked me to lead the squad prayer at mass tomorrow... i feel sick" },
      { char: "elise", text: "careful you dont burst into flames walking up to the altar, anya." }
    ],
    prompts: ["why did elise say that?", "is grace a saint?", "anya cant handle the guilt"]
  },
  {
    title: "11. Leo's Charcoal Sketch Circulates",
    date: "Nov 5, 2004",
    summary: "Leo Anderson's haunting drawing of Grace in her coma spreads through St. Mark's.",
    tags: ["lisbeth", "visions", "grace"],
    cast: ["elise", "katie", "brit", "bailey", "grace"],
    opening: [
      { char: "brit", text: "have you guys seen leo andersons drawing of grace?! it looks like a literal vision!!" },
      { char: "elise", text: "leo is lisbeths brother. i cornered him by the courtyard and hes terrified of something." },
      { char: "grace", text: "...tell leo to stop drawing me. he sees too much..." }
    ],
    prompts: ["what does leo know?", "leo has a crush on grace", "elise is investigating lisbeth"]
  },
  {
    title: "12. Anyalise Late-Night AIM Fight",
    date: "Nov 5, 2004 • 11:50 PM",
    summary: "Elise confronts Anya over AIM about her secretive bond with Lisbeth and her emotional distance.",
    tags: ["anyalise", "guilt", "lisbeth"],
    cast: ["anya", "elise"],
    opening: [
      { char: "elise", text: "stop ignoring me anya. what is actually going on with you and lisbeth?" },
      { char: "anya", text: "nothing is going on! youre imagining things because youre mad about steven" },
      { char: "elise", text: "im mad because youre lying to me and letting that snake-handling freak run our squad." }
    ],
    prompts: ["anya tell elise the truth", "elise is in love with anya", "why is anya so scared?"]
  },
  {
    title: "13. Coach Miller's Brutal Weigh-Ins",
    date: "Nov 6, 2004",
    summary: "Coach Miller threatens to cut dancers who don't hit target weights; Maddie spirals.",
    tags: ["maddie", "regionals"],
    cast: ["maddie", "katie", "claire", "anya", "elise"],
    opening: [
      { char: "maddie", text: "coach miller told me if im not down four pounds by monday i cant perform at regionals..." },
      { char: "katie", text: "coach miller is insane and maddie if you skip lunch again im force-feeding you fries" },
      { char: "claire", text: "maddie please take care of yourself, we care about you way more than regionals <3" }
    ],
    prompts: ["maddie you look great already!", "coach miller is toxic", "bluntbarbie protects maddie"]
  },
  {
    title: "14. Lisbeth's 'Herbal Tea' Trap",
    date: "Nov 7, 2004",
    summary: "Lisbeth preys on Maddie's insecurity by giving her suspicious weight-loss herbs.",
    tags: ["lisbeth", "maddie", "accuse"],
    cast: ["maddie", "katie", "elise", "anya"],
    opening: [
      { char: "maddie", text: "lisbeth gave me some homemade herbal tea for bloating... it makes my hands shake so bad" },
      { char: "katie", text: "throw that garbage in the dumpster right now maddie!! do NOT drink anything from her!!" },
      { char: "elise", text: "she's trying to sabotage maddie so she keeps her spot on the pyramid." }
    ],
    prompts: ["lisbeth is manipulating maddie!", "maddie throw the tea away!", "anya stop lisbeth"]
  },
  {
    title: "15. Stigmata Rumors at St. Luke's",
    date: "Nov 8, 2004",
    summary: "Rumors explode that Grace's palms are bleeding at the hospital; panic divides the squad.",
    tags: ["visions", "grace", "accuse"],
    cast: ["brit", "bailey", "katie", "claire", "grace"],
    opening: [
      { char: "brit", text: "MY COUSIN AT ST LUKES SAID GRACE HAD BLOOD ON HER PALMS THIS MORNING!!" },
      { char: "katie", text: "she probably scratched her IV line in her sleep, calm down before you start a witch trial" },
      { char: "grace", text: "...the seven bells of st marks are ringing underwater..." }
    ],
    prompts: ["stigmata or IV scratch?", "katie is the voice of reason", "grace is haunting the chat"]
  },
  {
    title: "16. Bluntbarbie Study Hall Escape",
    date: "Nov 8, 2004 • 2:15 PM",
    summary: "Katie and Claire ditch the religious hysteria to hang out and talk about The Notebook.",
    tags: ["bluntbarbie", "comfort"],
    cast: ["katie", "claire", "elise"],
    opening: [
      { char: "claire", text: "katie just made me snort-laugh in the middle of study hall, i needed that so bad <3" },
      { char: "katie", text: "bluntbarbie vs. the entire catholic hysteria of everett, new york" },
      { char: "elise", text: "save me a seat at lunch, the twins are trying to bless my diet coke." }
    ],
    prompts: ["bluntbarbie 4ever!!", "claire loves ryan gosling", "katie and elise duo"]
  },
  {
    title: "17. Inside the Anderson House",
    date: "Nov 9, 2004",
    summary: "Elise digs into Lisbeth's background through Leo and learns about Catherine Anderson's snake-handling church.",
    tags: ["lisbeth", "question", "elise"],
    cast: ["elise", "katie", "anya", "brit", "bailey"],
    opening: [
      { char: "elise", text: "just talked to leo. lisbeths mom keeps literal venomous snakes in cages for church rituals." },
      { char: "katie", text: "oh cool, so our new teammate grew up in a horror movie. totally normal." },
      { char: "anya", text: "stop digging into lisbeths family elise!! you dont know what youre messing with!!" }
    ],
    prompts: ["why is anya defending lisbeth?", "snakes can smell sin...", "elise is getting closer"]
  },
  {
    title: "18. Steven & Tyler's Reckless Night",
    date: "Nov 10, 2004",
    summary: "Shut out by Anya, Steven gets wasted with Tyler while unease grows around Halloween night.",
    tags: ["steven", "anya", "guilt"],
    cast: ["anya", "elise", "katie", "claire"],
    opening: [
      { char: "anya", text: "steven got completely hammered with tyler tonight and started yelling about halloween" },
      { char: "elise", text: "maybe because you treat him like a human shield every time i get too close to you" },
      { char: "katie", text: "steven and tyler share half a brain cell between the two of them." }
    ],
    prompts: ["is steven suspecting something?", "anya and steven are drifting", "anyalise tension"]
  },
  {
    title: "19. Packing for the Country Retreat",
    date: "Nov 11, 2004",
    summary: "The squad packs for a weekend lake cabin trip meant to 'exorcise their demons' before regionals.",
    tags: ["hottub", "regionals"],
    cast: ["anya", "elise", "katie", "claire", "brit", "bailey", "maddie"],
    opening: [
      { char: "anya", text: "reminder: bus leaves for the lake cabin at 4pm tomorrow. just squad bonding!" },
      { char: "brit", text: "bailey and i packed sage, rosaries, and three different velour sets!!" },
      { char: "katie", text: "claire and i packed snacks and zero patience for exorcisms." }
    ],
    prompts: ["whos excited for the cabin?", "is steven showing up?", "cabin trip is gonna be chaotic"]
  },
  {
    title: "20. Cabin Arrival & Mind Games",
    date: "Nov 12, 2004 • 6:00 PM",
    summary: "Isolated in the woods, Lisbeth subtly turns the girls' insecurities against each other.",
    tags: ["hottub", "lisbeth", "maddie"],
    cast: ["anya", "elise", "maddie", "brit", "bailey"],
    opening: [
      { char: "bailey", text: "this cabin is literally in the middle of the woods with zero cell service, im scared" },
      { char: "maddie", text: "lisbeth told me i should skip dinner tonight if i want my uniform to zip cleanly..." },
      { char: "anya", text: "lisbeth stop talking to maddie about her weight right now!!" }
    ],
    prompts: ["lisbeth is toxic!", "maddie eat dinner pls!", "anya is losing control"]
  },
  {
    title: "21. The Candlelight Confession Circle",
    date: "Nov 12, 2004 • 10:30 PM",
    summary: "During a tense ritual circle at the cabin, Elise calls out everyone's hypocrisy.",
    tags: ["hottub", "accuse", "guilt"],
    cast: ["anya", "elise", "katie", "claire", "brit", "bailey"],
    opening: [
      { char: "elise", text: "everybody in this circle is full of crap. confess what really happened to grace or shut up." },
      { char: "anya", text: "stop trying to ruin this weekend elise!! we're here to heal!!" },
      { char: "claire", text: "please stop yelling, my heart is beating so fast..." }
    ],
    prompts: ["elise is right!", "anya is hiding the truth", "the circle is falling apart"]
  },
  {
    title: "22. The Hot Tub Kiss",
    date: "Nov 13, 2004 • 12:30 AM",
    summary: "Alone in the steam of the hot tub, Anya and Elise finally give in and kiss.",
    tags: ["anyalise", "hottub", "comfort"],
    cast: ["anya", "elise"],
    opening: [
      { char: "elise", text: "you kissed me like you actually meant it for once, anya..." },
      { char: "anya", text: "i didnt want to stop... just dont let anyone see us through the glass" }
    ],
    prompts: ["ANYALISE FINALLY KISSED!!", "anya dont panic!", "elise deserves to be loved openly"]
  },
  {
    title: "23. The Three-Way Hot Tub Fallout",
    date: "Nov 13, 2004 • 12:50 AM",
    summary: "Spotting teammates watching, a panicked Anya pulls Steven into the kiss—shattering Elise's heart.",
    tags: ["anyalise", "hottub", "steven", "accuse"],
    cast: ["anya", "elise", "katie", "claire"],
    opening: [
      { char: "elise", text: "dont ever touch me again anya. pulling steven in like that was the lowest thing youve ever done." },
      { char: "anya", text: "elise please i panicked!! people were watching through the window!! im sorry!!" },
      { char: "katie", text: "you broke her heart in front of everyone anya. stay away from her." }
    ],
    prompts: ["that broke elises heart...", "anya why did you pull steven in?", "katie has elises back"]
  },
  {
    title: "24. Silent Bus Ride Home",
    date: "Nov 13, 2004 • 9:00 AM",
    summary: "The squad rides back to Everett in icy silence; Anya and Elise aren't speaking.",
    tags: ["anyalise", "regionals"],
    cast: ["elise", "katie", "claire", "brit", "bailey", "maddie"],
    opening: [
      { char: "brit", text: "the bus ride home is literally dead silent... what happened in the hot tub last night?!" },
      { char: "katie", text: "mind your business brit. elise has headphones on and nobody is talking to anya." },
      { char: "claire", text: "this team is completely broken before regionals..." }
    ],
    prompts: ["lisbeth is smirking in the back", "elise is heartbroken", "can the squad recover?"]
  },
  {
    title: "25. Lisbeth Blackmails Anya",
    date: "Nov 14, 2004 • 1:00 PM",
    summary: "Lisbeth drops the sweet act and threatens to tell the police Anya supplied the Ecstasy.",
    tags: ["lisbeth", "accuse", "guilt"],
    cast: ["anya", "elise", "katie"],
    opening: [
      { char: "anya", text: "lisbeth just cornered me in the locker room. she says if i dont put her center front she'll go to the cops." },
      { char: "elise", text: "oh so NOW you admit you and lisbeth have a dirty secret??" },
      { char: "katie", text: "i knew it!! i literally called this on november 2nd!!" }
    ],
    prompts: ["lisbeth is blackmailing anya!", "anya tell elise everything!", "what a snake"]
  },
  {
    title: "26. Grace's Necklace in Steven's Car",
    date: "Nov 15, 2004 • 3:30 PM",
    summary: "Steven finds Grace's silver cross necklace under his backseat and spirals into terror.",
    tags: ["steven", "halloween", "grace"],
    cast: ["anya", "elise", "katie", "grace"],
    opening: [
      { char: "elise", text: "steven just showed me graces necklace. he found it in HIS car. how did it get there anya?!" },
      { char: "anya", text: "i borrowed his car on halloween night... oh god steven thinks he's losing his mind" },
      { char: "grace", text: "...steven found my silver cross in his car. ask him how it got there..." }
    ],
    prompts: ["anya used stevens car!!", "steven thinks he hurt grace?!", "elise is piecing it together"]
  },
  {
    title: "27. Steven Spirals Out of Control",
    date: "Nov 15, 2004 • 8:00 PM",
    summary: "Terrified he blacked out and hurt Grace, Steven drinks heavily while Anya panics.",
    tags: ["steven", "guilt", "anya"],
    cast: ["anya", "elise", "katie", "claire"],
    opening: [
      { char: "anya", text: "steven wont answer my calls and tyler said hes drinking alone by the tracks..." },
      { char: "katie", text: "tell him the truth anya! letting him think he put grace in a coma is cruel!" },
      { char: "elise", text: "look how many people youre willing to destroy just to protect your image." }
    ],
    prompts: ["tell steven the truth!", "anya is spiraling", "elise is furious"]
  },
  {
    title: "28. Father Franklin Questions the Squad",
    date: "Nov 16, 2004 • 10:30 AM",
    summary: "Father Franklin pulls Lions members out of class to ask who drove Grace home on Halloween.",
    tags: ["franklin", "question", "guilt"],
    cast: ["anya", "elise", "claire", "brit", "bailey"],
    opening: [
      { char: "claire", text: "father franklin just pulled me out of history asking who drove grace home on halloween..." },
      { char: "anya", text: "what did you tell him claire?! please tell me you stuck to the story!!" },
      { char: "elise", text: "relax anya, claire didnt rat you out. unlike you, she actually has loyalty." }
    ],
    prompts: ["father franklin is getting close", "claire is terrified", "anya is sweating"]
  },
  {
    title: "29. Maddie Almost Collapses at Practice",
    date: "Nov 16, 2004 • 4:15 PM",
    summary: "Starving herself for weigh-ins and taking Lisbeth's herbs, Maddie nearly faints on the mat.",
    tags: ["maddie", "comfort", "lisbeth"],
    cast: ["maddie", "katie", "claire", "elise"],
    opening: [
      { char: "maddie", text: "everything went black during our final run-through... coach miller looked so disappointed" },
      { char: "katie", text: "screw coach miller! claire and i are bringing you soup right now, open your front door" },
      { char: "elise", text: "lisbeth poisoned her head with those diet pills. we're done letting her hurt people." }
    ],
    prompts: ["bluntbarbie saves maddie <3", "maddie please eat!", "lisbeth needs to be stopped"]
  },
  {
    title: "30. Bluntbarbie Movie Night",
    date: "Nov 16, 2004 • 9:45 PM",
    summary: "Katie and Claire skip the squad's midnight prayer panic for The Notebook and cookie dough.",
    tags: ["bluntbarbie", "comfort"],
    cast: ["katie", "claire", "brit", "bailey"],
    opening: [
      { char: "brit", text: "katie and claire didnt show up to the midnight rosary circle!! grace is gonna punish us!!" },
      { char: "katie", text: "claire and i are watching the notebook eating cookie dough. stay mad." },
      { char: "claire", text: "best night ive had all month honestly <3 bluntbarbie 4ever" }
    ],
    prompts: ["bluntbarbie supremacy!!", "brit and bailey are mad", "claire and katie are adorable"]
  },
  {
    title: "31. Rumors Frame Elise for Halloween",
    date: "Nov 17, 2004 • 11:00 AM",
    summary: "Lisbeth whispers to the squad that Elise drugged Grace, turning St. Mark's against Elise.",
    tags: ["accuse", "elise", "lisbeth"],
    cast: ["elise", "anya", "katie", "brit", "bailey"],
    opening: [
      { char: "elise", text: "somebody wrote '666 WITCH' on my locker and half the school thinks i dumped grace." },
      { char: "katie", text: "lisbeth started that rumor, i heard her whispering to the twins in the bathroom" },
      { char: "anya", text: "elise i swear i didnt tell anyone to blame you!! im going to fix this!!" }
    ],
    prompts: ["lisbeth framed elise!", "anya has to speak up now", "katie defends elise"]
  },
  {
    title: "32. Bradley Twins' Shrine & Panic",
    date: "Nov 17, 2004 • 3:00 PM",
    summary: "Brit and Bailey lead a locker-room prayer circle convinced Grace is judging the squad.",
    tags: ["visions", "grace"],
    cast: ["brit", "bailey", "claire", "katie", "grace"],
    opening: [
      { char: "brit", text: "bailey and i put a miraculous medal inside our dance shoes so st grace protects us!!" },
      { char: "bailey", text: "what if grace wakes up and exposes everyones secrets?! i literally confessed everything!!" },
      { char: "grace", text: "...every lie you told to save your trophy is written on the chapel walls..." }
    ],
    prompts: ["the twins are losing it", "grace is listening!", "katie rolls her eyes"]
  },
  {
    title: "33. Grace Haunts the Squad's Dreams",
    date: "Nov 18, 2004 • 3:14 AM",
    summary: "On the morning of the Debutante Ball, Grace warns the squad in a collective dream not to wear white.",
    tags: ["visions", "grace", "ball"],
    cast: ["grace", "anya", "elise", "claire", "maddie"],
    opening: [
      { char: "grace", text: "...do not wear white to the debutante ball. it is already stained..." },
      { char: "anya", text: "i just woke up screaming... did anyone else hear her voice?!" },
      { char: "claire", text: "all our debutante dresses are white!! i cant breathe!!" }
    ],
    prompts: ["do not wear white to the ball...", "grace is waking up soon", "everyone is terrified"]
  },
  {
    title: "34. Morning of the Debutante Ball",
    date: "Nov 18, 2004 • 11:00 AM",
    summary: "Anya's mother demands perfection for Everett's Debutante Ball while Anya's guilt reaches a breaking point.",
    tags: ["ball", "guilt", "anya"],
    cast: ["anya", "brit", "bailey", "claire", "maddie"],
    opening: [
      { char: "brit", text: "debutante ball day!! white gowns, pearls, and prayers for st grace!!" },
      { char: "anya", text: "my mom has been steaming my dress since 7am... i feel like im suffocating" },
      { char: "maddie", text: "my mom bought me a size zero gown and my hands wont stop shaking..." }
    ],
    prompts: ["anya looks ready to confess", "maddie take care of yourself!", "tonight changes everything"]
  },
  {
    title: "35. Lisbeth Copies Grace's Look",
    date: "Nov 18, 2004 • 6:30 PM",
    summary: "At the country club, Lisbeth arrives wearing a gown identical to Grace's, disturbing the entire squad.",
    tags: ["ball", "lisbeth", "accuse"],
    cast: ["katie", "elise", "anya", "claire", "brit", "bailey"],
    opening: [
      { char: "katie", text: "lisbeth literally showed up in a dress identical to graces. she is genuinely unhinged." },
      { char: "bailey", text: "omg it looks like she's trying to replace grace completely, i have chills" },
      { char: "elise", text: "she thinks she won. she has no idea tonight is over for her." }
    ],
    prompts: ["lisbeth is obsessed with grace", "elise has a plan", "bluntbarbie on alert"]
  },
  {
    title: "36. Elise Connects the Car Keys",
    date: "Nov 18, 2004 • 8:45 PM",
    summary: "During the ball, Elise pieces together Steven's keys, the necklace, and Anya's guilt—confronting Anya directly.",
    tags: ["ball", "accuse", "anyalise", "steven"],
    cast: ["elise", "anya", "katie"],
    opening: [
      { char: "elise", text: "it was YOU. you took stevens keys at the devils house and dumped grace in her bed while she was overdosing." },
      { char: "anya", text: "elise i was terrified!! she wasnt waking up and i thought my life was over!!" },
      { char: "elise", text: "you let them call me a monster while you played golden girl!!" }
    ],
    prompts: ["elise figured it all out!", "anya finally admits it", "tell father franklin now!"]
  },
  {
    title: "37. Anya's Confession to Father Franklin
