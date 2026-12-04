import type { Question } from "@/lib/types";

/** December · Pekin Reading and Writing: a 127-question bank and a 26-question Module 1. */

function q(src: string, id: string, n: number, domain: Question["domain"], skill: string, answer: Question["answer"], stem: string, choices: string[]): Question {
  return { id: `dec-pk-${id}-${n}`, source: src, sourceNumber: n, domain, skill, difficulty: "Medium", type: "mcq", stem, choices, answer, explanation: `Correct answer: ${answer}.` };
}

export const pkBank: Question[] = [
  q("December · Pekin Bank", "bank", 1, "Information and Ideas", "Central Ideas and Details", "B", `A cubic meter of loose snow can contain a great deal of air. On one visit to an upland meadow, a surveyor melted a measured column of snow and obtained water only a tenth as deep as the column. A ++thirty-centimeter layer on that meadow would thus have contributed roughly the same depth of water as a three-centimeter rainstorm.++

Why does the author include the underlined comparison?`, [
      `To establish that every thirty-centimeter snowfall contains the same amount of water.`,
      `To express the surveyor’s measurement in terms of a more familiar weather event.`,
      `To challenge the surveyor’s method of selecting the meadow.`,
      `To explain why rain accumulated on top of the snow instead of soaking into it.`,
    ]),
  q("December · Pekin Bank", "bank", 2, "Information and Ideas", "Central Ideas and Details", "A", `Several layers of fine sand in a cave might mark a single long flood or several brief floods. Because neither account conflicts with the observations already made, the physical evidence remains ______ on the question of how many floods occurred.

Which word or phrase most precisely completes the passage?`, [
      `equivocal`,
      `exhaustive`,
      `redundant`,
      `decisive`,
    ]),
  q("December · Pekin Bank", "bank", 3, "Information and Ideas", "Central Ideas and Details", "C", `One account of a radio station’s early years gives almost all the credit to the announcer whose voice listeners recognized. The scripts in the station archive tell a wider story. A switchboard operator gathered questions from callers, a librarian tracked down the answers, and a pianist timed the musical breaks so the announcer could check a difficult name. The broadcasts sounded like the work of one assured individual partly because other people had prepared them so carefully.

What is the central idea?`, [
      `The station’s surviving scripts show that its best-known announcer rarely spoke on the air.`,
      `The pianist had more influence over the content of broadcasts than any other employee.`,
      `The impression of a single confident broadcaster depended on contributions that a familiar account largely overlooks.`,
      `Callers continued to send questions because they knew which employee would answer each one.`,
    ]),
  q("December · Pekin Bank", "bank", 4, "Standard English Conventions", "Boundaries", "D", `The design team judged each entry not only by the originality of its ______ by how easily a first-time visitor could follow the proposed route.

Which choice completes the text according to the conventions of Standard English?`, [
      `layout, but also,`,
      `layout but, also`,
      `layout; but also`,
      `layout but also`,
    ]),
  q("December · Pekin Bank", "bank", 5, "Information and Ideas", "Central Ideas and Details", "A", `A language archive keeps two recordings of the same bedtime story. The second is technically cleaner, but the archive plays the first in its public exhibit. In it, the storyteller stops when a child interjects, answers the question, and changes the ending. That exchange illustrates what the exhibit calls “a story made by its listeners as well as its teller.”

What reason does the passage give for the archive’s choice?`, [
      `The first recording captures an interaction central to the exhibit’s theme.`,
      `The ending of the first recording is closer to a published version of the story.`,
      `The first recording contains less background noise than the second.`,
      `The second recording omits the storyteller’s voice altogether.`,
    ]),
  q("December · Pekin Bank", "bank", 6, "Information and Ideas", "Command of Evidence", "B", `One reading series invited three writers who lived in Harbor County: a playwright, a poet, and a novelist. An earlier series in the same hall could have included the playwright but would have excluded the other two, even if they had lived in the county at the time.

Which finding about the earlier series would best support that claim?`, [
      `It accepted writers from any county and advertised in the county newspaper.`,
      `It accepted only authors of plays, and neither the poet nor the novelist had written one.`,
      `It was held in a smaller room of the same hall and had fewer seats.`,
      `Its best-attended event was a reading by a playwright who lived outside the county.`,
    ]),
  q("December · Pekin Bank", "bank", 7, "Information and Ideas", "Central Ideas and Details", "D", `A student recorded these details about a listening trial. + Forty volunteers each heard the same six announcements. + Each announcement was played once with music and once without it. + Volunteers wrote down the platform number they heard. + They reported the correct number 91% of the time without music and 74% with it.

Which sentence most directly reports a result of the trial?`, [
      `To record their responses, volunteers wrote down the platform numbers they thought they heard.`,
      `Forty volunteers each listened to six different announcements in the trial.`,
      `Playing each announcement twice made it possible to compare two listening conditions.`,
      `Volunteers identified the platform number more accurately without background music than with it.`,
    ]),
  q("December · Pekin Bank", "bank", 8, "Standard English Conventions", "Form, Structure, and Sense", "C", `The objects stored in the lower drawers include a compass, two sighting instruments, and several ______ filled with measurements taken along the coast.

Which choice completes the text according to the conventions of Standard English?`, [
      `notebook`,
      `notebooks’`,
      `notebooks`,
      `notebook’s`,
    ]),
  q("December · Pekin Bank", "bank", 9, "Information and Ideas", "Central Ideas and Details", "D", `In an original poem about closing a tailor’s shop, the speaker gradually lets the familiar sounds of work stand in for the presence of a person who is gone.

Which pair of lines would most directly illustrate that description?`, [
      `“We need a longer counter by the door / before the autumn orders start to come.”`,
      `“At half past six the last bus turned the block; / I took my coat and waited for the next.”`,
      `“The west wall held the bolts of winter wool; / the east was silk, arranged from dark to pale.”`,
      `“Your chair is bare. Across the room the shears / still finish off your sentences in clicks.”`,
    ]),
  q("December · Pekin Bank", "bank", 10, "Expression of Ideas", "Transitions", "D", `Rina gave each envelope a number before opening it so the contents could later be matched to the sender. ______ she opened the envelopes and laid the sheets in numbered rows.

Which transition most logically connects the ideas in the text?`, [
      `For instance,`,
      `Otherwise,`,
      `Nevertheless,`,
      `Next,`,
    ]),
  q("December · Pekin Bank", "bank", 11, "Information and Ideas", "Central Ideas and Details", "A", `Mara opened the parcel to find the clock she had sent away still silent. She set it on the counter, made tea, and unfolded the repairer’s note. Only when she reached the line about a missing spring did she take out her pencil. On the back of the envelope she drew the little part from memory, down to the bent foot at its base.

Which description of Mara is best supported by the passage?`, [
      `She approaches the disappointing return methodically and knows the clock’s workings well.`,
      `She assumes the repairer packed the missing spring in the envelope.`,
      `She is so surprised by the damage that she cannot bring herself to read the repairer’s explanation.`,
      `She has decided that drawing the clock is more worthwhile than repairing it.`,
    ]),
  q("December · Pekin Bank", "bank", 12, "Standard English Conventions", "Form, Structure, and Sense", "A", `The coastal survey recorded several traces of human activity along the dunes, among ______ a footpath visible only under low evening light.

Which choice completes the text according to the conventions of Standard English?`, [
      `them`,
      `them;`,
      `them,`,
      `them were`,
    ]),
  q("December · Pekin Bank", "bank", 13, "Information and Ideas", "Central Ideas and Details", "C", `The South Room of a neighborhood library lends sheet music to anyone with a card. Its collection grew from a pianist’s donation of forty scores. Across town, the newer East Room lends sewing patterns, beginning with an equally modest gift from a tailor. Each collection now fills a wall, although volunteers still file the materials by hand.

How is the passage organized?`, [
      `It describes the decline of one collection and credits another institution with rescuing it.`,
      `It proposes two systems for filing materials and evaluates the labor each requires.`,
      `It recounts how two lending collections began and closes with an observation that applies to both.`,
      `It traces a single donation through two libraries and explains why the libraries disagreed about it.`,
    ]),
  q("December · Pekin Bank", "bank", 14, "Information and Ideas", "Central Ideas and Details", "D", `Text 1 A pale stripe on a moth’s wing can interrupt its outline when the moth rests on streaked bark. On a uniform surface the same stripe may make the insect conspicuous. Text 2 We counted the time observers needed to find paper moths. Striped cutouts took longer to find on streaked paper than on plain paper. We have yet to test whether this difference persists with a moving moth.

Which claim is consistent with both accounts?`, [
      `The paper trial establishes that living moths choose a background matching their wings.`,
      `Observers take longer to find any object on plain paper than on streaked paper.`,
      `Movement is essential for a stripe to conceal the outline of a moth.`,
      `The effect of a stripe on how easily a stationary outline can be detected depends on the background.`,
    ]),
  q("December · Pekin Bank", "bank", 15, "Information and Ideas", "Central Ideas and Details", "D", `The committee was willing to fund a rehearsal but not a full production. To ______ that distinction in the minutes, the secretary added the phrase “for a single afternoon of rehearsal only” to the description of the grant.

Which word or phrase most precisely completes the passage?`, [
      `soften`,
      `complicate`,
      `overlook`,
      `underscore`,
    ]),
  q("December · Pekin Bank", "bank", 16, "Information and Ideas", "Central Ideas and Details", "D", `To study whether short labels speed decisions, a researcher showed one group a simple choice between two short labels and a second group a choice among six long labels. The first group responded sooner. The researcher wants to test whether the shorter wording itself accounts for the difference.

Which change would best advance that goal?`, [
      `Remove the labels from both tasks and keep the original number of choices in each task.`,
      `Compare the fastest member of the first group with the slowest member of the second.`,
      `Give the group with longer labels still more choices on its next trial.`,
      `Give both groups the same number of choices while varying the length of the labels.`,
    ]),
  q("December · Pekin Bank", "bank", 17, "Information and Ideas", "Central Ideas and Details", "C", `These notes concern impressions on pottery fragments. + Type R impressions have a repeated notch every sixth tooth mark. + Type S impressions have evenly spaced tooth marks without a notch. + In a reconstruction, a chipped six-tooth wheel produced the Type R pattern. + A-straight comb with intact teeth produced the Type S pattern.

Which sentence uses the reconstruction to support a claim about how Type R was made?`, [
      `The intact comb produced a pattern, establishing that all the ancient potters had two tools.`,
      `Both patterns contain tooth marks, so they must have been made with the same straight comb.`,
      `A damaged wheel is a plausible tool for Type R because rolling one reproduced its regularly recurring notch.`,
      `Type S lacks a notch, a difference one can observe without reconstructing either tool.`,
    ]),
  q("December · Pekin Bank", "bank", 18, "Standard English Conventions", "Form, Structure, and Sense", "B", `The front of the trial coin carried a portrait in ______ the reverse showed a tree cut into the metal.

Which choice completes the text according to the conventions of Standard English?`, [
      `relief on`,
      `. relief;`,
      `relief,`,
      `relief`,
    ]),
  q("December · Pekin Bank", "bank", 19, "Information and Ideas", "Central Ideas and Details", "B", `For an exhibition about everyday design, a curator chose a plain white teacup over an ornate one from the same factory. The ornate cup had won a prize, but its handle had been made by a separate studio. The handle on the white cup had been shaped by the factory’s own workers, whose decisions the exhibition sought to document.

Why did the curator favor the white cup?`, [
      `The studio responsible for its handle supplied both cups.`,
      `Its handle provides evidence of design choices made at the factory itself.`,
      `It won a prize specifically for the shape of its handle.`,
      `Its decoration was more typical of the exhibition’s other prizewinners.`,
    ]),
  q("December · Pekin Bank", "bank", 20, "Expression of Ideas", "Transitions", "A", `On the valley floor the surveyors could drive stakes directly into deep soil. Along the rim, ______ a thin layer of soil covered solid rock, so the crew anchored its markers in drilled holes.

Which transition most logically connects the ideas in the text?`, [
      `in contrast,`,
      `in consequence,`,
      `similarly,`,
      `for instance,`,
    ]),
  q("December · Pekin Bank", "bank", 21, "Information and Ideas", "Central Ideas and Details", "A", `These are a student’s notes on a collection of maps. + A folded map was found in a clock case at the Bell Street depot. + The depot is in North Harbor. + The map shows a rail line from North Harbor to Alder. + The county archive in Alder now keeps the map.

Which sentence uses the notes to specify the place of discovery?`, [
      `The map turned up inside a clock case at North Harbor’s Bell Street depot.`,
      `The clock case and the rail map are linked to the history of the same route.`,
      `The county archive in Alder now keeps a map of the line to North Harbor.`,
      `Two towns, North Harbor and Alder, appear on the folded map.`,
    ]),
  q("December · Pekin Bank", "bank", 22, "Standard English Conventions", "Form, Structure, and Sense", "B", `The estuary has two channels. The eastern channel is deep even at low ______ its shallow floor, the western channel can be crossed on foot for part of the day.

Which choice completes the text according to the conventions of Standard English?`, [
      `tide, because of`,
      `tide. Because of`,
      `tide. Because,`,
      `tide because of`,
    ]),
  q("December · Pekin Bank", "bank", 23, "Expression of Ideas", "Transitions", "C", `Lea replaced the numbered seats at a workshop with a single curved bench. ______ she made it possible for a group of five to sit together without moving any furniture.

Which transition most logically connects the ideas in the text?`, [
      `Previously,`,
      `For comparison,`,
      `In doing so,`,
      `In spite of this,`,
    ]),
  q("December · Pekin Bank", "bank", 24, "Information and Ideas", "Command of Evidence", "A", `Document scanner performance
| Scanner | Speed (pages/min) | Typical error (mm) |
|---|---|---|
| Alder | 20 | 0.7 |
| Cedar | 16 | 0.4 |
| Fir | 18 | 0.6 |
| Pine | 12 | 0.2 |

A technician has selected the scanner with the smallest typical error among those that process at least 15 pages per minute.

Which choice uses the table to identify the scanner and justify the choice?`, [
      `Cedar qualifies at 16 pages per minute and has a smaller error than either of the faster qualifying scanners.`,
      `Alder qualifies because greater speed always coincides with smaller error in the table.`,
      `Fir qualifies at 18 pages per minute and has a smaller error than Cedar.`,
      `Pine qualifies because it has the smallest error in the table, regardless of speed.`,
    ]),
  q("December · Pekin Bank", "bank", 25, "Information and Ideas", "Central Ideas and Details", "D", `Students learned two sets of map symbols and later took a memory test. Set A was taught with gestures and Set B without them. A fire drill interrupted the teaching of B but not A. Students recalled A more accurately. If a researcher attributes the entire difference to gestures, the interruption could cause the researcher to ______.

Which choice best completes the reasoning?`, [
      `rule out a benefit of gestures simply because the same students learned both sets`,
      `infer that neither set could be learned unless the lesson was interrupted`,
      `underestimate the benefit of gestures, since the drill increased the time devoted to that set`,
      `overestimate the benefit of gestures, since the drill may have reduced recall of the set taught without them`,
    ]),
  q("December · Pekin Bank", "bank", 26, "Information and Ideas", "Central Ideas and Details", "A", `A student recorded these notes. + A counterweight is a mass attached to a mechanism. + In one theater, ropes connect counterweights to overhead scenery. + The weights move down when the scenery is raised. + Their downward pull offsets part of the weight of the scenery.

Which sentence best explains what the counterweights do in this theater?`, [
      `As they descend, the counterweights help lift the scenery by offsetting part of its weight.`,
      `The theater uses a mechanism that includes masses attached to ropes.`,
      `Ropes connect the overhead scenery to other parts of the mechanism.`,
      `Some scenery is stored above the stage, where the audience cannot see it.`,
    ]),
  q("December · Pekin Bank", "bank", 27, "Craft and Structure", "Cross-Text Connections", "B", `Text 1 A neighborhood oral-history project should keep the pauses in its recordings. When a baker takes a long breath before naming the shop that closed, the wait tells a listener something a transcript cannot. Text 2 The public edition of an interview is usually easier to follow after long silences have been cut. People listening on a short commute may abandon a story that seems to have stopped.

How would the writer of Text 1 most likely respond to the editing practice proposed in Text 2?`, [
      `By attributing short listening sessions entirely to the poor quality of published interviews.`,
      `By pointing out that an edit meant to retain listeners can also remove part of what a speaker communicates.`,
      `By agreeing that the baker’s particular pause should be cut because its meaning is unclear.`,
      `By arguing that a written transcript preserves every meaningful feature of a pause.`,
    ]),
  q("December · Pekin Bank", "bank", 28, "Information and Ideas", "Central Ideas and Details", "B", `In a print shop, a sheet can tell the story of an error more clearly than the finished book can. ++On one proof, the word “harbor” appears twice, and a penciled loop instructs the printer to remove its second appearance.++ By the time the book reaches a reader, both the error and the instruction have disappeared.

What role does the underlined sentence play?`, [
      `It questions whether the word in the proof was ever duplicated.`,
      `It gives a concrete instance of the evidence preserved by an intermediate sheet.`,
      `It proposes a new method of preventing errors in published books.`,
      `It explains why readers usually prefer a proof to a finished book.`,
    ]),
  q("December · Pekin Bank", "bank", 29, "Standard English Conventions", "Form, Structure, and Sense", "A", `A row of narrow windows above the looms ______ light onto the workbenches even when the courtyard below is in shadow.

Which choice completes the text according to the conventions of Standard English?`, [
      `directs`,
      `have directed`,
      `direct`,
      `are directing`,
    ]),
  q("December · Pekin Bank", "bank", 30, "Standard English Conventions", "Form, Structure, and Sense", "C", `When an audience member whispers near the center of the empty dome, a listener across the room can hear the ______ travels along the curved wall.

Which choice completes the text according to the conventions of Standard English?`, [
      `whisper; the sound that`,
      `whisper the sound`,
      `whisper. The sound`,
      `whisper, the sound`,
    ]),
  q("December · Pekin Bank", "bank", 31, "Expression of Ideas", "Transitions", "D", `The journal uses a double-anonymous review process. ______ neither the authors nor the reviewers are told the others’ names during evaluation.

Which transition most logically connects the ideas in the text?`, [
      `At the same time, however,`,
      `Subsequently,`,
      `On the contrary,`,
      `In other words,`,
    ]),
  q("December · Pekin Bank", "bank", 32, "Information and Ideas", "Central Ideas and Details", "B", `A good aerial photograph and a good street directory are ______ aids to a historian: the photograph shows where a demolished courtyard stood, while the directory supplies the names of the people who lived around it.

Which word or phrase most precisely completes the passage?`, [
      `interchangeable`,
      `complementary`,
      `incidental`,
      `redundant`,
    ]),
  q("December · Pekin Bank", "bank", 33, "Information and Ideas", "Central Ideas and Details", "D", `A student collected these notes on two editions of a city plan. + The 1930 edition used dots to show wells. + The 1950 edition used dots to show survey markers. + The 1950 edition used small open circles to show wells. + Both editions used a thin line for a footpath.

Which sentence most clearly contrasts the meaning of the dots?`, [
      `Both city plans represented footpaths by drawing thin lines.`,
      `In addition to dots, the second plan used small open circles.`,
      `Wells and footpaths could be located by consulting either edition of the plan.`,
      `A dot indicated a well in the 1930 plan, whereas in the 1950 plan it marked a survey point.`,
    ]),
  q("December · Pekin Bank", "bank", 34, "Information and Ideas", "Central Ideas and Details", "A", `A student gathered these notes for a gallery handout. + The Night Window is a set of prints of empty storefronts. + Sela Kim made the prints using two overlapping plates. + Kim is a printmaker who trained as a sign painter. + The gallery has displayed the series twice.

Which sentence best introduces the artist to readers who already know the series?`, [
      `Sela Kim, the printmaker behind The Night Window, trained as a sign painter.`,
      `Two plates overlap in each of the prints depicting empty storefronts.`,
      `The Night Window depicts the fronts of stores after their occupants have left.`,
      `Visitors have had two opportunities to see the series at the gallery.`,
    ]),
  q("December · Pekin Bank", "bank", 35, "Information and Ideas", "Central Ideas and Details", "A", `Two kinds of reeds grow together along a pond. In a greenhouse trial, reed P formed seeds only after at least six weeks of shallow flooding, but reed Q formed seeds after as little as two weeks. The plants otherwise experienced the same conditions. In a year when the pond’s edge was shallowly flooded for four weeks, a botanist found seeds of Q there but none of P. The greenhouse results suggest that ?

Which explanation fits the observations most directly?`, [
      `the duration of flooding may have been sufficient for Q to set seed but too short for P`,
      `Qproduced seeds by shortening the time that the pond remained flooded`,
      `holding water at a shallow depth prevented both reeds from producing seeds outdoors`,
      `reed Q must always receive less water than reed P receives in the same pond`,
    ]),
  q("December · Pekin Bank", "bank", 36, "Standard English Conventions", "Boundaries", "A", `Three runners shared the lead for the first lap. The youngest runner, ______ took the inside lane on the second lap.

Which choice completes the text according to the conventions of Standard English?`, [
      `Ava Chen,`,
      `Ava Chen:`,
      `Ava Chen;`,
      `Ava Chen`,
    ]),
  q("December · Pekin Bank", "bank", 37, "Expression of Ideas", "Transitions", "B", `To exhibit a long scroll without unrolling it completely, a curator wound its ends around two rollers. ______ she made it possible to change the visible scene while keeping most of the paper supported.

Which transition most logically connects the ideas in the text?`, [
      `On the contrary,`,
      `By doing so,`,
      `As an alternative,`,
      `For instance,`,
    ]),
  q("December · Pekin Bank", "bank", 38, "Information and Ideas", "Central Ideas and Details", "C", `The ferry timetable lists eight departures after dark. Yet at the dock, travelers find a chain across the gate after the sixth. Until the operator revises either the schedule or its practice, the posted times will continue to ______ passengers who plan to take the last boat.

Which word or phrase most precisely completes the passage?`, [
      `detain`,
      `outnumber`,
      `mislead`,
      `reimburse`,
    ]),
  q("December · Pekin Bank", "bank", 39, "Information and Ideas", "Central Ideas and Details", "B", `Mean mass gain after soaking
| Soak time (min) | Red clay | Gray clay |
|---|---|---|
| 10 | 7% | 5% |
| 20 | 12% | 9% |
| 30 | 11% | 13% |

A student proposed that longer soak times ______ always produced a greater mean increase in the mass of the clay samples. The student compared only samples of the same clay. 
Which pair of observations provides a counterexample?`, [
      `Gray clay gained 5% after 10 minutes and 9% after 20 minutes.`,
      `Red clay gained 12% after 20 minutes but only 11% after 30 minutes.`,
      `Red clay and gray clay gained different percentages after 10 minutes.`,
      `The greatest gain recorded for gray clay occurred after 30 minutes.`,
    ]),
  q("December · Pekin Bank", "bank", 40, "Standard English Conventions", "Boundaries", "C", `The floor of the gallery—unlike the walls, which had been painted several times since the gallery ______ still bore the original stencil pattern.

Which choice completes the text according to the conventions of Standard English?`, [
      `opened;`,
      `opened`,
      `opened—`,
      `opened,`,
    ]),
  q("December · Pekin Bank", "bank", 41, "Information and Ideas", "Central Ideas and Details", "B", `For years the town band kept its handwritten scores in a locked cupboard. Once volunteers made digital copies freely available, the music began to ______ far beyond the town, turning up in concert programs on another continent.

Which word or phrase most precisely completes the passage?`, [
      `falter`,
      `circulate`,
      `originate`,
      `converge`,
    ]),
  q("December · Pekin Bank", "bank", 42, "Standard English Conventions", "Form, Structure, and Sense", "D", `Carrying water samples through knee-deep snow, ______ before the last ferry left.

Which choice completes the text according to the conventions of Standard English?`, [
      `there was little time for the volunteers to reach the dock`,
      `the dock was reached by the volunteers`,
      `the ferry schedule worried the volunteers`,
      `the volunteers reached the dock`,
    ]),
  q("December · Pekin Bank", "bank", 43, "Information and Ideas", "Central Ideas and Details", "D", `A box of nineteenth-century menus offered cheap coffee in every month but listed fresh pears only in September. A second box, from a merchant who supplied the restaurant, records coffee purchases each month and pear deliveries only in late summer. Assuming the records are complete, the pattern on the menus most likely reflects ______.

Which completion is best supported?`, [
      `adecision to rename a single item at different times of year`,
      `astronger year-round demand for pears than for coffee`,
      `an increase in the price of coffee whenever pears arrived`,
      `adifference in when the restaurant could obtain the two items`,
    ]),
  q("December · Pekin Bank", "bank", 44, "Information and Ideas", "Central Ideas and Details", "B", `In an original story, two siblings inherit a boat. A reader argues that Lin, who calls it a nuisance, is already imagining a future in which she keeps it.

Which line from the story would best support that reading?`, [
      `“Lin handed over the rusted key and let Joel open the shed.”`,
      `“While telling Joel what a burden the boat would be, Lin measured the transom for the name she had picked.”`,
      `“The hull had been blue once, although Joel could find no two boards that were now the same shade.”`,
      `“Lin asked the harbor master for a list of dealers who bought boats in any condition.”`,
    ]),
  q("December · Pekin Bank", "bank", 45, "Craft and Structure", "Words in Context", "C", `Nico called the campsite a bargain. “A bargain it may be,” his sister answered, looking at the bare slope between their tent and the sea, “but it strikes me as rather exposed.” Before dark she moved the tent behind a rise that broke the wind.

In this context, “exposed” most nearly means what?`, [
      `Uncovered by investigation`,
      `Publicized`,
      `Unprotected`,
      `Revealed`,
    ]),
  q("December · Pekin Bank", "bank", 46, "Information and Ideas", "Central Ideas and Details", "B", `Two surveys of street trees appear to disagree sharply until one notices that the first counts each trunk and the second counts each planting site. A site can hold several trunks. Thus the apparent conflict can be ______ by attending to the surveys’ different units of observation.

Which word or phrase most precisely completes the passage?`, [
      `intensified`,
      `resolved`,
      `anticipated`,
      `replicated`,
    ]),
  q("December · Pekin Bank", "bank", 47, "Information and Ideas", "Central Ideas and Details", "B", `The curator doubted that the portrait had been painted in winter. A dated entry in the sitter’s journal, describing a July afternoon spent posing in precisely the clothing shown, did much to ______ that doubt.

Which word or phrase most precisely completes the passage?`, [
      `dispel`,
      `substantiate`,
      `disguise`,
      `overlook`,
    ]),
  q("December · Pekin Bank", "bank", 48, "Standard English Conventions", "Form, Structure, and Sense", "D", `The audio guide invites visitors to locate the river on a map, follow its bends with a finger, and ______ where the old bridge crossed it.

Which choice completes the text according to the conventions of Standard English?`, [
      `identification of`,
      `identifying`,
      `identified`,
      `identify`,
    ]),
  q("December · Pekin Bank", "bank", 49, "Information and Ideas", "Central Ideas and Details", "D", `A team estimating the age of a boardwalk counted annual rings on the exposed ends of its planks. Most counts clustered near sixty. ++A plank cut from the center of an old tree, however, can contain sixty rings on the day the plank is laid.++ The team therefore searched for dated receipts from local sawmills.

What does the underlined sentence contribute to the passage?`, [
      `It identifies the particular year the sawmills supplied the boardwalk’s planks.`,
      `It presents evidence that most of the planks were cut from the same tree.`,
      `It explains why the team initially preferred invoices to physical evidence.`,
      `It identifies a reason the ring counts alone cannot establish the date of construction.`,
    ]),
  q("December · Pekin Bank", "bank", 50, "Information and Ideas", "Central Ideas and Details", "B", `Sensor error by cabinet temperature (absolute error, units)
| Temperature | Sleeve P | Sleeve Q |
|---|---|---|
| 10°C | 2.2 | 3 |
| 20°C | 1.2 | 2.1 |
| 30°C | 2.8 | 1.6 |

A technician tested two protective sleeves for a sensor at three cabinet temperatures. The maker of sleeve P claimed that its sleeve kept the reading closer to a reference value than sleeve Q did at every temperature. Lower error means a closer reading.

Which statement best evaluates the claim using the chart?`, [
      `The claim held only at 30°C, when P’s error was greater than Q’s.`,
      `P had lower error at 10°C and 20°C, but Q had lower error at 30°C.`,
      `The two sleeves had identical errors at 10°C and again at 30°C.`,
      `P had lower error at all three temperatures because its error decreased between 10°C and 20°C.`,
    ]),
  q("December · Pekin Bank", "bank", 51, "Craft and Structure", "Text Structure and Purpose", "D", `A row of identical clay tiles stands outside the geology building. Each spring, a class weighs the tiles and photographs their surfaces. At first the differences from one year to the next were too slight to see. The first class graduated long ago, but its measurements now allow current students to distinguish a slow loss of material from the much larger variations caused by rain on weighing day.

What is the main purpose of the passage?`, [
      `To determine which year’s rainfall caused the greatest loss of material.`,
      `To argue that photographs of tiles are always more reliable than measurements of mass.`,
      `To explain why the first class abandoned its attempt to measure changes in the tiles.`,
      `To show how a continuing class project made gradual change measurable.`,
    ]),
  q("December · Pekin Bank", "bank", 52, "Information and Ideas", "Central Ideas and Details", "A", `A critic claims that the choreographer of Landing did more than place hand gestures from signed conversations beside ordinary stage movement. The choreography, the critic argues, transferred a feature of those gestures into the organization of the dancers’ larger movements.

Which comment from a reviewer most directly supports the critic’s claim?`, [
      `“The way a signer marks two positions in space and returns to them becomes the pattern of the dancers’ journeys across the floor.”`,
      `“The hand movements were clearest when a dancer stood still under the center light.”`,
      `“A conversation in the foyer introduced many visitors to the performers before the work began.”`,
      `“Some of the gestures in the first scene reappeared without alteration in the program photographs.”`,
    ]),
  q("December · Pekin Bank", "bank", 53, "Information and Ideas", "Central Ideas and Details", "B", `A crease across a paper model can be helpful when it marks an intended fold. An extra crease, however, may ______ the model by making a panel buckle when it should remain flat.

Which word or phrase most precisely completes the passage?`, [
      `precede`,
      `compromise`,
      `duplicate`,
      `reinforce`,
    ]),
  q("December · Pekin Bank", "bank", 54, "Standard English Conventions", "Boundaries", "A", `The county tested three paving materials. The least expensive of the three, crushed ______ was also the quickest to spread.

Which choice completes the text according to the conventions of Standard English?`, [
      `gravel,`,
      `gravel;`,
      `gravel:`,
      `gravel`,
    ]),
  q("December · Pekin Bank", "bank", 55, "Expression of Ideas", "Transitions", "D", `A photographer can keep a moving cyclist sharp by following the rider with the camera. The stationary buildings behind the rider, ______ often appear as streaks across the image.

Which transition most logically connects the ideas in the text?`, [
      `for instance,`,
      `likewise,`,
      `in other words,`,
      `by contrast,`,
    ]),
  q("December · Pekin Bank", "bank", 56, "Standard English Conventions", "Form, Structure, and Sense", "D", `Having sorted the fragments by thickness and matched their broken edges, ______ the bowl’s original dimensions.

Which choice completes the text according to the conventions of Standard English?`, [
      `there was enough information for reconstructing`,
      `the outline of the rim revealed`,
      `the arrangement of pieces revealed`,
      `the conservators could reconstruct`,
    ]),
  q("December · Pekin Bank", "bank", 57, "Information and Ideas", "Central Ideas and Details", "C", `A team testing a timetable program generated routes with the same number of stops. On some routes the stops were evenly spaced. On others they clustered near one end. Still others placed almost all stops near the middle. Real routes were reserved for a later trial. The team wanted to know whether the program could adapt when the spacing changed and the number of stops did not.

Which statement best describes a deliberate feature of the test routes?`, [
      `They placed all stops near the middle so that spacing would not affect results.`,
      `They reproduced the exact spacing of the real routes reserved for the later trial.`,
      `They varied the arrangement of stops while holding the stop count constant.`,
      `They varied the number of stops to identify the longest route the program could handle.`,
    ]),
  q("December · Pekin Bank", "bank", 58, "Information and Ideas", "Central Ideas and Details", "D", `Microphone specifications Model Mass (g) Cable length (m) Iris 168 5 Lark 180 6 Nova 193 8 Piper ++152++ 3 A technician needs the microphone that weighs less than 180 grams and has the longest cable among the microphones meeting that weight limit.

Which selection satisfies both requirements?`, [
      `Lark, which has a 6-meter cable and weighs 180 grams.`,
      `Piper, which weighs 152 grams and has a 3-meter cable.`,
      `Nova, which has the longest cable listed, at 8 meters.`,
      `Iris, which weighs 168 grams and has a 5-meter cable.`,
    ]),
  q("December · Pekin Bank", "bank", 59, "Information and Ideas", "Central Ideas and Details", "D", `A field guide may make the boundary between two dialects look abrupt. Recordings made in villages along the supposed boundary tell a more ______ story: one pronunciation changes gradually from west to east, while another shifts sharply two valleys farther on.

Which word or phrase most precisely completes the passage?`, [
      `chronological`,
      `uniform`,
      `conclusive`,
      `nuanced`,
    ]),
  q("December · Pekin Bank", "bank", 60, "Information and Ideas", "Central Ideas and Details", "B", `Early maps identify a building beside the river as a “mill.” Historians took that label to mean that grain was ground there. Letters from the owner describe bolts of cloth arriving unfinished and leaving the building softer and denser. A historian who accepts the letters as accurate should ______ E

Which choice most logically finishes the argument?`, [
      `assume the letters must concern a later building across the river`,
      `reconsider which process the term “mill” designated at this particular site`,
      `conclude that every mill shown on the early maps processed cloth`,
      `treat the maps as proof that the cloth was woven from grain fibers`,
    ]),
  q("December · Pekin Bank", "bank", 61, "Standard English Conventions", "Form, Structure, and Sense", "D", `Unlike the paper in the first batch, the sheets made from the second mixture ______ their shape even after several hours in the damp room.

Which choice completes the text according to the conventions of Standard English?`, [
      `retains`,
      `has retained`,
      `is retaining`,
      `retain`,
    ]),
  q("December · Pekin Bank", "bank", 62, "Standard English Conventions", "Form, Structure, and Sense", "C", `The observatory has preserved several records from its first winter, ______ them a logbook with a different sketch of a cloud on nearly every page.

Which choice completes the text according to the conventions of Standard English?`, [
      `among are`,
      `among,`,
      `among`,
      `among;`,
    ]),
  q("December · Pekin Bank", "bank", 63, "Expression of Ideas", "Transitions", "B", `A bookbinder backed the brittle sheet with thin paper. The backing shared the strain whenever the page was turned. That redistribution of force, ______ reduced the risk of a new tear.

Which transition most logically connects the ideas in the text?`, [
      `for example,`,
      `inturn,`,
      `on the contrary,`,
      `by comparison,`,
    ]),
  q("December · Pekin Bank", "bank", 64, "Information and Ideas", "Central Ideas and Details", "A", `A printmaker wanted every impression in a series to have a different pattern of fine cracks. The brittleness of the coating, ordinarily a defect, therefore ______ her purpose.

Which word or phrase most precisely completes the passage?`, [
      `served`,
      `obscured`,
      `preceded`,
      `complicated`,
    ]),
  q("December · Pekin Bank", "bank", 65, "Expression of Ideas", "Transitions", "B", `In a shadow play, an actor draws a paper figure closer to the lamp while keeping the lamp and screen fixed. ______ the shadow cast by the figure grows larger on the screen.

Which transition most logically connects the ideas in the text?`, [
      `By contrast,`,
      `As the figure moves,`,
      `Asan alternative,`,
      `Before that movement begins,`,
    ]),
  q("December · Pekin Bank", "bank", 66, "Information and Ideas", "Central Ideas and Details", "D", `During a festival, an exhibit moved its free admission hour from noon to three. Reservations rose at three and fell at noon, while the total number of daily visitors stayed about the same. A planner concluded that the change mostly shifted visits people would have made anyway. That interpretation assumes that L

Which assumption matters most to the planner’s conclusion?`, [
      `all visitors to the festival followed exactly the same route through the exhibits`,
      `the exhibit’s daily limit was smaller than the number of people who wanted to attend for free`,
      `there were fewer employees at the exhibit at three than there had been at noon`,
      `many of the people arriving at three were able and willing to visit at noon under the previous schedule`,
    ]),
  q("December · Pekin Bank", "bank", 67, "Information and Ideas", "Central Ideas and Details", "C", `Traces of an old shoreline are difficult to date from their elevation alone: a former shore may sit high above the sea because the land rose after the water receded. Shells embedded in a beach ridge offer a different clue. If they were deposited while alive, their age is evidence of when the water reached the ridge. But shells moved there from an older deposit would make the ridge appear older than it is.

Which description best captures the structure of the passage?`, [
      `It traces a method from its early failures to a revised version that removes all uncertainty.`,
      `It presents two explanations for a rising sea and rejects both on the basis of the same observation.`,
      `It identifies a problem with one indicator, introduces another, and specifies a condition that limits the second indicator’s usefulness.`,
      `It describes how a beach ridge forms and uses that account to calculate a particular ridge’s age.`,
    ]),
  q("December · Pekin Bank", "bank", 68, "Standard English Conventions", "Form, Structure, and Sense", "D", `Working with small gears, ______ whether the teeth meet evenly.

Which choice completes the text according to the conventions of Standard English?`, [
      `alens helps the watchmaker check`,
      `it is possible for the watchmaker to check`,
      `the position of the lens reveals`,
      `the watchmaker uses a lens to check`,
    ]),
  q("December · Pekin Bank", "bank", 69, "Information and Ideas", "Central Ideas and Details", "A", `Noor had never cared to attend the Saturday auction. This time she came early and chose a chair by the entrance, When her cousin asked whether she meant to bid on the blue cabinet, she shook her head. “Its maker said he would be here,” she said, taking a notebook out of her bag. “I want to know how he made the doors slide so quietly.”

Why does Noor attend the auction?`, [
      `She hopes to ask a craftsperson about the construction of the cabinet.`,
      `She has agreed to keep a written record of the prices paid.`,
      `She wants to find out whether a cabinet she made has been sold.`,
      `She expects her cousin to make a bid on her behalf.`,
    ]),
  q("December · Pekin Bank", "bank", 70, "Information and Ideas", "Central Ideas and Details", "C", `A tool library and a repair café share a storefront. The library lends drills and saws for home projects. When a borrowed tool comes back damaged, café volunteers often restore it. In return, the library lends the café specialized equipment for its busiest sessions. Neither organization could offer quite the same service at its present budget without the other.

Which statement best captures the central idea?`, [
      `The tool library would save money by ending its arrangement with the café.`,
      `The repair café’s greatest expense is replacing tools that its volunteers damage.`,
      `Two organizations extend what each can offer by sharing equipment and repair work.`,
      `Drills and saws are the only tools worth lending to groups that repair things.`,
    ]),
  q("December · Pekin Bank", "bank", 71, "Standard English Conventions", "Boundaries", "A", `At the end of the footpath, a single feature—a low wall built from pale local ______ separates the flower beds from the meadow.

Which choice completes the text according to the conventions of Standard English?`, [
      `stone—`,
      `stone,`,
      `stone;`,
      `stone`,
    ]),
  q("December · Pekin Bank", "bank", 72, "Information and Ideas", "Central Ideas and Details", "B", `Researchers suspect that a beetle turns toward a patch of wet soil because of the odor above it. In an initial trial the wet patch was also darker than the dry surroundings, so either smell or sight could explain the beetle’s approach.

Which follow-up result would most directly support the odor explanation?`, [
      `When both patches were wet and equally dark, roughly half the beetles approached each patch.`,
      `With the two patches hidden behind identical screens, beetles favored the screen through which air from the wet patch flowed.`,
      `Beetles favored a dark wet patch over a pale dry patch in a second, larger arena.`,
      `Beetles generally moved faster in bright light than under dim light.`,
    ]),
  q("December · Pekin Bank", "bank", 73, "Information and Ideas", "Central Ideas and Details", "B", `In a preliminary model of a commuter network, each station was represented by a dot, and all dots initially had the same size. The analyst then ______ each dot according to the station’s average passenger count, making busy interchanges stand out on the map.

Which word or phrase most precisely completes the passage?`, [
      `dispersed`,
      `scaled`,
      `reconciled`,
      `inferred`,
    ]),
  q("December · Pekin Bank", "bank", 74, "Information and Ideas", "Central Ideas and Details", "C", `At a rehearsal, the stage manager moved a ticking clock from a low stool to the top of a cabinet. She expected the actor at the back of the room to hear it more readily. Instead, the actor reported that the tick had been loudest on the stool. A sound technician noticed that the hollow stool vibrated with each tick.

Which observation ran counter to the stage manager’s expectation?`, [
      `The sound technician could hear a tick that the actor had missed altogether.`,
      `The clock ticked less often after it was lifted onto the cabinet.`,
      `The actor heard the clock more clearly at the lower of the two positions.`,
      `The actor heard a hollow stool vibrate even after the clock was removed.`,
    ]),
  q("December · Pekin Bank", "bank", 75, "Standard English Conventions", "Form, Structure, and Sense", "D", `Perched on a narrow shelf above the inlet, ______ for sailors approaching from the east.

Which choice completes the text according to the conventions of Standard English?`, [
      `the eastern approach offers a view`,
      `sailors use the lighthouse as a landmark`,
      `there is a landmark that sailors recognize`,
      `the lighthouse serves as a landmark`,
    ]),
  q("December · Pekin Bank", "bank", 76, "Standard English Conventions", "Form, Structure, and Sense", "C", `The kiln cools unevenly after the fire is put out, its thick stone floor ______ heat long after the air inside has cooled.

Which choice completes the text according to the conventions of Standard English?`, [
      `has retained`,
      `will retain`,
      `retaining`,
      `retains`,
    ]),
  q("December · Pekin Bank", "bank", 77, "Expression of Ideas", "Transitions", "A", `Seen from the street, the gold lettering on the theater seems to glow from within. ______ the letters contain no bulbs. Lamps concealed in the cornice above them light their polished faces.

Which transition most logically connects the ideas in the text?`, [
      `In fact,`,
      `For the same reason,`,
      `Subsequently,`,
      `Asa result,`,
    ]),
  q("December · Pekin Bank", "bank", 78, "Expression of Ideas", "Transitions", "D", `A railway museum lets visitors turn the handle on a stationary handcar. ______ the car is bolted to the floor for safety, so turning the handle moves the wheels without moving the car across the room.

Which transition most logically connects the ideas in the text?`, [
      `For the opposite reason,`,
      `By comparison,`,
      `Earlier,`,
      `Of course,`,
    ]),
  q("December · Pekin Bank", "bank", 79, "Expression of Ideas", "Transitions", "B", `To make a map of the channel, Arun first marked the shoreline at low tide. He spent the next hour measuring depths offshore. ______ he transferred both sets of measurements to the same sheet of tracing paper.

Which transition most logically connects the ideas in the text?`, [
      `Likewise,`,
      `Finally,`,
      `For instance,`,
      `On the contrary,`,
    ]),
  q("December · Pekin Bank", "bank", 80, "Expression of Ideas", "Transitions", "C", `A layer of cork slows the escape of heat from the box. The slower heat loss, ______ gives the team more time to carry the sample to the measuring station.

Which transition most logically connects the ideas in the text?`, [
      `for example,`,
      `on the contrary,`,
      `in turn,`,
      `by comparison,`,
    ]),
  q("December · Pekin Bank", "bank", 81, "Information and Ideas", "Central Ideas and Details", "D", `Items received and returned to use
| Workshop | Received | Returned to use |
|---|---|---|
| East | 50 | 45 |
| North | 56 | 42 |
| South | 80 | 48 |
| West | 100 | 64 |

A report orders four repair workshops from highest to lowest by the share of the items they received that they returned to use.

Where does North rank by that measure?`, [
      `Below every other workshop because it repaired the fewest items.`,
      `Tied with West and below East.`,
      `Above East but below South and West.`,
      `Below East but above West and South.`,
    ]),
  q("December · Pekin Bank", "bank", 82, "Standard English Conventions", "Form, Structure, and Sense", "D", `Thin strips of veneer, including one no wider than a matchstick, ______ across the surface of the repaired cabinet in a fan pattern.

Which choice completes the text according to the conventions of Standard English?`, [
      `has extended`,
      `is extending`,
      `extends`,
      `extend`,
    ]),
  q("December · Pekin Bank", "bank", 83, "Information and Ideas", "Central Ideas and Details", "C", `These notes describe a listening survey at three outdoor pools. + Visitors rated their ability to understand announcements before and after new speakers were installed. + Average ratings rose at all three pools. + The increases were 2 points, 7 points, and 11 points on the same 100-point scale. + The pools served neighborhoods of different sizes.

Which generalization stays within the evidence?`, [
      `Replacing speakers improved ratings by at least 7 points at each pool.`,
      `Every visitor at all three pools rated the new speakers more highly than the old ones.`,
      `Visitors at each surveyed pool reported clearer announcements on average, although the size of the improvement varied.`,
      `Announcements become clearer in direct proportion to the size of a neighborhood.`,
    ]),
  q("December · Pekin Bank", "bank", 84, "Standard English Conventions", "Form, Structure, and Sense", "A", `When the exhibition opened yesterday, one of the two rooms ______ almost bare, although both had been crowded with tools the night before.

Which choice completes the text according to the conventions of Standard English?`, [
      `was`,
      `are`,
      `have been`,
      `were`,
    ]),
  q("December · Pekin Bank", "bank", 85, "Information and Ideas", "Central Ideas and Details", "C", `Every Friday, residents pushing strollers or using wheelchairs mark an online map when they meet a curb without a ramp. A maintenance crew checks the marked intersections and estimates the work each needs. When several requests concern the same route to a clinic, the crew can schedule repairs along the whole route in one trip.

How do the residents’ reports help the crew?`, [
      `They allow volunteers to approve completed repairs on behalf of the city.`,
      `They establish how many people enter the clinic each Friday.`,
      `They reveal barriers that can be addressed together along a frequently reported route.`,
      `They give exact construction costs before a worker visits an intersection.`,
    ]),
  q("December · Pekin Bank", "bank", 86, "Standard English Conventions", "Form, Structure, and Sense", "A", `While ______ a footbridge for a drawing class, the students noticed that its reflection completed a circle beneath the arch.

Which choice completes the text according to the conventions of Standard English?`, [
      `sketching`,
      `sketched`,
      `sketches`,
      `to sketch`,
    ]),
  q("December · Pekin Bank", "bank", 87, "Information and Ideas", "Central Ideas and Details", "C", `To study changes in household lighting, a historian counted lamps in old sales catalogs. The number of models doubled over one decade. A newly found set of factory ledgers, however, shows that nearly all the new model names referred to minor variations of two lamps, and that total sales stayed level. The historian can still use the catalogs as evidence for an expansion in ______ 4

Which choice most precisely completes the text?`, [
      `household purchases, since each new catalog name represents a separate purchase`,
      `the number of factories, since each model required a separate production site`,
      `. the variety of models marketed, while treating growth in the number of lamps bought as a separate claim`,
      `light produced per lamp, since minor variations usually increase a lamp’s output`,
    ]),
  q("December · Pekin Bank", "bank", 88, "Information and Ideas", "Central Ideas and Details", "C", `Visits to three reading rooms in one day
| Room | Visits | Mean visit (min) |
|---|---|---|
| Ash | 90 | 30 |
| Birch | 120 | 20 |
| Elm | 75 | 24 |

A reading-room supervisor noticed that the room with the most daily visitors did not have the most hours of use. The supervisor multiplied visits by mean visit length to compare total time.

Which statement accurately illustrates the observation?`, [
      `Elm had 75 visits totaling 50 hours, which put it ahead of Ash.`,
      `Ash had fewer visits than Elm but the same total hours as Birch.`,
      `Birch had 120 visits totaling 40 hours, while Ash had 90 totaling 45 hours.`,
      `Birch had both the most visits and the most total hours because 120 exceeds 90.`,
    ]),
  q("December · Pekin Bank", "bank", 89, "Information and Ideas", "Central Ideas and Details", "B", `An indexer had listed a diary entry about a winter flood under “weather.” For a reader tracing the history of a particular bridge, however, that heading was too ______. The indexer added entries for the river, the street, and the bridge itself.

Which word or phrase most precisely completes the passage?`, [
      `contemporary`,
      `general`,
      `speculative`,
      `technical`,
    ]),
  q("December · Pekin Bank", "bank", 90, "Information and Ideas", "Central Ideas and Details", "A", `A student took notes on two ways of measuring the width of a canyon. + The echo method times a sound traveling to the far wall and back. + The light method times a flash traveling to the far wall and back. + The speed of sound is much lower than the speed of light. + Either method can be used from one side of the canyon.

Which sentence emphasizes a feature that the methods share?`, [
      `Both methods let an observer on one side estimate the width by timing a signal’s round trip.`,
      `One method uses light, a signal that travels far faster than sound.`,
      `Anecho is reflected sound, whereas a flash of light can be reflected without an audible echo.`,
      `A flash returns much sooner than an echo from a wall at the same distance.`,
    ]),
  q("December · Pekin Bank", "bank", 91, "Information and Ideas", "Central Ideas and Details", "C", `A student says the speaker in an original poem changes her mind about a city siren after hearing it from her brother’s boat.

Which pair of lines gives the best evidence of that change?`, [
      `“The harbor bell rang twice behind the sheds; / the siren started somewhere on our left.”`,
      `“I knew the color of the station door / before I learned the name above its frame.”`,
      `“From bed I called it noise. Out past the pier / I called that same long note the way back home.”`,
      `“My brother kept one hand upon the wheel / and watched the gulls that waited at the dock.”`,
    ]),
  q("December · Pekin Bank", "bank", 92, "Standard English Conventions", "Form, Structure, and Sense", "A", `The only clock in the rehearsal rooms that chimes on the quarter hour ______ on the landing between two flights of stairs.

Which choice completes the text according to the conventions of Standard English?`, [
      `hangs`,
      `were hanging`,
      `hang`,
      `have hung`,
    ]),
  q("December · Pekin Bank", "bank", 93, "Craft and Structure", "Text Structure and Purpose", "C", `Old harbor maps show a long wall running from the quay to the fish market. Historians generally read it as a barrier that divided two neighborhoods. ++A ledger of stall rents, however, lists doors and windows rented out along both sides of the wall.++ A researcher suggests the structure may also have drawn shoppers from the two districts together.

What function does the underlined sentence serve?`, [
      `It explains why early mapmakers chose to draw the fish market in an unusual place.`,
      `It reports the conclusion the researcher held before seeing the ledger.`,
      `It supplies evidence that invites a broader interpretation of the wall’s role.`,
      `It establishes that no part of the structure ever served as a barrier.`,
    ]),
  q("December · Pekin Bank", "bank", 94, "Information and Ideas", "Central Ideas and Details", "A", `A researcher wanted to learn whether small pools in a model river changed shape in the same way as pools in areal river after a rise in flow. The river team measured pool depth before and after a flood. The model team measured the widths of its pools at both times and measured their depths only after flow rose.

Which missing measurement most directly prevents a comparison of changes in pool depth?`, [
      `Depths in the model before its flow was increased.`,
      `Widths of the real pools after the flood.`,
      `Distances from the model pools to the nearest real pool.`,
      `The number of model pools wider than the widest real pool after the flood.`,
    ]),
  q("December · Pekin Bank", "bank", 95, "Expression of Ideas", "Transitions", "A", `The survey documented a shift in the town’s working hours after the new ferry began running. ______ it recorded a change in where commuters bought breakfast, a result that had little to do with the duration of the workday.

Which transition most logically connects the ideas in the text?`, [
      `In addition,`,
      `In other words,`,
      `For instance,`,
      `For that reason alone,`,
    ]),
  q("December · Pekin Bank", "bank", 96, "Expression of Ideas", "Transitions", "C", `Archivists found a thumb-sized drawing inside the back cover of an old road atlas. ______ in the narrow space between the binding cloth and the cardboard, someone had sketched the missing bridge.

Which transition most logically connects the ideas in the text?`, [
      `Conversely,`,
      `Previously,`,
      `There,`,
      `Inreturn,`,
    ]),
  q("December · Pekin Bank", "bank", 97, "Information and Ideas", "Central Ideas and Details", "C", `When restorers examined a mosaic floor, they found one blue tile whose dimensions and surface finish differed from those of its neighbors. Before replacing it, they wanted to ______ its origin: had the original artist set it there, or had someone repaired the floor decades later?

Which word or phrase most precisely completes the passage?`, [
      `publicize`,
      `conceal`,
      `ascertain`,
      `imitate`,
    ]),
  q("December · Pekin Bank", "bank", 98, "Information and Ideas", "Central Ideas and Details", "C", `When people talk about maps for walkers, they often count every staircase as an obstacle. ++At Larch Square. though, a broad flight of steps doubles as the neighborhood’s most popular place to++ sit. A map designed to show where people linger might give that staircase a prominent symbol.

How does the underlined sentence advance the discussion?`, [
      `It establishes that most neighborhood staircases attract large groups.`,
      `It explains why symbols for sitting places should be removed from walking maps.`,
      `It gives an example in which the same feature serves a purpose that an obstacle label would miss.`,
      `It objects to the claim that a staircase can be difficult to climb.`,
    ]),
  q("December · Pekin Bank", "bank", 99, "Information and Ideas", "Central Ideas and Details", "B", `Visitors to a market could choose between two identical stalls selling the same fruit at the same price. At noon, the east stall drew the longer line. By late afternoon the longer line was at the west stall. The shade cast by a neighboring building had also moved from east to west. Before claiming that shoppers preferred either vendor, a researcher should therefore ______

Which ending follows most logically from the observations?`, [
      `assume that the west vendor sold a different variety after noon`,
      `examine whether shoppers chose a waiting place partly for its shade`,
      `add both lines together and treat the total as the number of shoppers in the shade`,
      `compare the vendors’ prices only during the hours when both lines were empty`,
    ]),
  q("December · Pekin Bank", "bank", 100, "Information and Ideas", "Central Ideas and Details", "A", `Text 1 A box maker can match a lid to its box more closely by cutting both from the same long board. Once the board is split, the grain along the lid continues the pattern on the box. Text 2 A continuous grain pattern is a clue to how some boxes were made. Yet stains can hide a break in the pattern, so a convincing match alone cannot prove that the pieces share a board.

On which point do the authors agree?`, [
      `Cutting the pieces from one board can produce a grain pattern that continues from box to lid.`,
      `Box makers use stain primarily to show which portion of a board became the lid.`,
      `A visual match guarantees that a lid was made at the same time as its box.`,
      `A stained lid gives stronger evidence of its origin than an unstained one does.`,
    ]),
  q("December · Pekin Bank", "bank", 101, "Information and Ideas", "Central Ideas and Details", "C", `In an experiment, two groups listened to the same recorded lecture. Group A heard occasional bell tones and Group B heard none. Group A later remembered more. The organizers discovered that A had received a printed outline before the lecture, whereas B had not. If the outline itself improved recall, the difference between the groups would ______ 4

Which ending most logically follows?`, [
      `reveal how many bell tones are needed when everyone receives an outline`,
      `establish that bell tones interfere with readers’ use of an outline`,
      `exaggerate any advantage due to the bell tones alone`,
      `understate the total difference in recall that the researchers actually observed`,
    ]),
  q("December · Pekin Bank", "bank", 102, "Standard English Conventions", "Form, Structure, and Sense", "C", `Last winter, the survey team found smooth pebbles far above today’s shoreline, ______ that water once reached a higher level.

Which choice completes the text according to the conventions of Standard English?`, [
      `they suggest`,
      `has suggested`,
      `suggesting`,
      `suggest`,
    ]),
  q("December · Pekin Bank", "bank", 103, "Information and Ideas", "Central Ideas and Details", "B", `Mean daily boardings by stop
| Stop | Weekday | Weekend |
|---|---|---|
| Ridge | 180 | 120 |
| Cove | 330 | 220 |
| Mill | 410 | 160 |

A planner expects a stop with more weekday boardings to have more weekend boardings as well. Two stops in the table reverse that ranking.

Which comparison identifies the reversal and reports the supporting figures accurately?`, [
      `Ridge has fewer weekday boardings than Mill, but the two tie on weekends.`,
      `Mill exceeds Cove on weekdays, 410 to 330, but trails it on weekends, 160 to 220.`,
      `Mill exceeds Cove on both weekdays and weekends, by 80 and 60 boardings respectively.`,
      `Ridge trails Cove on weekdays, 180 to 330, but exceeds it on weekends, 120 to 220.`,
    ]),
  q("December · Pekin Bank", "bank", 104, "Information and Ideas", "Central Ideas and Details", "C", `Listeners scored short melodies for familiarity and for how easy they were to hum. To see whether melodic range influenced humming scores, a researcher compared two clips. The narrow-range clip earned a higher humming score, but it was also familiar to nearly every listener. The wide-range clip was new to most listeners. Before attributing the score difference to range, the researcher should ______

Which completion best accounts for the design of the comparison?`, [
      `assume that a familiar clip must have a narrower range than an unfamiliar one`,
      `remove the familiarity ratings and analyze the same humming scores again`,
      `compare clips that differ in range but are similarly familiar to the listeners`,
      `ask a new group to hear only the narrow-range clip`,
    ]),
  q("December · Pekin Bank", "bank", 105, "Information and Ideas", "Central Ideas and Details", "A", `Water loss over six hours WM Uncovered (2 Mesh cover Fe 10 2 8 Ems F 7. O 5 g 4 o4 Trial 1 Trial 2 Trial 3 In three trials a researcher measured water lost from identical dishes over six hours. A mesh cover allowed air through but shaded one dish in each pair. Starting volumes were equal.

Which conclusion is supported across all three trials?`, [
      `In these trials, less water was lost under the mesh, although some water was lost from every covered dish.`,
      `The uncovered dishes lost the same volume in every trial.`,
      `A covered dish lost more water than its uncovered partner whenever the uncovered loss exceeded 8 milliliters.`,
      `The mesh prevented all measurable water loss in two trials.`,
    ]),
  q("December · Pekin Bank", "bank", 106, "Information and Ideas", "Central Ideas and Details", "C", `At the ticket window, Eli put the coins back in his pocket. His cousin was already holding the tickets. In her other hand she carried the narrow red folder their aunt had given them. Eli had nearly forgotten why they were going until he saw the comer of the yellow letter inside it.

Where does Eli see the letter?`, [
      `In the pocket where he put his coins.`,
      `Between two tickets in his aunt’s hand.`,
      `In the red folder his cousin is carrying.`,
      `Under the glass of the ticket window.`,
    ]),
  q("December · Pekin Bank", "bank", 107, "Expression of Ideas", "Transitions", "A", `The antenna had been placed behind a steel panel that weakened incoming radio signals. ______ the first set of measurements understated the strength of the signal outside the building.

Which transition most logically connects the ideas in the text?`, [
      `Consequently,`,
      `Meanwhile, in a separate experiment,`,
      `For instance,`,
      `By contrast,`,
    ]),
  q("December · Pekin Bank", "bank", 108, "Standard English Conventions", "Form, Structure, and Sense", "A", `After comparing each of the unsigned postcards with a dated sample, ______ that four of the cards were written by the same hand.

Which choice completes the text according to the conventions of Standard English?`, [
      `the archivist concluded`,
      `the postcards persuaded the archivist`,
      `aconclusion reached by the archivist was`,
      `the handwriting suggested to the archivist`,
    ]),
  q("December · Pekin Bank", "bank", 109, "Standard English Conventions", "Boundaries", "B", `The mapmaker chose tracing cloth—a material valued for its resistance to tearing and its slight ______ copy the outline of the coast.

Which choice completes the text according to the conventions of Standard English?`, [
      `transparency to`,
      `transparency—to`,
      `transparency, to`,
      `transparency. To`,
    ]),
  q("December · Pekin Bank", "bank", 110, "Information and Ideas", "Central Ideas and Details", "A", `In a lake core, layers laid down each spring are pale and those deposited in autumn are dark. A pale layer and the dark layer directly above it usually form one year’s record. In one section, a wedge of coarse gravel cuts through three successive pairs. Above the wedge, intact pairs resume. The gravel could not have cut across a pair until both layers of that pair existed.

What can be inferred about the arrival of the gravel?`, [
      `It came after the deposition of all three pairs that it cuts.`,
      `It must have been deposited during the autumn represented by the lowest pair.`,
      `It arrived separately in each of the six seasons represented by those layers.`,
      `It caused the first pale layer in the core to form.`,
    ]),
  q("December · Pekin Bank", "bank", 111, "Standard English Conventions", "Boundaries", "B", `The society published its first street index in 1910, giving residents a way to find an unfamiliar ______ that year, a visitor often had to ask a shopkeeper for directions.

Which choice completes the text according to the conventions of Standard English?`, [
      `address before,`,
      `address. Before`,
      `address before`,
      `address, before`,
    ]),
  q("December · Pekin Bank", "bank", 112, "Information and Ideas", "Central Ideas and Details", "B", `Drinks served in reusable cups ME Before © After 50 ++a4 a2 a++ = 38 g 40 32 Be a B® 20 ? 10 Arcade Station Garden A café owner claimed that a change in the price of reusable cups increased the share of drinks served in them at every branch. The chart shows the share before and after the price change.

Which observation most directly challenges the word “every” in the owner’s claim?`, [
      `At Arcade, the share rose by 12 percentage points.`,
      `At Station, the share fell from 42% to 38%.`,
      `Before the change, Garden had a lower share than Station.`,
      `After the change, Arcade and Garden both had shares above 40%.`,
    ]),
  q("December · Pekin Bank", "bank", 113, "Information and Ideas", "Central Ideas and Details", "A", `Inez had promised to leave the orchard when the first basket was full. By noon four baskets stood beside the gate. ++Each time she reached for her coat, another branch seemed to lower an apple into the crook of her arm.++ The bus went by with Inez still among the trees.

What does the underlined image convey about Inez?`, [
      `She keeps finding reasons to continue a task she meant to leave.`,
      `She expects a passing driver to help pick apples from high branches.`,
      `She is irritated that the orchard requires her to gather four full baskets.`,
      `She cannot reach her coat because it is caught under a branch.`,
    ]),
  q("December · Pekin Bank", "bank", 114, "Standard English Conventions", "Boundaries", "C", `The performer recorded the sounds of the empty gym at ______ those sounds with a piano line, she created the opening of her new piece.

Which choice completes the text according to the conventions of Standard English?`, [
      `dawn blending`,
      `dawn, blending`,
      `dawn. Blending`,
      `dawn; and blending,`,
    ]),
  q("December · Pekin Bank", "bank", 115, "Information and Ideas", "Central Ideas and Details", "A", `A student noted the following. - A designer argues that an unfamiliar map symbol is easier to learn if its outline suggests its meaning, + Inatrial, people saw either a plain hexagon or a small anchor marking a ferry landing. + No legend was provided. + On the first attempt, 78% identified the anchor correctly and 31% identified the hexagon correctly.

Which sentence connects the trial result to the designer’s argument?`, [
      `The greater success with the anchor is consistent with the idea that a suggestive outline can help readers interpret an unfamiliar symbol.`,
      `The designer argued that map legends are unnecessary for every kind of symbol.`,
      `Participants saw two ways of marking a ferry landing, one of which was a plain hexagon.`,
      `The absence of a legend made the two symbols equally informative in the trial.`,
    ]),
  q("December · Pekin Bank", "bank", 116, "Information and Ideas", "Central Ideas and Details", "D", `“The carpenter drew a ++fine line around the panel. My aunt pronounced the result fine++ and insisted that no one touch the cabinet before her guests arrived.”

What do the first and second uses of “fine” mean, respectively?`, [
      `Exact and difficult to detect`,
      `Final and acceptable as payment`,
      `Excellent and delicate`,
      `Thin and excellent`,
    ]),
  q("December · Pekin Bank", "bank", 117, "Information and Ideas", "Central Ideas and Details", "D", `In a fictional diary, an apprentice sign painter claims to welcome a supervisor’s corrections. A reader argues that the apprentice inwardly resents them.

Which diary entry offers the strongest evidence for the reader’s interpretation?`, [
      `“He showed me how a second coat could cover a slip, and I tried it on a scrap of wood.”`,
      `“He had been painting shop names since before I could read them, as I told a customer this morning.”`,
      `“When he could not find his narrow brush, I looked beneath the counter and handed it to him.”`,
      `“I thanked him for the straighter line. When he went out, I turned the board around so I would not have to look at it.”`,
    ]),
  q("December · Pekin Bank", "bank", 118, "Standard English Conventions", "Form, Structure, and Sense", "C", `The chamber ensemble needed a way to signal a change of tempo without interrupting the ______ looked up, met the pianist’s eye, and tipped her bow.

Which choice completes the text according to the conventions of Standard English?`, [
      `phrase, the violinist`,
      `phrase; the violinist who`,
      `phrase. The violinist`,
      `phrase the violinist`,
    ]),
  q("December · Pekin Bank", "bank", 119, "Expression of Ideas", "Transitions", "B", `The machinist could judge tiny differences in width by touch. ______ when a gauge registered two brass strips as the same width, she correctly identified the wider one, as a more sensitive instrument later confirmed.

Which transition most logically connects the ideas in the text?`, [
      `Nevertheless,`,
      `For example,`,
      `In the meantime,`,
      `By contrast,`,
    ]),
  q("December · Pekin Bank", "bank", 120, "Standard English Conventions", "Boundaries", "D", `The field crew labeled three boxes for the crossing: the first held ink, paper, and ______ the third held the team’s food.

Which choice completes the text according to the conventions of Standard English?`, [
      `pencils; the second held spare instruments,`,
      `pencils, the second held spare instruments,`,
      `pencils, the second held spare instruments`,
      `pencils; the second held spare instruments;`,
    ]),
  q("December · Pekin Bank", "bank", 121, "Information and Ideas", "Central Ideas and Details", "D", `Because the same stretch of stream had been surveyed each spring for thirty years, the records provided an unusually ______ account of change. A single summer’s survey, however detailed, could not have shown whether the pools were gradually shifting downstream.

Which word or phrase most precisely completes the passage?`, [
      `provisional`,
      `uniform`,
      `indirect`,
      `sustained`,
    ]),
  q("December · Pekin Bank", "bank", 122, "Information and Ideas", "Central Ideas and Details", "B", `A student gathered notes on two proposals for assigning garden plots. + Proposal L uses a lottery among all eligible applicants each spring. + Proposal S gives last year’s gardeners first choice before holding a lottery. + Neither plan allows a person to hold two plots. + Both proposals reserve some plots for a school.

Which sentence identifies the difference that would matter to a returning gardener?`, [
      `Proposal L sets aside school plots before assigning plots to individuals.`,
      `Under S, returning gardeners choose before the lottery, while under L they enter it with the other eligible applicants.`,
      `Each proposal limits a gardener to one plot and sets some plots aside for a school.`,
      `Proposal S, like proposal L, uses a lottery to assign at least some garden plots.`,
    ]),
  q("December · Pekin Bank", "bank", 123, "Craft and Structure", "Text Structure and Purpose", "D", `A translator comparing two editions can ask software to flag every word that differs. The resulting list may be impressively long and perfectly accurate. Yet one substitution may reverse a promise while a hundred others merely modernize spellings. Conversely, the same words in a different order can change who makes the promise and escape a comparison based only on word counts. To assess an edition’s significance, the translator must still read the altered passages.

What is the main purpose of the passage?`, [
      `To establish that changes in spelling usually matter more than changes in word order.`,
      `To describe how a translator can assign a numerical value to every possible shift in meaning.`,
      `To argue that manual comparison is the fastest way to count words in two editions.`,
      `To explain why a precise inventory of word differences is insufficient for judging what changed in meaning.`,
    ]),
  q("December · Pekin Bank", "bank", 124, "Information and Ideas", "Central Ideas and Details", "C", `A student made the following notes about a canal. + In the valley, the hand-cut canal era lasted from 1810 to 1870. + Crews opened the Finch Canal in 1842. + Its earth banks required frequent repairs. + Later projects in the valley relied on steam-powered digging equipment.

Which sentence places the opening of the Finch Canal in its historical setting?`, [
      `Digging equipment used on later projects differed from equipment available to some earlier crews.`,
      `Crews often repaired the Finch Canal’s earth banks after it opened.`,
      `The Finch Canal opened in 1842, during the valley’s era of hand-cut canals.`,
      `The valley has had more than one canal, including the Finch Canal.`,
    ]),
  q("December · Pekin Bank", "bank", 125, "Information and Ideas", "Command of Evidence", "B", `An editor argues that a local cartoonist’s habit of recycling old drawings reflected thrift, not a lack of invention. According to the editor, the cartoonist could imagine many ways to draw a scene but disliked throwing away good paper.

Which finding would provide the strongest support for the editor’s explanation?`, [
      `A printer trimmed the margins of a drawing to make it fit a narrow column.`,
      `A sketchbook shows five distinct designs for one scene, each drawn in an unused corner of a discarded poster.`,
      `Several readers praised a scene without knowing that it had appeared before.`,
      `A receipt shows the cartoonist once bought a box of expensive ink.`,
    ]),
  q("December · Pekin Bank", "bank", 126, "Information and Ideas", "Central Ideas and Details", "B", `A student made notes for a short entry on theatrical props. + A practical prop is a stage object that actually performs its ordinary function during a performance. + An actor might turn on a working table lamp. + An actor might pour tea from a kettle. + Foam rocks can be made to look heavy.

Which entry both defines a practical prop and supplies an example?`, [
      `A foam rock can look as convincing as a kettle, even when the two objects weigh very little.`,
      `A practical prop performs its usual job onstage, as when an actor switches on a working table lamp.`,
      `An actor pouring tea can make the action visible to people seated far from the stage.`,
      `A stage might contain a lamp, a kettle, and several rocks made of foam.`,
    ]),
  q("December · Pekin Bank", "bank", 127, "Standard English Conventions", "Form, Structure, and Sense", "A", `A notch at the top of the easel allows the painter ______ the canvas without moving the easel’s feet.

Which choice completes the text according to the conventions of Standard English?`, [
      `to tilt`,
      `tilted`,
      `tilts`,
      `has tilted`,
    ]),
];

export const pkM1: Question[] = [
  q("December · Pekin Module 1", "m1", 1, "Craft and Structure", "Words in Context", "A", `Possessing an outstanding collection of public art, Chicago has everything from monumental sculptures like Pablo Picasso's Chicago Picasso at sites like Daley Plaza to innovative street art like Justus Roe's mural Standing Wave located on South State Street. The ______ public art on display in the city can thus satisfy any art lover.

Which choice completes the text with the most logical and precise word or phrase?`, [
      `breadth of`,
      `controversy over`,
      `confusion about`,
      `apathy toward`,
    ]),
  q("December · Pekin Module 1", "m1", 2, "Craft and Structure", "Words in Context", "B", `In part because they provide sustenance for clams and other invertebrates as well as for certain shorebirds and fish, dinoflagellates and other microphytobenthos (MPB)—microscopic sediment-dwelling organisms—are vital to the saltmarsh and estuary ecosystems they inhabit. Thus, there are direct ______ marine food webs when environmental stressors lead to decreased MPB biomass.

Which choice completes the text with the most logical and precise word or phrase?`, [
      `analogies in`,
      `repercussions for`,
      `precursors to`,
      `corroborations in`,
    ]),
  q("December · Pekin Module 1", "m1", 3, "Craft and Structure", "Words in Context", "D", `New and interesting research conducted by Suleiman A. Al-Sweedan and Moath Alhaj is inspired by their observation that though studies of the effect of high altitude on blood chemistry are ______, the effect on blood chemistry of living in locations below sea level, such as the California towns of Salton Sea Beach and Indio, has received comparatively little notice.

Which choice completes the text with the most logical and precise word or phrase?`, [
      `preliminary`,
      `sporadic`,
      `equivocal`,
      `copious`,
    ]),
  q("December · Pekin Module 1", "m1", 4, "Craft and Structure", "Words in Context", "B", `In the architectural process called modular construction, a building is manufactured in modules under controlled conditions and then assembled at its intended location. ______ of this approach cite a faster return on investment and a greater potential for reuse and recycling.

Which choice completes the text with the most logical and precise word or phrase?`, [
      `Epitomes`,
      `Proponents`,
      `Safeguards`,
      `Components`,
    ]),
  q("December · Pekin Module 1", "m1", 5, "Craft and Structure", "Text Structure and Purpose", "D", `In 2012 Goran E. Nilsson and colleagues published a study concluding that ocean acidification has a strong effect on the behavior of Amphiprion percula, a species of fish. ++However, Nilsson and colleagues’ study relied on a mean sample size of only about 14 fish.++ In a 2022 review of various scientists’ conclusions about the ______ of ocean acidification on fish behavior, Timothy D. Clark and colleagues caution that relying on such a relatively small sample size can increase the potential for biased analysis. Such analysis, in turn, can contribute to reports of exaggerated effects.

Which choice best describes the function of the underlined sentence in the text?`, [
      `It emphasizes a detail about where Nilsson and colleagues conducted their 2012 study.`,
      `It states the conclusion reached by Nilsson and colleagues in their 2012 study.`,
      `It lists several traits of Amphiprion percula discovered by Nilsson and colleagues while conducting their 2012 study.`,
      `It presents a criticism of the results reported by Nilsson and colleagues in their 2012 study.`,
    ]),
  q("December · Pekin Module 1", "m1", 6, "Craft and Structure", "Text Structure and Purpose", "C", `Known for the albums In a Silent Way and Milestones, jazz trumpeter Miles Davis collaborated several times with pianist Gil Evans. Their 1958 adaptation of George Gershwin's opera Porgy and Bess bears little resemblance to the 1935 original. ++Davis and Evans felt no desire to please listeners expecting an exact duplication of the.++ They omitted parts, such as the aria "I Got Plenty of Nuthin’,” and sometimes made only brief gestures toward Gershwin's melodies.

But Davis and Evans's willingness to recompose Gershwin's work led to one of the most enduring albums in Davis's catalog.

Which choice best describes the function of the underlined sentence in the text as a whole?`, [
      `It establishes a relationship between two musicians.`,
      `It explains how one musician's work influenced another's.`,
      `It describes an attitude that influenced the artistic decisions of two musicians.`,
      `It shows why two musicians benefited from ignoring certain conventions.`,
    ]),
  q("December · Pekin Module 1", "m1", 7, "Craft and Structure", "Text Structure and Purpose", "B", `The following text is from Louise Erdrich's 1986 novel The Beet Queen. The narrator discusses her relationship with her young niece, Dot. Celestine, the narrator's sister-in-law, is Dot's mother.

Dot and I had a mental connection, I was sure of it. I understood things about the baby that her mother could not accept.

++For instance, she was never meant to be a baby.++ Dot was as impatient with babyhood as I. She tried at once to grow out of it. Celestine never saw that, because she, and ______ she, took pleasure in Dot's helpless softness. Only Celestine was saddened by her daughter's fierce progress. Day by day, Dot grew stronger.

©1986 by Louise Erdrich

Which choice best describes the function of the underlined sentence in the text as a whole?`, [
      `It describes a tendency that the narrator criticizes in the next paragraph.`,
      `It provides an example to illustrate a point that the narrator makes in the previous paragraph.`,
      `It speculates about how the narrator's personality will evolve with time.`,
      `It sketches an event that occurred when the narrator was young.`,
    ]),
  q("December · Pekin Module 1", "m1", 8, "Information and Ideas", "Central Ideas and Details", "C", `The following text is from Yung Wing's 1909 memoir My Life in China and America.

We landed in New York on the 12th of April, 1847, after a passage of ninety-eight days of unprecedented fair weather. The New York of 1847 was altogether a different city from the New York of 1909. It was a city of only 250,000 or 300,000 inhabitants; now it is a metropolis rivaling London in population, wealth and commerce. The whole of Manhattan is turned into a city of skyscrapers, churches and palatial residences.

Based on the passage, how does Yung perceive New York to have changed between 1847 and 1909?`, [
      `The layout of the city's streets has become more organized.`,
      `The architecture of the city has become more practical and less appealing.`,
      `The city has become more developed and populated.`,
      `The city's population has become much more diverse than London's.`,
    ]),
  q("December · Pekin Module 1", "m1", 9, "Information and Ideas", "Central Ideas and Details", "D", `High-speed rail systems—in which trains can move at great speeds—are expanding in many countries because high-speed rail can reduce the number of automobiles on the road and ultimately conserve energy. In the United States, for instance, 735 kilometers of high-speed rail lines are in operation as of 2023, and 1,789 kilometers are under construction.

Based on the text, why might the United States be expanding its high-speed rail system?`, [
      `The current high-speed rail systems in the United States are getting older and need improvements.`,
      `High-speed rail systems in the United States are currently viewed more favorably than they have been in the past.`,
      `Residents of the United States demand that high-speed rail be expanded despite the cost of doing so.`,
      `High-speed rail systems are a more energy-efficient choice for residents of the United States than automobile use is.`,
    ]),
  q("December · Pekin Module 1", "m1", 10, "Information and Ideas", "Central Ideas and Details", "C", `The following text is from John Clare’s 1835 poem “Summer Images.”

I love to walk the fields, they are to me
A legacy no evil can destroy;
They, like a spell, set every rapture free
That cheer’d me when a boy.
Play—pastime—all Time’s blotting pen conceal’d,
Comes like a new-born joy,
To greet me in the field.

Based on the text, what does walking in the fields do for the speaker?`, [
      `It helps him forget the troubles of past.`,
      `It reminds him of friends he played with as a child.`,
      `It revives the joys he felt as a boy.`,
      `It makes him feel reconnected to humanity.`,
    ]),
  q("December · Pekin Module 1", "m1", 11, "Information and Ideas", "Central Ideas and Details", "B", `Biologist Grace Herzel and colleagues conducted a study of how butterfly color and butterfly size relate to butterfly behavior, which wouldn't have been possible without data gathered by students and other amateur science enthusiasts in the community. Considering over three years’ worth of data, the researchers found that orange butterflies were observed in the ______ more often than any other butterflies, and that large butterflies were observed on orange flowers more often than any other butterflies were.

Based on the text, what component was a necessary part of the study by Grace Herzel and colleagues?`, [
      `Agreater emphasis on laboratory research than on research in natural settings`,
      `Collaboration between professional scientists and members of the public`,
      `The inclusion of a large variety of butterfly species`,
      `The collection of data for at least three years`,
    ]),
  q("December · Pekin Module 1", "m1", 12, "Information and Ideas", "Command of Evidence", "C", `Caterpillar Diet Breadth in Forest Fragments in Connecticut
| Species | Diet breadth |
|---|---|
| Parallelia bistriaris | 0.00 |
| Catocala ilia | 23.55 |
| Morrisonia latex | 187.88 |
| Iridopsis ephyraria | 237.93 |
| Lambdina fiscellaria | 328.85 |

Researchers studied the effects of forest fragmentation in Connecticut on interactions between plant and butterfly species, ______ at the caterpillar stage. They hypothesized that lower diet breadth (less food variety) would make a caterpillar more vulnerable in a fragmented landscape.

If the hypothesis is correct, then according to the table, ______

Which choice most effectively uses data from the table to complete the statement?`, [
      `Morrisonia latex is likely less sensitive to forest fragmentation than Iridopsis ephyraria is.`,
      `the diet breadth of a species is primarily influenced by whether that species’ habitat is a forest fragment or an intact forest.`,
      `Parallelia bistriaris is likely more sensitive to forest fragmentation than Lambdina fiscellaria is.`,
      `it is more beneficial for a species living in certain forest fragments to have a diet breadth of 0.00 than it is to have a diet breadth of 328.85.`,
    ]),
  q("December · Pekin Module 1", "m1", 13, "Information and Ideas", "Command of Evidence", "D", `The Underdogs is a 1915 novel by Mariano Azuela, originally written in Spanish. In the novel, Azuela depicts a traveling group of soldiers as having a renewed sense of agency and authority as they set off on a new stage of their journey: ______

Which quotation from a translation of The Underdogs most effectively illustrates the claim?`, [
      `"The voices of officers, as they gave orders, and soldiers, marching at ease, were clearly audible."`,
      `"In Zacatecas and Aguascalientes, in the little country towns and the neighboring communities, haciendas and ranches were deserted."`,
      `"All day long [the soldiers] rode through the canyon, up and down the steep, round hills, dirty and bald as a man's head, hill after hill in endless succession. At last, late in the afternoon, they descried several stone church towers in the heart of a bluish ridge, and, beyond, the white road with its curling spirals of dust and its gray telegraph poles."`,
      `"The men threw out their chests as if to breathe the widening horizon, the immensity of the sky, the blue from the mountains and the fresh air, redolent with the various odors of the sierra. They spurred their horses to a gallop as if in that mad race they laid claims of possession to the earth."`,
    ]),
  q("December · Pekin Module 1", "m1", 14, "Information and Ideas", "Command of Evidence", "D", `Veronica L. Bura, Akito Y. Kawahara, and Jayne E. Yack investigated the evolution and function of sound production in silk moth and hawk moth caterpillars. They found that during harmless simulated attacks on isolated caterpillars, 33% of the tested species produced sound, ______ ranged from clicks in Manduca pellenea to chirps in Schausiella santarosensis. Although some insects use sound to communicate with members of the same species, the researchers claim that the caterpillar sounds recorded in their study are directed primarily at predators.

Which finding, if true, would most directly support Bura and colleagues’ claim?`, [
      `Caterpillar clicks were emitted in a frequency detectable by birds that prey on caterpillars, but caterpillar chirps were not.`,
      `Each caterpillar species tended to produce one sound during simulated attacks, although individuals occasionally made a variety of other sounds during simulated attacks as well.`,
      `In most cases, the sound that a caterpillar species produced during simulated attacks was not produced by other caterpillar species during simulated attacks.`,
      `None of the species that emitted sounds did so before the simulated attacks, and nearly all stopped emitting sounds within ten seconds after the attacks.`,
    ]),
  q("December · Pekin Module 1", "m1", 15, "Information and Ideas", "Inferences", "B", `The state of Alaska has classified the larch sawfly as an invasive species that could outcompete some of the state's native species. But researchers Alejandro Camacho and Jason McLachlan have pointed out that Earth's climate is changing in ways that challenge such classifications.

Climate changes may cause animals to leave their current ranges and establish new ones.

Climate changes may also create good habitats in areas where a ______ couldn't live previously.

These observations suggest that ______

Which choice most logically completes the text?`, [
      `even if Earth's climate doesn't change in the way scientists predict, the larch sawfly will likely establish itself in Alaska.`,
      `Alaska may come to find that categorizing the larch sawfly as invasive no longer reflects environmental reality.`,
      `Alaska was previously home to some larch sawflies but they were outcompeted by invading species.`,
      `it's useful at present for Alaska to distinguish between invasive and native species in some instances but not in the case of the larch sawfly.`,
    ]),
  q("December · Pekin Module 1", "m1", 16, "Standard English Conventions", "Form, Structure, and Sense", "A", `An upcoming exhibition will showcase Vincent van Gogh's drawing Churchyard in Winter, which Van Gogh ______ in the city of Nuenen nearly 150 years ago.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `completed`,
      `is completing`,
      `will complete`,
      `has been completing`,
    ]),
  q("December · Pekin Module 1", "m1", 17, "Standard English Conventions", "Boundaries", "D", `On February 1, 2018, a Florida-based research team—Martha A. Scholl, Maoya Bassiouni, and Angel J. Torres-SAanchez—compiled climate data from several sites in Puerto Rico's Luquillo Mountains. At site CC1, the site with the highest elevation, the air temperature fluctuated slightly throughout the day, registering ______ and 16.8°C at 11:00 p.m.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `15.6°C at 7:00 a.m. 18.4°C at 11:00 a.m.`,
      `15.6°C at 7:00 a.m. 18.4°C at 11:00 a.m.,`,
      `15.6°C, at 7:00 a.m. 18.4°C, at 11:00 a.m.`,
      `15.6°C at 7:00 a.m., 18.4°C at 11:00 a.m.,`,
    ]),
  q("December · Pekin Module 1", "m1", 18, "Standard English Conventions", "Boundaries", "A", `While the greater adjutant can be found in places like Chitwan National Park in Nepal and the Inner Gulf of Thailand, more than 80 percent of this endangered stork species is found in Assam, India. There, wildlife biologist Dr. Purnima Devi Barman is on the front lines of conservation efforts ______ through community involvement and scientific study, aim to bring adjutants back from near extinction.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `that,`,
      `that;`,
      `that—`,
      `that:`,
    ]),
  q("December · Pekin Module 1", "m1", 19, "Standard English Conventions", "Boundaries", "D", `The color of sand is determined by the color of the material from which it was formed. Deposits of gray-and tan-hued quartz and feldspar give most sand its typical beige ______ of iron oxide and other organic matter help lend a unique red tint to the sands at Vermelha Beach in Brazil.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `color and, deposits`,
      `color, deposits`,
      `color: deposits`,
      `color. Deposits`,
    ]),
  q("December · Pekin Module 1", "m1", 20, "Standard English Conventions", "Form, Structure, and Sense", "B", `Published in 1949, Gwendolyn Brooks's poem "Maxie Allen," consisting of terse lines infused with vivid images and pointed colloquial expressions, ______ Brooks's talent for creating nuanced verbal portraits in just a few deft phrases.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `have illustrated`,
      `illustrates`,
      `illustrate`,
      `are illustrating`,
    ]),
  q("December · Pekin Module 1", "m1", 21, "Expression of Ideas", "Transitions", "B", `As part of a study, participants were asked to list animals they thought of as "charismatic," which was defined as "attractive, fascinating, or appealing.” Researchers compiled the responses into a single list and found that the elephant and the crocodile both landed in the top twenty. ______ — —sno animal outranked the tiger.

Which choice completes the text with the most logical transition?`, [
      `In other words,`,
      `Still,`,
      `For example,`,
      `Asaresult,`,
    ]),
  q("December · Pekin Module 1", "m1", 22, "Expression of Ideas", "Transitions", "D", `In 1819, French mathematician Sophie Germain began to develop a proof of Fermat's last theorem—a ______ math problem first postulated in 1637 and, before Germain's era, only validated for a few specific cases—for an entire subset of exponents. ______ though Germain wasn't able to fully prove the theorem, her approach was the first to posit a generalized proof, which advanced algebraic number theory and helped pave the way for the eventual full proof of the theorem in 1995.

Which choice completes the text with the most logical transition?`, [
      `To that end,`,
      `Evenso,`,
      `Hence,`,
      `Ultimately,`,
    ]),
  q("December · Pekin Module 1", "m1", 23, "Expression of Ideas", "Transitions", "D", `Many English adjectives share a linguistic origin with their associated nouns, like the adjective "monetary" and the noun "money," both of which come from the Latin "monetarius." ______ some adjectives do not share an origin with their ______ nouns. For example, the adjective "canine" ultimately comes from the Latin "canis," while its associated noun, "dog," comes from the Old English "docga."

Which choice completes the text with the most logical transition?`, [
      `Subsequently,`,
      `Specifically,`,
      `For this reason,`,
      `Nevertheless,`,
    ]),
  q("December · Pekin Module 1", "m1", 24, "Expression of Ideas", "Rhetorical Synthesis", "A", `While researching a topic, a student has taken the following notes:
- The Purus River is 1,995 kilometers long.
- It is in South America.
- It ranks No. 22 among the longest rivers in the world.
- The Ural River is 1,509 kilometers long.
- Itisin Europe.
- It ranks No. 43 among the longest rivers in the world.

The student wants to indicate where the Purus River is located. Which choice most effectively uses relevant information from the notes to accomplish this goal?`, [
      `The Purus River is located in South America.`,
      `The Purts River is 1,995 kilometers long.`,
      `The Purts and Ural rivers are among the longest rivers in the world.`,
      `The Ural River is ranked No. 43 among the longest rivers in the world.`,
    ]),
  q("December · Pekin Module 1", "m1", 25, "Expression of Ideas", "Rhetorical Synthesis", "C", `While researching a topic, a student has taken the following notes:
- Robinson Crusoe: Adventures on the Cursed Island is a board game based on the writing of Daniel Defoe.
- The game features characters and events from Defoe's novel Robinson Crusoe.
- The Hobbit: An Unexpected Journey is a board game based on the writing of J.R.R. Tolkien.
- The game features characters and events from Tolkien's novel The Hobbit.

The student wants to emphasize a difference between the two games. Which choice most effectively uses relevant information from the notes to accomplish this goal?`, [
      `Robinson Crusoe: Adventures on the Cursed Island, a board game based on the writing of Daniel Defoe, features characters and events from the novel Robinson Crusoe.`,
      `Both the game Robinson Crusoe: Adventures on the Cursed Island and the game The Hobbit: An Unexpected Journey have themes inspired by works of fiction.`,
      `The game Robinson Crusoe: Adventures on the Cursed Island is based on a work by Daniel Defoe, while the game The Hobbit: An Unexpected Journey is based on a work by J.R.R. Tolkien.`,
      `Some board games feature characters and events from works of fiction; for example, The Hobbit: An Unexpected Journey is based on J.R.R. Tolkien's novel The Hobbit.`,
    ]),
  q("December · Pekin Module 1", "m1", 26, "Information and Ideas", "Central Ideas and Details", "C", `While researching a topic, a student has taken the following notes:
- Maya Lin is a US artist known for her memorials and large-scale installation artworks.
- She became famous in 1982 when she completed the Vietnam Veterans Memorial, which consists oftwo ______ —246-______ granite walls.
- She completed Avalanche in 1998.
- It is an installation composed of glass that fills an entire gallery wall.
- She completed Silver Upper White River in 2015.
- It is aninstallation composed of recycled silver that fills an entire gallery wall.

Which choice most effectively uses information from the given sentences to emphasize a difference between Avalanche and Silver Upper White River?`, [
      `After completing the Vietnam Veterans Memorial, Maya Lin completed Avalanche, another large-scale work.`,
      `Maya Lin is known for her memorials and installation art, such as Avalanche and Silver Upper White River.`,
      `Maya Lin's Avalanche is composed of glass; Silver Upper White River, by contrast, is composed of recycled silver.`,
      `The sprawling size of Maya Lin's Vietnam Veterans Memorial is echoed in Avalanche, a work made of glass that fills an entire gallery wall.`,
    ]),
];
