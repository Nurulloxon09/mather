import type { Question } from "@/lib/types";

/** December · Bluecorn practice test, Paper 2, Section 1 (Reading and Writing). */
const SOURCE = "December · Bluecorn Paper 2";

function q(prefix: string, difficulty: Question["difficulty"], n: number, domain: Question["domain"], skill: string, answer: Question["answer"], stem: string, choices: string[]): Question {
  return { id: `dec-bc-p2-${prefix}-${n}`, source: SOURCE, sourceNumber: n, domain, skill, difficulty, type: "mcq", stem, choices, answer, explanation: `Correct answer: ${answer}.` };
}

export const bcP2RwM1: Question[] = [
  q("rw-m1", "Medium", 1, "Craft and Structure", "Words in Context", "D", `Although fewer companies trade their stocks on the Lusaka Stock Exchange in Lusaka, Zambia, than on the stock exchanges in London, Mumbai, or Tokyo, the Lusaka Stock Exchange has the advantage of focusing on local companies and thus reflecting economic circumstances that are ______ Zambia. This sensitivity to unique, rapidly evolving local conditions benefits the companies and investors alike.

Which choice completes the text with the most logical and precise word or phrase?`, [
      `irrelevant to`,
      `prohibitive in`,
      `unchanging in`,
      `distinctive to`,
    ]),
  q("rw-m1", "Medium", 2, "Craft and Structure", "Words in Context", "D", `The following text is from Charles Chesnutt’s 1905 novel The Colonel's Dream. Mr. French and Mr. Kirby work together. Mr. French, the senior partner, who sat opposite Kirby, was an older man—a safe guess would have ++placed++ him somewhere in the debatable ground between forty and fifty; of a good height, as could be seen even from the seated figure, the upper part of which was held erect with the unconscious ease which one associates with military training.

As used in the text, what does the word “placed” most nearly mean?`, [
      `Engaged`,
      `Modified`,
      `Arranged`,
      `Estimated`,
    ]),
  q("rw-m1", "Medium", 3, "Craft and Structure", "Words in Context", "B", `Acclaimed film editor Thelma Schoonmaker has won multiple Academy Awards and received the Golden Lion for Lifetime Achievement in 2014. When asked about what are called continuity errors in her films—for example, when the state of a pay phone is inconsistent throughout a scene, as happens in 1982's The King of Comedy—she contends that people dwelling on these errors are likely ______ how noticeable such details are to most viewers.

Which choice completes the text with the most logical and precise word or phrase?`, [
      `oversimplifying`,
      `overestimating`,
      `disregarding`,
      `misattributing`,
    ]),
  q("rw-m1", "Medium", 4, "Craft and Structure", "Words in Context", "A", `Writer Lydia Davis observed that while traditional literary forms, such as the novel, are recognizable as such even as they evolve, there are more ______ forms that might, for example, borrow elements from both fables and realist narratives to make something unconventional.

Anne Carson's long piece Nox arguably fits in this category, since it straddles the line between prose and poetry.

Which choice completes the text with the most logical and precise word or phrase?`, [
      `amorphous`,
      `customary`,
      `dispersed`,
      `neutral`,
    ]),
  q("rw-m1", "Medium", 5, "Craft and Structure", "Text Structure and Purpose", "D", `Steve Carter's award-winning play Eden was produced in 1976 by the groundbreaking Negro Ensemble Company (NEC). NEC cofounder Robert Hooks, an actor, producer, and activist, had met actor and playwright Douglas Turner Ward while they were performing in a 1960 touring production of Lorraine Hansberry’s play A Raisin in the Sun. Together, they envisioned a theater company that would nurture and showcase the work of Black theater professionals. ++Since NEC's founding in 1967, its workshops and performances have given Black playwrights, including Carter, a forum for their compelling stories.++

Which choice best describes the function of the underlined sentence in the text as a whole?`, [
      `It explains the circumstances that led to the formation of the theater company discussed in the text.`,
      `It provides additional information about a person mentioned in the text.`,
      `It illustrates the widespread influence of a play discussed earlier in the text.`,
      `It emphasizes the ongoing significance of the theater company discussed in the text.`,
    ]),
  q("rw-m1", "Medium", 6, "Craft and Structure", "Text Structure and Purpose", "D", `Climate strongly influences glacial mass change, but there are examples of glaciers growing or shrinking in ways inconsistent with prevailing climatic factors. In a recent study of Greenland’s Midgaard Glacier, Flora Huiban and her colleagues showed that an important contributor to glacial dynamics is ice flow piracy, in which complex topography redirects a glacier’s ice flow into another glacier's catchment basin, thereby changing each glacier's mass and ice supply independent of climate. This process, which takes decades to unfold, is poorly represented in many models of glacial change.

Which choice best states the main purpose of the text?`, [
      `To present research into why a specific glacier has shown less mass change than would be expected on the basis of climate factors`,
      `To discuss how a shortcoming in some models of climate change led to inaccurate predictions about changes in glaciers’ mass`,
      `To show that in certain locations, topography likely plays as important a role in glacial mass change as climate does`,
      `To explain a phenomenon that can contribute to changes in glaciers’ mass that are not attributable to the influence of climate`,
    ]),
  q("rw-m1", "Medium", 7, "Information and Ideas", "Central Ideas and Details", "C", `Urea, a nitrogenous compound, is a fertilizer commonly used in rice cultivation. However, it begins breaking down when applied to soil, releasing much of the nitrogen as ammonia gas (NH3) before it can be used by plants. Ana Gabriela Perez-Castillo and her team tested whether slowing the release of NH3 by coating urea with the chemical NBPT before application would improve nitrogen absorption and crop productivity of rice plants in Costa Rica. They found that while absorption improved by almost 5%, rice yield wasn't significantly improved—a finding they attributed to tropical soil conditions.

Which statement about NBPT is most strongly supported by the text?`, [
      `The use of NBPT-coated urea can slightly increase the ability of rice plants to absorb nitrogen in tropical soil and is likely to greatly increase that ability in more temperate growing conditions.`,
      `Although adding NBPT to urea can slow the release of NH3, other approaches to reducing nitrogen loss have resulted in greater improvements in rice plant productivity.`,
      `Although the use of NBPT-coated urea can help rice plants in tropical soil absorb more nitrogen, that increase isn't necessarily associated with an increase in rice plants’ productivity.`,
      `Treating soil with both urea and NBPT isn’t as beneficial for rice cultivation as it is for the cultivation of other crops in tropical climates.`,
    ]),
  q("rw-m1", "Medium", 8, "Information and Ideas", "Central Ideas and Details", "D", `In a study by Mika R. Moran, Daniel A. Rodriguez, and colleagues, residents of Quito, Ecuador, and Montevideo, Uruguay, were surveyed about parks in their cities. Of the 618 respondents from Quito, 82.9% indicated that they use the city's parks, and of the 617 respondents from Montevideo, 76.7% indicated using city parks. Given that the percentage of Quito respondents who reported having access to other desired amenities near parks was much lower than that reported by Montevideo respondents, the difference in park use can't be explained by Quito residents having more access to desired nonpark amenities near parks.

Which choice best describes the main idea of the text?`, [
      `The study's findings suggest that an increase in the number of amenities near city parks would likely increase park use in Quito but not in Montevideo.`,
      `Even though the study found that parks in Montevideo are more likely to be close to other amenities than parks in Quito are, Quito has more amenities overall than Montevideo does.`,
      `The study's finding that a greater proportion of residents use parks in Quito than in Montevideo is partly due to the greater prevalence of parks in Quito.`,
      `Although the study found that a greater proportion of residents use parks in Quito than in Montevideo, that difference isn't due to greater access to amenities near parks in Quito.`,
    ]),
  q("rw-m1", "Medium", 9, "Information and Ideas", "Command of Evidence", "A", `Home Video Game Systems of the 1970s and 1980s
| System | Manufacturer | System type | Approximate number of units sold worldwide |
|---|---|---|---|
| Apple II | Apple Inc. | computer | 4,487,000 |
| Game & Watch | Nintendo | handheld | 18,600,000 |
| Amiga | Commodore | computer | 1,600,000 |
| TurboGrafx-16 | NEC | console | 2,650,000 |

A student is writing a research paper on the global rise of the home video game industry during the 1970s and 1980s. The student wants to know the approximate number of units sold worldwide of the Apple II, manufactured by Apple Inc. The student finds that the number sold was approximately ______

Which choice most effectively uses data from the table to complete the statement?`, [
      `4,487,000 units.`,
      `18,600,000 units.`,
      `2,650,000 units.`,
      `1,600,000 units.`,
    ]),
  q("rw-m1", "Medium", 10, "Information and Ideas", "Command of Evidence", "C", `Uncle Vanya: Scenes from Country Life in Four Acts is an 1898 play by Anton Chekhov, originally written in Russian. In the play, Professor Serebrakoff and his wife Helena have come to stay at their country estate, which Vanya manages with the help of Sonia, the professor's daughter from a previous marriage. Chekhov portrays the professor as being unable to adjust to living at the country estate, as is evident when ______

Which quotation from a translation of Uncle Vanya most effectively illustrates the claim?`, [
      `Professor Serebrakoff says, “I am a book-worm and a scholar, and am unfamiliar with practical affairs. I cannot, I find, dispense with the help of well-informed people.”`,
      `Vanya says to himself, "I was proud of [Professor Serebrakoff] and of his learning; I received all his words and writings as inspired and now? Now he has retired, and what is the total of his life? A blank!"`,
      `Professor Serebrakoff says to Helena, “I am used to my library and the lecture hall and to the esteem and admiration of my colleagues. Now I suddenly find myself plunged into this wilderness [the estate], condemned to see the same stupid people from morning till night and listen to their futile conversations.”`,
      `Professor Serebrakoff says to Helena, "My darling, don't leave me alone with [Vanya]. He will begin to lecture me.”`,
    ]),
  q("rw-m1", "Medium", 11, "Information and Ideas", "Command of Evidence", "A", `A team of public transportation experts in Detroit is creating a new streetcar stop for the Woodward Avenue Streetcar system that will service a neighborhood in which a stop does not currently exist. To decide where to place the stop, the team is using a survey from ten years ago that asked how far neighborhood residents would be willing to walk to a streetcar stop. The team also looked at studies showing that people's willingness to walk to public transit is influenced by factors like weather and the presence of paved sidewalks and available crosswalks. A researcher has argued that the survey does not accurately reflect the feelings of today’s residents of this neighborhood.

Which finding, if true, would most directly support the researcher's claim?`, [
      `The number of sidewalks and crosswalks in the neighborhood that the streetcar stop will service has increased substantially in the last ten years.`,
      `Residents of Detroit are much less likely to use public transit on rainy days than on clear days.`,
      `There has been a sharp increase in the last ten years in cyclists who use the roads in the neighborhood that the streetcar stop will service.`,
      `Current users of the Woodward Avenue Streetcar are satisfied with the number of stops along the line.`,
    ]),
  q("rw-m1", "Medium", 12, "Information and Ideas", "Command of Evidence", "C", `A student is writing a research paper on the history of irrigation in the United States, situating the development of the Rowena Reservoir (created in Los Angeles County, California, in 1901) in a larger historical context. The student claims that California's climate renders irrigation an essential component of agriculture in some parts of the state but not in others.

Which quotation from a study of California agriculture best supports the student's claim?`, [
      `"The usefulness of irrigation infrastructure in California today cannot be overstated, since it is the most common means of conveying water for agricultural purposes.”`,
      `"The irrigation system developed by the Hohokam people in the 7th century CE in what is now Arizona was simple but applied hydraulic engineering design features that are in use today throughout California.”`,
      `“While the low humidity of Southern California's desert areas makes irrigation a requirement if agriculture is to be a success there, the relatively high humidity in the northern parts of the state makes such practices less necessary.”`,
      `“Sprinkler irrigation systems are a method of irrigating that requires machinery to spray water in all directions. These systems can presently be found in use throughout California.”`,
    ]),
  q("rw-m1", "Medium", 13, "Information and Ideas", "Inferences", "A", `Evan MacLean and colleagues evaluated behavioral and genetic data from over 14,000 dogs, representing more than 100 breeds, and found that variations in behavior between breeds can be attributed to genetic variations between those breeds, suggesting a genetic basis for breed differences in behavior. This was the case for both dog rivalry and energy but was especially pronounced for trainability, which can be seen when a dog demonstrates willingness to fetch objects. In a different study, researchers found that, with regard to trainability, the English mastiff behaves in notably different ways than the Airedale terrier. Together, these findings imply that ______

Which choice most logically completes the text?`, [
      `the English mastiff and the Airedale terrier differ with respect to the genetic underpinnings for trainability.`,
      `the English mastiff and the Airedale terrier will likely become more genetically similar over time.`,
      `individual English mastiffs may display higher levels of trainability than individual Airedale terriers.`,
      `English mastiffs and Airedale terriers show a greater tendency toward trainability than most other dog breeds do.`,
    ]),
  q("rw-m1", "Medium", 14, "Information and Ideas", "Inferences", "D", `Djuna Barnes's 1936 novel Nightwood is regularly described as autobiographical. That characterization is apt—there are many parallels between the experiences of the novel's character of Nora Flood and those of Barnes—but it should not be taken to mean that all the people and events depicted in Nightwood are based on actual people and events. The novel is largely pure invention, and readers who neglect this fact and instead try to identify more and more real-life analogues thus risk ______

Which choice most logically completes the text?`, [
      `minimizing the fact that Barnes drew on real-world material when writing Nightwood.`,
      `misrepresenting Nightwood as being more widely read than it actually is.`,
      `overemphasizing the extent to which Barnes took inspiration from earlier writers.`,
      `positing unsupportable connections between Nightwood and Barnes's life.`,
    ]),
  q("rw-m1", "Medium", 15, "Standard English Conventions", "Form, Structure, and Sense", "A", `It is widely known that New York City’s Museum of Modern Art (MoMA) ______ a vast collection of oil paintings, including Max Weber's The Geranium and Kurt Roesch's Bones on the Table.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `houses`,
      `to house`,
      `housing`,
      `to have housed`,
    ]),
  q("rw-m1", "Medium", 16, "Standard English Conventions", "Boundaries", "A", `Funnel-web spiders gather sensory information about their environment by detecting vibrations through the silk strands of their ______ their webs aren't sticky, these arachnids depend on this information—along with speed and ambush tactics—to locate and catch nearby prey.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `webs. Because`,
      `webs and because`,
      `webs, because`,
      `webs because`,
    ]),
  q("rw-m1", "Medium", 17, "Standard English Conventions", "Form, Structure, and Sense", "D", `Computer scientist Eva Zangerle has found distinct changes in song lyrics over time. Published in Scientific Reports in 2023, Zangerle's analysis of over 12,000 English language songs across five musical genres ______ that lyrics have become more personal and emotionally charged over the past forty years.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `showing`,
      `to show`,
      `show`,
      `shows`,
    ]),
  q("rw-m1", "Medium", 18, "Standard English Conventions", "Form, Structure, and Sense", "A", `A group of University of Ghana faculty known for advocating an approach to African Studies centered on cultural and linguistic studies, ______ from faculty such as J.H. Kwabena Nketia, St. Clair Drake, and others who envisioned a more expansive, interdisciplinary approach that included history, politics, and economics. The latter approach would win out, serving as the basis for the university's new Institute of African Studies.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `the Shinnie Committee met opposition`,
      `opposition to the Shinnie Committee came`,
      `the Shinnie Committee's opposition came`,
      `there was opposition to the Shinnie Committee`,
    ]),
  q("rw-m1", "Medium", 19, "Standard English Conventions", "Form, Structure, and Sense", "D", `For thousands of years, purple dye was derived from mollusks of the Muricidae ______ from the Mediterranean Sea and processed through an odorous and labor-intensive method dating back to the ancient Phoenicians, these sea snails were nearly driven to extinction by the desire for a color often associated with royalty and power.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `family; which were harvested`,
      `family, which were harvested`,
      `family, harvested`,
      `family. Harvested`,
    ]),
  q("rw-m1", "Medium", 20, "Standard English Conventions", "Boundaries", "A", `In their 2003 study of Kenyan ruby deposits, the ______ discovered that rocks containing these gemstones have distinctive electrical resistance and radioactivity signatures.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `geologist Cédric Simonet and his colleagues`,
      `geologist, Cédric Simonet, and his colleagues,`,
      `geologist Cédric Simonet and his colleagues,`,
      `geologist Cédric Simonet, and his colleagues`,
    ]),
  q("rw-m1", "Medium", 21, "Standard English Conventions", "Boundaries", "D", `If you had turned on the radio in the spring of 1966, chances are you would have heard the hit ______ “I Need Love” by Barbara Mason. The song spent six straight weeks on the Billboard Hot 100 chart that year.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `song,`,
      `song:`,
      `song;`,
      `song`,
    ]),
  q("rw-m1", "Medium", 22, "Expression of Ideas", "Transitions", "B", `Weather scientists use specialized balloons to gather important information about the atmosphere. ______ they fill a large latex balloon with hydrogen or helium gas. Then, they launch the balloon into the atmosphere. As it travels, they monitor the balloon’s path to collect temperature, humidity, and pressure readings at different altitudes.

Which choice completes the text with the most logical transition?`, [
      `Yesterday,`,
      `First,`,
      `However,`,
      `Similarly,`,
    ]),
  q("rw-m1", "Medium", 23, "Expression of Ideas", "Transitions", "D", `The ancient Persians eventually united under a great king named Cyrus, who ruled their vast empire. ______ they had lived as separate independent tribes with their own local leaders and customs.

Which choice completes the text with the most logical transition?`, [
      `Additionally,`,
      `Therefore,`,
      `Similarly,`,
      `Previously,`,
    ]),
  q("rw-m1", "Medium", 24, "Expression of Ideas", "Rhetorical Synthesis", "C", `While researching a topic, a student has taken the following notes:
- Harbor seals can hold their breath underwater for about

30 minutes.
- Harbor seals must come to the surface to breathe air.
- Fin whales can hold their breath underwater for about 20 minutes.
- Fin whales must come to the surface to breathe air.

The student wants to contrast how long harbor seals and fin whales can hold their breath underwater. Which choice best uses information from the notes to do this?`, [
      `Harbor seals must come to the surface to breathe, but they can hold their breath underwater for about 20 minutes.`,
      `Fin whales can hold their breath underwater for more than 30 minutes, much longer than harbor seals can hold their breath underwater.`,
      `Harbor seals can hold their breath underwater for about 30 minutes, but fin whales can only hold theirs for about 20 minutes.`,
      `Both harbor seals and fin whales must come to the surface to breathe air, but they can also hold their breath underwater.`,
    ]),
  q("rw-m1", "Medium", 25, "Expression of Ideas", "Rhetorical Synthesis", "B", `While researching a topic, a student has taken the following notes:
- In a 2024 study, Tsubasa Sato and colleagues examined potential systems for supporting life in space.
- The researchers created two self-sustaining ecosystems in sealed glass containers, which they called “Ecospheres.”
- The Ecosphere 1 (ES1) design included plant seeds and moistened soil.
- None of the ES1 plants survived to the end of the experiment.
- The Ecosphere 2 (ES2) design replicated ES1's but had an additional layer of groundwater beneath the soil.
- Some of the ES2 plants survived to the end of the experiment.

The student wants to present the study and its results. Which choice most effectively uses relevant information from the notes to accomplish this goal?`, [
      `Tsubasa Soto and colleagues found that some plants survived in the Ecosphere design that lacked groundwater beneath the soil, whereas none survived in the design that included a layer of groundwater.`,
      `Tsubasa Soto and colleagues’ study of self-sustaining ecosystems to support life in space showed that plants survived only in an Ecosphere design that included a layer of groundwater beneath the soil.`,
      `The study conducted by Tsubasa Soto and colleagues determined that the Ecosphere 1 design showed greater potential than that of Ecosphere 2 as a system for supporting life in space.`,
      `To examine potential systems for supporting life in space, Tsubasa Sato and colleagues created two self-sustaining ecosystems that they called Ecosphere 1 and Ecosphere 2.`,
    ]),
  q("rw-m1", "Medium", 26, "Expression of Ideas", "Rhetorical Synthesis", "A", `While researching a topic, a student has taken the following notes:
- The most common type of 3D food printing (DFP) technology is fused deposition modeling (FDM).
- FDM printers extrude a substance through a heated nozzle to build objects layer by layer.
- In 2014, the Barilla Group began developing an FDM printer that could print pasta dough in unique shapes.
- In 2022, Barilla began selling fifteen varieties of 3D-printed pasta to consumers.
- These varieties included butterflies, hearts, and sea urchins.

The student wants to provide an example of a company that uses 3DFP technology. Which choice most effectively uses relevant information from the notes to accomplish this goal?`, [
      `The Barilla Group uses FDM food-printing technology to create pasta in a variety of unique shapes.`,
      `Butterflies, hearts, and sea urchins are examples of pasta shapes that can be created using 3DFP technology.`,
      `The Barilla Group began selling 3DFP printers to consumers in 2022.`,
      `FDM printing is an example of the 3DFP technology available to companies.`,
    ]),
  q("rw-m1", "Medium", 27, "Expression of Ideas", "Rhetorical Synthesis", "A", `While researching a topic, a student has taken the following notes:
- Antelope House in northeastern Arizona is a former Ancestral Puebloan settlement.
- It was constructed under a rock overhang on the side of a cliff and inhabited from approximately 1050-1270 CE.
- Woods Canyon Pueblo in southwestern Colorado is another former Ancestral Puebloan settlement.
- It was constructed on a relatively flat plain and inhabited from approximately 1000-1300 CE.
- The Ancestral Puebloan civilization was the precursor of modern Pueblo tribal nations.

The student wants to contrast Antelope House and Woods Canyon Pueblo. Which choice most effectively uses relevant information from the notes to accomplish this goal?`, [
      `Antelope House was built underneath a rock overhang on the side of a cliff, whereas Woods Canyon Pueblo was built ona relatively flat plain.`,
      `Although they were once occupied by the Ancestral Puebloan civilization, Antelope House and Woods Canyon Pueblo are no longer inhabited.`,
      `Unlike Antelope House, Woods Canyon Pueblo was constructed by the Ancestral Puebloan civilization, the precursor of modern Pueblo tribal nations.`,
      `In contrast to Antelope House, Woods Canyon Pueblo was built underneath a rock overhang on the side of a cliff.`,
    ]),
];

export const bcP2RwM2Easy: Question[] = [
  q("rw-m2e", "Easy", 1, "Craft and Structure", "Words in Context", "C", `The following text is from Clarissa Scott Delany’s 1925 poem “Solace.”

My window opens out into the trees
And in that small space
Of branches and of sky
I see the seasons pass
Behold the tender green
Give way to darker heavier leaves.

As used in the text, what does the word “space” most nearly mean?`, [
      `Rocket`,
      `Painting`,
      `Area`,
      `Journey`,
    ]),
  q("rw-m2e", "Easy", 2, "Craft and Structure", "Words in Context", "B", `The following text is adapted from Jhumpa Lahiri's 2003 novel The Namesake. Ashima and her husband, Ashoke, are traveling from the United States to India.

Ashoke puts his hand over hers as the plane begins to gather speed. And then Boston tilts away and they ascend effortlessly over a blackened Atlantic.

©2003 by Jhumpa Lahiri

As used in the text, what does the word “gather” most nearly mean?`, [
      `Accept`,
      `Gain`,
      `Order`,
      `Doubt`,
    ]),
  q("rw-m2e", "Easy", 3, "Craft and Structure", "Words in Context", "D", `The following text is adapted from Kenneth Grahame's 1908 novel The Wind in the Willows. The Mole is dazed after briefly meeting a stranger while traveling with a friend. [The] Mole stood still a moment, held in thought. As one wakened suddenly from a beautiful dream, who struggles to recall it, and can re-capture nothing but a dim sense of the beauty of it, the beauty! Till that, too, fades away in its turn.

As used in the text, what does the word “suddenly” most nearly mean?`, [
      `Voluntarily`,
      `Constantly`,
      `Peacefully`,
      `Abruptly`,
    ]),
  q("rw-m2e", "Easy", 4, "Craft and Structure", "Words in Context", "C", `Wooden furniture pieces will naturally expand and contract with seasonal humidity changes. Furniture makers ______ these shifts by using specific joinery techniques that allow for slight dimensional changes without causing the wood to crack, warp, or pull apart at connection points.

Which choice completes the text with the most logical and precise word or phrase?`, [
      `accelerate`,
      `preclude`,
      `accommodate`,
      `dismiss`,
    ]),
  q("rw-m2e", "Easy", 5, "Craft and Structure", "Text Structure and Purpose", "D", `The first mammals to exist lived in the Triassic Period (252 to 201 million years ago). This is also when the first dinosaurs existed. Like the dinosaurs, most mammals died out at the end of the Cretaceous Period (145 to 66 million years ago). This was most likely because an asteroid hit Earth. But some survived. The mammals that survived were small, ++about the size of rats.++ They could easily hide. They also ate many different foods. Their teeth show that they likely ate whatever they found. Researchers think these qualities helped these mammals adapt.

Which choice best describes the function of the underlined portion in the text as a whole?`, [
      `It indicates what most early dinosaurs sounded like.`,
      `It asks a question about the kinds of habitats that mammals have today.`,
      `It explains how long ago the Cretaceous Period was.`,
      `It describes the size of the mammals that survived after others went extinct.`,
    ]),
  q("rw-m2e", "Easy", 6, "Craft and Structure", "Text Structure and Purpose", "B", `A study by Mohamed Alburaki, Yanping Chen, and colleagues suggests that overall, US honey bee populations exhibit low genetic diversity. Working with a large sample of honey bee specimens collected from most US states, the researchers determined that there are just three maternal evolutionary lineages in the populations: the North Mediterranean lineage, the West Mediterranean lineage, and the African lineage. They found that of the specimens from North Dakota, 95.5% descended from the North Mediterranean lineage—a finding in keeping ++with that for the lineage in many of the other states studied.++

Which choice best describes the function of the underlined portion in the text as a whole?`, [
      `It summarizes the central conclusions of the study that is discussed in the text.`,
      `It indicates that a result described earlier in the sentence reflects a widespread trend.`,
      `It expands on the claim made earlier in the sentence by providing specific data.`,
      `It acknowledges that the results of the study discussed in the text are not entirely consistent with the researchers’ hypothesis.`,
    ]),
  q("rw-m2e", "Easy", 7, "Craft and Structure", "Text Structure and Purpose", "A", `Microwave heating, a thermal technology used to preserve food on an industrial scale, is generally considered to be an improvement over more conventional thermal preservation methods. Scientists in Latin America have contributed to a better understanding of this technology, with researchers from Brazil demonstrating its effectiveness in preserving mango peels. As research continues, scientists hope to make advancements in hybrid systems combining multiple food preservation technologies, which would be advantageous over using microwave heating alone, given that it ++often heats food++ unevenly.

Which choice best describes the function of the underlined portion in the text as a whole?`, [
      `It identifies a flaw of microwave heating technologies.`,
      `It explains why conventional thermal processing methods are popular in commercial applications.`,
      `It suggests an advantage that microwave heating has over conventional thermal processing methods.`,
      `It introduces microwave heating as a food processing technology.`,
    ]),
  q("rw-m2e", "Easy", 8, "Craft and Structure", "Cross-Text Connections", "A", `**Text 1**

With a shell that measured 1.7 meters, the extinct mollusk Parapuzosia seppenradensis is the largest ammonite in the fossil record. Ever since fossilized remains of this large ammonite were first discovered in 1895, scientists have been perplexed by its size.

After examining 154 ammonite fossils including P. seppenradensis fossils from Germany and Parapuzosia leptophylla (a smaller ammonite species) fossils from England, paleontologist Christina Ifrim, Wolfgang Stinnesbeck, and colleagues concluded that P. seppenradensis may have evolved from P. leptophylla and gradually increased in size as larger ammonites were better able to escape being preyed on by mosasaurs.

**Text 2**

Christina Ifrim and her team have expanded our understanding of the evolutionary history of ammonites in general, but their study has some gaps that will require additional research to fill. For instance, there's evidence that mosasaurs preyed on ammonites, but there’s no direct evidence that they interacted specifically with P. seppenradensis.

Based on the texts, how would the author of Text 2 most likely characterize the study conducted by Ifrim, Stinnesbeck, and colleagues in Text 1?`, [
      `It is useful for the field as a whole, but a portion of it might be unfounded.`,
      `It is likely to become outdated quickly, but it features an impressive amount of data.`,
      `It is correct with regard to P. seppenradensis, but its claims about P. leptophylla are likely overstated.`,
      `It is relevant to the study of ammonites, but it overlooks the evolutionary history of mosasaurs.`,
    ]),
  q("rw-m2e", "Easy", 9, "Information and Ideas", "Central Ideas and Details", "C", `Engineers have designed underwater robots that help researchers learn about the ocean. Instead of using spinning propellers, which can break, these robots shoot out water to push themselves forward. This mechanism helps the robots move quickly and turn easily in tight underwater spaces.

What is the main topic of the text?`, [
      `Ocean animals`,
      `Propellers`,
      `Underwater robots`,
      `Engineers`,
    ]),
  q("rw-m2e", "Easy", 10, "Information and Ideas", "Central Ideas and Details", "B", `In the EarthEcho Water Challenge, volunteers collect samples from nearby waterways and test the water's clarity and acidity levels. These simple tests reveal important information about water health. Poor clarity often indicates excess sediment or algae growth, while abnormal acidity levels can harm fish and other aquatic organisms. Scientists use this information to identify pollution problems and develop solutions to keep water resources clean.

According to the text, what are volunteers testing in the water samples?`, [
      `Temperature and oxygen levels`,
      `Clarity and acidity levels`,
      `Color and odor levels`,
      `Bacteria and virus levels`,
    ]),
  q("rw-m2e", "Easy", 11, "Information and Ideas", "Command of Evidence", "B", `Volcanoes in Ecuador
| Name of volcano | Year of last eruption | Volcano type |
|---|---|---|
| Cayambe | 1786 CE | compound |
| Chimborazo | 550 BCE | stratovolcano |
| Chacana | 1773 CE | caldera |
| Alcedo | 1993 CE | shield |

A student who is researching volcanoes in Ecuador notes that the country is home to different types of volcanoes. For example, ______

Which choice most effectively uses information from the table to complete the example?`, [
      `Chacana is a caldera volcano, and Alcedo is a stratovolcano.`,
      `Alcedo is a shield volcano, and Chimborazo is a stratovolcano.`,
      `Cayambe is a compound volcano, and Chacana is a shield volcano.`,
      `Chimborazo is a caldera volcano, and Cayambe is a stratovolcano.`,
    ]),
  q("rw-m2e", "Easy", 12, "Information and Ideas", "Command of Evidence", "B", `Minimum and Maximum Depths of Stony Coral Species in Caribbean and Indo-Pacific Waters
| Species | Minimum depth (meters) | Maximum depth (meters) |
|---|---|---|
| Acropora anthocercis | 5 | 10 |
| Agaricia grahamae | 20 | 115 |
| Acropora echinata | 8 | 25 |
| Pocillopora meandrina | 1 | 27 |

A marine biologist is researching four scleractinian coral species, which are also called stony corals because of the hard skeletons they develop. Consulting the table, she notes that the two species for which the maximum depths are most similar are ______

Which choice most effectively uses data from the table to complete the statement?`, [
      `Acropora anthocercis and Agaricia grahamae.`,
      `Acropora echinata and Pocillopora meandrina.`,
      `Acropora anthocercis and Acropora echinata.`,
      `Pocillopora meandrina and Agaricia grahamae.`,
    ]),
  q("rw-m2e", "Easy", 13, "Information and Ideas", "Command of Evidence", "A", `Prices Per Pound of Nuts in the United States from 2016/17 Season to 2019/2020 Season (Season Average Grower Price)
| Nut | 2016/17 | 2017/18 | 2018/19 | 2019/20 |
|---|---|---|---|---|
| hazelnuts | \$1.35 | \$1.15 | \$0.90 | \$0.96 |
| pecans | \$2.59 | \$2.33 | \$1.75 | \$1.84 |
| pistachios | \$1.68 | \$1.69 | \$2.65 | \$2.81 |
| almonds | \$2.39 | \$2.53 | \$2.50 | \$2.45 |

The US Department of Agriculture's Fruit and Tree Nuts Outlook is a document that covers a variety of subjects, from the changing retail prices for strawberries and grapes to the number of avocados that are imported from abroad. A student studying agricultural economics is consulting a table in the document that shows the prices for which several types of nuts have been sold by growers in the United States over four growing seasons from 2016 to 2020. The student wishes to know which of four varieties of nuts sold for the lowest price in the 2016/2017 season. According to the table, the lowest-priced nuts were ______

Which choice most effectively uses data from the table to complete the statement?`, [
      `hazelnuts.`,
      `pecans.`,
      `pistachios.`,
      `almonds.`,
    ]),
  q("rw-m2e", "Easy", 14, "Information and Ideas", "Command of Evidence", "B", `![Line graph: Annual Mean Forest Patch Size for Three Land Use Capability Classes in the Chorotega Region, Costa Rica, 1960–2000. Class VI (severe limitations on use for crops): about 67 in 1960, 77 in 1979, 20 in 1986, 35 in 2000. Class I–IV (suitable for crops): about 123, 60, 15, 30. Class VIII (cannot be used for commercial crops): about 127, 125, 37, 61. Mean patch size in hectares.](/figures/december/bluecorn-p2-forest-patch.svg){w=480}

To understand the extent of deforestation in the Chorotega region of Costa Rica, Juan Pablo Arroyo-Mora and colleagues used historical aerial photography and remote sensing data to track changes in the annual mean size of forest patches across different land use capability classes (categories that indicate possible uses of forest land). Due to the Chorotega region's accessibility, various types of forested areas were converted to cattle pasture as rising international meat prices drove a cattle ranching boom in the 1960s and 1970s. By 1986, mean forest patch sizes had dropped considerably. In that year, they were between

Which choice most effectively uses data from the graph to complete the assertion?`, [
      `200 and 250 hectares.`,
      `0 and 50 hectares.`,
      `125 and 150 hectares.`,
      `100 and 125 hectares.`,
    ]),
  q("rw-m2e", "Easy", 15, "Information and Ideas", "Command of Evidence", "C", `Psychologists Gregory Bryant, Dorsa Amir, and colleagues investigated cross-cultural perceptions of spontaneous (real) laughter and volitional (fake or forced) laughter. Study participants from 21 societies, including those in Austria and Turkey, listened to randomized recordings of 18 spontaneous laughs taken from natural conversations between pairs of women and 18 volitional laughs produced separately by 18 different women in response to an instruction to laugh. Analysis of the participants’ evaluations of the laughs prompted the team to conclude that the ability to distinguish between spontaneous and volitional laughter appears to be universal across cultures.

Which potential finding from another study, if true, would most directly strengthen the team’s conclusion?`, [
      `Listeners from both Austria and Turkey tend to be able to determine how well two people know each other based on recordings of their conversation.`,
      `Acoustic features of spontaneous laughter, such as pitch and intensity, have measurable variations both within and across societies.`,
      `Spontaneous laughter typically has a recognizably higher pitch than volitional laughter, regardless of what society the speakers in a conversation are from.`,
      `There is some evidence of correlation between the average size of communities in a society and judgments of spontaneous and volitional laughter by listeners in that society.`,
    ]),
  q("rw-m2e", "Easy", 16, "Information and Ideas", "Inferences", "C", `Like many other fruit-eating birds on the Hawaiian island of Oahu, the mourning dove helps forest plants spread by dropping seeds from the plants’ fruits in different spots (a process called seed dispersal). Ecologists have found that fruit-eating birds disperse some seeds from native plants at risk of extinction in the wild, such as the lapalapa tree. However, the birds disperse a higher number of seeds from soapbush shrubs and other non-native plants with large populations, likely because there are so many more of those plants for them to choose from. Therefore, it isn't surprising that ______

Which choice most logically completes the text?`, [
      `on Oahu, native plants, such as the lapalapa tree, are already growing in most of the spots where mourning doves would be likely to drop plant seeds on Oahu.`,
      `soapbush shrubs and other non-native forest plants only recently began to outnumber native forest plants in the wild.`,
      `on Oahu, the rate of population increase is higher for non-native plants than it is for vulnerable native forest plants, like lapalapa trees.`,
      `the lapalapa tree and the soapbush shrub are the plant species most in danger of going extinct in the wild.`,
    ]),
  q("rw-m2e", "Easy", 17, "Standard English Conventions", "Boundaries", "C", `Cuzco ______ the capital of the Inca Empire from 1438 to 1532 CE.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `was,`,
      `was:`,
      `was`,
      `was;`,
    ]),
  q("rw-m2e", "Easy", 18, "Standard English Conventions", "Boundaries", "A", `According to US Census data, between 1910 and 1920, the population increased by 4.6 percent ______ 30.5 percent in Michigan, and 11.1 percent in South Carolina.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `in Massachusetts,`,
      `in Massachusetts;`,
      `in Massachusetts`,
      `in: Massachusetts,`,
    ]),
  q("rw-m2e", "Easy", 19, "Standard English Conventions", "Form, Structure, and Sense", "D", `Jesse Trevifio's 1976 painting Mis Hermanos is a striking and thought-provoking work of art. Fittingly, curator E. Carmen Ramos decided ______ it in a 2013 exhibition at the Smithsonian American Art Museum.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `include`,
      `including`,
      `included`,
      `to include`,
    ]),
  q("rw-m2e", "Easy", 20, "Standard English Conventions", "Form, Structure, and Sense", "D", `Epic poetry is a literary genre characterized by lengthy narratives that emphasize the heroic or divine. The Argonautica, an epic poem of Greek origin, dates back to the ______ the poem's heroic narrative still captivates modern readers.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `3rd century BCE yet,`,
      `3rd century BCE,`,
      `3rd century BCE`,
      `3rd century BCE, yet`,
    ]),
  q("rw-m2e", "Easy", 21, "Standard English Conventions", "Boundaries", "B", `In 2020, Slovak photographer Maria Svarbova's work was seen by audiences across the ______ Japan to Switzerland, her photos, which utilize vivid pastel colors, overexposed tones, and mirrorlike symmetry to evoke a Socialist-era aesthetic, captivated viewers and critics alike.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `world, from`,
      `world. From`,
      `world and from`,
      `world from`,
    ]),
  q("rw-m2e", "Easy", 22, "Expression of Ideas", "Transitions", "C", `In 1965, Morrie Turner's comic strip Wee Pals became the first serial comic by a Black cartoonist to be syndicated, appearing in papers nationwide. Comics by other Black cartoonists followed. ______ Ray Billingsley (Curtis) and Aaron McGruder (The Boondocks) joined the ranks of syndicated Black cartoonists in 1988 and 1996, respectively.

Which choice completes the text with the most logical transition?`, [
      `Alternatively,`,
      `However,`,
      `For instance,`,
      `Previously,`,
    ]),
  q("rw-m2e", "Easy", 23, "Expression of Ideas", "Transitions", "D", `The moon Dia orbits Jupiter in the same direction that the planet rotates. ______ Dia's orbit is described as prograde. Erinome, another of Jupiter's moons, orbits in the opposite direction, so its orbit is described with the opposite term: retrograde.

Which choice completes the text with the most logical transition?`, [
      `Next,`,
      `Nevertheless,`,
      `In reality,`,
      `Hence,`,
    ]),
  q("rw-m2e", "Easy", 24, "Expression of Ideas", "Transitions", "B", `Parkspel, a baseball-like sport that originated in Sweden, was not a medal sport at the 1912 Stockholm Summer Olympic Games. ______ parkspel was featured at the Games as a demonstration sport.

Demonstration sports have been featured at past Olympics to showcase lesser-known or regionally significant sports.

Which choice completes the text with the most logical transition?`, [
      `Additionally,`,
      `Rather,`,
      `Thus,`,
      `For example,`,
    ]),
  q("rw-m2e", "Easy", 25, "Expression of Ideas", "Transitions", "C", `As an anti-federalist, Massachusetts librarian and jurist James Winthrop objected to the US Constitution's provisions for a powerful centralized government and opposed the document's ratification; ______ essays he published in the Massachusetts Gazette in November 1787 under the pseudonym “Agrippa” disparaged the arguments of the federalists, who supported the Constitution's adoption.

Which choice completes the text with the most logical transition?`, [
      `nevertheless,`,
      `in other words,`,
      `fittingly,`,
      `by comparison,`,
    ]),
  q("rw-m2e", "Easy", 26, "Expression of Ideas", "Rhetorical Synthesis", "A", `While researching a topic, a student has taken the following notes:
- The Galapagos Islands are a group of islands that have many different species of birds.
- One of these bird species is the Galapagos hawk.
- It can be found on the island of Santiago.
- The Galapagos hawk primarily eats rodents and lizards.

The student wants to identify the island where the Galapagos hawk can be found. Which choice most effectively uses relevant information from the notes to accomplish this goal?`, [
      `The Galapagos hawk can be found on the island of Santiago.`,
      `One species of bird found in the Galapagos Islands primarily eats rodents and lizards.`,
      `The Galapagos Islands have many different species of birds.`,
      `The Galapagos hawk is a bird that primarily eats rodents and lizards.`,
    ]),
  q("rw-m2e", "Easy", 27, "Expression of Ideas", "Rhetorical Synthesis", "A", `While researching a topic, a student has taken the following notes:
- The Carnegie Prize is an international art competition.
- It is administered by the Carnegie Museum of Art in

Pittsburgh, Pennsylvania.
- One Carnegie Prize gold medal winner is Anselm Kiefer of Germany.
- Kiefer's painting Midgard was honored in 1985.

The student wants to indicate the name of the artist who created the prize-winning painting Midgard. Which choice most effectively uses relevant information from the notes to accomplish this goal?`, [
      `The prize-winning painting Midgard is by the artist Anselm Kiefer.`,
      `In 1985, an artist from Germany won a Carnegie Prize gold medal.`,
      `The Carnegie Museum of Art in Pittsburgh, Pennsylvania, administers a competition honoring outstanding artworks.`,
      `The Carnegie Prize is an international art competition administered by the Carnegie Museum of Art.`,
    ]),
];

export const bcP2RwM2Hard: Question[] = [
  q("rw-m2h", "Hard", 1, "Craft and Structure", "Words in Context", "A", `Rather than treating fields ______, modern precision agriculture leverages data-driven insights to apply water, fertilizer, and pesticides at variable rates across fields. Information from advanced technologies like GPS-guided tractors, soil sensors, and drone imagery enables farmers to optimize resource application.

Which choice completes the text with the most logical and precise word or phrase?`, [
      `uniformly`,
      `sequentially`,
      `individually`,
      `reactively`,
    ]),
  q("rw-m2h", "Hard", 2, "Craft and Structure", "Words in Context", "B", `When constructing commercial buildings in areas that reach very high temperatures, it may seem reasonable to install the largest, strongest air-conditioning system available, but a system that is ______ its building size can end up delivering inefficient cooling at a needlessly high cost.

Which choice completes the text with the most logical and precise word or phrase?`, [
      `overwhelmed by`,
      `overpowered for`,
      `overfamiliar with`,
      `overexposed to`,
    ]),
  q("rw-m2h", "Hard", 3, "Craft and Structure", "Words in Context", "D", `Although the literary works of David Malo and Lisa Linn Kanae have universal appeal, they are also ______ the Hawaiian literary tradition in which both authors work and that stretches back to the traditional stories of the Kanaka Maoli, the Native Hawaiian people.

Which choice completes the text with the most logical and precise word or phrase?`, [
      `presaged by`,
      `incongruous with`,
      `subverted by`,
      `inextricable from`,
    ]),
  q("rw-m2h", "Hard", 4, "Craft and Structure", "Words in Context", "B", `The following text is from William Carlos Williams's 1925 creative nonfiction book In the American Grain. Williams is discussing how works by nineteenth-century US poet and fiction writer Edgar Allan Poe were received by American readers. Poe must suffer by his originality. Invent that which is new, even if it be made of ++pine from your own yard++, and there's none to know what you have done. It is because there's no name. This is the cause of Poe's lack of recognition. He was American. He was the astounding, inconceivable growth of his locality.

As used in the text, what does the underlined figurative phrase most nearly mean?`, [
      `Personal experiences that are hard for others to comprehend`,
      `Elements of the culture in which you live`,
      `Ideas you have never previously expressed`,
      `Inspiration you received from works of literature`,
    ]),
  q("rw-m2h", "Hard", 5, "Craft and Structure", "Text Structure and Purpose", "D", `The Museum of Modern Art (MOMA) in New York City has an exhibition of video games that includes Yars’ Revenge from 1982, which museum visitors can play on site, and Dwarf Fortress from 2006, which visitors can see only in a video presentation. ++MOMA claims the video presentations are only for games that would be impractical to display in a playable form++, but video games are an inherently interactive medium, a feature that is grossly absent in a video-only presentation.

Which choice best describes the function of the underlined portion in the text as a whole?`, [
      `It details a criticism of MOMA that the author defends against in the remainder of the sentence.`,
      `It introduces a fact about video games that the author thinks MOMA did not appropriately consider when choosing which video games to exhibit.`,
      `It presents a misconception about video games that the author believes is evident in MOMA's choice about which video games to exhibit.`,
      `It provides MOMA's rationale for a decision that the author critiques.`,
    ]),
  q("rw-m2h", "Hard", 6, "Information and Ideas", "Central Ideas and Details", "D", `According to survey data, 58% of online grocery shoppers regularly experience a preferred item being out of stock. In a 2022 study, Dong Hoang and Els Breugelmans demonstrated that a consumer's previous purchase of a product is a strong indicator that the consumer would accept that product in place of an out-of-stock product in the same category. This pattern held true for both product categories in which purchase decisions depend mainly on objective criteria like price (e.g., margarine) and those in which decisions depend mainly on more subjective criteria like flavor preferences (e.g., pizza).

Which choice best describes the overall structure of the text?`, [
      `It reports on a trend increasingly observed in online retail, recounts a conclusion made by two researchers investigating that trend, and then presents information that illustrates how the researchers reached that conclusion.`,
      `It makes a claim about the prevalence of a phenomenon associated with online retail, describes a study of repercussions of that phenomenon for consumers, and then notes the significance of the study's results.`,
      `It offers context about an issue affecting consumers, discusses research showing how past consumer actions prompt occurrences of that issue, and then outlines evidence produced by that research.`,
      `It mentions a challenge faced by a subset of consumers, introduces a key finding from a study of consumer behavior related to that challenge, and then indicates the broad applicability of that finding.`,
    ]),
  q("rw-m2h", "Hard", 7, "Craft and Structure", "Text Structure and Purpose", "C", `Microwave heating, a thermal technology used to preserve food on an industrial scale, is generally considered to be an improvement over more conventional thermal preservation methods. Scientists in Latin America have contributed to a better understanding of this technology, with researchers from Brazil demonstrating its effectiveness in preserving mango peels. As research continues, scientists hope to make advancements in hybrid systems combining multiple food preservation technologies, which would be advantageous over using microwave heating alone, given that it ++often heats food++ unevenly.

Which choice best describes the function of the underlined portion in the text as a whole?`, [
      `It explains why conventional thermal processing methods are popular in commercial applications.`,
      `It suggests an advantage that microwave heating has over conventional thermal processing methods.`,
      `It identifies a flaw of microwave heating technologies.`,
      `It introduces microwave heating as a food processing technology.`,
    ]),
  q("rw-m2h", "Hard", 8, "Craft and Structure", "Cross-Text Connections", "A", `Text 1 In traditionally formatted novels, readers uncover meaning embedded in sentences and paragraphs. But in graphic novels, readers track the progression of a story or development of a character through panels of images arranged on the pages as well as through words. In many classrooms, novels with that format have been used as a way to entice reluctant readers to engage with the elements of storytelling.

**Text 2**

Although graphic novels are increasingly being used as an educational tool to reach unenthusiastic readers, many educators remain skeptical of their literary merit. Still other educators argue that when the graphic novel is posited as a bridge for students to engage with more traditional literature, the literary merit of the graphic novel as a distinct art form is overlooked.

Based on the texts, both the author of Text 1 and the author of Text 2 would most likely agree with which statement?`, [
      `Some educators are using graphic novels as teaching tools to encourage certain readers.`,
      `Images in graphic novels allow for more subtle storytelling than is possible in texts with traditional formatting.`,
      `Educators increasingly are open to analyzing the graphic novel as a reputable genre of literature in their classrooms.`,
      `Graphic novels necessarily serve as a bridge to help students comprehend and appreciate literary works that consist only of text.`,
    ]),
  q("rw-m2h", "Hard", 9, "Information and Ideas", "Central Ideas and Details", "C", `Arturo Casadevall et al. have confirmed that twenty mushroom species (including Coprinellus micaceus and species from the genus Cantharellus) maintain subambient temperatures in both their fruited bodies and their mycelium (the root-like hyphae from which the fruited bodies grow), though the benefits of this hypothermic behavior are unclear. Noting that relative coldness was more pronounced in fruiting than in nonfruiting sites of the mycelium—a difference that persisted even after fruited bodies were detached—the researchers speculate that thermoregulation in the mycelium may influence reproductive success.

Which statement about the mycelium of the twenty mushroom species is best supported by the text?`, [
      `The mycelium generally maintains temperatures lower than those of the fruited bodies even when considering temperature variations between fruiting and nonfruiting sites.`,
      `The correlation between higher mycelium temperature and greater fruit productivity indicates that successful reproduction may be dependent on thermoregulation in the mycelium.`,
      `Variation in thermoregulation across the mycelium may occur independent of the presence or absence of fruited bodies.`,
      `Temperatures in the fruiting areas of the mycelium are lower than in the nonfruiting areas due to differences in the depth and spread of the mycelium within soil or other organic matter.`,
    ]),
  q("rw-m2h", "Hard", 10, "Information and Ideas", "Central Ideas and Details", "B", `Most searches for better battery and catalyst materials rely on algorithms that simulate and then test one crystal after another. A recently developed generative computer model instead first simulates crystals that should be both thermodynamically stable and chemically novel, then sends for verification only those it judges most promising. In a test, the model's suggestions passed energy-stability checks more than twice as often as suggestions produced by earlier algorithms, leading its designers to predict faster progress in energy storage, catalysis, and carbon-capture technology.

Based on the text, which choice best describes an advantage of the generative model over earlier algorithms?`, [
      `It sends for testing only those candidate crystals it judges likely to pass, resulting in the majority of candidates passing the tests.`,
      `It vets candidate crystals before putting them through the testing process, increasing the rate at which candidates pass.`,
      `It begins by simulating crystals that should be viable, leading to twice as many crystals being sent for testing.`,
      `It prioritizes the simulation of chemically novel crystals, measurably expediting progress in energy storage and other applications.`,
    ]),
  q("rw-m2h", "Hard", 11, "Information and Ideas", "Command of Evidence", "D", `Percent Change in Average Global Market Prices by Commodity in Two Agricultural Trade-Reform Scenarios
| Commodity | Percent change in TFA scenario | Percent change in tariff-removal scenario |
|---|---|---|
| Coarse grains (excluding rice, wheat, and maize) | −1.35 | +0.81 |
| Fruits and vegetables | −1.50 | +0.04 |
| Milk products | −1.48 | −0.30 |
| Sugar | −0.74 | +0.37 |

Ratified in 2017 by two-thirds of World Trade Organization member nations, the Trade Facilitation Agreement (TFA) is a trade-reform measure that aims to reduce redundant customs procedures and other costly aspects of international trade. In a 2021 report, economist Jayson Beckman modeled global market prices of several agricultural commodities under both the TFA and an alternative trade-reform scenario: removal of agricultural tariffs (taxes on imports that generally increase prices on imported goods). After reviewing data from the report, a student concludes that overall, consumers of the commodities listed in the table would likely benefit more from the TFA than they would from tariff removal.

Which choice most effectively uses data from the table to support the student's claim?`, [
      `Under the tariff-removal scenario, the average prices of milk products, coarse grains, and fruits and vegetables would decrease by more than 1%, while the average price of sugar would decrease by less than 1%.`,
      `Under the TFA scenario, the average price of sugar would decrease by a smaller amount than any of the other three commodities’ prices would, whereas its average price would increase under the tariff-removal scenario.`,
      `Under the tariff-removal scenario, the average price of milk products would increase, but the average prices of coarse grains and sugar would decrease.`,
      `Under the TFA scenario, the average prices of all four commodities would decrease, whereas under the tariff-removal scenario, only the average price of milk products would decrease.`,
    ]),
  q("rw-m2h", "Hard", 12, "Information and Ideas", "Command of Evidence", "C", `Biologist Rosanna Alegado believes that we might learn how multicellular organisms developed from single-celled ones if we understand why the single-celled organism Salpingoeca rosetta, the oldest living relative of animals, sometimes forms colonies of cells. Alegado and colleagues reviewed data from many studies of how S. rosetta responds when exposed to another type of single-celled organism, bacteria, including Hana Yi's work with Algoriphagus mannitolivorans bacteria and Olga I. Nedashkovskaya’s work with Algoriphagus antarcticus bacteria. Alegado and colleagues concluded that both A. mannitolivorans and A. antarcticus might have played a role in the development of multicellular organisms.

Which finding, if true, would most directly support Alegado and colleagues’ conclusion?`, [
      `S. rosetta tended to form colonies when exposed to A. antarcticus but not when exposed to A. mannitolivorans.`,
      `Although several studies involving other bacteria species found that S. rosetta tended to form colonies after bacteria exposure, only the studies using A. mannitolivorans and A. antarcticus tested whether the amount of bacteria exposure affected the rate of colony formation.`,
      `S. rosetta tended to form colonies when exposed to A. mannitolivorans and when exposed to A. antarcticus.`,
      `S. rosetta tended to form colonies when exposed to A. mannitolivorans but not when exposed to A. antarcticus.`,
    ]),
  q("rw-m2h", "Hard", 13, "Information and Ideas", "Command of Evidence", "C", `![Bar graph: Percentages of Form 4720s Filed and Total Penalties Assessed on Private Foundations, by Taxable Activity, 2005. Percentage of forms: self-dealing about 9, taxable expenditures about 3, undistributed income about 88. Percentage of penalties: self-dealing about 40, taxable expenditures about 4, undistributed income about 55.](/figures/december/bluecorn-form-4720.svg){w=460}

While US public charities, like Shriners Hospitals for Children, must file Form 990 yearly with the IRS, private foundations, such as the Ford Foundation, must file a different form, 990-PF. In addition, foundations that engage in certain prohibited activities must also file Form 4720 and pay penalty taxes on the money involved. Prohibited activities for private foundations include “self-dealing” (conducting activities that benefit foundation insiders), making taxable expenditures such as outlays for lobbying, and failing to cross a required threshold in making charitable distributions from income.

The data in the graph best support which conclusion about organizations that filed Form 4720 in 2005?`, [
      `Those that engaged in self-dealing and those that had taxable expenditures collectively paid a greater portion of the total penalty than those that failed to meet the minimum charitable distribution requirement did.`,
      `Those that failed to meet the minimum charitable distribution requirement must have paid higher penalties, on average, than those organizations that filed Form 990 but also filed Form 4720 for the same reason did.`,
      `Those that engaged in self-dealing must have paid higher penalties, on average, than those that failed to meet the minimum charitable distribution requirement did.`,
      `Those that failed to meet the minimum charitable distribution requirement filed a majority of the forms but did not pay a majority of the penalties.`,
    ]),
  q("rw-m2h", "Hard", 14, "Information and Ideas", "Command of Evidence", "D", `Minimum and Maximum Depths of Stony Coral Species in Caribbean and Indo-Pacific Waters
| Species | Minimum depth (meters) | Maximum depth (meters) |
|---|---|---|
| Acropora anthocercis | 5 | 10 |
| Agaricia grahamae | 20 | 115 |
| Acropora echinata | 8 | 25 |
| Pocillopora meandrina | 1 | 27 |

A marine biologist is researching four scleractinian coral species, which are also called stony corals because of the hard skeletons they develop. Consulting the table, she notes that the two species for which the maximum depths are most similar are ______

Which choice most effectively uses data from the table to complete the statement?`, [
      `Acropora anthocercis and Agaricia grahamae.`,
      `Pocillopora meandrina and Agaricia grahamae.`,
      `Acropora anthocercis and Acropora echinata.`,
      `Acropora echinata and Pocillopora meandrina.`,
    ]),
  q("rw-m2h", "Hard", 15, "Information and Ideas", "Command of Evidence", "A", `Vegetation has two primary mechanisms by which it reduces air pollution: deposition (absorption of pollutants) and, the more effective, dispersion (dilution of pollutants by ventilation). Accordingly, establishment of green space to reduce major air pollutants such as coarse particulate matter in urban areas receives considerable attention. Research by Zander S. Venter et al. comprised data from air-quality monitoring stations in Albania, the US state of Kentucky, and thousands of other global locations over a ten-year span, coupled with aerial imagery of those locations from the same period. The researchers ultimately recommended that reducing anthropogenic emissions remain the primary focus of urban air-quality improvement efforts.

Which finding from the study, if true, would most directly account for the recommendation by Venter et al.?`, [
      `The association between green space and coarse particulate matter levels is moderately negative overall but becomes slightly negative and sometimes positive when consideration is limited to busy streets with tree cover heavy enough to hinder ventilation.`,
      `There is a predictable relationship between a location's typical climate conditions and the efficacy of green spaces in that location, but anomalous local weather events have an outsized effect on deposition and dispersion of coarse particulate matter.`,
      `Ambient levels of coarse particulate matter are comparable across locations with comparable local infrastructure (e.g., typical building shape) but vary considerably depending on the predominant type of vegetation present.`,
      `The association between levels of coarse particulate matter and green space is strongly negative for locations containing or in close proximity to major cities but becomes insignificant for more rural locations.`,
    ]),
  q("rw-m2h", "Hard", 16, "Information and Ideas", "Inferences", "D", `Exclusively inhabiting tropical countries such as the Republic of the Congo, wild chimpanzees lack adaptations to seasonal variations in ultraviolet B (UVB) irradiance from sunlight; since UVB exposure enables vertebrates to synthesize vitamin D, this raises questions about how chimpanzees in mid-latitude zoos are affected by the lower and more variable UVB irradiance in those locations. In a study of zoo chimpanzees in Spain and other mid-latitude countries, Sophie Moittié and colleagues found not only that chimpanzees’ vitamin D levels correlate with UVB irradiance but also that vitamin D levels show no evidence of plateauing as UVB irradiance reaches its highest local levels, suggesting that ______

Which choice most logically completes the text?`, [
      `adaptations to seasonal variations in UVB irradiance may be emerging in zoo chimpanzees in Spain and other mid-latitude countries.`,
      `averaged across seasons, vitamin D levels in zoo chimpanzees in mid- latitude countries such as Spain tend to be comparable to those in wild chimpanzees in tropical countries such as the Republic of the Congo.`,
      `providing supplemental vitamin D to chimpanzees in zoos in Spain and other mid-latitude countries would likely not be beneficial.`,
      `zoo chimpanzees in Spain and other mid-latitude countries tend to synthesize less vitamin D than they are inherently capable of synthesizing.`,
    ]),
  q("rw-m2h", "Hard", 17, "Standard English Conventions", "Boundaries", "D", `Economic researchers studying market liberalization have documented varying outcomes across countries. The timing of this economic reform has proved crucial to its ______ countries with earlier liberalization tended to experience stronger long-term growth compared with those that delayed broadening their markets to encourage free trade.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `success, specifically,`,
      `success specifically,`,
      `success, specifically`,
      `success; specifically,`,
    ]),
  q("rw-m2h", "Hard", 18, "Standard English Conventions", "Form, Structure, and Sense", "A", `Contemporary board game designers have found unprecedented opportunities through crowdfunding platforms. This direct-to-consumer model allows independent creators to develop complex or niche game concepts that might not otherwise receive traditional publishing support because creative freedom in conventional board game publishing houses ______ frequently sacrificed for mass-market appeal and commercial profit margins.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `is`,
      `being`,
      `are`,
      `were`,
    ]),
  q("rw-m2h", "Hard", 19, "Standard English Conventions", "Form, Structure, and Sense", "D", `The complex interplay of vegetation created when chaparral shrublands intersect with other ecological communities, forming transitional areas known as ecotones, ______ fascinating opportunities for researchers to examine how soil pH, texture, and water-holding capacity determine these community boundaries.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `have presented`,
      `presenting`,
      `present`,
      `presents`,
    ]),
  q("rw-m2h", "Hard", 20, "Standard English Conventions", "Boundaries", "A", `Researchers analyzed six preserved pieces of tree resin found at the Huseby Klev archaeological site in Sweden. Likely chewed by Mesolithic humans to produce an adhesive, the resin samples contained dental impressions made by human teeth during the Mesolithic era. Each of the ______ distinctive characteristics enabled the researchers to determine that the resin was chewed by unique individuals: three children between the ages of five and eleven and three adolescents under twenty years of age.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `samples’ tooth marks’`,
      `samples tooth marks’`,
      `sample's tooth marks`,
      `samples’ tooth mark’s`,
    ]),
  q("rw-m2h", "Hard", 21, "Standard English Conventions", "Boundaries", "B", `Miki Hayakawa’‘s still life painting From My Window (1935) suggests a harmonious relationship between the artist's San Francisco home and its urban surroundings. The painting features a vase brimming with bright pink peonies in the ______ potted plants, arranged in a row, sitting on the windowsill just behind it; and, seeming to blend with the plants’ leaves, the colorful rooflines of buildings ascending in the background.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `foreground. Several`,
      `foreground; several`,
      `foreground several`,
      `foreground, several`,
    ]),
  q("rw-m2h", "Hard", 22, "Standard English Conventions", "Form, Structure, and Sense", "B", `A set of artfully constructed, botanically accurate wax sculptures of ______ created in 1917 for the New York State Museum in Albany by Henri Marchand and his son Paul, has long been praised by museum visitors.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `fungi, were`,
      `fungi,`,
      `fungi were`,
      `fungi was`,
    ]),
  q("rw-m2h", "Hard", 23, "Expression of Ideas", "Transitions", "C", `Space scientist Julie van Campen is excited about the potential of the new James Webb Space Telescope (JWST). Unlike its predecessor, the Hubble Telescope, the JWST is primarily an infrared telescope. Most light from distant galaxies is infrared; ______ the JWST can provide van Campen and her team much more information about these galaxies than the Hubble could.

Which choice completes the text with the most logical transition?`, [
      `in contrast,`,
      `alternatively,`,
      `hence,`,
      `for instance,`,
    ]),
  q("rw-m2h", "Hard", 24, "Expression of Ideas", "Transitions", "A", `Gold is one of a variety of potentially useful trace elements contained in the chemical-rich brine that remains after seawater is purified through desalination. However, routine extraction of gold and other such elements from brine is not yet technologically or economically feasible. ______ most trace elements have only been extracted from seawater on an experimental basis.

Which choice completes the text with the most logical transition?`, [
      `To date,`,
      `Similarly,`,
      `In doing so,`,
      `Finally,`,
    ]),
  q("rw-m2h", "Hard", 25, "Expression of Ideas", "Transitions", "C", `In 2022, researchers at the University of Southern Denmark analyzing underwater hearing in human subjects used calibrated hydrophones, anechoic chambers, and other sophisticated acoustic tools to precisely measure how the ear perceives sound at different head positions. ______ similarly specialized diving equipment, such as neoprene hoods and oxygen tanks, was eschewed in favor of a simple pair of goggles.

Which choice completes the text with the most logical transition?`, [
      `Therefore,`,
      `In addition,`,
      `However,`,
      `For example,`,
    ]),
  q("rw-m2h", "Hard", 26, "Information and Ideas", "Central Ideas and Details", "A", `- Vexillology is the study of flags.
- The flags of many countries include symbols like animals, plants, or landforms.
- These symbols often represent an aspect of the region's history, culture, or landscape.
- The flag of Montenegro includes an eagle.
- The flag of San Marino includes an oak branch.

Which choice most effectively uses information from the given sentences to emphasize the range of symbols that can be featured on flags?`, [
      `From the eagle on Montenegro's flag to the oak branch on San Marino's flag, many designs found on flags around the world symbolize a country's unique history, culture, or landscape.`,
      `A country’s flag—like Montenegro's or San Marino's, for instance—can represent that country's history, culture, or landscape.`,
      `Many countries, including Montenegro and San Marino, feature symbols on their flags, and the study of these designs is known as vexillology.`,
      `Many countries, like Montenegro, feature symbols of animals on their flags.`,
    ]),
  q("rw-m2h", "Hard", 27, "Expression of Ideas", "Rhetorical Synthesis", "C", `While researching a topic, a student has taken the following notes:
- Cryptocurrency transactions are recorded in public ledgers (blockchains) maintained by users of the system.
- Updating a blockchain requires an algorithmic method for users to record and validate changes among themselves.
- In the “proof of stake” method, users vote to approve transactions, earning votes in proportion to the amount of the cryptocurrency they entrust to the system.
- This method is potentially vulnerable to collusion or other manipulation by those voting but is efficient and scales easily.
- In the “proof of work” method, users compete to approve transactions by solving complex puzzles that demand large amounts of energy and computational resources.
- This method is cumbersome and difficult to scale but is seen as more secure.

The student wants to concede a disadvantage of proof of stake. Which choice most effectively uses relevant information from the notes to accomplish this goal?`, [
      `Although proof of stake requires users to entrust a portion of their cryptocurrency to the system, it is seen as more secure than proof of work.`,
      `Proof of stake could be vulnerable to manipulation because it requires an algorithmic method to record and validate changes.`,
      `Proof of stake is a less cumbersome validation method than proof of work, but the former could be vulnerable to collusion.`,
      `While proof of stake is efficient and easily scalable, the resources required to approve transactions pose a marked disadvantage.`,
    ]),
];
