const topics=[["Tenses","Understand all 12 English tenses and when to use them.","12 lessons","◷"],["Parts of Speech","Nouns, verbs, adjectives, adverbs and more.","8 lessons","Aa"],["Sentence Structure","Build clear sentences, phrases and questions.","7 lessons","⌘"],["Active & Passive Voice","Change focus and form sentences accurately.","5 lessons","↔"],["Conditional Sentences","Zero, first, second, third and mixed conditionals.","6 lessons","◇"],["Reported Speech","Report statements, questions and commands.","5 lessons","❝"],["Modal Verbs","Express ability, advice, obligation and possibility.","6 lessons","＋"],["Gerunds & Infinitives","Choose the right verb pattern after common verbs.","5 lessons","∞"],["Clauses","Relative, noun and adverbial clauses.","8 lessons","▤"],["Articles & Determiners","Use a, an, the and other determiners naturally.","5 lessons","A"],["Comparison","Comparatives, superlatives and comparison structures.","4 lessons","⇧"],["Prepositions","Master prepositions of time, place and movement.","8 lessons","⌖"],["Conjunctions & Linking Words","Connect ideas smoothly and logically.","5 lessons","⋈"],["Advanced Grammar","Inversion, emphasis, ellipsis and complex patterns.","9 lessons","✦"],["Word Formation & Transformations","Expand vocabulary and rewrite sentences.","7 lessons","Aa"]];const examples=[
{q:"My brother ___ football every Saturday.",o:["play","plays","is play","playing"],a:1,e:"Use the present simple for routines. With he, she or it, add -s or -es."},
{q:"They ___ TV when the lights went out.",o:["watched","were watching","have watched","watch"],a:1,e:"Use the past continuous for an action in progress when another past event happened."},
{q:"If I ___ you, I would apologise.",o:["am","was","were","will be"],a:2,e:"In the second conditional, use were for hypothetical situations: If I were you..."},
{q:"We ___ in this city since 2020.",o:["live","lived","have lived","are living"],a:2,e:"Use the present perfect with since to describe a situation that started in the past and continues now."},
{q:"The classroom ___ every afternoon.",o:["cleans","is cleaned","cleaned","is cleaning"],a:1,e:"Use the present simple passive: am/is/are + past participle."},
{q:"You ___ wear a seat belt. It's the law.",o:["might","could","must","would"],a:2,e:"Must expresses a strong obligation or rule."},
{q:"She suggested ___ to the museum.",o:["go","to go","going","went"],a:2,e:"Suggest is followed by a gerund (-ing form), not an infinitive."},
{q:"This is the student ___ won the writing competition.",o:["which","whose","who","where"],a:2,e:"Use who as the subject relative pronoun for people."},
{q:"I haven't seen him ___ Monday.",o:["for","since","during","from"],a:1,e:"Use since with a starting point in time; use for with a duration."},
{q:"There isn't ___ milk left in the fridge.",o:["many","a few","much","several"],a:2,e:"Milk is uncountable, so use much in negative sentences."},
{q:"This exercise is ___ than the previous one.",o:["more easy","easier","easiest","the easier"],a:1,e:"For short adjectives such as easy, form the comparative with -er (easy → easier)."},
{q:"By the time we arrived, the film ___.",o:["starts","has started","had started","was starting"],a:2,e:"Use the past perfect for an action completed before another past moment."},
{q:"He asked me where I ___.",o:["live","lived","do I live","did I lived"],a:1,e:"In reported questions, use statement word order and usually backshift the tense."},
{q:"You can borrow my dictionary ___ you return it tomorrow.",o:["unless","as long as","despite","although"],a:1,e:"As long as introduces a condition: you may borrow it on the condition that you return it."},
{q:"Hardly ___ the room when the phone rang.",o:["I had entered","had I entered","I entered","did I enter"],a:1,e:"After negative adverbials such as hardly at the beginning, use inversion: auxiliary + subject + verb."},
{q:"She is interested ___ learning Japanese.",o:["on","at","in","for"],a:2,e:"The adjective interested is followed by the preposition in and a noun or gerund."},
{q:"I wish I ___ speak French fluently.",o:["can","could","will","may"],a:1,e:"Use wish + past form (could) to express a present unreal desire or ability."},
{q:"Neither Tom nor his friends ___ coming tonight.",o:["is","are","was","be"],a:1,e:"With neither...nor, the verb often agrees with the nearer subject. Friends is plural."},
{q:"The woman ___ car was stolen called the police.",o:["who","whom","whose","which"],a:2,e:"Whose shows possession and can refer to people."},
{q:"If she had studied harder, she ___ the exam.",o:["would pass","will pass","would have passed","passed"],a:2,e:"The third conditional uses if + past perfect and would have + past participle."}
];const path=location.pathname.split("/").pop()||"index.html";const nav=[["Home","index.html"],["Grammar","grammar.html"],["Quick Quiz","quiz.html"]];function header(){return `<header class="topbar"><div class="wrap nav"><a class="brand" href="index.html">ENGLISH <span>GRAMMAR</span> HUB</a><nav class="navlinks">${nav.map(([n,u])=>`<a class="${path===u?"active":""}" href="${u}">${n}</a>`).join("")}</nav><div class="navright"><span class="level">A1 — C2</span></div></div></header>`}function footer(){return `<footer class="footer"><div class="wrap">ENGLISH GRAMMAR HUB · Learn clearly. Practice confidently.<br><span>Built for curious English learners · Your progress is saved on this device.</span></div></footer>`}function card(t,i){return `<a class="topic" href="lesson.html?topic=${encodeURIComponent(t[0])}"><div class="symbol">${t[3]}</div><h3>${t[0]}</h3><p>${t[1]}</p><span class="meta">${t[2]}　→</span></a>`}function home(){return `<main class="wrap"><section class="hero"><div><div class="eyebrow">A smarter way to master grammar</div><h1>Make English grammar <em>click.</em></h1><p class="lead">A brighter, clearer way to learn English — from the first rules to advanced structures. Learn a little, practise often, and watch your confidence grow.</p><div class="actions"><a class="btn" href="grammar.html">Explore lessons <span style="margin-left:8px">→</span></a><a class="btn secondary" href="grammar.html">Choose a topic to practise</a></div><div class="stats"><div><strong>15</strong><small>Core topics</small></div><div><strong>A1–C2</strong><small>All levels</small></div><div><strong>∞</strong><small>Room to grow</small></div></div></div><div class="hero-card"><span class="pill">YOUR LEARNING SPACE</span><h3>Little by little, fluent by fluent.</h3><p>Understand the rule. See it in action. Use it with confidence. Your next step starts here.</p><div class="progress"><span></span></div><small>YOUR NEXT STEP · START WITH THE BASICS</small><h3 style="margin-top:12px">Present Simple</h3><a href="lesson.html?topic=Tenses" style="color:#fff;font-weight:800">Open your first lesson ↗</a></div></section><section class="section"><div class="section-head"><div><div class="eyebrow">Pick a place to start</div><h2>Your grammar journey starts here.</h2><p class="muted">Explore essential topics and build your skills step by step.</p></div><a class="muted" href="grammar.html">See all 15 topics →</a></div><div class="grid">${topics.slice(0,6).map(card).join("")}</div></section></main>`}function grammar(){return `<main class="wrap"><section class="pagehead"><div class="eyebrow">The grammar library · 15 learning paths</div><h1>Find the rule. Master the skill.</h1><p class="muted">Browse the full library, search for a topic, and choose the next skill you want to strengthen.</p></section><input class="search" id="topicSearch" placeholder="⌕  Search topics, e.g. tenses, clauses, prepositions..." aria-label="Search grammar topics"><div class="grid" id="topicGrid">${topics.map(card).join("")}</div></main>`}
const lessonData={
"Tenses":["A1–C1","English uses 12 common tense forms. Choose a tense based on time and whether you focus on a habit, an ongoing action, a result or an earlier event.",[
["Present Simple","S + V(s/es) | Negative: S + do/does not + V | Question: Do/Does + S + V?","Habits, routines and facts.","She works every day. Water boils at 100°C."],
["Present Continuous","S + am/is/are + V-ing","Actions happening now or temporary situations.","I am studying now."],
["Present Perfect","S + have/has + V3","Past actions connected to the present; experiences.","She has visited Japan."],
["Present Perfect Continuous","S + have/has + been + V-ing","An action continuing from the past or showing present results.","They have been waiting for an hour."],
["Past Simple","S + V2/ed | Negative: S + did not + V","Completed past actions.","We watched a film last night."],
["Past Continuous","S + was/were + V-ing","An action in progress at a past time.","I was reading when she called."],
["Past Perfect","S + had + V3","An action completed before another past action.","The train had left before we arrived."],
["Past Perfect Continuous","S + had been + V-ing","Duration up to a point in the past.","He had been working for hours."],
["Future Simple","S + will + V","Predictions, promises and instant decisions.","I will help you."],
["Future Continuous","S + will be + V-ing","An action in progress at a future time.","This time tomorrow, we will be flying."],
["Future Perfect","S + will have + V3","An action completed before a future deadline.","By Friday, I will have finished."],
["Future Perfect Continuous","S + will have been + V-ing","Duration up to a future point.","By June, she will have been teaching for ten years."]]],
"Parts of Speech":["A1–B2","Words are grouped by the jobs they do in a sentence. Their part of speech depends on how they are used.",[
["Nouns","(Determiner) + (adjective) + noun","Name people, places, things and ideas.","The talented student won a prize."],
["Pronouns","Subject: I/he/she/they | Object: me/him/her/them | Possessive: my/mine","Replace nouns.","Mai is kind. She always helps us."],
["Verbs","S + (auxiliary) + main verb | Modal + base verb","Express actions, events or states.","They have completed the task."],
["Adjectives","Adjective + noun | be + adjective","Describe nouns or follow linking verbs.","It is a difficult question."],
["Adverbs","Verb + adverb | adverb + adjective","Modify verbs, adjectives, other adverbs or sentences.","She speaks clearly."],
["Prepositions","Preposition + noun/pronoun/V-ing","Show relationships of time, place or direction.","at noon; in the room; interested in music."],
["Conjunctions","Clause + conjunction + clause","Connect words, phrases or clauses.","I was tired, but I finished my work."],
["Determiners","Determiner + (adjective) + noun","Introduce nouns and show quantity, possession or reference.","Those three books are mine."]]],
"Sentence Structure":["A1–C1","A complete sentence normally contains a subject and a verb. The main verb determines which objects or complements are needed.",[
["Basic sentence patterns","S + V | S + V + O | S + V + C | S + V + IO + DO | S + V + O + C","Build a complete sentence using the pattern required by the verb.","Birds fly. She reads books. He is happy."],
["Negative sentences","S + auxiliary + not + V | S + do/does/did + not + V","Put not after the first auxiliary. Use do-support when there is no auxiliary.","She does not like tea."],
["Yes/No questions","Auxiliary + S + V? | Do/Does/Did + S + V?","Move the auxiliary before the subject.","Have you finished? Does he work here?"],
["Wh- questions","Wh-word + auxiliary + S + V?","Use what, where, when, why, who or how.","Where do you live?"],
["There is / There are","There is + singular/uncountable noun | There are + plural noun","Introduce the existence of something.","There is a book. There are two windows."],
["Imperatives","(Don't) + base verb","Give instructions, commands or advice.","Please sit down. Don't touch that."],
["Compound sentences","Independent clause + FANBOYS + independent clause","Join equal clauses using for, and, nor, but, or, yet, so.","I studied hard, so I passed."]]],
"Active & Passive Voice":["B1–C1","Active voice focuses on the doer. Passive voice focuses on the receiver or the action.",[
["Basic transformation","Active: S + V + O | Passive: O + be (correct tense) + V3 (+ by + S)","Move the object to subject position and keep the original tense in be.","They clean the room. → The room is cleaned."],
["Present / Past passive","am/is/are + V3 | was/were + V3","Describe actions or processes in present and past.","The emails are sent daily. The bridge was built in 1990."],
["Perfect passive","have/has/had + been + V3","Use the passive in perfect tenses.","The work has been finished."],
["Continuous passive","am/is/are/was/were + being + V3","Use for an action in progress.","The road is being repaired."],
["Modal passive","modal + be + V3 | modal + have been + V3","Use after can, must, should, may and similar modals.","The form must be signed."],
["Two-object verbs","IO + be + V3 + DO | DO + be + V3 + to/for + IO","Some verbs allow two passive structures.","I was given a prize."]]],
"Conditional Sentences":["B1–C1","Conditionals connect a condition with its result. Verb forms show whether the situation is real, possible or imaginary.",[
["Zero conditional","If + present simple, present simple","Facts and general truths.","If you heat ice, it melts."],
["First conditional","If + present simple, will + V","Real or possible future situations.","If it rains, we will stay home."],
["Second conditional","If + past simple, would + V","Imaginary or unlikely present/future situations.","If I had time, I would travel."],
["Third conditional","If + past perfect, would have + V3","Unreal past conditions and imagined results.","If she had left earlier, she would have caught the bus."],
["Mixed conditional","If + past perfect, would + V | If + past simple, would have + V3","Connect an unreal past condition to a present result, or vice versa.","If I had studied medicine, I would be a doctor now."],
["Unless","Unless + positive clause = If + clause + not","Unless means if not.","Unless you hurry, you will miss the bus."]]],
"Reported Speech":["B1–C1","Reported speech tells someone what another person said. Pronouns, time expressions and tenses may change.",[
["Statements","said (that) + clause | told + object + (that) + clause","Use said without an object and told with an object.","“I am tired.” → She said she was tired."],
["Common backshift","Present simple → past simple | Present continuous → past continuous | Present perfect/past simple → past perfect | will → would | can → could","Backshift is common when the reporting verb is in the past.","“I have finished.” → He said he had finished."],
["Yes/No questions","asked + (object) + if/whether + S + V","Use statement word order, not question word order.","“Are you ready?” → He asked if I was ready."],
["Wh- questions","asked + (object) + wh-word + S + V","Keep the question word and use statement word order.","“Where do you live?” → She asked where I lived."],
["Commands / requests","told/asked + object + (not) to + V","Use an infinitive after the object.","“Don't be late.” → He told me not to be late."]]],
"Modal Verbs":["A2–C1","Modal verbs express ability, permission, possibility, advice and obligation. A modal is followed by the base verb.",[
["Basic structure","S + modal + V | S + modal + not + V | Modal + S + V?","Do not add -s or use to after most central modals.","She can swim. He mustn't leave."],
["Ability","can/could + V | be able to + V","Can describes present ability; could often describes past/general ability.","I can drive. She could read at four."],
["Advice / obligation","should + V | must + V | have to + V","Should gives advice; must/have to express obligation.","You should rest. We have to wear uniforms."],
["Possibility / deduction","may/might/could + V | must + V | can't + V","Express possibility or strong logical conclusions.","She might be home. He must be tired."],
["Past deduction","must/may/might/could/can't + have + V3","Make deductions about past events.","They must have forgotten."],
["Modal passive","modal + be + V3","Use when the action matters more than the doer.","The work should be completed today."]]],
"Gerunds & Infinitives":["B1–C1","A gerund is V-ing used as a noun. An infinitive is to + base verb, or a bare infinitive without to.",[
["Gerund","Verb + V-ing | V-ing + singular verb","Use after enjoy, avoid, finish, suggest and as a subject.","I enjoy reading. Swimming is healthy."],
["To-infinitive","Verb + to + V","Common after want, decide, hope, plan, promise and agree.","They decided to leave."],
["Bare infinitive","Modal + V | make/let + object + V | had better + V","Use the base verb without to after these structures.","You must listen. Let him speak."],
["Object + infinitive","Verb + object + to + V","Common after ask, tell, advise, encourage and want.","She advised me to study."],
["Meaning changes","remember/forget/stop/try + V-ing OR to + V","Some verbs change meaning depending on the form.","I stopped smoking (quit). I stopped to smoke (paused)."],
["Preposition + gerund","Preposition + V-ing","Use a gerund after a preposition.","She is good at solving puzzles."]]],
"Clauses":["B1–C2","A clause contains a subject and a verb. Independent clauses stand alone; dependent clauses need another clause.",[
["Independent / dependent","Independent clause | Subordinator + dependent clause","Combine clauses to show relationships.","I stayed home because I was ill."],
["Relative clauses","Noun + who/which/that/whose/where + clause","Defining clauses identify a noun; non-defining clauses add extra information.","The girl who won is my friend."],
["Noun clauses","that/if/whether/wh-word + S + V","A noun clause can be a subject, object or complement.","I know that she is honest."],
["Adverb clauses","Subordinator + S + V, main clause","Show time, reason, contrast, condition, purpose or result.","Although it was late, we continued."],
["Reduced relative clauses","Noun + V-ing phrase | Noun + V3 phrase | Noun + to-infinitive","Shorten some relative clauses when the meaning is clear.","Students living nearby can walk."],
["Participle clauses","V-ing..., main clause | V3..., main clause | Having + V3..., main clause","Make writing more concise; implied subject must match the main clause subject.","Having finished her work, she went home."]]],
"Articles & Determiners":["A1–B2","Articles and determiners come before nouns. They show whether a noun is general or specific, and its quantity or ownership.",[
["A / An","a + consonant sound | an + vowel sound","Use with a singular countable noun when it is not specific or is mentioned for the first time.","a university; an hour; I saw a dog."],
["The","the + specific/known noun | the + unique item/superlative","Use when the listener knows which item you mean.","Please close the door. The sun is bright."],
["Zero article","plural/uncountable noun used generally + no article","No article is often used for general plural or uncountable nouns.","Books are useful. Water is essential."],
["Some / Any","some + plural/uncountable | any + plural/uncountable","Some is common in affirmative sentences; any in negatives and questions.","I have some ideas. Do you have any questions?"],
["Much / Many / A lot of","much + uncountable | many + plural countable | a lot of + both","Choose according to countability.","How many books? How much time?"],
["Few / A few / Little / A little","few/a few + plural countable | little/a little + uncountable","Few/little suggest not enough; a few/a little suggest some.","We have a little time."],
["Each / Every / All / Both","each/every + singular noun | all + plural/uncountable | both + plural","Choose according to whether you mean individuals, a whole group or two items.","Every student is ready. Both answers are correct."]]],
"Comparison":["A2–B2","Comparative structures show differences or similarities between people, things and actions.",[
["Comparative adjectives","short adjective + -er + than | more + long adjective + than","Compare two people or things. Irregular: good → better; bad → worse.","This bag is lighter than mine."],
["Superlatives","the + short adjective + -est | the most + long adjective","Show the highest or lowest degree in a group.","She is the tallest student."],
["Equality","as + adjective/adverb + as | not as/so + adjective + as","Show equal or unequal qualities.","He is as tall as his brother."],
["Less / Least","less + adjective + than | the least + adjective","Express a lower degree.","This route is less dangerous."],
["Double comparison","comparative + and + comparative | the + comparative..., the + comparative...","Show gradual or linked changes.","It is getting colder and colder. The more you practise, the better you become."],
["Quantity comparison","more/fewer + plural countable noun | more/less + uncountable noun","Compare quantities.","I have fewer books but more time."]]],
"Prepositions":["A1–C1","Prepositions show relationships of time, place, direction and other links. Many are fixed in common expressions.",[
["Time: at / on / in","at + clock time | on + day/date | in + month/year/season","At = precise time; on = days/dates; in = longer periods.","at 7 o'clock; on Monday; in July."],
["Place: at / on / in","at + point | on + surface/line | in + enclosed area/region","Choose according to how you view the location.","at the bus stop; on the wall; in the classroom."],
["Movement","to/towards + destination | into/out of + inside/outside | across/through + path","Describe direction and movement.","She walked into the room."],
["Duration / deadline","for + period | since + starting point | by + deadline | until + end point","Distinguish duration, starting point and end point.","for two hours; since Monday; by Friday."],
["Adjective + preposition","adjective + fixed preposition + noun/V-ing","Learn combinations as chunks.","afraid of; interested in; good at."],
["Verb + preposition","verb + fixed preposition + noun/pronoun/V-ing","Many verbs require a particular preposition.","depend on; listen to; apologise for."],
["Noun + preposition","noun + fixed preposition + noun/V-ing","Learn common noun-preposition combinations.","reason for; solution to; advantage of."]]],
"Conjunctions & Linking Words":["B1–C1","Linking words connect ideas. Choose a connector that matches the logical relationship.",[
["Addition","and | also | moreover | furthermore | in addition","Add a supporting idea.","The course is practical. Moreover, it is affordable."],
["Contrast","but + clause | although/even though + clause | despite/in spite of + noun/V-ing | however, + clause","Show contrast. Do not use although and but together in the same clause structure.","Although it rained, we went out. Despite the rain, we went out."],
["Reason / result","because + clause | because of + noun | so + clause | therefore/as a result + clause","Explain why something happens or what follows.","Because it rained, we stayed in."],
["Purpose","to/in order to/so as to + V | so that + S + can/could/will/would + V","Explain the aim of an action.","She studies hard to pass the exam."],
["Examples / emphasis","for example/for instance + example | in fact/indeed + emphasis","Introduce examples or strengthen a point.","Many skills matter, for example, teamwork."],
["Sequence / conclusion","firstly | next | finally | in conclusion | to sum up","Organise stages and signal the ending.","Firstly, identify the problem. Finally, evaluate it."]]],
"Advanced Grammar":["C1–C2","Advanced structures help control emphasis, formality and information structure in academic and formal English.",[
["Inversion","Negative adverbial + auxiliary + subject + main verb","Use after fronted negative or restrictive expressions.","Never have I seen such a view. Rarely does he complain."],
["Cleft sentences","It + be + focus + that/who + clause | What + clause + be + focus","Highlight a particular part of a sentence.","It was Anna who called. What I need is more time."],
["Wish / If only","wish + past simple | wish + past perfect | wish + would + V","Express present regret, past regret or desire for change.","I wish I knew. If only I had studied."],
["Participle clauses","V-ing..., main clause | V3..., main clause | Having + V3..., main clause","Reduce clauses; implied subject should match the main clause subject.","Having completed the task, she submitted it."],
["Subjunctive","suggest/recommend/insist + that + S + (should) + V","Use the base form in formal mandative clauses.","They recommended that he apply."],
["Not only...but also","Not only + auxiliary + S + V, but S also + V","Invert the first clause when not only begins the sentence.","Not only did she win, but she also broke a record."],
["Ellipsis / substitution","so/neither + auxiliary + subject | do so / one(s) / that","Avoid repeating information already understood.","I like jazz, and so does my sister."]]],
"Word Formation & Transformations":["B1–C1","Word formation changes a word's form or grammatical category. Transformations express the same meaning using a different structure.",[
["Prefixes","prefix + root → new meaning","Prefixes such as un-, dis-, im-, re-, mis- and over- change meaning.","happy → unhappy; agree → disagree; write → rewrite."],
["Suffixes","root + suffix → new word/class","Noun: -tion, -ment, -ness; adjective: -ful, -less, -ous; adverb: -ly.","develop → development; care → careful; quick → quickly."],
["Word class changes","noun ↔ verb ↔ adjective ↔ adverb","Choose the form required by the sentence.","success (n) → successful (adj) → successfully (adv)."],
["Equivalent structures","too...to ↔ not...enough to | although ↔ despite | because ↔ because of","Keep the original meaning and adjust the grammar after the connector.","Although he was tired → Despite being tired."],
["Voice / reported speech","S + V + O ↔ O + be + V3 | direct speech ↔ reporting clause","Preserve tense, time reference and pronoun meaning.","People speak English. → English is spoken."],
["Conditional transformations","if...not ↔ unless | If I were... ↔ Were I... | If I had... ↔ Had I...","Use equivalent conditional structures without changing meaning.","If you do not hurry → Unless you hurry."]]]
};

const topicExercises={
"Tenses":[
{q:"She ___ to school by bus every day.",o:["go","goes","is going","went"],a:1,e:"Present Simple describes routines. With she, add -s: goes."},
{q:"Look! The children ___ in the garden.",o:["play","played","are playing","have played"],a:2,e:"Present Continuous describes an action happening now: are + V-ing."},
{q:"We ___ this film twice.",o:["see","saw","have seen","are seeing"],a:2,e:"Present Perfect is used for experiences or actions with a present connection."},
{q:"By next Friday, I ___ the project.",o:["finish","will finish","will have finished","finished"],a:2,e:"Future Perfect: will have + V3 for an action completed before a future time."}],
"Parts of Speech":[
{q:"In “The little girl sings beautifully”, which word is an adjective?",o:["little","girl","sings","beautifully"],a:0,e:"Little describes the noun girl, so it is an adjective."},
{q:"Tom and I are friends. ___ study together.",o:["Us","Our","We","Ours"],a:2,e:"We is the subject pronoun used as the subject of study."},
{q:"Which word is an adverb in “He answered carefully”?",o:["He","answered","carefully","the"],a:2,e:"Carefully modifies the verb answered, so it is an adverb."},
{q:"Her ___ surprised everyone. (DECIDE)",o:["decide","decision","decisive","decisively"],a:1,e:"Her is followed by a noun: decision."}],
"Sentence Structure":[
{q:"Which sentence follows S + V + O?",o:["Birds fly.","She is happy.","They built a house.","He became a doctor."],a:2,e:"They (S) + built (V) + a house (O)."},
{q:"Choose the correct negative sentence.",o:["She not likes coffee.","She doesn't like coffee.","She don't likes coffee.","She doesn't likes coffee."],a:1,e:"Use does not + base verb with he, she or it."},
{q:"Choose the correct question.",o:["Where you do live?","Where does you live?","Where do you live?","Where are you live?"],a:2,e:"Wh-word + do + subject + base verb."},
{q:"There ___ three books on the desk.",o:["is","are","be","was"],a:1,e:"Use there are with a plural noun: three books."}],
"Active & Passive Voice":[
{q:"People speak English worldwide. → ___",o:["English is spoken worldwide.","English speaks worldwide.","English was spoken worldwide.","English has speak worldwide."],a:0,e:"Present Simple passive = am/is/are + V3."},
{q:"The windows ___ yesterday.",o:["are cleaned","were cleaned","have cleaned","clean"],a:1,e:"Yesterday signals Past Simple passive: was/were + V3."},
{q:"Choose the correct modal passive sentence.",o:["The form must sign.","The form must be signed.","The form must have sign.","The form is must signed."],a:1,e:"Modal passive = modal + be + V3."},
{q:"They are repairing the road. → The road ___.",o:["is repaired","was being repaired","is being repaired","has repaired"],a:2,e:"Present Continuous passive = am/is/are + being + V3."}],
"Conditional Sentences":[
{q:"If you heat ice, it ___.",o:["melt","melts","will melt","would melt"],a:1,e:"Zero conditional uses Present Simple in both clauses for facts."},
{q:"If it rains tomorrow, we ___ at home.",o:["stay","stayed","will stay","would stay"],a:2,e:"First conditional: If + Present Simple, will + base verb."},
{q:"If I ___ more time, I would learn Japanese.",o:["have","had","will have","would have"],a:1,e:"Second conditional uses Past Simple in the if-clause."},
{q:"If she had studied, she ___ the test.",o:["would pass","will pass","would have passed","passed"],a:2,e:"Third conditional: If + Past Perfect, would have + V3."}],
"Reported Speech":[
{q:"“I am tired,” she said. → She said that she ___ tired.",o:["is","was","has been","will be"],a:1,e:"A past reporting verb commonly causes Present Continuous/Simple to backshift."},
{q:"“Do you like tea?” → He asked me ___ I liked tea.",o:["that","what","if","which"],a:2,e:"Reported Yes/No questions use if or whether."},
{q:"“Where do you live?” → She asked me where I ___.",o:["live","lived","did I live","do I live"],a:1,e:"Reported Wh-questions use statement word order; remove do-support."},
{q:"“Don't touch it.” → The teacher told us ___.",o:["not touch","to not touching","not to touch","don't touch"],a:2,e:"Reported commands use told + object + not to-infinitive."}],
"Modal Verbs":[
{q:"You ___ wear a helmet. It's the law.",o:["might","must","could","would"],a:1,e:"Must expresses a strong obligation or rule."},
{q:"When I was five, I ___ swim very well.",o:["can","could","must","may"],a:1,e:"Could expresses general ability in the past."},
{q:"You look exhausted. You ___ get some rest.",o:["should","may","can","would"],a:0,e:"Should is used to give advice."},
{q:"The lights are off. They ___ have gone to bed.",o:["must","should","can","will"],a:0,e:"Must have + V3 expresses a strong deduction about the past."}],
"Gerunds & Infinitives":[
{q:"She enjoys ___ novels.",o:["read","to read","reading","reads"],a:2,e:"Enjoy is followed by a gerund (V-ing)."},
{q:"We decided ___ early.",o:["leave","leaving","to leave","left"],a:2,e:"Decide is followed by to-infinitive."},
{q:"You must ___ your homework.",o:["to finish","finishing","finished","finish"],a:3,e:"A modal verb is followed by the bare infinitive."},
{q:"She is interested in ___ French.",o:["learn","to learn","learning","learned"],a:2,e:"A preposition is followed by a noun or gerund."}],
"Clauses":[
{q:"The woman ___ lives next door is a doctor.",o:["which","who","where","whose"],a:1,e:"Use who for a person as the subject of a relative clause."},
{q:"I believe ___ he is telling the truth.",o:["what","that","where","whose"],a:1,e:"That introduces a noun clause functioning as the object of believe."},
{q:"___ it was raining, they continued playing.",o:["Because","Although","Unless","So"],a:1,e:"Although introduces a contrast clause."},
{q:"The people ___ outside are waiting for the bus.",o:["stand","standing","stood","to standing"],a:1,e:"An active relative clause can be reduced to a present participle."}],
"Articles & Determiners":[
{q:"She is ___ honest person.",o:["a","an","the","no article"],a:1,e:"Use an before a vowel sound. Honest begins with a silent h."},
{q:"___ sun rises in the east.",o:["A","An","The","No article"],a:2,e:"Use the with unique things such as the sun."},
{q:"How ___ students are in your class?",o:["much","many","little","any"],a:1,e:"Students is plural countable, so use many."},
{q:"There is ___ sugar left, so we can make tea.",o:["a few","few","a little","many"],a:2,e:"Sugar is uncountable. A little means some."}],
"Comparison":[
{q:"This test is ___ than the last one.",o:["easy","easier","more easy","easiest"],a:1,e:"The comparative of easy is easier."},
{q:"Mount Everest is ___ mountain in the world.",o:["higher","the highest","highest than","most high"],a:1,e:"Use the + superlative for the highest degree in a group."},
{q:"My bag is not ___ yours.",o:["as heavy as","heavier","the heaviest","so heavier as"],a:0,e:"Use not as + adjective + as to show inequality."},
{q:"The more you practise, ___ you become.",o:["better","the better","the best","more better"],a:1,e:"The + comparative, the + comparative expresses linked changes."}],
"Prepositions":[
{q:"The meeting starts ___ 8:30.",o:["in","on","at","by"],a:2,e:"Use at for a precise clock time."},
{q:"My birthday is ___ September.",o:["at","on","in","to"],a:2,e:"Use in with months, years and seasons."},
{q:"She has lived here ___ 2021.",o:["for","since","during","until"],a:1,e:"Since is used with a starting point in time."},
{q:"He is very good ___ solving problems.",o:["in","on","at","for"],a:2,e:"The fixed expression is good at + noun/gerund."}],
"Conjunctions & Linking Words":[
{q:"___ he was tired, he finished the assignment.",o:["Despite","Although","Because of","So"],a:1,e:"Although is followed by a subject and verb to show contrast."},
{q:"The match was cancelled ___ the heavy rain.",o:["because","because of","although","despite of"],a:1,e:"Because of is followed by a noun phrase."},
{q:"She studied hard; ___, she passed the exam.",o:["however","therefore","although","despite"],a:1,e:"Therefore introduces a result or logical conclusion."},
{q:"I took a taxi ___ I wouldn't be late.",o:["so that","despite","because of","whereas"],a:0,e:"So that + subject + verb expresses purpose."}],
"Advanced Grammar":[
{q:"Never ___ such a beautiful place.",o:["I have seen","have I seen","I saw","did I saw"],a:1,e:"A fronted negative adverbial triggers inversion: auxiliary + subject + verb."},
{q:"It was Mary ___ organised the event.",o:["which","whose","who","where"],a:2,e:"Cleft sentence: It + be + focus + who/that."},
{q:"I wish I ___ more confident.",o:["am","were","will be","have been"],a:1,e:"Wish + Past Simple expresses a present unreal situation."},
{q:"The committee recommended that he ___ immediately.",o:["leaves","left","leave","to leave"],a:2,e:"The mandative subjunctive uses the base form after recommend that."}],
"Word Formation & Transformations":[
{q:"Her ___ helped the team succeed. (KIND)",o:["kind","kindly","kindness","unkind"],a:2,e:"Her is followed by a noun: kindness."},
{q:"Choose the correct negative form of “possible”.",o:["impossible","unpossible","dispossible","inpossible"],a:0,e:"The correct prefix is im-: impossible."},
{q:"Despite ___ tired, he continued working.",o:["be","to be","being","was"],a:2,e:"Despite is followed by a noun or gerund: despite being tired."},
{q:"If you don't hurry, you will miss the bus. → ___",o:["Unless you hurry, you will miss the bus.","Unless you don't hurry, you will miss the bus.","Unless you hurried, you miss the bus.","Unless you will hurry, you miss the bus."],a:0,e:"Unless means if...not, so use a positive clause after unless."}]
};

function lesson(){var name=new URLSearchParams(location.search).get("topic")||"Tenses";var data=lessonData[name]||lessonData["Tenses"];var html='<main class="wrap"><section class="pagehead"><div class="eyebrow">GRAMMAR LIBRARY / STUDY NOTES</div><h1>'+name+'</h1><p class="muted">'+data[1]+'</p></section><div class="lesson-layout"><aside class="sidebar"><strong>GRAMMAR TOPICS</strong>'+topics.map(function(t){return '<a href="lesson.html?topic='+encodeURIComponent(t[0])+'">'+t[0]+'</a>'}).join("")+'</aside><article class="content-panel"><span class="pill">'+data[0]+' · FORMULAS & EXAMPLES</span><h2>'+name+' — formulas and usage</h2><p>Study the structure first, then check the example to see how it works in context.</p>';html+=data[2].map(function(item,i){return '<section class="lesson-section"><h3>'+(i+1)+'. '+item[0]+'</h3><div class="formula"><strong>FORMULA / STRUCTURE</strong><br>'+item[1]+'</div><p><strong>When to use:</strong> '+item[2]+'</p><div class="example"><strong>Example:</strong> '+item[3]+'</div></section>'}).join("");html+='<div class="formula"><strong>Study tip:</strong> Pay attention to the subject, auxiliary verb and main verb. These are the key parts that determine the correct grammatical structure.</div><section class="topic-practice" style="margin-top:28px"><div class="eyebrow">YOUR TOPIC, YOUR PRACTICE</div><h2>Check your understanding</h2><p class="muted">Complete these exercises to check what you have learned in this grammar topic.</p><div class="quizbox" id="topicPracticeBox"></div></section><div class="actions"><a class="btn secondary" href="grammar.html">Back to grammar library</a></div></article></div></main>';return html}
function practice(){return `<main class="wrap"><section class="pagehead"><div class="eyebrow">TOPIC-BASED LEARNING</div><h1>Choose what you want to practise.</h1><p class="muted">Every grammar topic has its own dedicated exercises. Open a lesson to study the rules and complete its practice set.</p></section><div class="grid">${topics.map(card).join("")}</div></main>`}function quiz(){return `<main class="wrap"><section class="pagehead" style="text-align:center"><div class="eyebrow">Quick knowledge check</div><h1>5 questions. One stronger you.</h1><p class="muted">Every attempt gives you a fresh set of mixed-grammar questions.</p></section><div class="quizbox" id="quizBox"></div></main>`}
function renderTopicPractice(topic){
 let box=document.getElementById("topicPracticeBox");if(!box)return;
 let questions=topicExercises[topic]||[],n=0,score=0,answered=false;
 function draw(){
  let q=questions[n];answered=false;
  box.innerHTML=`<div class="eyebrow">QUESTION ${n+1} OF ${questions.length}</div><div class="progress" style="background:#edf0f6"><span style="width:${(n/questions.length)*100}%;background:#5b5ce2"></span></div><h3 style="font:700 20px Manrope;margin:22px 0">${q.q}</h3>${q.o.map((o,i)=>`<label class="option"><input type="radio" name="topicAnswer" value="${i}"> ${String.fromCharCode(65+i)}. ${o}</label>`).join("")}<div id="topicFeedback" class="feedback"></div><div class="actions"><button class="btn" id="topicCheck">Check answer</button></div>`;
  document.getElementById("topicCheck").onclick=()=>{
   if(answered){n++;if(n<questions.length)draw();else finish();return}
   let selected=box.querySelector('input[name="topicAnswer"]:checked'),f=document.getElementById("topicFeedback");
   if(!selected){f.className="feedback show wrong";f.textContent="Choose an answer first.";return}
   let ok=Number(selected.value)===q.a;if(ok)score++;answered=true;
   f.className="feedback show "+(ok?"correct":"wrong");f.textContent=(ok?"Correct! ":"Not quite. ")+q.e;
   box.querySelectorAll("input").forEach(x=>x.disabled=true);
   document.getElementById("topicCheck").textContent=n===questions.length-1?"See results":"Next question";
  };
 }
 function finish(){
  box.innerHTML=`<div class="eyebrow">TOPIC PRACTICE COMPLETE</div><h2 style="font:800 30px Manrope">You scored ${score}/${questions.length}</h2><p class="muted">${score===questions.length?"Excellent! You have mastered this set.":score>=Math.ceil(questions.length*.6)?"Good effort. Review the explanations and keep practising.":"Review the lesson formulas, then try again."}</p><div class="actions"><button class="btn" id="topicRetry">Try again</button><a class="btn secondary" href="grammar.html">Choose another topic</a></div>`;
  document.getElementById("topicRetry").onclick=()=>{n=0;score=0;draw()};
 }
 if(!questions.length){box.innerHTML='<p class="muted">Exercises for this topic are being prepared.</p>';return}draw();
}

function renderQuestions(id){let box=document.getElementById(id);let total=5,n=0,score=0;let previous=JSON.parse(localStorage.getItem("egh_last_set_"+id)||"[]");let questions=[];function makeSet(){let pool=examples.map((q,i)=>({...q,id:i}));for(let i=pool.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}return pool.slice(0,total)}questions=makeSet();if(questions.map(q=>q.id).sort().join(",")===previous.slice().sort().join(","))questions=makeSet();localStorage.setItem("egh_last_set_"+id,JSON.stringify(questions.map(q=>q.id)));function draw(){let q=questions[n];box.innerHTML=`<div class="eyebrow">QUESTION ${n+1} OF ${total}</div><div class="progress" style="background:#edf0f6"><span style="width:${(n/total)*100}%;background:#5b5ce2"></span></div><h2 style="font:700 22px Manrope;margin:25px 0">${q.q}</h2>${q.o.map((o,i)=>`<label class="option"><input type="radio" name="answer" value="${i}"> ${String.fromCharCode(65+i)}. ${o}</label>`).join("")}<div id="feedback" class="feedback"></div><div class="actions"><button class="btn" id="check">Check answer</button></div>`;document.getElementById("check").onclick=()=>{let selected=box.querySelector('input[name="answer"]:checked');let f=document.getElementById("feedback");if(!selected){f.className="feedback show wrong";f.textContent="Choose an answer first.";return}let ok=Number(selected.value)===q.a;if(ok)score++;f.className="feedback show "+(ok?"correct":"wrong");f.textContent=(ok?"Correct! ":"Not quite. ")+q.e;box.querySelectorAll("input").forEach(x=>x.disabled=true);let btn=document.getElementById("check");btn.textContent=n===total-1?"See results":"Next question";btn.onclick=()=>{n++;if(n<total)draw();else{localStorage.setItem("egh_last_score_"+id,score);box.innerHTML=`<div class="eyebrow">SESSION COMPLETE</div><h2 style="font:800 30px Manrope">You scored ${score}/${total}</h2><p class="muted">${score===5?"Excellent work!":score>=3?"Good effort — review the explanations and keep going.":"Keep practising. Every attempt helps you improve."}</p><div class="actions"><button class="btn" id="newSet">Try a new set</button><a class="btn secondary" href="grammar.html">Explore lessons</a></div>`;document.getElementById("newSet").onclick=()=>renderQuestions(id)}}}}draw()}document.getElementById("app").innerHTML=header()+(path==="grammar.html"?grammar():path==="lesson.html"?lesson():path==="practice.html"?practice():path==="quiz.html"?quiz():home())+footer();if(path==="grammar.html")document.getElementById("topicSearch").addEventListener("input",e=>{let q=e.target.value.toLowerCase();document.getElementById("topicGrid").innerHTML=topics.filter(t=>t[0].toLowerCase().includes(q)||t[1].toLowerCase().includes(q)).map(card).join("")||'<p class="muted">No topics found. Try another keyword.</p>'});if(path==="lesson.html")renderTopicPractice(new URLSearchParams(location.search).get("topic")||"Tenses");if(path==="quiz.html")renderQuestions("quizBox");