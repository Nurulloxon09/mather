import type { Question } from "@/lib/types";

/**
 * December · Pekin Math, Module 2 (Hard). Every answer was checked by solving the question.
 * Stems use String.raw so LaTeX backslashes survive.
 */

const SOURCE = "December · Pekin Math Module 2 Hard";
const t = String.raw;
const FIG = "/figures/december/pekin-math";

type Domain = Question["domain"];

function mcq(n: number, domain: Domain, skill: string, answer: Question["answer"], stem: string, choices: string[], why: string): Question {
  return { id: `dec-pk-math-m2h-${n}`, source: SOURCE, sourceNumber: n, domain, skill, difficulty: "Hard", type: "mcq", stem, choices, answer, explanation: why };
}

function spr(n: number, domain: Domain, skill: string, grid: string[], stem: string, why: string): Question {
  return { id: `dec-pk-math-m2h-${n}`, source: SOURCE, sourceNumber: n, domain, skill, difficulty: "Hard", type: "spr", stem, gridAnswers: grid, explanation: why };
}

const ALG = "Algebra" as const;
const ADV = "Advanced Math" as const;
const PSDA = "Problem-Solving and Data Analysis" as const;
const GEO = "Geometry and Trigonometry" as const;

export const pkMathM2Hard: Question[] = [
  mcq(1, ALG, "Systems of two linear equations in two variables", "A",
    t`An artist made 14 pieces of pottery using 48 pounds of clay. The pottery included only bowls and vases. Each bowl used 3 pounds of clay and each vase used 5 pounds of clay. How many vases did the artist make?`,
    ["3", "6", "8", "11"],
    t`$b+v=14$ and $3b+5v=48$. Then $3(14-v)+5v=48$, so $2v=6$ and $v=3$.`),
  mcq(2, GEO, "Circles", "C",
    t`$$2x^2+18x+2y^2+16y=\frac{11}{2}$$

The given equation defines a circle in the $xy$-plane. What is the radius of the circle?`,
    [t`$\frac{\sqrt{22}}{2}$`, t`$\sqrt{11}$`, t`$\sqrt{39}$`, t`$\frac{\sqrt{602}}{2}$`],
    t`Divide by 2: $x^2+9x+y^2+8y=\frac{11}{4}$. Completing the square gives $(x+\frac92)^2+(y+4)^2=\frac{11}{4}+\frac{81}{4}+16=39$, so the radius is $\sqrt{39}$.`),
  mcq(3, ADV, "Nonlinear functions", "B",
    t`The equation $E(t)=3(1.7)^t$ gives the estimated number of employees at a certain business, where $t$ is the number of years since the business opened. Which of the following is the best interpretation of the number 3 in this context?`,
    [
      "The increase in the estimated number of employees each year",
      "The estimated number of employees when the business opened",
      "The percent increase in the estimated number of employees each year",
      "The number of years the business has been open",
    ],
    t`At $t=0$, $E(0)=3$: the estimated number of employees when the business opened.`),
  mcq(4, PSDA, "Probability and conditional probability", "D",
    t`The table gives the distribution of flavor and type of topping for customer orders at an ice cream shop.

| Flavor of ice cream | Sprinkles | No sprinkles |
|---|---|---|
| Chocolate | 50 | 40 |
| Vanilla | 30 | 10 |
| Twist | 80 | 20 |

If a customer order is selected at random, what is the probability of selecting an order with sprinkles, given the flavor of ice cream is vanilla?`,
    ["0.13", "0.19", "0.38", "0.75"],
    t`There are $30+10=40$ vanilla orders, and 30 have sprinkles: $\frac{30}{40}=0.75$.`),
  mcq(6, GEO, "Lines, angles, and triangles", "C",
    t`![Lines AB and CD are parallel; lines AD and BC cross at E. Angle y is at B, angle z is at D, and angle x is at E.](${FIG}-parallel.png){w=340}

*Note: Figure not drawn to scale.*

In the figure, line $AB$ is parallel to line $CD$, and line $AD$ intersects line $BC$ at point $E$. If $y=115$ and $z=118$, what is the value of $x$?`,
    ["53", "62", "127", "143"],
    t`The interior angle at $B$ is $180-115=65$. The interior angle at $D$ is $180-118=62$, and it equals the angle at $A$ (alternate interior angles). The exterior angle $x$ at $E$ equals the sum of the two remote interior angles of triangle $ABE$: $65+62=127$.`),
  spr(7, PSDA, "Percentages", ["72"],
    t`A researcher investigated two species of mites: a predator and its prey. At the start of a week, there was an equal number of the two species. At the end of the week, the number of prey had increased by 1900% of the number of prey at the start of the week, and the number of predators had increased by 460% of the number of predators at the start of the week. The number of predators at the end of the week was $p\%$ less than the number of prey at the end of the week. What is the value of $p$?`,
    t`Start with 100 of each. Prey end at $100+1900=2000$ and predators at $100+460=560$. $\frac{2000-560}{2000}=0.72$, so $p=72$.`),
  spr(8, ADV, "Nonlinear equations in one variable and systems of equations in two variables", ["23"],
    t`$$-3x^2+bx-48=0$$

In the given equation, $b$ is a positive integer. The equation has no real solution. What is the largest possible value of $b$?`,
    t`No real solution means $b^2-4(-3)(-48)<0$, so $b^2<576$ and $b<24$. The largest integer is 23.`),
  mcq(9, ALG, "Linear functions", "B",
    t`The function $f$ models the resistivity of copper, in nanoohm·meters, as a function of the temperature $x$, in kelvins, of the copper. The graph of $y=f(x)$ is a line that passes through the points $\left(100, \frac{39}{10}\right)$, $\left(200, \frac{99}{10}\right)$, and $\left(400, \frac{219}{10}\right)$.

According to the model, which of the following statements about the estimated resistivity of copper is true?`,
    [
      t`It increases at a rate of $\frac{3}{5}$ nanoohm·meters per 100 kelvins.`,
      "It increases at a rate of 6 nanoohm·meters per 100 kelvins.",
      "At 100 kelvins, it is 10 nanoohm·meters.",
      "From 200 kelvins to 400 kelvins, it decreases 12 nanoohm·meters.",
    ],
    t`From 100 K to 200 K the resistivity rises from $3.9$ to $9.9$: 6 nanoohm·meters per 100 kelvins.`),
  mcq(10, ALG, "Linear equations in two variables", "B",
    t`Line $t$ in the $xy$-plane has a slope of $\frac{1}{9}$ and passes through the point $(45, -8)$. Which equation defines line $t$?`,
    [t`$y=-13x+\frac{1}{9}$`, t`$y=\frac{x}{9}-13$`, t`$y=\frac{x}{9}-8$`, t`$y=45x-8$`],
    t`$y+8=\frac19(x-45)$, so $y=\frac{x}{9}-5-8=\frac{x}{9}-13$.`),
  mcq(11, ALG, "Linear equations in two variables", "C",
    t`One gallon of paint will cover 280 square feet of a surface. A room has a total wall area of $w$ square feet. Which equation represents the total amount of paint $P$, in gallons, needed to paint the walls of the room twice?`,
    [t`$P=560w$`, t`$P=280w$`, t`$P=\frac{w}{140}$`, t`$P=\frac{w}{280}$`],
    t`Two coats cover $2w$ square feet: $P=\frac{2w}{280}=\frac{w}{140}$.`),
  mcq(12, ADV, "Nonlinear equations in one variable and systems of equations in two variables", "C",
    t`If $|12-2x|=48$, which of the following is a value of $6-x$?`,
    ["0", "6", "24", "36"],
    t`$12-2x=2(6-x)$, so $|6-x|=24$ and $6-x$ is 24 or $-24$.`),
  spr(14, ADV, "Nonlinear functions", ["60"],
    t`| $x$ | $y$ |
|---|---|
| $-\frac{2}{3}$ | 0 |
| 0 | $-48$ |
| 4 | 0 |

The table shows three values of $x$ and their corresponding values of $y$. There is a quadratic relationship between $x$ and $y$. An equation that represents this relationship can be written as $y=18x^2-bx-48$, where $b$ is a constant. What is the value of $b$?`,
    t`At $x=4$: $18(16)-4b-48=0$, so $240=4b$ and $b=60$.`),
  mcq(15, ALG, "Linear equations in two variables", "B",
    t`Line $p$ in the $xy$-plane contains the points $(11, 0)$ and $(11, 11)$. Which equation defines line $p$?`,
    [t`$x=0$`, t`$x=11$`, t`$y=0$`, t`$y=11$`],
    t`Both points have $x=11$, so the line is vertical: $x=11$.`),
  mcq(16, ALG, "Linear equations in two variables", "C",
    t`A line in the $xy$-plane slants sharply up from left to right and passes through the points $(0, -4)$ and $(2, 0)$. The line can be represented by the equation $ax+by=32$, where $a$ and $b$ are constants. Which of the following is true about $a$ and $b$?`,
    [t`$a<0$ and $b<0$`, t`$a<0$ and $b>0$`, t`$a>0$ and $b<0$`, t`$a>0$ and $b>0$`],
    t`At $(2,0)$: $2a=32$, so $a=16$. At $(0,-4)$: $-4b=32$, so $b=-8$.`),
  mcq(18, PSDA, "Ratios, rates, proportional relationships, and units", "A",
    t`The area of a rectangular region is increasing at a rate of 330 square feet per hour. Which of the following is closest to this rate in square meters per minute? (Use 1 meter $=$ 3.28 feet.)`,
    ["0.51", "1.68", "18.04", "30.67"],
    t`$\frac{330}{3.28^2}\approx 30.67$ square meters per hour, and $\frac{30.67}{60}\approx 0.51$ per minute.`),
  mcq(19, PSDA, "Two-variable data: Models and scatterplots", "C",
    t`The scatterplot shows the relationship between $x$ and $y$ for the 9 data points in data set A.

![Scatterplot of 9 points in a quadratic pattern opening upward, with one point at (0, 12) and the graph of the model](${FIG}-scatter.png){w=360}

A quadratic model for the data in data set A can be written as $y=0.04x^2-0.07x+6.52$. The graph of this model is shown in the $xy$-plane. The data point at $x=0$ was found to be the result of a recording error and was removed from data set A to create data set B, consisting of the remaining 8 data points. A quadratic model for the data in data set B can be written as $y=ax^2+bx+c$, where $a$, $b$, and $c$ are constants. If the quadratic models for data sets A and B are calculated in the same way, which of the following statements must be true?

I. $a>0.04$
II. $c<6.52$`,
    ["I only", "II only", "I and II", "Neither I nor II"],
    t`The removed point $(0, 12)$ sits far above the curve at its center. Without it, the model drops near $x=0$ (smaller $c$) while the outer points still pull the ends up, so the parabola curves more sharply (larger $a$).`),
  mcq(20, ADV, "Equivalent expressions", "B",
    t`Which expression is NOT a factor of $1{,}120x^4-43{,}750$?`,
    [t`$4x^2+25$`, t`$2x^2-5$`, t`$2x+5$`, "70"],
    t`$1{,}120x^4-43{,}750=70(16x^4-625)=70(4x^2+25)(2x-5)(2x+5)$. $2x^2-5$ is not a factor.`),
  mcq(23, ALG, "Linear equations in two variables", "B",
    t`Line $t$ in the $xy$-plane has a slope of $\frac{1}{7}$ and passes through the point $(35, -8)$. Which equation defines line $t$?`,
    [t`$y=-13x+\frac{1}{7}$`, t`$y=\frac{x}{7}-13$`, t`$y=\frac{x}{7}-8$`, t`$y=35x-8$`],
    t`$y+8=\frac17(x-35)$, so $y=\frac{x}{7}-5-8=\frac{x}{7}-13$.`),
  spr(24, GEO, "Area and volume", ["18"],
    t`A right triangle has legs of length 9 centimeters (cm) and 4 cm, the two sides adjacent to the right angle. What is the area of this triangle, in $\text{cm}^2$?`,
    t`$\frac12(9)(4)=18$.`),
  mcq(25, ADV, "Nonlinear equations in one variable and systems of equations in two variables", "A",
    t`$$y=3x^2+28$$
$$y=px+25$$

In the given system of equations, $p$ is a positive constant. The graphs of the equations in the given system intersect at exactly one point, $(x, y)$, in the $xy$-plane. What is the value of $x$?`,
    ["1", "6", "31", "53"],
    t`$3x^2-px+3=0$ has one solution when $p^2=36$, so $p=6$. Then $3x^2-6x+3=3(x-1)^2=0$ and $x=1$.`),
  mcq(26, ALG, "Linear equations in one variable", "B",
    t`$$-3x+24px=96$$

In the given equation, $p$ is a constant. The equation has no solution. What is the value of $p$?`,
    ["0", t`$\frac{1}{8}$`, t`$\frac{4}{3}$`, "4"],
    t`$x(24p-3)=96$ has no solution when $24p-3=0$, so $p=\frac18$.`),
  mcq(28, ADV, "Nonlinear functions", "A",
    t`$$f(x)=(2x-15)(2x+7)$$

What is the minimum value of the given function?`,
    ["−121", t`$-\frac{7}{2}$`, "2", "8"],
    t`The zeros are $\frac{15}{2}$ and $-\frac72$, so the vertex is at $x=2$. $f(2)=(-11)(11)=-121$.`),
  mcq(37, ADV, "Nonlinear functions", "C",
    t`The function $f$ is a quadratic function. In the $xy$-plane, the graph of $y=f(x)$ has a vertex at $(1, 9)$ and passes through the points $(2, 52)$ and $(-1, 181)$. What is the value of $f(-2)-f(0)$?`,
    ["138", "224", "344", "396"],
    t`$f(x)=a(x-1)^2+9$ and $f(2)=a+9=52$, so $a=43$. $f(-2)=9(43)+9=396$ and $f(0)=43+9=52$, so the difference is 344.`),
  mcq(38, ADV, "Nonlinear functions", "D",
    t`What is the $x$-intercept of the graph of $y=\frac{28-x}{ax+b}$ in the $xy$-plane, where $a$ and $b$ are positive constants?`,
    [t`$\left(-\frac{b}{a}, 0\right)$`, t`$\left(0, \frac{28}{b}\right)$`, t`$(0, -28)$`, t`$(28, 0)$`],
    t`$y=0$ when the numerator is 0: $x=28$. (At $x=28$ the denominator $28a+b$ is positive.)`),
  mcq(39, ADV, "Nonlinear functions", "B",
    t`The graph of a parabola that opens downward passes through the approximate points $(50, -33.83)$, $(169.39, 219.86)$, and $(250, 315.37)$. The graph shows the estimated boiling point $y$, in degrees Celsius, of a straight-chain alkane with a molecular weight of $x$ grams per mole, where $1\le x\le 280$. Which statement is the best interpretation of the point $(169.39, 219.86)$?`,
    [
      "A straight-chain alkane with a molecular weight of 219.86 grams per mole has an estimated boiling point of 169.39 degrees Celsius.",
      "A straight-chain alkane with a molecular weight of 169.39 grams per mole has an estimated boiling point of 219.86 degrees Celsius.",
      "The minimum estimated boiling point for straight-chain alkanes corresponds to an alkane with a molecular weight of 169.39 grams per mole and an estimated boiling point of 219.86 degrees Celsius.",
      "The maximum estimated boiling point for straight-chain alkanes corresponds to an alkane with a molecular weight of 169.39 grams per mole and an estimated boiling point of 219.86 degrees Celsius.",
    ],
    t`$x$ is the molecular weight and $y$ the boiling point. The point is not the vertex: the graph keeps rising to $(250, 315.37)$.`),
  mcq(42, ADV, "Equivalent expressions", "D",
    t`Which expression is equivalent to $\frac{1}{9y^8}$, where $y>1$?`,
    [t`$9y^{-8}$`, t`$(9y)^{-8}$`, t`$\frac{9}{y^{-8}}$`, t`$\frac{y^{-8}}{9}$`],
    t`$\frac{1}{9y^8}=\frac19\cdot y^{-8}$.`),
  spr(43, ALG, "Linear equations in one variable", ["22"],
    t`If $5+\frac{2(11-x)}{9}=3(11-x)+5$, what is the value of $11+x$?`,
    t`Let $u=11-x$: $\frac{2u}{9}=3u$ forces $u=0$, so $x=11$ and $11+x=22$.`),
  mcq(45, ADV, "Equivalent expressions", "D",
    t`$$\frac{1}{16}=\frac{1}{R_1}+\frac{1}{R_2}$$

The given equation relates the resistances, $R_1$ and $R_2$, in ohms, of two resistors arranged in parallel in a circuit with a total resistance of 16 ohms, where $R_1$ and $R_2$ are positive. Which equation correctly expresses $R_1$ in terms of $R_2$?`,
    [t`$R_1=16+R_2$`, t`$R_1=16-R_2$`, t`$R_1=\frac{16R_2}{R_2+16}$`, t`$R_1=\frac{16R_2}{R_2-16}$`],
    t`$\frac{1}{R_1}=\frac1{16}-\frac1{R_2}=\frac{R_2-16}{16R_2}$, so $R_1=\frac{16R_2}{R_2-16}$.`),
  mcq(46, GEO, "Right triangles and trigonometry", "D",
    t`For two acute angles $X$ and $Y$, the measure of angle $Y$ is $47^\circ$ and $\frac{\sin X}{\cos Y}=1$. What is the measure, in degrees, of angle $X$?`,
    ["92", "47", "45", "43"],
    t`$\sin X=\cos Y$ means $X+Y=90^\circ$, so $X=43^\circ$.`),
  mcq(49, ALG, "Linear equations in two variables", "D",
    t`Each 3.0-ounce serving of cheddar cheese and each 1.2-ounce serving of tuna provides about 1 microgram of vitamin B12. If a total of 3.5 micrograms of vitamin B12 are consumed from eating $x$ ounces of cheese and $y$ ounces of tuna, which equation best represents this situation?`,
    [t`$0.83x+0.33y=3.5$`, t`$3.0x+1.2y=3.5$`, t`$1.2x+3.0y=3.5$`, t`$0.33x+0.83y=3.5$`],
    t`Cheese gives $\frac{1}{3.0}\approx0.33$ microgram per ounce and tuna $\frac{1}{1.2}\approx0.83$.`),
  mcq(50, ADV, "Equivalent expressions", "B",
    t`$$f(x)=11x^{10}+2x^8$$
$$g(x)=-13x^7+7x^5$$

The polynomial $p(x)$ is defined as the product of the given polynomials, $f(x)$ and $g(x)$. What is the coefficient of $x^{15}$ in $p(x)$?`,
    ["15", "51", "77", "103"],
    t`$x^{15}$ comes from $11x^{10}\cdot7x^5$ and $2x^8\cdot(-13x^7)$: $77-26=51$.`),
  mcq(51, ADV, "Equivalent expressions", "B",
    t`Which expression is NOT a factor of $6{,}480x^4-1{,}280$?`,
    [t`$9x^2+4$`, t`$3x^2-2$`, t`$3x+2$`, "80"],
    t`$6{,}480x^4-1{,}280=80(81x^4-16)=80(9x^2+4)(3x-2)(3x+2)$.`),
  spr(52, ALG, "Linear equations in one variable", ["26"],
    t`If $5+\frac{2(13-x)}{7}=3(13-x)+5$, what is the value of $13+x$?`,
    t`Let $u=13-x$: $\frac{2u}{7}=3u$ forces $u=0$, so $x=13$ and $13+x=26$.`),
  spr(58, PSDA, "Percentages", ["50/3", "16.66", "16.67"],
    t`The price of an item increased by $p\%$ from \$18 to \$21. What is the value of $p$?`,
    t`$\frac{21-18}{18}=\frac16\approx16.67\%$, so $p=\frac{50}{3}$.`),
  mcq(59, ADV, "Nonlinear equations in one variable and systems of equations in two variables", "D",
    t`$$y=2x^2-12x+20$$
$$y+3=0$$

How many solutions are there to the given system of equations?`,
    ["There is exactly 1 solution.", "There are exactly 2 solutions.", "There are exactly 3 solutions.", "There are no solutions."],
    t`$y=2(x-3)^2+2$ is never below 2, so it never equals $-3$.`),
  spr(60, ADV, "Nonlinear equations in one variable and systems of equations in two variables", ["16"],
    t`$$(x+3)(x-16)=0$$

What is the positive solution to the given equation?`,
    t`The solutions are $-3$ and 16.`),
  mcq(64, GEO, "Right triangles and trigonometry", "C",
    t`![Right triangle RST with the right angle at T. Points X and Z lie on side RS, and right triangle XYZ has its right angle at Y, outside triangle RST.](${FIG}-triangles.png){w=240}

*Note: Figure not drawn to scale.*

In triangles $RST$ and $XYZ$ shown, $\overline{XY}$ is parallel to $\overline{TS}$ and $\tan R=\frac{160}{231}$. What is the value of $\sin X$ in triangle $XYZ$?`,
    [t`$\frac{160}{391}$`, t`$\frac{160}{281}$`, t`$\frac{231}{281}$`, t`$\frac{231}{160}$`],
    t`Since $XY\parallel TS$, angle $X$ equals angle $S$. With $RT=231$ and $TS=160$, $RS=\sqrt{231^2+160^2}=281$, so $\sin X=\sin S=\frac{231}{281}$.`),
  mcq(66, ALG, "Linear functions", "C",
    t`A bookstore is giving away free books every day. The equation $f(x)=168-12x$ gives the number of free books, $f(x)$, that remain to be given away after $x$ days. Which of the following is the best interpretation of $f(14)=0$ in this context?`,
    [
      "The bookstore has 14 free books to give away.",
      "The bookstore will give away 14 free books in 12 days.",
      "It will take 14 days to give away all the free books.",
      "It will take 168 days to give away 14 free books.",
    ],
    t`After 14 days, 0 books remain.`),
  mcq(67, GEO, "Area and volume", "B",
    t`A right square prism has a height of 9 units. The volume of the prism is 1,521 cubic units. What is the length, in units, of an edge of the base?`,
    ["9", "13", "39", "169"],
    t`The base area is $\frac{1521}{9}=169$, so the edge is 13.`),
  mcq(68, PSDA, "One-variable data: Distributions and measures of center and spread", "D",
    t`A zoologist observed the nests of wood ducks in an area. Each year, the zoologist recorded the number of eggs in each of the first 35 nests that were observed and created a frequency table for the data set. Which of the following frequency tables represents the data set with the smallest standard deviation?`,
    [
      "| Number of eggs | Frequency |\n|---|---|\n| 10 | 8 |\n| 11 | 7 |\n| 12 | 5 |\n| 13 | 7 |\n| 14 | 8 |",
      "| Number of eggs | Frequency |\n|---|---|\n| 10 | 7 |\n| 11 | 7 |\n| 12 | 7 |\n| 13 | 7 |\n| 14 | 7 |",
      "| Number of eggs | Frequency |\n|---|---|\n| 10 | 2 |\n| 11 | 8 |\n| 12 | 15 |\n| 13 | 8 |\n| 14 | 2 |",
      "| Number of eggs | Frequency |\n|---|---|\n| 10 | 0 |\n| 11 | 5 |\n| 12 | 25 |\n| 13 | 5 |\n| 14 | 0 |",
    ],
    t`All four are centered at 12. Table D puts the most values at the mean and none at the extremes, so it has the least spread.`),
  mcq(70, PSDA, "Inference from sample statistics and margin of error", "A",
    t`A community organization surveyed a random sample of residents of the community to estimate the percentage of residents who visit their local library at least once per month. From the survey, the organization estimates that 19% of residents of the community visit their local library at least once per month, with an associated margin of error of 3.7%. The organization repeated the survey with a random sample of residents that was double the original sample size. Assuming the margins of error are calculated in the same way for both studies, which of the following is true about the margin of error associated with the estimate from the larger sample?`,
    ["The margin of error is less than 3.7%.", "The margin of error is 7.4%.", "The margin of error is greater than 19%.", "The margin of error is 38%."],
    t`A larger random sample gives a smaller margin of error.`),
  spr(73, GEO, "Lines, angles, and triangles", ["756", "1008", "1512"],
    t`Each angle of $\triangle ABC$ is congruent to one of the angles of $\triangle QRS$. If $AB=56$, $BC=84$, $AC=112$, and $RS=336$, what is one possible value for the perimeter of $\triangle QRS$?`,
    t`The triangles are similar and $\triangle ABC$ has perimeter 252. $RS=336$ can match 56, 84, or 112, a scale factor of 6, 4, or 3, so the perimeter is 1,512, 1,008, or 756.`),
];
