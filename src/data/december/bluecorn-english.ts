import type { Question } from "@/lib/types";

/** December · Bluecorn practice test, Section 1 (Reading and Writing). */
const SOURCE = "December · Bluecorn Paper 1";

function q(prefix: string, difficulty: Question["difficulty"], n: number, domain: Question["domain"], skill: string, answer: Question["answer"], stem: string, choices: string[]): Question {
  return { id: `dec-bc-p1-${prefix}-${n}`, source: SOURCE, sourceNumber: n, domain, skill, difficulty, type: "mcq", stem, choices, answer, explanation: `Correct answer: ${answer}.` };
}

export const bcRwM1: Question[] = [
  q("rw-m1", "Medium", 1, "Craft and Structure", "Words in Context", "B", `Although fewer companies trade their stocks on the Somali Stock Exchange in Mogadishu, Somalia, than on the stock exchanges in London, Mumbai, or Tokyo, the Somali Stock Exchange has the advantage of focusing on local companies and thus reflecting economic circumstances that are ______ Somalia. This sensitivity to unique, rapidly evolving local conditions benefits the companies and investors alike.

Which choice completes the text with the most logical and precise word or phrase?`, [
      `unchanging in`,
      `distinctive to`,
      `irrelevant to`,
      `prohibitive in`,
    ]),
  q("rw-m1", "Medium", 2, "Craft and Structure", "Words in Context", "B", `The Last of England, painted in the realist style by Ford Madox Brown, depicts a working-class family immigrating to Australia to start a new life and emphasizes accuracy in its portrayal of the experiences of ordinary working people. This style largely ______ the conventions of the romantic style evident in many paintings by Franz Xaver Winterhalter, which instead accentuated their subjects’ positive traits by, for example, placing them in staged settings with expensive looking decorations and presenting them with smooth, unblemished skin.

Which choice completes the text with the most logical and precise word or phrase?`, [
      `imitated`,
      `rejected`,
      `extended`,
      `epitomized`,
    ]),
  q("rw-m1", "Medium", 3, "Craft and Structure", "Words in Context", "C", `Writer Lydia Davis observed that while traditional literary forms, such as the novel, are recognizable as such even as they evolve, there are more ______ forms that might, for example, borrow elements from both fiction and essays to make something unconventional. The late-period pieces of James Tate arguably fit in this category, since they straddle the line between prose and poetry.

Which choice completes the text with the most logical and precise word or phrase?`, [
      `dispersed`,
      `neutral`,
      `amorphous`,
      `customary`,
    ]),
  q("rw-m1", "Medium", 4, "Craft and Structure", "Words in Context", "D", `Rather than treating fields ______, modern precision agriculture leverages data-driven insights to apply water, fertilizer, and pesticides at variable rates across fields. Information from advanced technologies like GPS-guided tractors, soil sensors, and drone imagery enables farmers to optimize resource application.

Which choice completes the text with the most logical and precise word or phrase?`, [
      `individually`,
      `reactively`,
      `sequentially`,
      `uniformly`,
    ]),
  q("rw-m1", "Medium", 5, "Craft and Structure", "Text Structure and Purpose", "C", `Phillip Hayes Dean's award-winning play The Sty of the Blind Pig was produced in 1971 by the groundbreaking Negro Ensemble Company (NEC). NEC cofounder Douglas Turner Ward, who worked as an actor, director, and playwright, had met actor and producer Robert Hooks while they were performing in a 1960 touring production of Lorraine Hansberry’s play A Raisin in the Sun. Together, they envisioned a theater company that would nurture and showcase the work of Black theater professionals. ++Since NEC’s founding in 1967, its workshops and performances have given Black playwrights, including Dean, a forum for their compelling stories.++

Which choice best describes the function of the underlined sentence in the text as a whole?`, [
      `It explains the circumstances that led to the formation of the theater company discussed in the text.`,
      `It illustrates the widespread influence of a play discussed earlier in the text.`,
      `It emphasizes the ongoing significance of the theater company discussed in the text.`,
      `It provides additional information about a person mentioned in the text.`,
    ]),
  q("rw-m1", "Medium", 6, "Craft and Structure", "Text Structure and Purpose", "B", `The Thirteen-Gun Salute, first published in 1989, is a novel in Patrick O'Brian's Aubrey/Maturin series, which includes twenty books plus an unfinished fragment of a twenty-first. ++Some critics have found fault with the abrupt endings of The Thirteen-Gun Salute and other books in the series, saying that they do not finish conclusively but arbitrarily stop.++ But other critics argue that the books should not be thought of as discrete texts with traditional beginnings and endings but as a single incredibly long work, similar to other multivolume stories, such as Anthony Powell's A Dance to the Music of Time.

Which choice best describes the function of the underlined portion in the text as a whole?`, [
      `It argues that the unusual structure that O'Brian uses for The Thirteen-Gun Salute makes it one of his least entertaining books.`,
      `It describes a characteristic of the Aubrey/Maturin novels and summarizes a negative assessment of it.`,
      `It presents a reason most critics think the Aubrey/Maturin series should not have the literary renown of similar works like A Dance to the Music of Time.`,
      `It explains why many critics find the Aubrey/Maturin novels to be entertaining despite flaws in the novels’ structures.`,
    ]),
  q("rw-m1", "Medium", 7, "Craft and Structure", "Text Structure and Purpose", "B", `Climate strongly influences glacial mass change, but there are examples of glaciers growing or shrinking in ways inconsistent with prevailing climatic factors. In a recent study of Greenland’s Midgaard Glacier, Flora Huiban and her colleagues showed that an important contributor to glacial dynamics is ice flow piracy, in which complex topography redirects a glacier's ice flow into another glacier's catchment basin, thereby changing each glacier’s mass and ice supply independent of climate. This process, which takes decades to unfold, is poorly represented in many models of glacial change.

Which choice best states the main purpose of the text?`, [
      `To present research into why a specific glacier has shown less mass change than would be expected on the basis of climate factors`,
      `To explain a phenomenon that can contribute to changes in glaciers’ mass that are not attributable to the influence of climate`,
      `To show that in certain locations, topography likely plays as important a role in glacial mass change as climate does`,
      `To discuss how a shortcoming in some models of climate change led to inaccurate predictions about changes in glaciers’ mass`,
    ]),
  q("rw-m1", "Medium", 8, "Information and Ideas", "Central Ideas and Details", "A", `Urea, a nitrogenous compound, is a fertilizer commonly used in rice cultivation. However, it begins breaking down when applied to soil, releasing much of the nitrogen as ammonia gas (NH3) before it can be used by plants. Ana Gabriela Perez-Castillo and her team tested whether slowing the release of NH3 by coating urea with the chemical NBPT before application would improve nitrogen absorption and crop productivity of rice plants in Costa Rica. They found that while absorption improved by almost 5%, rice yield wasn't significantly improved—a finding they attributed to tropical soil conditions.

Which statement about NBPT is most strongly supported by the text?`, [
      `Although the use of NBPT-coated urea can help rice plants in tropical soil absorb more nitrogen, that increase isn't necessarily associated with an increase in rice plants’ productivity.`,
      `The use of NBPT-coated urea can slightly increase the ability of rice plants to absorb nitrogen in tropical soil and is likely to greatly increase that ability in more temperate growing conditions.`,
      `Although adding NBPT to urea can slow the release of NH3, other approaches to reducing nitrogen loss have resulted in greater improvements in rice plant productivity.`,
      `Treating soil with both urea and NBPT isn’t as beneficial for rice cultivation as it is for the cultivation of other crops in tropical climates.`,
    ]),
  q("rw-m1", "Medium", 9, "Information and Ideas", "Command of Evidence", "B", `Home Video Game Systems of the 1970s and 1980s
| System | Manufacturer | System type | Approximate number of units sold worldwide |
|---|---|---|---|
| NEC PC-88 | NEC | computer | 4,251,000 |
| Amiga | Commodore | computer | 1,600,000 |
| Atari 2600 | Atari | console | 18,450,000 |
| Apple Macintosh | Apple Inc. | computer | 3,502,000 |

A student is writing a research paper on the global rise of the home video game industry during the 1970s and 1980s. The student wants to know the approximate number of units sold worldwide of the NEC PC-88, manufactured by NEC. The student finds that the number sold was approximately ______

Which choice most effectively uses data from the table to complete the statement?`, [
      `1,600,000 units.`,
      `4,251,000 units.`,
      `18,450,000 units.`,
      `3,502,000 units.`,
    ]),
  q("rw-m1", "Medium", 10, "Information and Ideas", "Command of Evidence", "C", `Uncle Vanya: Scenes from Country Life in Four Acts is an 1898 play by Anton Chekhov, originally written in Russian. In the play, Professor Serebrakoff and his wife Helena have come to stay at their country estate, which Vanya manages with the help of Sonia, the professor’s daughter from a previous marriage. Chekhov portrays the professor as being unable to adjust to living at the country estate, as is evident when ______

Which quotation from a translation of Uncle Vanya most effectively illustrates the claim?`, [
      `Vanya says to himself, “[Professor Serebrakoff] is absolutely unknown, and his fame has burst like a soap-bubble. I have been deceived; I see that now, basely deceived.”`,
      `Professor Serebrakoff says to Helena, “You are young and healthy and beautiful, and longing for life, and I am an old dotard, almost a dead man already.”`,
      `Professor Serebrakoff says to Helena, “I am used to my library and the lecture hall and to the esteem and admiration of my colleagues. Now I suddenly find myself plunged into this wilderness [the estate], condemned to see the same stupid people from morning till night and listen to their futile conversations."`,
      `Professor Serebrakoff says, “I am a book-worm and a scholar, and am unfamiliar with practical affairs. I cannot, I find, dispense with the help of well-informed people.”`,
    ]),
  q("rw-m1", "Medium", 11, "Information and Ideas", "Command of Evidence", "A", `Digital images of some works of art by Ghada Jamal and Hung Liu are available online in a collection from the National Museum of Women in the Arts in Washington, DC. The original works of art presented in those images are part of the full collection at the museum. People can access the digital images online at any time, but ++it isn’t always possible to experience the originals at the museum++.

Which statement, if true, would most directly support the underlined claim?`, [
      `The National Museum of Women in the Arts doesn't have all the original works of art from its full collection on display all the time.`,
      `The National Museum of Women in the Arts only recently made some of the works of art from its full collection available online.`,
      `The National Museum of Women in the Arts has fewer works of art in its full collection than some other museums do.`,
      `The National Museum of Women in the Arts has more works of art by Ghada Jamal than by Hung Liu in its full collection.`,
    ]),
  q("rw-m1", "Medium", 12, "Information and Ideas", "Command of Evidence", "B", `Life Among the Paiutes is an 1882 autobiographical narrative by Sarah Winnemucca Hopkins. In the work, Winnemucca explicitly indicates when and how she is shifting the focus of the narrative, as when she writes, ______

Which quotation from Life Among the Paiutes most effectively illustrates the claim?`, [
      `"But how can! describe the scene that followed? Some of you, dear readers, can imagine."`,
      `“I will now stop writing about myself and family and tribe customs, and tell about the wars, and the causes of the wars. I will jump over about six years.”`,
      `"We left Stockton and went on farther to a place called San Joaquin River. It took us only one day to go there. We only crossed that river at that time.”`,
      `"Oh, dear readers, these soldiers had gone only sixty miles away to Muddy Lake, where my people were then living and fishing.”`,
    ]),
  q("rw-m1", "Medium", 13, "Information and Ideas", "Inferences", "A", `Evan MacLean and colleagues evaluated behavioral and genetic data from over 14,000 dogs, representing more than 100 breeds, and found that variations in behavior between breeds can be attributed to genetic variations between those breeds, suggesting a genetic basis for breed differences in behavior. This was the case for both energy and excitability but was especially pronounced for trainability, which can be seen when a dog demonstrates willingness to fetch objects. In a different study, researchers found that, with regard to trainability, the boxer behaves in notably different ways than the soft-coated wheaten terrier. Together, these findings imply that ______

Which choice most logically completes the text?`, [
      `the boxer and the soft-coated wheaten terrier differ with respect to the genetic underpinnings for trainability.`,
      `the boxer and the soft-coated wheaten terrier will likely become more genetically similar over time.`,
      `individual boxers may display higher levels of trainability than individual soft-coated wheaten terriers.`,
      `boxers and soft-coated wheaten terriers show a greater tendency toward trainability than most other dog breeds do.`,
    ]),
  q("rw-m1", "Medium", 14, "Information and Ideas", "Inferences", "B", `Kenzabur6 Oe's 1964 novel A Personal Matter is regularly described as autobiographical. That characterization is apt—there are many parallels between the experiences of the novel's protagonist, Bird, and those of Oe—but it should not be taken to mean that all the people and events depicted in A Personal Matter are based on actual people and events. The novel is largely pure invention, and readers who neglect this fact and instead try to identify more and more real-life analogues thus risk ______

Which choice most logically completes the text?`, [
      `overemphasizing the extent to which Oe took inspiration from earlier writers.`,
      `positing unsupportable connections between A Personal Matter and Oe's life.`,
      `misrepresenting A Personal Matter as being more widely read than it actually is.`,
      `minimizing the fact that Oe drew on real-world material when writing A Personal Matter.`,
    ]),
  q("rw-m1", "Medium", 15, "Information and Ideas", "Inferences", "D", `The great egret and the small dark heron are long-legged birds that live in wetlands, like the Everglades in Florida. Laura D’Acunto and colleagues wanted to know how these birds choose an area in which to live. They looked at features of the birds’ habitats, such as the geographic location of the area and how deep the water is during breeding season. They found that although only great egrets prefer areas with deep water during breeding season, both great egrets and small dark herons prefer areas that have standing water for more than 60 days per year. The researchers therefore concluded that neither species is very drawn to areas where ______

Which choice most logically completes the text?`, [
      `there is relatively deep water during the breeding season.`,
      `species with breeding seasons longer than 60 days are likely to be present.`,
      `there are any features that attract the other species.`,
      `there is standing water for far fewer than 60 days per year.`,
    ]),
  q("rw-m1", "Medium", 16, "Standard English Conventions", "Form, Structure, and Sense", "A", `It is widely known that New York City’s Museum of Modern Art (MoMA) ______ a vast collection of oil paintings, including Fletcher Martin's Trouble in Frisco and Benjamin Kopman’s Head.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `houses`,
      `to house`,
      `to have housed`,
      `housing`,
    ]),
  q("rw-m1", "Medium", 17, "Standard English Conventions", "Boundaries", "B", `Funnel-web spiders gather sensory information about their environment by detecting vibrations through the silk strands of their ______ their webs aren't sticky, these arachnids depend on this information—along with speed and ambush tactics—to locate and catch nearby prey.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `webs, because`,
      `webs. Because`,
      `webs because`,
      `webs and because`,
    ]),
  q("rw-m1", "Medium", 18, "Standard English Conventions", "Form, Structure, and Sense", "C", `Contemporary board game designers have found unprecedented opportunities through crowdfunding platforms. This direct-to-consumer model allows independent creators to develop complex or niche game concepts that might not otherwise receive traditional publishing support because creative freedom in conventional board game publishing houses ______ frequently sacrificed for mass-market appeal and commercial profit margins.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `are`,
      `being`,
      `is`,
      `were`,
    ]),
  q("rw-m1", "Medium", 19, "Standard English Conventions", "Form, Structure, and Sense", "D", `A group of University of Ghana faculty known for advocating an approach to African Studies centered on cultural and linguistic studies, ______ from faculty such as J.H. Kwabena Nketia, St. Clair Drake, and others who envisioned a more expansive, interdisciplinary approach that included history, politics, and economics. The latter approach would win out, serving as the basis for the university's new Institute of African Studies.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `the Shinnie Committee's opposition came`,
      `there was opposition to the Shinnie Committee`,
      `opposition to the Shinnie Committee came`,
      `the Shinnie Committee met opposition`,
    ]),
  q("rw-m1", "Medium", 20, "Standard English Conventions", "Form, Structure, and Sense", "C", `Engineer Kaori Kuribayashi-Shigetomi’s method of fabricating three-dimensional (3D) cell-based microstructures is based on the paper-folding art of origami. First, cells are stretched across two-dimensional microplates connected by ______ being lifted from a constraining substrate, the plates, now subject to the contractile force of the cells, fold along their hinges to form the desired 3D shape.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `hinges upon`,
      `hinges, which upon`,
      `hinges. Upon`,
      `hinges, upon`,
    ]),
  q("rw-m1", "Medium", 21, "Standard English Conventions", "Boundaries", "C", `In their 2019 study of butterfly diversity at Rupa Lake in Nepal, researcher Hari Adhikari and his colleagues counted eight Paris peacock ______ to the Papilionidae family, the Paris peacock (Papilio paris) is known to be rare.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `butterflies and belonging`,
      `butterflies belonging`,
      `butterflies. Belonging`,
      `butterflies, belonging`,
    ]),
  q("rw-m1", "Medium", 22, "Expression of Ideas", "Transitions", "C", `Weather scientists use specialized balloons to gather important information about the atmosphere. ______ they fill a large latex balloon with hydrogen or helium gas. Then, they launch the balloon into the atmosphere. As it travels, they monitor the balloon's path to collect temperature, humidity, and pressure readings at different altitudes.

Which choice completes the text with the most logical transition?`, [
      `Similarly,`,
      `Yesterday,`,
      `First,`,
      `However,`,
    ]),
  q("rw-m1", "Medium", 23, "Expression of Ideas", "Transitions", "B", `The ancient Persians eventually united under a great king named Cyrus, who ruled their vast empire. ______ they had lived as separate independent tribes with their own local leaders and customs.

Which choice completes the text with the most logical transition?`, [
      `Additionally,`,
      `Previously,`,
      `Similarly,`,
      `Therefore,`,
    ]),
  q("rw-m1", "Medium", 24, "Expression of Ideas", "Rhetorical Synthesis", "A", `While researching a topic, a student has taken the following notes:
- Harbor seals can hold their breath underwater for about 30 minutes.
- Harbor seals must come to the surface to breathe air.
- Fin whales can hold their breath underwater for about 20 minutes.
- Fin whales must come to the surface to breathe air.

The student wants to contrast how long harbor seals and fin whales can hold their breath underwater. Which choice best uses information from the notes to do this?`, [
      `Harbor seals can hold their breath underwater for about 30 minutes, but fin whales can only hold theirs for about 20 minutes.`,
      `Harbor seals must come to the surface to breathe, but they can hold their breath underwater for about 20 minutes.`,
      `Both harbor seals and fin whales must come to the surface to breathe air, but they can also hold their breath underwater.`,
      `Fin whales can hold their breath underwater for more than 30 minutes, much longer than harbor seals can hold their breath underwater.`,
    ]),
  q("rw-m1", "Medium", 25, "Expression of Ideas", "Rhetorical Synthesis", "D", `While researching a topic, a student has taken the following notes:
- In a 2021 study, researchers showed participants an unaltered image of a popular character or logo alongside two slightly altered versions.
- The DreamWorks logo contains a child holding a fishing rod.
- In the first alteration, the child held a baseball bat.
- In the second alteration, the child held an umbrella.
- Participants were asked to identify the correct version.
- 92.9% of participants selected the unaltered image, and 71% selected an altered version.

The student wants to emphasize how many participants selected an altered version of the DreamWorks logo. Which choice most effectively uses relevant information from the notes to accomplish this goal?`, [
      `When participants were asked to identify the correct version of the DreamWorks logo, 92.9% selected the unaltered image.`,
      `A 2021 study showed participants an unaltered image of the DreamWorks logo, which contains a child holding a fishing rod, alongside two altered versions.`,
      `Participants were asked to identify the correct version of the DreamWorks logo, which contains a child holding a fishing rod.`,
      `When shown three versions of the DreamWorks logo and asked to select the correct one, 71% of participants chose an altered version.`,
    ]),
  q("rw-m1", "Medium", 26, "Expression of Ideas", "Rhetorical Synthesis", "D", `While researching a topic, a student has taken the following notes:
- In a 2024 study, Tsubasa Sato and colleagues examined potential systems for supporting life in space.
- The researchers created two self-sustaining ecosystems in sealed glass containers, which they called “Ecospheres.”
- The Ecosphere 1 (ES1) design included plant seeds and moistened soil.
- None of the ES1 plants survived to the end of the experiment.
- The Ecosphere 2 (ES2) design replicated ES1's but had an additional layer of groundwater beneath the soil.
- Some of the ES2 plants survived to the end of the experiment.

The student wants to present the study and its results. Which choice most effectively uses relevant information from the notes to accomplish this goal?`, [
      `The study conducted by Tsubasa Soto and colleagues determined that the Ecosphere 1 design showed greater potential than that of Ecosphere 2 as a system for supporting life in space.`,
      `To examine potential systems for supporting life in space, Tsubasa Sato and colleagues created two self-sustaining ecosystems that they called Ecosphere 1 and Ecosphere 2.`,
      `Tsubasa Soto and colleagues found that some plants survived in the Ecosphere design that lacked groundwater beneath the soil, whereas none survived in the design that included a layer of groundwater.`,
      `Tsubasa Soto and colleagues’ study of self-sustaining ecosystems to support life in space showed that plants survived only in an Ecosphere design that included a layer of groundwater beneath the soil.`,
    ]),
  q("rw-m1", "Medium", 27, "Expression of Ideas", "Rhetorical Synthesis", "B", `While researching a topic, a student has taken the following notes:
- The most common type of 3D food printing (3DFP) technology is fused deposition modeling (FDM).
- FDM printers extrude a substance through a heated nozzle to build objects layer by layer.
- In 2014, the Barilla Group began developing an FDM printer that could print pasta dough in unique shapes.
- In 2022, Barilla began selling fifteen varieties of 3D-printed pasta to consumers.
- These varieties included butterflies, hearts, and sea urchins.

The student wants to provide an example of a company that uses 3DFP technology. Which choice most effectively uses relevant information from the notes to accomplish this goal?`, [
      `FDM printing is an example of the 3DFP technology available to companies.`,
      `The Barilla Group uses FDM food-printing technology to create pasta in a variety of unique shapes.`,
      `The Barilla Group began selling 3DFP printers to consumers in 2022.`,
      `Butterflies, hearts, and sea urchins are examples of pasta shapes that can be created using 3DFP technology.`,
    ]),
];

export const bcRwM2Easy: Question[] = [
  q("rw-m2e", "Easy", 1, "Craft and Structure", "Words in Context", "C", `The following text is from Clarissa Scott Delany’s 1925 poem “Solace.”

My window opens out into the trees
And in that small space
Of branches and of sky
I see the seasons pass
Behold the tender green
Give way to darker heavier leaves.

As used in the text, what does the word “space” most nearly mean?`, [
      `Painting`,
      `Journey`,
      `Area`,
      `Rocket`,
    ]),
  q("rw-m2e", "Easy", 2, "Craft and Structure", "Words in Context", "B", `Given the impossibility of fixing all security flaws simultaneously due to limited resources, computer security specialists must ______ vulnerabilities, giving immediate attention to the most dangerous weaknesses and turning to less critical issues later.

Which choice completes the text with the most logical and precise word or phrase?`, [
      `recollect`,
      `prioritize`,
      `thwart`,
      `overhaul`,
    ]),
  q("rw-m2e", "Easy", 3, "Craft and Structure", "Words in Context", "C", `The following text is adapted from Kenneth Grahame's 1908 novel The Wind in the Willows. The Mole is dazed after briefly meeting a stranger while traveling with a friend.

[The] Mole stood still a moment, held in thought. As one wakened suddenly from a beautiful dream, who struggles to recall it, and can re-capture nothing but a dim sense of the beauty of it, the beauty! Till that, too, fades away in its turn.

As used in the text, what does the word “suddenly” most nearly mean?`, [
      `Peacefully`,
      `Voluntarily`,
      `Abruptly`,
      `Frequently`,
    ]),
  q("rw-m2e", "Easy", 4, "Craft and Structure", "Words in Context", "D", `Whatever the general attitude toward Andrew L. Stone's 1943 film Stormy Weather and William Greaves's 1968 film Symbiopsychotaxiplasm, Take One when they were initially released, both films now tend to be regarded quite ______. In 2018, for example, critics for the New York Times praised the former as “[an] anthology of great performances” and the latter as “a vital artifact of its time.”

Which choice completes the text with the most logical and precise word or phrase?`, [
      `strangely`,
      `neutrally`,
      `skeptically`,
      `favorably`,
    ]),
  q("rw-m2e", "Easy", 5, "Craft and Structure", "Words in Context", "D", `Wooden furniture pieces will naturally expand and contract with seasonal humidity changes. Furniture makers ______ these shifts by using specific joinery techniques that allow for slight dimensional changes without causing the wood to crack, warp, or pull apart at connection points.

Which choice completes the text with the most logical and precise word or phrase?`, [
      `dismiss`,
      `preclude`,
      `accelerate`,
      `accommodate`,
    ]),
  q("rw-m2e", "Easy", 6, "Craft and Structure", "Text Structure and Purpose", "A", `The first mammals to exist lived in the Triassic Period (252 to 201 million years ago). This is also when the first dinosaurs existed. Like the dinosaurs, most mammals died out at the end of the Cretaceous Period (145 to 66 million years ago). This was most likely because an asteroid hit Earth. But some survived. The mammals that survived were small, ++about the size of rats++. They could easily hide. They also ate many different foods. Their teeth show that they likely ate whatever they found. Researchers think these qualities helped these mammals adapt.

Which choice best describes the function of the underlined portion in the text as a whole?`, [
      `It describes the size of the mammals that survived after others went extinct.`,
      `It indicates what most early dinosaurs sounded like.`,
      `It asks a question about the kinds of habitats that mammals have today.`,
      `It explains how long ago the Cretaceous Period was.`,
    ]),
  q("rw-m2e", "Easy", 7, "Craft and Structure", "Cross-Text Connections", "B", `**Text 1**

With a shell that measured 1.7 meters, the extinct mollusk Parapuzosia seppenradensis is the largest ammonite in the fossil record. Ever since fossilized remains of this large ammonite were first discovered in 1895, scientists have been perplexed by its size. After examining 154 ammonite fossils including P. seppenradensis fossils from Texas and Parapuzosia leptophylla (a smaller ammonite species) fossils from Austria, paleontologist Christina Ifrim, Arturo H. Gonzalez-Gonzalez, and colleagues concluded that P. seppenradensis may have evolved from P. leptophylla and gradually increased in size as larger ammonites were better able to escape being preyed on by mosasaurs.

**Text 2**

Christina Ifrim and her team have expanded our understanding of the evolutionary history of ammonites in general, but their study has some gaps that will require additional research to fill. For instance, there's evidence that mosasaurs preyed on ammonites, but there’s no direct evidence that they interacted specifically with P. seppenradensis.

Based on the texts, how would the author of Text 2 most likely characterize the study conducted by Ifrim, Gonzalez-Gonzalez, and colleagues in Text 1?`, [
      `It is likely to become outdated quickly, but it features an impressive amount of data.`,
      `It is useful for the field as a whole, but a portion of it might be unfounded.`,
      `It is relevant to the study of ammonites, but it overlooks the evolutionary history of mosasaurs.`,
      `It is correct with regard to P. seppenradensis, but its claims about P. leptophylla are likely overstated.`,
    ]),
  q("rw-m2e", "Easy", 8, "Information and Ideas", "Central Ideas and Details", "D", `Engineers have designed underwater robots that help researchers learn about the ocean. Instead of using spinning propellers, which can break, these robots shoot out water to push themselves forward. This mechanism helps the robots move quickly and turn easily in tight underwater spaces.

What is the main topic of the text?`, [
      `Ocean animals`,
      `Propellers`,
      `Engineers`,
      `Underwater robots`,
    ]),
  q("rw-m2e", "Easy", 9, "Information and Ideas", "Central Ideas and Details", "D", `In the EarthEcho Water Challenge, volunteers collect samples from nearby waterways and test the water's clarity and acidity levels. These simple tests reveal important information about water health. Poor clarity often indicates excess sediment or algae growth, while abnormal acidity levels can harm fish and other aquatic organisms. Scientists use this information to identify pollution problems and develop solutions to keep water resources clean.

According to the text, what are volunteers testing in the water samples?`, [
      `Color and odor levels`,
      `Temperature and oxygen levels`,
      `Bacteria and virus levels`,
      `Clarity and acidity levels`,
    ]),
  q("rw-m2e", "Easy", 10, "Information and Ideas", "Central Ideas and Details", "B", `Spanning the 1920s to the 1980s, Mexican architect Luis Barragan’s prolific career evolved through distinct phases. After traveling to the United States and Europe in the early 1930s and immersing himself in an international architectural discourse, Barragan began incorporating principles derived from functionalism and modernism in his work, as seen in the Chavez Peon de Ochoa House, whose unadorned geometric forms contrast with the historically inspired architecture found in the Aguilar House, one of Barragan’s early projects in Guadalajara.

Which choice best states the main idea of the text?`, [
      `Barragan’s early work shows an initial dedication to a modernist aesthetic that he later abandoned.`,
      `A notable shift in Barragan's design aesthetic reflects the influence of his time abroad.`,
      `Barragan’s designs of the Chavez Peon de Ochoa House and the Aguilar House are considered paragons of a functionalist and modernist aesthetic.`,
      `Barragan's design of the Aguilar House is considered more experimental than his design for the Chavez Peon de Ochoa House.`,
    ]),
  q("rw-m2e", "Easy", 11, "Information and Ideas", "Command of Evidence", "D", `A film studies student is researching early 20th-century film serials, which consisted of individual episodes of a single long story that were shown weekly in theaters. The Shadow of the Eagle is a 1932 serial that, over its 12 episodes, kept its audience interested with the suspense and drama that are typical of the crime genre. The student, however, claims that ultimately audiences of the time preferred resolution and closure over ongoing tension.

Which finding, if true, would most directly support the student's claim?`, [
      `Audiences of the time considered The Shadow of the Eagle to belong to a genre other than the crime genre.`,
      `The 12th episode of The Shadow of the Eagle was the most expensive episode of the series to produce.`,
      `Modern critics generally regard the first episode as the best installment of The Shadow of the Eagle.`,
      `The 12th episode of The Shadow of the Eagle was viewed by more people than was any previous episode in the series.`,
    ]),
  q("rw-m2e", "Easy", 12, "Information and Ideas", "Command of Evidence", "D", `Volcanoes in Ecuador
| Name of volcano | Year of last eruption | Volcano type |
|---|---|---|
| Reventador | 2022 CE | stratovolcano |
| Quilotoa | 1280 CE | caldera |
| Cayambe | 1786 CE | compound |
| Soche | 6650 BCE | shield |

A student who is researching volcanoes in Ecuador notes that the country is home to different types of volcanoes. For example, ______

Which choice most effectively uses information from the table to complete the example?`, [
      `Quilotoa is a caldera volcano, and Soche is a stratovolcano.`,
      `Cayambe is a compound volcano, and Quilotoa is a shield volcano.`,
      `Reventador is a caldera volcano, and Cayambe is a stratovolcano.`,
      `Soche is a shield volcano, and Reventador is a stratovolcano.`,
    ]),
  q("rw-m2e", "Easy", 13, "Information and Ideas", "Command of Evidence", "B", `Millions of Metric Tons of Copper Mined in 1995 and 2020
| Country | 1995 | 2020 |
|---|---|---|
| Canada | 0.73 | 0.59 |
| Indonesia | 0.44 | 0.51 |
| Kazakhstan | 0.26 | 0.55 |
| Chile | 2.49 | 5.73 |

A student is researching changes in copper mining from 1995 to 2020. The student learns that most copper-mining countries mined more in 2020 than in 1995, but some did not. For example, one country that produced less copper through mining in 2020 than in 1995 is ______

Which choice most effectively uses data from the table to complete the example?`, [
      `Kazakhstan.`,
      `Canada.`,
      `Chile.`,
      `Indonesia.`,
    ]),
  q("rw-m2e", "Easy", 14, "Information and Ideas", "Inferences", "A", `Biologists Rebecca M. Calisi-Rodriguez and George E. Bentley examined research on species such as Nuttall's white-crowned sparrows and tucos, which have both been studied under laboratory conditions as well as in the wild, to see whether there were significant differences between findings in the wild and in the lab. And, for example, they found for tucos that daytime is the most active period for wild individuals but not for captive individuals. Calisi-Rodriguez and Bentley therefore concluded that the laboratory setting was likely ______

Which choice most logically completes the text?`, [
      `interfering with tucos’ patterns of rest and activity.`,
      `more suitable for studying Nuttall’s white-crowned sparrows than for studying tucos.`,
      `affecting the results for both tucos and Nuttall’s white-crowned sparrows.`,
      `more suitable than wild settings for studying tucos' patterns of rest and activity.`,
    ]),
  q("rw-m2e", "Easy", 15, "Information and Ideas", "Inferences", "B", `Like many other fruit-eating birds on the Hawaiian island of Oahu, the hwamei helps forest plants spread by dropping seeds from the plants’ fruits in different spots (a process called seed dispersal).

Ecologists have found that fruit-eating birds disperse some seeds from native plants at risk of extinction in the wild, such as the oha wai shrub. However, the birds disperse a higher number of seeds from coralberry shrubs and other non-native plants with large populations, likely because there are so many more of those plants for them to choose from. Therefore, it isn’t surprising that ______

Which choice most logically completes the text?`, [
      `the oha wai shrub and the coralberry shrub are the plant species most in danger of going extinct in the wild.`,
      `on Oahu, the rate of population increase is higher for non-native plants than it is for vulnerable native forest plants, like oha wai shrubs.`,
      `on Oahu, native plants, such as the oha wai shrub, are already growing in most of the spots where hwameis would be likely to drop plant seeds on Oahu.`,
      `coralberry shrubs and other non-native forest plants only recently began to outnumber native forest plants in the wild.`,
    ]),
  q("rw-m2e", "Easy", 16, "Standard English Conventions", "Boundaries", "A", `A 1909 publicity stunt was arranged to promote Billy Possum, a stuffed toy opossum competing with the teddy bear for customers. For the stunt, Broadway star Anna Held performed the song “I've Lost My Little Brown Bear” while walking a live opossum ______ the stage.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `across`,
      `across;`,
      `across:`,
      `across,`,
    ]),
  q("rw-m2e", "Easy", 17, "Standard English Conventions", "Form, Structure, and Sense", "C", `On December 6, 2012, the Navajo Times ______ a profile of Casamero Lake Chapter (Tsétah TO ‘Alk’oli), which is one of the 110 chapters of the Navajo Nation (Naabeeho Binahasdzo). The article was later included in a book series called Exploring the Navajo Nation Chapter by Chapter.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `publishes`,
      `will publish`,
      `published`,
      `is publishing`,
    ]),
  q("rw-m2e", "Easy", 18, "Standard English Conventions", "Form, Structure, and Sense", "A", `Girl with a Cat is an oil painting by Gwen John, a Welsh artist. John created ______ in 1922.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `it`,
      `them`,
      `those`,
      `these`,
    ]),
  q("rw-m2e", "Easy", 19, "Standard English Conventions", "Form, Structure, and Sense", "A", `Epic poetry is a literary genre characterized by lengthy narratives that emphasize the heroic or divine. The Aeneid, an epic poem of Roman origin, dates back to the ______ the poem's heroic narrative still captivates modern readers.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `1st century BCE, yet`,
      `1st century BCE`,
      `1st century BCE,`,
      `1st century BCE yet,`,
    ]),
  q("rw-m2e", "Easy", 20, "Standard English Conventions", "Boundaries", "C", `Though it was designated as mission ______ mission was actually the forty-sixth flight under NASA's Space Shuttle Program.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `STS-45. The`,
      `STS-45, and the`,
      `STS-45, the`,
      `STS-45 the`,
    ]),
  q("rw-m2e", "Easy", 21, "Standard English Conventions", "Form, Structure, and Sense", "C", `While conducting an interview for her book Latina Authors and Their Muses, editor Mayra Calvani asked Julia Amante, author of the novel Say You'll Be Mine, what ______ Amante’s response was A Tale of Two Cities by Charles Dickens.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `was her favorite book?`,
      `was her favorite book!`,
      `her favorite book was.`,
      `her favorite book was?`,
    ]),
  q("rw-m2e", "Easy", 22, "Expression of Ideas", "Transitions", "D", `The Tres Zapotes archaeological site is located in our home state of Veracruz, Mexico. ______ a 7.8-ton stone statue of a human head was left behind by the ancient Olmec civilization. In the nearby state of Tabasco was another stone statue that weighs 24 tons.

Which choice completes the text with the most logical transition?`, [
      `Therefore,`,
      `Similarly,`,
      `In other words,`,
      `Here,`,
    ]),
  q("rw-m2e", "Easy", 23, "Expression of Ideas", "Transitions", "D", `When the first railroads were built in Australia in the 1800s, a variety of track sizes (gauges) were used across the continent, resulting in what historians call the “railway gauge muddle.” The Victorian Goldfields Railway line in Victoria used broad tracks. ______ the Ginger Factory Railway line in Queensland used narrow gauge tracks.

Which choice completes the text with the most logical transition?`, [
      `In fact,`,
      `Likewise,`,
      `For example,`,
      `Meanwhile,`,
    ]),
  q("rw-m2e", "Easy", 24, "Expression of Ideas", "Transitions", "D", `In 1965, Morrie Turner's comic strip Wee Pals became the first serial comic by a Black cartoonist to be syndicated, appearing in papers nationwide. Comics by other Black cartoonists followed. ______ Stephen Bentley (Herb and Jamaal) and Jerry Craft (Mama's Boyz) joined the ranks of syndicated Black cartoonists in 1989 and 1995, respectively.

Which choice completes the text with the most logical transition?`, [
      `Previously,`,
      `Alternatively,`,
      `However,`,
      `For instance,`,
    ]),
  q("rw-m2e", "Easy", 25, "Expression of Ideas", "Transitions", "A", `As an anti-federalist, New Jersey landowner and politician John Stevens Jr. objected to the US Constitution's provisions for a powerful centralized government and opposed the document's ratification; ______ essays he published in the New York Daily Advertiser in November 1787 under the pseudonym “Americanus” disparaged the arguments of the federalists, who supported the Constitution's adoption.

Which choice completes the text with the most logical transition?`, [
      `fittingly,`,
      `by comparison,`,
      `nevertheless,`,
      `in other words,`,
    ]),
  q("rw-m2e", "Easy", 26, "Expression of Ideas", "Rhetorical Synthesis", "D", `While researching a topic, a student has taken the following notes:
- The Carnegie Prize is an international art competition.
- It is administered by the Carnegie Museum of Art in Pittsburgh, Pennsylvania.
- One Carnegie Prize gold medal winner is Pablo Picasso of Spain.
- Picasso's painting Portrait of Mme. Picasso was honored in 1930.

The student wants to indicate the name of the artist who created the prize-winning painting Portrait of Mme. Picasso. Which choice most effectively uses relevant information from the notes to accomplish this goal?`, [
      `The Carnegie Prize is an international art competition administered by the Carnegie Museum of Art.`,
      `The Carnegie Museum of Art in Pittsburgh, Pennsylvania, administers a competition honoring outstanding artworks.`,
      `In 1930, an artist from Spain won a Carnegie Prize gold medal.`,
      `The prize-winning painting Portrait of Mme. Picasso is by the artist Pablo Picasso.`,
    ]),
  q("rw-m2e", "Easy", 27, "Expression of Ideas", "Rhetorical Synthesis", "C", `While researching a topic, a student has taken the following notes:
- Urban natural areas are city spaces that feature elements of nature.
- Green verges are urban natural areas defined as shrubby or grassy strips between city roads and sidewalks.
- They can benefit cities by increasing the diversity of native vegetation.
- Pocket parks are urban natural areas defined as small areas where trees and grasses are planted between city buildings.
- They can benefit cities by increasing diversity among bird species.

The student wants to emphasize a similarity between green verges and pocket parks. Which choice most effectively uses relevant information from the notes to accomplish this goal?`, [
      `By increasing the diversity of native vegetation, green verges benefit cities.`,
      `Pocket parks, which are small areas where trees and grasses are planted between city buildings, benefit cities by increasing diversity among bird species.`,
      `Green verges and pocket parks can both be considered urban natural areas.`,
      `Green verges increase the diversity of native vegetation, whereas pocket parks increase diversity among bird species.`,
    ]),
];

export const bcRwM2Hard: Question[] = [
  q("rw-m2h", "Hard", 1, "Craft and Structure", "Words in Context", "C", `Any effort to raise the toll that drivers must pay to use the Boca Grande Causeway, which spans the Gasparilla Sound in Florida, should explain why a higher toll is necessary; no amount of justification, however, is likely to ______ some drivers who believe the current toll is too high.

Which choice completes the text with the most logical and precise word or phrase?`, [
      `confuse`,
      `inform`,
      `satisfy`,
      `reward`,
    ]),
  q("rw-m2h", "Hard", 2, "Craft and Structure", "Words in Context", "D", `Acclaimed film editor Thelma Schoonmaker has won multiple Academy Awards and received the British Film Institute Fellowship in 1997. When asked about what are called continuity errors in her films—for example, when the state of a glass on a table is inconsistent throughout a scene, as happens in 1982's The King of Comedy—she contends that people dwelling on these errors are likely ______ how noticeable such details are to most viewers.

Which choice completes the text with the most logical and precise word or phrase?`, [
      `misattributing`,
      `oversimplifying`,
      `disregarding`,
      `overestimating`,
    ]),
  q("rw-m2h", "Hard", 3, "Craft and Structure", "Words in Context", "B", `Whatever the general attitude toward Andrew L. Stone's 1943 film Stormy Weather and William Greaves's 1968 film Symbiopsychotaxiplasm, Take One when they were initially released, both films now tend to be regarded quite ______. In 2018, for example, critics for the New York Times praised the former as “[an] anthology of great performances” and the latter as “a vital artifact of its time.”

Which choice completes the text with the most logical and precise word or phrase?`, [
      `neutrally`,
      `favorably`,
      `skeptically`,
      `strangely`,
    ]),
  q("rw-m2h", "Hard", 4, "Craft and Structure", "Words in Context", "A", `Although the literary works of Mary Kawena Pukui and Imaikalani Kalahele have universal appeal, they are also ______ the Hawaiian literary tradition in which both authors work and that stretches back to the traditional stories of the Kanaka Maoli, the Native Hawaiian people.

Which choice completes the text with the most logical and precise word or phrase?`, [
      `inextricable from`,
      `presaged by`,
      `incongruous with`,
      `subverted by`,
    ]),
  q("rw-m2h", "Hard", 5, "Craft and Structure", "Words in Context", "C", `The following text is from William Carlos Williams's 1925 creative nonfiction book In the American Grain. Williams is discussing how works by nineteenth-century US poet and fiction writer Edgar Allan Poe were received by American readers.

Poe must suffer by his originality. Invent that which is new, even if it be made of ++pine from your own yard++, and there’s none to know what you have done. It is because there’s no name. This is the cause of Poe's lack of recognition. He was American. He was the astounding, inconceivable growth of his locality.

As used in the text, what does the underlined figurative phrase most nearly mean?`, [
      `Inspiration you received when reading literary works`,
      `Ideas you have never previously expressed`,
      `Elements of the culture in which you live`,
      `Personal experiences that are hard for others to comprehend`,
    ]),
  q("rw-m2h", "Hard", 6, "Craft and Structure", "Text Structure and Purpose", "A", `The Museum of Modern Art (MOMA) in New York City has an exhibition of video games that includes Portal from 2007, which museum visitors can play on site, and Myst from 1993, which visitors can see only in a video presentation. ++MOMA claims the video presentations are only for games that would be impractical to display in a playable form++, but video games are an inherently interactive medium, a feature that is grossly absent in a video-only presentation.

Which choice best describes the function of the underlined portion in the text as a whole?`, [
      `It provides MOMA's rationale for a decision that the author critiques.`,
      `It presents a misconception about video games that the author believes is evident in MOMA's choice about which video games to exhibit.`,
      `It introduces a fact about video games that the author thinks MOMA did not appropriately consider when choosing which video games to exhibit.`,
      `It details a criticism of MOMA that the author defends against in the remainder of the sentence.`,
    ]),
  q("rw-m2h", "Hard", 7, "Craft and Structure", "Cross-Text Connections", "B", `**Text 1**

In traditionally formatted novels, readers uncover meaning embedded in sentences and paragraphs. But in graphic novels, readers track the progression of a story or development of a character through panels of images arranged on the pages as well as through words. In many classrooms, novels with that format have been used as a way to entice reluctant readers to engage with the elements of storytelling.

**Text 2**

Although graphic novels are increasingly being used as an educational tool to reach unenthusiastic readers, many educators remain skeptical of their literary merit. Still other educators argue that when the graphic novel is posited as a bridge for students to engage with more traditional literature, the literary merit of the graphic novel as a distinct art form is overlooked.

Based on the texts, both the author of Text 1 and the author of Text 2 would most likely agree with which statement?`, [
      `Images in graphic novels allow for more subtle storytelling than is possible in texts with traditional formatting.`,
      `Some educators are using graphic novels as teaching tools to encourage certain readers.`,
      `Educators increasingly are open to analyzing the graphic novel as a reputable genre of literature in their classrooms.`,
      `Graphic novels necessarily serve as a bridge to help students comprehend and appreciate literary works that consist only of text.`,
    ]),
  q("rw-m2h", "Hard", 8, "Information and Ideas", "Central Ideas and Details", "C", `Zulymar Ramos et al. have confirmed that twenty mushroom species (including Amanita brunnescens and species from the genus Thelephora) maintain subambient temperatures in both their fruited bodies and their mycelium (the root-like hyphae from which the fruited bodies grow), though the benefits of this hypothermic behavior are unclear. Noting that relative coldness was more pronounced in fruiting than in nonfruiting sites of the mycelium—a difference that persisted even after fruited bodies were detached—the researchers speculate that thermoregulation in the mycelium may influence reproductive success.

Which statement about the mycelium of the twenty mushroom species is best supported by the text?`, [
      `The correlation between higher mycelium temperature and greater fruit productivity indicates that successful reproduction may be dependent on thermoregulation in the mycelium.`,
      `Temperatures in the fruiting areas of the mycelium are lower than in the nonfruiting areas due to differences in the depth and spread of the mycelium within soil or other organic matter.`,
      `Variation in thermoregulation across the mycelium may occur independent of the presence or absence of fruited bodies.`,
      `The mycelium generally maintains temperatures lower than those of the fruited bodies even when considering temperature variations between fruiting and nonfruiting sites.`,
    ]),
  q("rw-m2h", "Hard", 9, "Information and Ideas", "Central Ideas and Details", "D", `Most searches for better battery and catalyst materials rely on algorithms that simulate and then test one crystal after another. A recently developed generative computer model instead first simulates crystals that should be both thermodynamically stable and chemically novel, then sends for verification only those it judges most promising. In a test, the model's suggestions passed energy-stability checks more than twice as often as suggestions produced by earlier algorithms, leading its designers to predict faster progress in energy storage, catalysis, and carbon-capture technology.

Based on the text, which choice best describes an advantage of the generative model over earlier algorithms?`, [
      `It sends for testing only those candidate crystals it judges likely to pass, resulting in the majority of candidates passing the tests.`,
      `It begins by simulating crystals that should be viable, leading to twice as many crystals being sent for testing.`,
      `It prioritizes the simulation of chemically novel crystals, measurably expediting progress in energy storage and other applications.`,
      `It vets candidate crystals before putting them through the testing process, increasing the rate at which candidates pass.`,
    ]),
  q("rw-m2h", "Hard", 10, "Information and Ideas", "Command of Evidence", "B", `Percent Change in Average Global Market Prices by Commodity in Two Agricultural Trade-Reform Scenarios
| Commodity | Percent change in TFA scenario | Percent change in tariff-removal scenario |
|---|---|---|
| Oilseeds | −1.67 | +1.26 |
| Processed foods | −1.76 | −1.00 |
| Sugar | −0.74 | +0.37 |
| Wheat | −1.35 | +0.45 |

Ratified in 2017 by two-thirds of World Trade Organization member nations, the Trade Facilitation Agreement (TFA) is a trade-reform measure that aims to reduce redundant customs procedures and other costly aspects of international trade. In a 2021 report, economist Jayson Beckman modeled global market prices of several agricultural commodities under both the TFA and an alternative trade-reform scenario: removal of agricultural tariffs (taxes on imports that generally increase prices on imported goods). After reviewing data from the report, a student concludes that overall, consumers of the commodities listed in the table would likely benefit more from the TFA than they would from tariff removal.

Which choice most effectively uses data from the table to support the student’s claim?`, [
      `Under the tariff-removal scenario, the average price of processed foods would increase, but the average prices of wheat and sugar would decrease.`,
      `Under the TFA scenario, the average prices of all four commodities would decrease, whereas under the tariff-removal scenario, only the average price of processed foods would decrease.`,
      `Under the TFA scenario, the average price of sugar would decrease by a smaller amount than any of the other three commodities’ prices would, whereas its average price would increase under the tariff-removal scenario.`,
      `Under the tariff-removal scenario, the average prices of processed foods, wheat, and oilseeds would decrease by more than 1%, while the average price of sugar would decrease by less than 1%.`,
    ]),
  q("rw-m2h", "Hard", 11, "Information and Ideas", "Command of Evidence", "D", `A film studies student is researching early 20th-century film serials, which consisted of individual episodes of a single long story that were shown weekly in theaters. The Shadow of the Eagle is a 1932 serial that, over its 12 episodes, kept its audience interested with the suspense and drama that are typical of the crime genre. The student, however, claims that ultimately audiences of the time preferred resolution and closure over ongoing tension.

Which finding, if true, would most directly support the student's claim?`, [
      `Audiences of the time considered The Shadow of the Eagle to belong to a genre other than the crime genre.`,
      `The 12th episode of The Shadow of the Eagle was the most expensive episode of the series to produce.`,
      `Modern critics generally regard the first episode as the best installment of The Shadow of the Eagle.`,
      `The 12th episode of The Shadow of the Eagle was viewed by more people than was any previous episode in the series.`,
    ]),
  q("rw-m2h", "Hard", 12, "Information and Ideas", "Command of Evidence", "C", `![Bar graph: Percentages of Form 4720s Filed and Total Penalties Assessed on Private Foundations, by Taxable Activity, 2005. Percentage of forms: self-dealing about 9, taxable expenditures about 3, undistributed income about 88. Percentage of penalties: self-dealing about 40, taxable expenditures about 4, undistributed income about 55.](/figures/december/bluecorn-form-4720.svg){w=460}

While US public charities, like Howard Hughes Medical Institute, must file Form 990 yearly with the IRS, private foundations, such as the Ford Foundation, must file a different form, 990-PF. In addition, foundations that engage in certain prohibited activities must also file Form 4720 and pay penalty taxes on the money involved. Prohibited activities for private foundations include “self-dealing” (conducting activities that benefit foundation insiders), making taxable expenditures such as outlays for lobbying, and failing to cross a required threshold in making charitable distributions from income.

The data in the graph best support which conclusion about organizations that filed Form 4720 in 2005?`, [
      `Those that failed to meet the minimum charitable distribution requirement filed a majority of the forms but did not pay a majority of the penalties.`,
      `Those that engaged in self-dealing and those that had taxable expenditures collectively paid a greater portion of the total penalty than those that failed to meet the minimum charitable distribution requirement did.`,
      `Those that engaged in self-dealing must have paid higher penalties, on average, than those that failed to meet the minimum charitable distribution requirement did.`,
      `Those that failed to meet the minimum charitable distribution requirement must have paid higher penalties, on average, than those organizations that filed Form 990 but also filed Form 4720 for the same reason did.`,
    ]),
  q("rw-m2h", "Hard", 13, "Information and Ideas", "Command of Evidence", "B", `Vegetation has two primary mechanisms by which it reduces air pollution: deposition (absorption of pollutants) and, the more effective, dispersion (dilution of pollutants by ventilation). Accordingly, establishment of green space to reduce major air pollutants such as fine particulate matter in urban areas receives considerable attention. Research by Zander S. Venter et al. comprised data from air-quality monitoring stations in Austria, the US state of New York, and thousands of other global locations over a ten-year span, coupled with aerial imagery of those locations from the same period. The researchers ultimately recommended that reducing anthropogenic emissions remain the primary focus of urban air-quality improvement efforts.

Which finding from the study, if true, would most directly account for the recommendation by Venter et al.?`, [
      `The association between levels of fine particulate matter and green space is strongly negative for locations containing or in close proximity to major cities but becomes insignificant for more rural locations.`,
      `The association between green space and fine particulate matter levels is moderately negative overall but becomes slightly negative and sometimes positive when consideration is limited to busy streets with tree cover heavy enough to hinder ventilation.`,
      `Ambient levels of fine particulate matter are comparable across locations with comparable local infrastructure (e.g., typical building shape) but vary considerably depending on the predominant type of vegetation present.`,
      `There is a predictable relationship between a location's typical climate conditions and the efficacy of green spaces in that location, but anomalous local weather events have an outsized effect on deposition and dispersion of fine particulate matter.`,
    ]),
  q("rw-m2h", "Hard", 14, "Information and Ideas", "Inferences", "B", `Scientists have long investigated the genetic mechanisms that allowed modern humans (Homo sapiens) to develop sophisticated speech, while other hominids—including Neanderthals, who also possessed the vocal anatomy needed for speech and whose lineage diverged from that of modern humans about 600,000 years ago— did not. In a 2025 study, Yoko Tajima, César D.M. Vargas, and colleagues studied a variant of the NOVA1 gene that arose in modern humans between 250,000 and 500,000 years ago. The researchers used gene-editing technology to introduce this variant into mice. Relative to their unmodified counterparts, the modified mice had the same vocal anatomy but exhibited more complex vocal patterns. These findings suggest that ______

Which choice most logically completes the text?`, [
      `the NOVA1 gene variant likely emerged in modern humans as a necessary consequence of humans having already developed the anatomical features that enable speech.`,
      `the development of sophisticated speech in modern humans may have been facilitated by a specific genetic mutation in the NOVA1 gene that influenced vocalization abilities independently of vocal anatomy.`,
      `the development of the NOVA1 gene variant likely occurred within a cascade of evolutionary changes in vocalization ability that ultimately culminated in the sophisticated speech found in modern humans.`,
      `the NOVA1 genetic mutation, by directly enabling more complex vocal patterns in humans, may have been more important to the development of sophisticated speech than were the anatomical features that both the first modern humans and Neanderthals possessed.`,
    ]),
  q("rw-m2h", "Hard", 15, "Information and Ideas", "Inferences", "C", `Exclusively inhabiting tropical countries such as South Sudan, wild chimpanzees lack adaptations to seasonal variations in ultraviolet B (UVB) irradiance from sunlight; since UVB exposure enables vertebrates to synthesize vitamin D, this raises questions about how chimpanzees in mid-latitude zoos are affected by the lower and more variable UVB irradiance in those locations. In a study of zoo chimpanzees in Sweden and other mid-latitude countries, Sophie Moittié and colleagues found not only that chimpanzees’ vitamin D levels correlate with UVB irradiance but also that vitamin D levels show no evidence of plateauing as UVB irradiance reaches its highest local levels, suggesting that ______

Which choice most logically completes the text?`, [
      `averaged across seasons, vitamin D levels in zoo chimpanzees in mid-latitude countries such as Sweden tend to be comparable to those in wild chimpanzees in tropical countries such as South Sudan.`,
      `adaptations to seasonal variations in UVB irradiance may be emerging in zoo chimpanzees in Sweden and other mid-latitude countries.`,
      `zoo chimpanzees in Sweden and other mid-latitude countries tend to synthesize less vitamin D than they are inherently capable of synthesizing.`,
      `providing supplemental vitamin D to chimpanzees in zoos in Sweden and other mid-latitude countries would likely not be beneficial.`,
    ]),
  q("rw-m2h", "Hard", 16, "Standard English Conventions", "Boundaries", "A", `In 2020, Slovak photographer Maria Svarbova’s work was seen by audiences across the ______ the United States to Taiwan, her photos, which utilize vivid pastel colors, overexposed tones, and mirrorlike symmetry to evoke a Socialist-era aesthetic, captivated viewers and critics alike.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `world. From`,
      `world, from`,
      `world from`,
      `world and from`,
    ]),
  q("rw-m2h", "Hard", 17, "Standard English Conventions", "Form, Structure, and Sense", "B", `Computer scientist Eva Zangerle has found distinct changes in song lyrics over time. Published in Scientific Reports in 2023, Zangerle's analysis of over 12,000 English language songs across five musical genres ______ that lyrics have become more personal and emotionally charged over the past forty years.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `showing`,
      `shows`,
      `to show`,
      `show`,
    ]),
  q("rw-m2h", "Hard", 18, "Standard English Conventions", "Boundaries", "A", `Hairy frogfish employ an extraordinary hunting technique known as aggressive mimicry, making them highly effective ______ with their long, waving algae-like appendages, they can remain camouflaged on the ocean floor for extended periods, luring small fish and crustaceans dangerously close before launching a lightning-fast attack from inches away.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `predators;`,
      `predators`,
      `predators,`,
      `predators and`,
    ]),
  q("rw-m2h", "Hard", 19, "Standard English Conventions", "Boundaries", "B", `Located on the banks of the Passaic River was a thriving textile center that dominated US silk production in the nineteenth ______ an industrial powerhouse that processed Japanese raw silk using the soft waters of the local river and transformed it into fabrics that rivaled European imports.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `century. America's “Silk City” of Paterson, New Jersey,`,
      `century: America’s "Silk City” of Paterson, New Jersey—`,
      `century—America's "Silk City” of Paterson, New Jersey`,
      `century; America’s “Silk City” of Paterson, New Jersey,`,
    ]),
  q("rw-m2h", "Hard", 20, "Standard English Conventions", "Boundaries", "D", `Researchers analyzed six preserved pieces of tree resin found at the Huseby Klev archaeological site in Sweden. Likely chewed by Mesolithic humans to produce an adhesive, the resin samples contained dental impressions made by human teeth during the Mesolithic era. Each of the ______ distinctive characteristics enabled the researchers to determine that the resin was chewed by unique individuals: three children between the ages of five and eleven and three adolescents under twenty years of age.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `samples tooth marks’`,
      `sample's tooth marks`,
      `samples’ tooth mark's`,
      `samples’ tooth marks’`,
    ]),
  q("rw-m2h", "Hard", 21, "Standard English Conventions", "Form, Structure, and Sense", "A", `A set of artfully constructed, botanically accurate wax sculptures of ______ created in 1917 for the New York State Museum in Albany by Henri Marchand and his son Paul, has long been praised by museum visitors.

Which choice completes the text so that it conforms to the conventions of Standard English?`, [
      `fungi,`,
      `fungi were`,
      `fungi, were`,
      `fungi was`,
    ]),
  q("rw-m2h", "Hard", 22, "Expression of Ideas", "Transitions", "D", `Space scientist Begona Vila is excited about the potential of the new James Webb Space Telescope (JWST). Unlike its predecessor, the Hubble Telescope, the JWST is primarily an infrared telescope. Most light from distant galaxies is infrared; ______ the JWST can provide Vila and her team much more information about these galaxies than the Hubble could.

Which choice completes the text with the most logical transition?`, [
      `in contrast,`,
      `alternatively,`,
      `for instance,`,
      `hence,`,
    ]),
  q("rw-m2h", "Hard", 23, "Expression of Ideas", "Transitions", "D", `The Crown of Aragon, a Mediterranean sea power based in eastern Spain that reached the height of its influence around 1300 CE, is classified as a thalassocracy. Thalassocracies are generally considered distinct from tellurocracies, or land-based powers. ______ the Ottoman Empire (1300s-1900s CE) notably extended its hegemony across both land and sea.

Which choice completes the text with the most logical transition?`, [
      `Exemplifying this distinction,`,
      `Underscoring this difference,`,
      `Supporting this claim,`,
      `Blurring this line,`,
    ]),
  q("rw-m2h", "Hard", 24, "Expression of Ideas", "Transitions", "B", `In 2022, researchers at the University of Southern Denmark analyzing underwater hearing in human subjects used calibrated hydrophones, anechoic chambers, and other sophisticated acoustic tools to precisely measure how the ear perceives sound at different head positions. ______ similarly specialized diving equipment, such as neoprene hoods and oxygen tanks, was eschewed in favor of a simple pair of goggles.

Which choice completes the text with the most logical transition?`, [
      `For example,`,
      `However,`,
      `In addition,`,
      `Therefore,`,
    ]),
  q("rw-m2h", "Hard", 25, "Expression of Ideas", "Rhetorical Synthesis", "A", `While researching a topic, a student has taken the following notes:
- US molecular biologists Jonathan Gewirtzman and Wyatt Arnold conducted a comprehensive survey of microbes living inside trees to understand the diversity and composition of these microbial communities.
- Gewirtzman and Arnold analyzed samples from 158 trees across 15 species.
- The researchers found that an average tree contains about 1 trillion prokaryotic microbes.
- The makeup of these microbial communities varied based on tree species and wood type.
- This research could lead to new ways to protect trees from pathogens, potentially through the development of probiotics.

The student wants to summarize the aim of the research study. Which choice most effectively uses information from the notes to accomplish this goal?`, [
      `By studying the microbes living inside 15 tree species, the researchers sought to understand the diversity and composition of these trees’ microbial communities.`,
      `The researchers found that an average tree contains about 1 trillion prokaryotic microbes, which varied based on tree species and wood type.`,
      `Using a previous survey of trees’ microbial communities, the researchers aimed to explore why the makeup of these communities varied based on tree species and wood type.`,
      `The researchers conducted a comprehensive survey of microbes in trees to develop new probiotics for protecting trees from pathogens.`,
    ]),
  q("rw-m2h", "Hard", 26, "Expression of Ideas", "Rhetorical Synthesis", "B", `While researching a topic, a student has taken the following notes:
- Circadian clocks are internal biological timing mechanisms that synchronize an organism's physiological rhythms with daily dark and light cycles.
- Before 1985, scientists hypothesized that only eukaryotes had evolved internal circadian clocks.
- Prokaryotes: Primitive organisms with cells that lack a nucleus and membrane-bound organelle.
- Because prokaryotes’ cells divide so rapidly, scientists concluded they had no need for an internal 24-hour biological clock.
- In 1985, multiple research groups observed daily nitrogen fixation rhythms in certain species of prokaryotes, including unicellular cyanobacteria called Synechococcus.
- Synechococcus became a model for studying circadian clocks in primitive organisms.

The student wants to emphasize the significance of the 1985 findings. Which choice most effectively uses relevant information from the notes to accomplish this goal?`, [
      `Though a 1985 study found evidence of a circadian clock in Synechococcus, the study also found that some prokaryotes have cells that divide so rapidly they don’t need an internal clock.`,
      `Challenging a previous hypothesis, observations of daily nitrogen fixation rhythms in cyanobacteria indicated that certain prokaryotes have circadian clocks.`,
      `Contrary to the theory that only eukaryotic organisms have internal circadian clocks, nitrogen fixation rhythms in the multicellular Synechococcus indicate prokaryotes with membrane-bound organelles have the same mechanism.`,
      `Scientists had hypothesized that only prokaryotes with cells that have a nucleus can synchronize their physiological rhythms with dark and light cycles, but in 1985, researchers observed this phenomenon in eukaryotic organisms.`,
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
      `While proof of stake is efficient and easily scalable, the resources required to approve transactions pose a marked disadvantage.`,
      `Proof of stake is a less cumbersome validation method than proof of work, but the former could be vulnerable to collusion.`,
      `Proof of stake could be vulnerable to manipulation because it requires an algorithmic method to record and validate changes.`,
    ]),
];
