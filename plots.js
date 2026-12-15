const PLOTS = [
  {
    title: "01. Maddie's Ankle & Open Roster Spot",
    date: "Oct 29, 2004",
    summary: "Maddie twists her ankle before regionals, opening one coveted spot on the Lions for recruits Grace and Lisbeth.",
    cast: ["anya", "elise", "maddie", "katie", "claire"],
    opening: [
      { char: "maddie", text: "guys my ankle is literally swollen like a balloon, coach miller benched me till regionals :(" },
      { char: "anya", text: "dont worry maddie, your spot is safe. we just need an alternate—grace and lisbeth are trying out" },
      { char: "elise", text: "which means halloween night initiation at the devils house is officially on." }
    ],
    prompts: ["how bad is maddies ankle?", "who deserves the spot, grace or lisbeth?", "is the devils house safe?"]
  },
  {
    title: "02. Pre-Game Before the Devil's House",
    date: "Oct 31, 2004 • 8:30 PM",
    summary: "The squad preps robes, candles, and Ecstasy before heading to the abandoned convent on Halloween night.",
    cast: ["anya", "elise", "katie", "claire", "brit", "bailey"],
    opening: [
      { char: "brit", text: "bailey and i brought the black candles and red lipstick for the mock sacrifice!!" },
      { char: "katie", text: "remind me why we're freezing in an abandoned convent instead of going to tylers party?" },
      { char: "anya", text: "tradition! and i have something to make sure everyone loosens up tonight <3" }
    ],
    prompts: ["what did anya bring in her purse?", "are grace and lisbeth ready?", "elise seems excited tonight"]
  },
  {
    title: "03. The Mock Sacrifice Initiation",
    date: "Oct 31, 2004 • 11:15 PM",
    summary: "Inside the Devil's House basement, Grace takes Anya's laced Ecstasy pill during the ritual.",
    cast: ["anya", "elise", "grace", "katie", "brit", "bailey"],
    opening: [
      { char: "grace", text: "i took it... everything in the basement is starting to spin and glow..." },
      { char: "elise", text: "yo grace looks super pale, somebody get her some water right now" },
      { char: "anya", text: "she's fine, it just hits fast! give her two minutes to breathe!" }
    ],
    prompts: ["grace is collapsing!!", "what was in that pill anya?!", "call emergency services right now!!"]
  },
  {
    title: "04. Grace Slips Into a Coma",
    date: "Nov 1, 2004 • 1:10 AM",
    summary: "Grace stops responding after the party. Terrified of drug charges, Anya and Lisbeth secretly dump her in her bed.",
    cast: ["anya", "elise", "grace", "katie"],
    opening: [
      { char: "anya", text: "everyone go home and act normal. grace just passed out from exhaustion, shes safe in her own bed." },
      { char: "elise", text: "wait—who drove her home?? i thought you were with steven!" },
      { char: "grace", text: "...so cold... why is nobody turning on the light..." }
    ],
    prompts: ["who drove grace home?!", "why didnt anyone call emergency services?", "anya you sound terrified"]
  },
  {
    title: "05. St. Luke's ICU & First Rumors",
    date: "Nov 1, 2004 • 10:00 AM",
    summary: "Grace's parents find her unresponsive. At St. Mark's, panic spreads as Grace enters a coma.",
    cast: ["anya", "elise", "maddie", "brit", "bailey", "claire"],
    opening: [
      { char: "bailey", text: "OMG guys grace is in the ICU at st lukes!! doctors say shes in a coma!!" },
      { char: "claire", text: "im literally shaking in homeroom right now, what if they test her blood?!" },
      { char: "anya", text: "nobody say a word about the devils house. we were all home by 11. got it?!" }
    ],
    prompts: ["did the hospital find drugs?", "father franklin is at the hospital", "we cant lie to the police"]
  },
  {
    title: "06. Lisbeth Claims Grace's Spot",
    date: "Nov 2, 2004",
    summary: "Using their shared secret from Halloween night, Lisbeth steps seamlessly into Grace's spot on the Lions.",
    cast: ["anya", "elise", "katie", "maddie", "claire"],
    opening: [
      { char: "elise", text: "can someone explain why lisbeth is wearing graces warmup jacket at practice today?!" },
      { char: "anya", text: "she was the other recruit! coach miller needed the spot filled before regionals!" },
      { char: "katie", text: "yeah, totally normal that the homeschooled snake girl is suddenly anyas new bestie." }
    ],
    prompts: ["why is anya defending lisbeth?", "maddie how do you feel about lisbeth?", "elise is suspicious"]
  },
  {
    title: "07. Shared Prophetic Dreams Begin",
    date: "Nov 3, 2004 • 3:14 AM",
    summary: "Teammates wake up at the exact same hour after vivid dreams of Grace standing in water.",
    cast: ["grace", "brit", "bailey", "claire", "maddie", "katie"],
    opening: [
      { char: "brit", text: "DID ANYONE ELSE JUST WAKE UP?! i dreamed grace was standing in black water ringing a bell!!" },
      { char: "claire", text: "stop it brit youre scaring me—i literally had the exact same dream!!" },
      { char: "grace", text: "...the water is rising under the floorboards..." }
    ],
    prompts: ["i dreamed about grace too", "katie thinks its mass hysteria", "grace is trying to tell us something"]
  },
  {
    title: "08. Candlelight Vigil at St. Mark's",
    date: "Nov 4, 2004",
    summary: "Father Franklin leads a school-wide prayer vigil while rumors swirl that Grace is a living saint.",
    cast: ["anya", "elise", "brit", "bailey", "claire", "maddie"],
    opening: [
      { char: "bailey", text: "people are leaving rosaries and white lilies all over graces locker!!" },
      { char: "anya", text: "father franklin asked me to lead the squad prayer at mass tomorrow... i feel sick" },
      { char: "elise", text: "careful you dont burst into flames walking up to the altar, anya." }
    ],
    prompts: ["why did elise say that to anya?", "is grace a saint or possessed?", "father franklin is watching us"]
  },
  {
    title: "09. Leo's Sketchbook Circulates",
    date: "Nov 5, 2004",
    summary: "Leo Anderson's haunting charcoal drawing of comatose Grace circulates through the hallways.",
    cast: ["elise", "katie", "brit", "bailey", "maddie"],
    opening: [
      { char: "brit", text: "have you guys seen leo andersons drawing of grace?! it looks like a literal vision!!" },
      { char: "elise", text: "leo is lisbeths brother. i cornered him by the courtyard and hes hiding something huge." },
      { char: "katie", text: "leave the poor kid alone elise, he just has a massive crush on grace." }
    ],
    prompts: ["what did leo tell elise?", "why is lisbeths family so secretive?", "show me the drawing"]
  },
  {
    title: "10. Coach Miller's Weigh-In Pressure",
    date: "Nov 6, 2004",
    summary: "Coach Miller enforces brutal weigh-ins before regionals; Maddie spirals and accepts Lisbeth's 'herbal tea.'",
    cast: ["maddie", "katie", "claire", "anya", "elise"],
    opening: [
      { char: "maddie", text: "coach miller told me if im not down four pounds by monday i cant perform at regionals..." },
      { char: "katie", text: "coach miller is insane and maddie if you drink whatever weird tea lisbeth gave you im flushing it" },
      { char: "claire", text: "maddie please eat something with us after practice, we're worried about you <3" }
    ],
    prompts: ["maddie throw away lisbeths tea!", "coach miller is toxic", "anya why arent you stepping in?"]
  },
  {
    title: "11. Anyalise Late-Night Tension",
    date: "Nov 7, 2004 • 1:20 AM",
    summary: "Elise confronts Anya over AIM about her distance, Steven, and the secrets she's keeping with Lisbeth.",
    cast: ["anya", "elise", "katie"],
    opening: [
      { char: "elise", text: "youre online at 1am again. stop ignoring me anya, what is going on with you and lisbeth?" },
      { char: "anya", text: "nothing is going on! youre imagining things because youre mad about steven" },
      { char: "elise", text: "im mad because youre lying to me and letting that snake-handling freak run our squad." }
    ],
    prompts: ["anyalise needs to talk honestly", "anya is terrified of coming out", "elise knows youre hiding something"]
  },
  {
    title: "12. Stigmata & Possession Panic",
    date: "Nov 8, 2004",
    summary: "Rumors explode that Grace's hands are bleeding at St. Luke's; the squad splits between faith and skepticism.",
    cast: ["brit", "bailey", "katie", "claire", "grace"],
    opening: [
      { char: "brit", text: "MY COUSIN AT ST LUKES SAID GRACE HAD BLOOD ON HER PALMS THIS MORNING!!" },
      { char: "katie", text: "she probably scratched her IV line in her sleep, calm down before you start a witch trial" },
      { char: "grace", text: "...the seven bells of st marks are ringing underwater..." }
    ],
    prompts: ["stigmata or IV scratch?", "brit and bailey are panicking", "grace just typed in the chat!!"]
  },
  {
    title: "13. Elise Investigates the Anderson House",
    date: "Nov 9, 2004",
    summary: "Elise uses Leo to uncover Lisbeth's fundamentalist snake-handling upbringing and twisted view of sin.",
    cast: ["elise", "katie", "anya", "brit", "bailey"],
    opening: [
      { char: "elise", text: "just talked to leo. lisbeths mom keeps literal venomous snakes in cages for church rituals." },
      { char: "katie", text: "oh cool, so our new teammate grew up in a horror movie. totally fine." },
      { char: "anya", text: "stop digging into lisbeths family elise!! you dont know what youre messing with!!" }
    ],
    prompts: ["why is anya protecting lisbeth?", "snakes can smell sin...", "elise is getting closer to the truth"]
  },
  {
    title: "14. Steven's Paranoia & Tyler's Party",
    date: "Nov 10, 2004",
    summary: "Anya pulls away from Steven, who gets wasted with Tyler while paranoia brews.",
    cast: ["anya", "elise", "katie", "claire"],
    opening: [
      { char: "anya", text: "steven got completely hammered with tyler tonight and started yelling about halloween" },
      { char: "elise", text: "maybe because you treat him like a human shield every time i get too close to you" },
      { char: "claire", text: "guys please dont fight before the weekend retreat, we need to bond!" }
    ],
    prompts: ["is steven suspecting something?", "tyler is a bad influence rn", "anya and steven are falling apart"]
  },
  {
    title: "15. Packing for the Country Retreat",
    date: "Nov 11, 2004",
    summary: "Coach Miller and the captains organize a weekend cabin retreat to 'exorcise their demons' before regionals.",
    cast: ["anya", "elise", "katie", "claire", "brit", "bailey", "maddie"],
    opening: [
      { char: "anya", text: "reminder: bus leaves for the lake cabin at 4pm tomorrow. no phones, just squad bonding!" },
      { char: "brit", text: "bailey and i packed sage, rosaries, and three different velour sets!!" },
      { char: "katie", text: "claire and i packed snacks and zero patience for exorcisms." }
    ],
    prompts: ["is lisbeth coming to the cabin?", "claire and katie roadtrip!", "something bad will happen at the retreat"]
  },
  {
    title: "16. Arrival at the Lake Cabin",
    date: "Nov 12, 2004 • 6:00 PM",
    summary: "The squad arrives at the isolated cabin; Lisbeth subtly turns the girls against one another.",
    cast: ["anya", "elise", "maddie", "brit", "bailey"],
    opening: [
      { char: "bailey", text: "this cabin is literally in the middle of the woods with zero cell service, im scared" },
      { char: "maddie", text: "lisbeth told me i should skip dinner tonight if i want my uniform to zip cleanly..." },
      { char: "anya", text: "lisbeth stop talking to maddie about her weight right now!!" }
    ],
    prompts: ["lisbeth is manipulating maddie", "why is the cabin so eerie?", "anya is losing control"]
  },
  {
    title: "17. The Cabin Purification Ritual",
    date: "Nov 12, 2004 • 10:30 PM",
    summary: "Tensions boil over during a candlelit confession circle where everyone lies except Elise.",
    cast: ["anya", "elise", "katie", "claire", "brit", "bailey"],
    opening: [
      { char: "elise", text: "everybody in this circle is full of crap. confess what really happened to grace or shut up." },
      { char: "anya", text: "stop trying to ruin this weekend elise!! we're here to heal!!" },
      { char: "claire", text: "please stop yelling, my heart is beating so fast..." }
    ],
    prompts: ["elise wont back down", "anya is about to break", "bluntbarbie sticks together"]
  },
  {
    title: "18. The Hot Tub Kiss & Heartbreak",
    date: "Nov 13, 2004 • 12:45 AM",
    summary: "Anya and Elise share a real kiss in the hot tub—until Anya panics and pulls Steven into a three-way make-out, shattering Elise.",
    cast: ["anya", "elise", "katie", "claire"],
    opening: [
      { char: "elise", text: "dont ever touch me again anya. pulling steven in like that was the lowest thing youve ever done." },
      { char: "anya", text: "elise please i panicked!! people were watching through the window!! im sorry!!" },
      { char: "katie", text: "you broke her heart in front of everyone anya. stay away from her." }
    ],
    prompts: ["anyalise is shattered...", "anya why did you pull steven in?", "elise deserves so much better"]
  },
  {
    title: "19. Morning After the Retreat",
    date: "Nov 13, 2004 • 9:00 AM",
    summary: "Silent bus ride back to Everett; Elise and Anya aren't speaking while Lisbeth smirks in the back row.",
    cast: ["elise", "katie", "claire", "maddie", "brit", "bailey"],
    opening: [
      { char: "brit", text: "the bus ride home is literally dead silent... what happened in the hot tub last night?!" },
      { char: "katie", text: "mind your business brit. elise has headphones on and nobody is talking to anya." },
      { char: "claire", text: "this team is completely broken before regionals..." }
    ],
    prompts: ["lisbeth is loving the chaos", "katie is protecting elise", "can the squad survive regionals?"]
  },
  {
    title: "20. Lisbeth's Blackmail Escalates",
    date: "Nov 14, 2004",
    summary: "Lisbeth threatens to expose Anya as the Ecstasy supplier unless Anya hands over control of the squad.",
    cast: ["anya", "elise", "maddie", "katie"],
    opening: [
      { char: "anya", text: "lisbeth just cornered me in the locker room. she says if i dont put her center front she'll go to the police." },
      { char: "elise", text: "oh so NOW you admit you and lisbeth have a dirty secret??" },
      { char: "katie", text: "i knew it!! i literally called this on november 2nd!!" }
    ],
    prompts: ["lisbeth is blackmailing anya!", "what does lisbeth really want?", "anya needs to tell elise everything"]
  },
  {
    title: "21. Grace's Necklace in Steven's Car",
    date: "Nov 15, 2004 • 3:30 PM",
    summary: "Steven finds Grace's silver cross necklace wedged under the backseat of his car and spirals into terror.",
    cast: ["anya", "elise", "katie", "grace"],
    opening: [
      { char: "elise", text: "steven just showed me graces necklace. he found it in HIS car. how did it get there anya?!" },
      { char: "anya", text: "i borrowed his car on halloween night... oh god steven thinks he's losing his mind" },
      { char: "grace", text: "...steven found my cross in his car. ask him how it got there..." }
    ],
    prompts: ["anya used stevens car to dump grace!!", "steven thinks he hurt grace?!", "elise is putting the pieces together"]
  },
  {
    title: "22. Father Franklin's Investigation",
    date: "Nov 15, 2004 • 7:00 PM",
    summary: "Father Franklin questions the Lions individually, torn between his priesthood and his grief for Grace.",
    cast: ["anya", "elise", "claire", "brit", "bailey"],
    opening: [
      { char: "claire", text: "father franklin just called my house asking who drove grace home on halloween..." },
      { char: "bailey", text: "people at school are starting to say ELISE drove grace home because she hates the church!!" },
      { char: "anya", text: "no!! nobody said elise did it!! stop spreading that rumor right now!!" }
    ],
    prompts: ["theyre framing elise!!", "anya are you going to let elise take the blame?", "father franklin knows someone is lying"]
  },
  {
    title: "23. Maddie's Breaking Point",
    date: "Nov 16, 2004",
    summary: "Exhausted from starving herself and Lisbeth's mind games, Maddie nearly collapses at rehearsal.",
    cast: ["maddie", "katie", "claire", "elise"],
    opening: [
      { char: "maddie", text: "everything went black during our final run-through... coach miller looked so disappointed" },
      { char: "katie", text: "screw coach miller! claire and i are bringing you soup right now, open your front door" },
      { char: "elise", text: "lisbeth poisoned her head with those diet pills. we're done letting her hurt people." }
    ],
    prompts: ["bluntbarbie saves maddie <3", "maddie your health matters more than dance", "lisbeth went too far"]
  },
  {
    title: "24. Bluntbarbie vs. The Hysteria",
    date: "Nov 16, 2004 • 10:15 PM",
    summary: "Katie and Claire refuse to join the squad's late-night exorcism panic and choose each other instead.",
    cast: ["katie", "claire", "brit", "bailey"],
    opening: [
      { char: "brit", text: "katie and claire didnt show up to the midnight rosary circle!! grace is gonna punish us!!" },
      { char: "katie", text: "claire and i are watching the notebook eating cookie dough. stay mad." },
      { char: "claire", text: "best night ive had all month honestly <3 bluntbarbie 4ever" }
    ],
    prompts: ["bluntbarbie supremacy!!", "brit and bailey are panicking", "katie and claire are the only sane ones"]
  },
  {
    title: "25. Rumors Turn Against Elise",
    date: "Nov 17, 2004",
    summary: "Lisbeth subtly plants the rumor that Elise drugged Grace out of jealousy, turning St. Mark's against her.",
    cast: ["elise", "anya", "katie", "brit", "bailey"],
    opening: [
      { char: "elise", text: "somebody wrote '666 WITCH' on my locker and half the school thinks i dumped grace." },
      { char: "katie", text: "lisbeth started that rumor, i heard her whispering to the twins in the bathroom" },
      { char: "anya", text: "elise i swear i didnt tell anyone to blame you!! im going to fix this!!" }
    ],
    prompts: ["lisbeth framed elise!!", "anya has to confess now", "katie has elises back"]
  },
  {
    title: "26. Morning of the Debutante Ball",
    date: "Nov 18, 2004 • 11:00 AM",
    summary: "Everett's high-society Debutante Ball arrives; Anya's mother demands perfection while Anya's guilt reaches a breaking point.",
    cast: ["anya", "elise", "claire", "brit", "bailey", "maddie"],
    opening: [
      { char: "brit", text: "debutante ball day!! white gowns, pearls, and prayers for st grace!!" },
      { char: "anya", text: "my mom has been steaming my dress since 7am... i feel like im suffocating" },
      { char: "claire", text: "please can everyone just get through tonight without any drama?" }
    ],
    prompts: ["grace warned not to wear white...", "anya looks ready to crack", "tonight everything comes out"]
  },
  {
    title: "27. Getting Ready for the Ball",
    date: "Nov 18, 2004 • 6:30 PM",
    summary: "Backstage at the country club, Lisbeth wears Grace's stolen confidence while Elise confronts Anya.",
    cast: ["anya", "elise", "katie", "claire", "maddie"],
    opening: [
      { char: "katie", text: "lisbeth literally showed up in a dress identical to graces. she is genuinely unhinged." },
      { char: "elise", text: "look at me anya. tonight is your last chance to tell the truth before i do." },
      { char: "anya", text: "i know... i cant carry this anymore." }
    ],
    prompts: ["lisbeth is copying grace", "elise gives anya one last chance", "katie and claire look stunning"]
  },
  {
    title: "28. Elise Connects the Car Keys",
    date: "Nov 18, 2004 • 9:15 PM",
    summary: "At the Debutante Ball, Elise pieces together the timeline and realizes Anya drove Steven's car to dump Grace.",
    cast: ["elise", "anya", "katie"],
    opening: [
      { char: "elise", text: "it was YOU. you took stevens keys at the devils house and dumped grace in her bed while she was overdosing." },
      { char: "anya", text: "elise i was terrified!! she wasnt waking up and i thought my life was over!!" },
      { char: "elise", text: "you let them call me a monster while you played golden girl!!" }
    ],
    prompts: ["elise figured out the whole cover-up!", "anya finally admits it", "what will elise do now?"]
  },
  {
    title: "29. Anya's Confession to Father Franklin",
    date: "Nov 18, 2004 • 10:20 PM",
    summary: "Overwhelmed by Catholic guilt and love for Elise, Anya breaks down and confesses everything to Father Franklin.",
    cast: ["anya", "elise", "katie", "claire"],
    opening: [
      { char: "anya", text: "i just told father franklin everything. the ecstasy, the devils house, dumping her in her bed... all of it." },
      { char: "elise", text: "you actually told him? what did he say?" },
      { char: "anya", text: "he looked at me like his heart shattered. i dont care what happens to me anymore." }
    ],
    prompts: ["anya finally confessed!!", "father franklins faith is tested", "anyalise moment of truth"]
  },
  {
    title: "30. Lisbeth's Downfall Exposed",
    date: "Nov 18, 2004 • 10:45 PM",
    summary: "With Anya's confession out, Lisbeth's blackmail and manipulation crumble in front of the squad.",
    cast: ["anya", "elise", "katie", "maddie", "brit", "bailey"],
    opening: [
      { char: "katie", text: "lisbeths face when she realized her blackmail leverage just evaporated—priceless." },
      { char: "maddie", text: "i threw her stupid tea in the trash and ate an actual slice of cake!!" },
      { char: "brit", text: "wait—if anya and lisbeth covered it up, then grace wasnt taken by angels?!" }
    ],
    prompts: ["lisbeth lost all her power!", "proud of maddie!!", "the squad finally knows the truth"]
  },
  {
    title: "31. St. Luke's ICU Monitor Spikes",
    date: "Nov 18, 2004 • 11:11 PM",
    summary: "Across town at St. Luke's Hospital, Grace's heart monitor spikes wildly as her eyes flutter open.",
    cast: ["grace", "anya", "elise", "brit", "bailey", "claire"],
    opening: [
      { char: "grace", text: "...the static is clearing... the seven bells have stopped..." },
      { char: "bailey", text: "GUYS MY COUSIN JUST CALLED FROM ST LUKES—GRACES EYES ARE OPEN!!" },
      { char: "anya", text: "thank god... oh thank god she's alive!!" }
    ],
    prompts: ["GRACE IS WAKING UP!!", "everyone get to the hospital!", "what is grace going to say?!"]
  },
  {
    title: "32. Finale Twist: 'I Am God'",
    date: "Nov 18, 2004 • 11:15 PM",
    summary: "Surrounded by her family and Father Franklin, Grace sits up from her coma and declares: 'I am God.'",
    cast: ["grace", "anya", "elise", "katie", "brit", "bailey"],
    opening: [
      { char: "grace", text: "I am awake." },
      { char: "grace", text: "I am God." },
      { char: "elise", text: "...what the hell did she just say?!" }
    ],
    prompts: ["SHE JUST SAID 'I AM GOD'?!", "is grace possessed or divine?!", "season 1 cliffhanger chills!!"]
  }
];
