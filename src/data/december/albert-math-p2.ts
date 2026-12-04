import type { Question } from "@/lib/types";

/** December · Albert Paper 2, Math. Transcribed from the PDF; every answer was checked by solving. */

export const alP2MathM1: Question[] = [
 {
  "id": "dec-al-p2-math-m1-1",
  "source": "December · Albert Paper 2",
  "sourceNumber": 1,
  "domain": "Algebra",
  "skill": "Linear functions",
  "difficulty": "Medium",
  "type": "mcq",
  "stem": "The function $f$ is defined by $f(x)=45x+60$. What is the value of $f(x)$ when $x=2$?",
  "choices": [
   "90",
   "107",
   "150",
   "210"
  ],
  "answer": "C",
  "explanation": "$45(2)+60=150$."
 },
 {
  "id": "dec-al-p2-math-m1-2",
  "source": "December · Albert Paper 2",
  "sourceNumber": 2,
  "domain": "Geometry and Trigonometry",
  "skill": "Lines, angles, and triangles",
  "difficulty": "Medium",
  "type": "mcq",
  "stem": "![Right triangle ABC with the right angle at B, a 13° angle at C, and angle x° at A](/figures/december/albert-p2-math-m1-2-g.png){w=311}\n\nIn the triangle shown, the measure of angle $B$ is $90^\\circ$. What is the value of $x$?",
  "choices": [
   "13",
   "26",
   "77",
   "180"
  ],
  "answer": "C",
  "explanation": "$x=180-90-13=77$."
 },
 {
  "id": "dec-al-p2-math-m1-3",
  "source": "December · Albert Paper 2",
  "sourceNumber": 3,
  "domain": "Algebra",
  "skill": "Systems of two linear equations in two variables",
  "difficulty": "Medium",
  "type": "mcq",
  "stem": "$$x+9=15$$\n$$y=2x+50$$\n\nWhat is the solution $(x,y)$ to the given system of equations?",
  "choices": [
   "$(24,98)$",
   "$(15,50)$",
   "$(6,62)$",
   "$(6,56)$"
  ],
  "answer": "C",
  "explanation": "$x=6$, so $y=2(6)+50=62$."
 },
 {
  "id": "dec-al-p2-math-m1-4",
  "source": "December · Albert Paper 2",
  "sourceNumber": 4,
  "domain": "Geometry and Trigonometry",
  "skill": "Area and volume",
  "difficulty": "Medium",
  "type": "mcq",
  "stem": "A figure is composed of a rectangle with an area of 108 square centimeters ($\\text{cm}^2$). Small squares of area 4 $\\text{cm}^2$ are removed from the figure one by one. What is the area of the resulting figure, in $\\text{cm}^2$, after 3 small squares are removed?",
  "choices": [
   "12",
   "96",
   "104",
   "120"
  ],
  "answer": "B",
  "explanation": "$108-3(4)=96$."
 },
 {
  "id": "dec-al-p2-math-m1-5",
  "source": "December · Albert Paper 2",
  "sourceNumber": 5,
  "domain": "Advanced Math",
  "skill": "Equivalent expressions",
  "difficulty": "Medium",
  "type": "mcq",
  "stem": "Which expression is equivalent to $(x^3+9x^2-3x)+2(x^2+5)$?",
  "choices": [
   "$x^3+11x^2-3x+10$",
   "$x^3+9x^2-3x+10$",
   "$x^3+5x^2-3x+10$",
   "$x^3+2x^2-3x+10$"
  ],
  "answer": "A",
  "explanation": "$x^3+9x^2-3x+2x^2+10=x^3+11x^2-3x+10$."
 },
 {
  "id": "dec-al-p2-math-m1-6",
  "source": "December · Albert Paper 2",
  "sourceNumber": 6,
  "domain": "Algebra",
  "skill": "Linear equations in one variable",
  "difficulty": "Medium",
  "type": "spr",
  "stem": "If $x+1=5$, what is the value of $7(x+1)$?",
  "gridAnswers": [
   "35"
  ],
  "explanation": "$7(5)=35$."
 },
 {
  "id": "dec-al-p2-math-m1-7",
  "source": "December · Albert Paper 2",
  "sourceNumber": 7,
  "domain": "Algebra",
  "skill": "Linear inequalities in one or two variables",
  "difficulty": "Medium",
  "type": "mcq",
  "stem": "A geologist estimates that the volume of a boulder is greater than 14.3 cubic feet but less than 17.3 cubic feet. The geologist also estimates that the boulder weighs 160 pounds per cubic foot of volume. Which inequality represents this situation, where $x$ represents the estimated total weight, in pounds, of the boulder?",
  "choices": [
   "$160-17.3<x<160-14.3$",
   "$160+14.3<x<160+17.3$",
   "$160(14.3)<x<160(17.3)$",
   "$\\frac{160}{17.3}<x<\\frac{160}{14.3}$"
  ],
  "answer": "C",
  "explanation": "Weight is 160 times the volume."
 },
 {
  "id": "dec-al-p2-math-m1-8",
  "source": "December · Albert Paper 2",
  "sourceNumber": 8,
  "domain": "Algebra",
  "skill": "Linear functions",
  "difficulty": "Medium",
  "type": "mcq",
  "stem": "As part of a science experiment on evaporation, Ella measured the height of water in a glass over a period of time. The function $f(x)=37-0.23x$ gives the estimated height, in centimeters (cm), of the water in the glass $x$ days after the start of the experiment. Which of the following is the best interpretation of 37 in this context?",
  "choices": [
   "The estimated height, in cm, of the water at the start of the experiment",
   "The estimated height, in cm, of the water at the end of the experiment",
   "The estimated change in the height, in cm, of the water each day",
   "The estimated number of days for all the water to evaporate"
  ],
  "answer": "A",
  "explanation": "$f(0)=37$."
 },
 {
  "id": "dec-al-p2-math-m1-9",
  "source": "December · Albert Paper 2",
  "sourceNumber": 9,
  "domain": "Advanced Math",
  "skill": "Nonlinear functions",
  "difficulty": "Medium",
  "type": "mcq",
  "stem": "$$y=9^{(x-1)}-2$$\n\nFor which of the following tables are all the values of $x$ and their corresponding values of $y$ solutions to the given equation?",
  "choices": [
   "| $x$ | $y$ |\n|---|---|\n| $0$ | $7$ |\n| $1$ | $79$ |\n| $2$ | $727$ |",
   "| $x$ | $y$ |\n|---|---|\n| $0$ | $-\\frac{17}{9}$ |\n| $1$ | $-1$ |\n| $2$ | $7$ |",
   "| $x$ | $y$ |\n|---|---|\n| $0$ | $\\frac{19}{9}$ |\n| $1$ | $3$ |\n| $2$ | $11$ |",
   "| $x$ | $y$ |\n|---|---|\n| $0$ | $11$ |\n| $1$ | $83$ |\n| $2$ | $731$ |"
  ],
  "answer": "B",
  "explanation": "$x=0$: $\\frac19-2=-\\frac{17}{9}$; $x=1$: $1-2=-1$; $x=2$: $9-2=7$."
 },
 {
  "id": "dec-al-p2-math-m1-10",
  "source": "December · Albert Paper 2",
  "sourceNumber": 10,
  "domain": "Problem-Solving and Data Analysis",
  "skill": "Two-variable data: Models and scatterplots",
  "difficulty": "Medium",
  "type": "mcq",
  "stem": "The scatterplot shows the relationship between two variables, $x$ and $y$.\n\n![Scatterplot: y stays near 0 until about x = 40, then rises steeply to about 290 at x = 70](/figures/december/albert-p2-math-m1-10-sc.png){w=369}\n\nWhich of the following is the most appropriate exponential model for the data shown?",
  "choices": [
   "$y=0.04(0.11)^{\\frac{x}{10}}$",
   "$y=0.04(1.01)^{\\frac{x}{10}}$",
   "$y=0.04(1.14)^{\\frac{x}{10}}$",
   "$y=0.04(3.59)^{\\frac{x}{10}}$"
  ],
  "answer": "D",
  "explanation": "$0.04(3.59)^7\\approx300$, matching the point near $(70,290)$."
 },
 {
  "id": "dec-al-p2-math-m1-11",
  "source": "December · Albert Paper 2",
  "sourceNumber": 11,
  "domain": "Geometry and Trigonometry",
  "skill": "Lines, angles, and triangles",
  "difficulty": "Medium",
  "type": "mcq",
  "stem": "![Right triangle ABC with the right angle at A; segment DE joins side AB to side BC, parallel to AC](/figures/december/albert-p2-math-m1-11-g.png){w=274}\n\nIn triangle $ABC$, $\\overline{DE}$ is parallel to $\\overline{AC}$, $BD=AD$, $BE=5$, and $AC=9$. What is the length of $\\overline{BC}$?",
  "choices": [
   "45",
   "18",
   "14",
   "10"
  ],
  "answer": "D",
  "explanation": "Since $BD=AD$, $D$ is the midpoint of $\\overline{AB}$, so $E$ is the midpoint of $\\overline{BC}$: $BC=2(5)=10$."
 },
 {
  "id": "dec-al-p2-math-m1-12",
  "source": "December · Albert Paper 2",
  "sourceNumber": 12,
  "domain": "Advanced Math",
  "skill": "Nonlinear functions",
  "difficulty": "Medium",
  "type": "mcq",
  "stem": "A chemist performed an experiment using a set of beakers that can each be modeled by a right circular cylinder with a height of 55 millimeters. The equation $y=55\\pi x^2$ gives the volume $y$, in cubic millimeters, of the right circular cylinder that models a beaker in this set, where $x$ is the radius, in millimeters, of the base of the cylinder. Which graph best represents this equation in the $xy$-plane?",
  "choices": [
   "![Graph A](/figures/december/albert-p2-math-m1-12-a.png){w=292}",
   "![Graph B](/figures/december/albert-p2-math-m1-12-b.png){w=292}",
   "![Graph C](/figures/december/albert-p2-math-m1-12-c.png){w=292}",
   "![Graph D](/figures/december/albert-p2-math-m1-12-d.png){w=292}"
  ],
  "answer": "A",
  "explanation": "The graph starts at the origin and increases; at $x=4$, $y=55\\pi(16)\\approx2{,}765$."
 },
 {
  "id": "dec-al-p2-math-m1-13",
  "source": "December · Albert Paper 2",
  "sourceNumber": 13,
  "domain": "Algebra",
  "skill": "Linear equations in two variables",
  "difficulty": "Medium",
  "type": "mcq",
  "stem": "$$\\frac{3}{5}x+\\frac{3}{7}y=5$$\n\nWhich table gives three values of $x$ and their corresponding values of $y$ for the given equation?",
  "choices": [
   "| $x$ | $y$ |\n|---|---|\n| $1$ | $\\frac{139}{35}$ |\n| $2$ | $\\frac{118}{35}$ |\n| $4$ | $\\frac{76}{35}$ |",
   "| $x$ | $y$ |\n|---|---|\n| $1$ | $\\frac{47}{5}$ |\n| $2$ | $\\frac{44}{5}$ |\n| $4$ | $\\frac{38}{5}$ |",
   "| $x$ | $y$ |\n|---|---|\n| $1$ | $\\frac{63}{5}$ |\n| $2$ | $\\frac{56}{5}$ |\n| $4$ | $\\frac{42}{5}$ |",
   "| $x$ | $y$ |\n|---|---|\n| $1$ | $\\frac{154}{15}$ |\n| $2$ | $\\frac{133}{15}$ |\n| $4$ | $\\frac{91}{15}$ |"
  ],
  "answer": "D",
  "explanation": "$y=\\frac{35}{3}-\\frac{7}{5}x$: $x=1$ gives $\\frac{154}{15}$, $x=2$ gives $\\frac{133}{15}$, $x=4$ gives $\\frac{91}{15}$."
 },
 {
  "id": "dec-al-p2-math-m1-14",
  "source": "December · Albert Paper 2",
  "sourceNumber": 14,
  "domain": "Advanced Math",
  "skill": "Nonlinear equations in one variable and systems of equations in two variables",
  "difficulty": "Medium",
  "type": "spr",
  "stem": "$$\\sqrt{x^2+83x-78}=\\sqrt{x+5}$$\n\nWhat is the solution to the given equation?",
  "gridAnswers": [
   "1"
  ],
  "explanation": "$x^2+82x-83=0$, so $x=1$ or $x=-83$; $x=-83$ makes $x+5<0$."
 },
 {
  "id": "dec-al-p2-math-m1-15",
  "source": "December · Albert Paper 2",
  "sourceNumber": 15,
  "domain": "Problem-Solving and Data Analysis",
  "skill": "Percentages",
  "difficulty": "Medium",
  "type": "spr",
  "stem": "In a group, $40\\%$ of the items are rectangular. Of all the rectangular items, $35\\%$ are blue. What percentage of the items in the group are rectangular and blue?",
  "gridAnswers": [
   "14"
  ],
  "explanation": "$0.40(0.35)=0.14$."
 },
 {
  "id": "dec-al-p2-math-m1-16",
  "source": "December · Albert Paper 2",
  "sourceNumber": 16,
  "domain": "Geometry and Trigonometry",
  "skill": "Area and volume",
  "difficulty": "Medium",
  "type": "mcq",
  "stem": "A sphere has a diameter of 12 feet. What is the volume, in cubic feet, of this sphere?",
  "choices": [
   "$2{,}304\\pi$",
   "$288\\pi$",
   "$144\\pi$",
   "$12\\pi$"
  ],
  "answer": "B",
  "explanation": "$r=6$: $\\frac43\\pi(6)^3=288\\pi$."
 },
 {
  "id": "dec-al-p2-math-m1-17",
  "source": "December · Albert Paper 2",
  "sourceNumber": 17,
  "domain": "Problem-Solving and Data Analysis",
  "skill": "Probability and conditional probability",
  "difficulty": "Medium",
  "type": "mcq",
  "stem": "| Texture | Granitic | Andesitic | Basaltic |\n|---|---|---|---|\n| Coarse-grained | 38 | 22 | 42 |\n| Fine-grained | 14 | 16 | 31 |\n\nThe table shows the distribution of the 163 igneous rocks in a certain earth science laboratory by mineral composition (granitic, andesitic, or basaltic) and texture. What fraction of the laboratory's granitic rocks are coarse-grained?",
  "choices": [
   "$\\frac{38}{52}$",
   "$\\frac{38}{102}$",
   "$\\frac{38}{163}$",
   "$\\frac{102}{163}$"
  ],
  "answer": "A",
  "explanation": "There are $38+14=52$ granitic rocks, 38 of them coarse-grained."
 },
 {
  "id": "dec-al-p2-math-m1-18",
  "source": "December · Albert Paper 2",
  "sourceNumber": 18,
  "domain": "Algebra",
  "skill": "Linear functions",
  "difficulty": "Medium",
  "type": "mcq",
  "stem": "For the linear function $g$, $g(3)=8$ and $g(x+1)-g(x)=5$. Which equation defines $g$?",
  "choices": [
   "$g(x)=3x+5$",
   "$g(x)=3x+8$",
   "$g(x)=5x-15$",
   "$g(x)=5x-7$"
  ],
  "answer": "D",
  "explanation": "The slope is 5, and $5(3)+b=8$ gives $b=-7$."
 },
 {
  "id": "dec-al-p2-math-m1-19",
  "source": "December · Albert Paper 2",
  "sourceNumber": 19,
  "domain": "Advanced Math",
  "skill": "Nonlinear equations in one variable and systems of equations in two variables",
  "difficulty": "Medium",
  "type": "spr",
  "stem": "$$y=5x+16$$\n$$\\frac{1}{10}y=\\left(x+\\frac{16}{5}\\right)^2$$\n\nA solution to the given system of equations is $(x,y)$, where $y>0$. What is the value of $x$?",
  "gridAnswers": [
   "-2.7",
   "-27/10"
  ],
  "explanation": "$\\frac{5x+16}{10}=\\frac{x+3.2}{2}=(x+3.2)^2$, so $x+3.2=0$ or $\\frac12$. $x=-3.2$ gives $y=0$, so $x=-2.7$."
 },
 {
  "id": "dec-al-p2-math-m1-20",
  "source": "December · Albert Paper 2",
  "sourceNumber": 20,
  "domain": "Geometry and Trigonometry",
  "skill": "Right triangles and trigonometry",
  "difficulty": "Medium",
  "type": "spr",
  "stem": "In triangle $JKL$, $\\cos(K)=\\frac{48}{52}$ and angle $J$ is a right angle. What is the value of $\\cos(L)$?",
  "gridAnswers": [
   ".3846",
   "5/13"
  ],
  "explanation": "$\\cos K=\\frac{12}{13}$, so the sides are in ratio $5:12:13$ and $\\cos L=\\sin K=\\frac{5}{13}$."
 },
 {
  "id": "dec-al-p2-math-m1-21",
  "source": "December · Albert Paper 2",
  "sourceNumber": 21,
  "domain": "Advanced Math",
  "skill": "Equivalent expressions",
  "difficulty": "Medium",
  "type": "mcq",
  "stem": "$$y=289^{(2x+2)}$$\n\nThe graph of the given equation in the $xy$-plane has a $y$-intercept of $(r,s)$. Which of the following equivalent equations displays the value of $s$ as a constant, a coefficient, or the base?",
  "choices": [
   "$y=\\frac{1}{17}(17)^{(4x+5)}$",
   "$y=\\frac{1}{289}(289)^{(2x+3)}$",
   "$y=17^{(4x+4)}$",
   "$y=83{,}521^{(x+1)}$"
  ],
  "answer": "D",
  "explanation": "$s=289^2=83{,}521$, and $289^{2x+2}=(289^2)^{x+1}=83{,}521^{(x+1)}$."
 },
 {
  "id": "dec-al-p2-math-m1-22",
  "source": "December · Albert Paper 2",
  "sourceNumber": 22,
  "domain": "Advanced Math",
  "skill": "Nonlinear functions",
  "difficulty": "Medium",
  "type": "mcq",
  "stem": "An exponential model for the number of squirrels in a certain area estimates that there were 300 squirrels in the area in the year 2003, and that at the end of each 4-year period for the next 20 years, the number of squirrels in the area was $130\\%$ more than the number at the end of the previous 4-year period. Which of the following equations represents this model, where $N$ is the estimated number of squirrels in this area $t$ years after 2003, and $0\\le t\\le20$?",
  "choices": [
   "$N=300(2.30)^{4t}$",
   "$N=300(1.30)^{4t}$",
   "$N=300(1.30)^{\\frac{t}{4}}$",
   "$N=300(2.30)^{\\frac{t}{4}}$"
  ],
  "answer": "D",
  "explanation": "$130\\%$ more means a factor of 2.30, applied every 4 years."
 }
];

export const alP2MathM2Easy: Question[] = [
 {
  "id": "dec-al-p2-math-m2e-1",
  "source": "December · Albert Paper 2",
  "sourceNumber": 1,
  "domain": "Algebra",
  "skill": "Linear equations in one variable",
  "difficulty": "Easy",
  "type": "mcq",
  "stem": "An agricultural scientist needs to collect at least 200 soil samples in a certain area for a study on soil quality. If the scientist has already collected 157 soil samples, what is the minimum number of additional soil samples the scientist needs to collect for the study?",
  "choices": [
   "23",
   "43",
   "137",
   "357"
  ],
  "answer": "B",
  "explanation": "$200-157=43$."
 },
 {
  "id": "dec-al-p2-math-m2e-2",
  "source": "December · Albert Paper 2",
  "sourceNumber": 2,
  "domain": "Advanced Math",
  "skill": "Nonlinear functions",
  "difficulty": "Easy",
  "type": "mcq",
  "stem": "![Upward parabola with vertex at (0, 4)](/figures/december/albert-p2-math-m2e-2-g.png){w=344}\n\nThe graph of the quadratic function $f$ is shown, where $y=f(x)$. Which of the following is true?",
  "choices": [
   "$f(0)=0$",
   "$f(0)=4$",
   "$f(2)=0$",
   "$f(2)=4$"
  ],
  "answer": "B",
  "explanation": "The $y$-intercept is $(0,4)$."
 },
 {
  "id": "dec-al-p2-math-m2e-3",
  "source": "December · Albert Paper 2",
  "sourceNumber": 3,
  "domain": "Problem-Solving and Data Analysis",
  "skill": "Ratios, rates, proportional relationships, and units",
  "difficulty": "Easy",
  "type": "spr",
  "stem": "A customer spent $\\$10$ to purchase apples at $\\$2$ per pound. How many pounds of apples did the customer purchase?",
  "gridAnswers": [
   "5"
  ],
  "explanation": "$10\\div2=5$."
 },
 {
  "id": "dec-al-p2-math-m2e-4",
  "source": "December · Albert Paper 2",
  "sourceNumber": 4,
  "domain": "Advanced Math",
  "skill": "Nonlinear functions",
  "difficulty": "Easy",
  "type": "mcq",
  "stem": "![Graph of a rational function with a vertical asymptote at x = 5; the right branch crosses the x-axis at x = 6](/figures/december/albert-p2-math-m2e-4-g.png){w=355}\n\nThe graph of $y=f(x)$ is shown in the $xy$-plane. For what value of $x$ does $f(x)=0$?",
  "choices": [
   "$6$",
   "$1$",
   "$0$",
   "$-6$"
  ],
  "answer": "A",
  "explanation": "The graph crosses the $x$-axis at $x=6$."
 },
 {
  "id": "dec-al-p2-math-m2e-5",
  "source": "December · Albert Paper 2",
  "sourceNumber": 5,
  "domain": "Geometry and Trigonometry",
  "skill": "Area and volume",
  "difficulty": "Easy",
  "type": "mcq",
  "stem": "Rectangle P has an area of 69 square inches. If a rectangle with an area of 30 square inches is removed from rectangle P, what is the area, in square inches, of the resulting figure?",
  "choices": [
   "39",
   "76",
   "82",
   "99"
  ],
  "answer": "A",
  "explanation": "$69-30=39$."
 },
 {
  "id": "dec-al-p2-math-m2e-6",
  "source": "December · Albert Paper 2",
  "sourceNumber": 6,
  "domain": "Algebra",
  "skill": "Linear equations in one variable",
  "difficulty": "Easy",
  "type": "mcq",
  "stem": "What value of $p$ is the solution to the equation $2p+32=64$?",
  "choices": [
   "16",
   "30",
   "48",
   "64"
  ],
  "answer": "A",
  "explanation": "$2p=32$, so $p=16$."
 },
 {
  "id": "dec-al-p2-math-m2e-7",
  "source": "December · Albert Paper 2",
  "sourceNumber": 7,
  "domain": "Algebra",
  "skill": "Linear functions",
  "difficulty": "Easy",
  "type": "spr",
  "stem": "![Line graph of chirps per minute versus temperature from 57°F (10 chirps) to 68°F (43 chirps), rising 3 chirps per degree](/figures/december/albert-p2-math-m2e-7-g.png){w=442}\n\nThe graph of the function $C$ shows the estimated number of chirps a common true katydid makes per minute as a function of the temperature $x$, in degrees Fahrenheit ($^\\circ$F), where $y=C(x)$. According to the graph, what is the estimated number of chirps, to the nearest whole number, a common true katydid makes per minute when the temperature is $66^\\circ$F?",
  "gridAnswers": [
   "37"
  ],
  "explanation": "The graph passes through $(66,37)$."
 },
 {
  "id": "dec-al-p2-math-m2e-8",
  "source": "December · Albert Paper 2",
  "sourceNumber": 8,
  "domain": "Geometry and Trigonometry",
  "skill": "Lines, angles, and triangles",
  "difficulty": "Easy",
  "type": "mcq",
  "stem": "![Parallel vertical lines s and t cut by transversal v, with angles labeled 134° and n°](/figures/december/albert-p2-math-m2e-8-g.png){w=308}\n\nIn the figure, line $s$ is parallel to line $t$, and line $v$ intersects both lines. What is the value of $n$?",
  "choices": [
   "314",
   "268",
   "134",
   "44"
  ],
  "answer": "C",
  "explanation": "The angles are corresponding angles formed by parallel lines, so $n=134$."
 },
 {
  "id": "dec-al-p2-math-m2e-9",
  "source": "December · Albert Paper 2",
  "sourceNumber": 9,
  "domain": "Problem-Solving and Data Analysis",
  "skill": "One-variable data: Distributions and measures of center and spread",
  "difficulty": "Easy",
  "type": "mcq",
  "stem": "![Histogram with frequencies 5, 3, 4, 3, 5 for intervals 0–50, 50–100, 100–150, 150–200, 200–250 feet](/figures/december/albert-p2-math-m2e-9-g.png){w=312}\n\nThe histogram shows the distribution of 20 lengths, in feet, in a data set. The first bar represents the lengths that are less than 50 feet, the second bar represents the lengths that are at least 50 feet but less than 100 feet, and so on. Which of the following could be the maximum length, in feet, in this data set?",
  "choices": [
   "89",
   "139",
   "189",
   "239"
  ],
  "answer": "D",
  "explanation": "The last bar has data from 200 to 250 feet, so the maximum is between 200 and 250."
 },
 {
  "id": "dec-al-p2-math-m2e-10",
  "source": "December · Albert Paper 2",
  "sourceNumber": 10,
  "domain": "Algebra",
  "skill": "Linear equations in one variable",
  "difficulty": "Easy",
  "type": "spr",
  "stem": "A gym charges its members a onetime $\\$35$ enrollment fee and a membership fee of $\\$17$ per month. If there are no charges other than the enrollment fee and the membership fee, after how many months will a member have been charged a total of $\\$239$ at the gym?",
  "gridAnswers": [
   "12"
  ],
  "explanation": "$35+17m=239$, so $m=12$."
 },
 {
  "id": "dec-al-p2-math-m2e-11",
  "source": "December · Albert Paper 2",
  "sourceNumber": 11,
  "domain": "Advanced Math",
  "skill": "Equivalent expressions",
  "difficulty": "Easy",
  "type": "mcq",
  "stem": "Which expression is equivalent to $5(x^2-49)$?",
  "choices": [
   "$5(x-7)$",
   "$5(x+7)(x+7)$",
   "$5(x-7)(x-7)$",
   "$5(x-7)(x+7)$"
  ],
  "answer": "D",
  "explanation": "$x^2-49=(x-7)(x+7)$."
 },
 {
  "id": "dec-al-p2-math-m2e-12",
  "source": "December · Albert Paper 2",
  "sourceNumber": 12,
  "domain": "Geometry and Trigonometry",
  "skill": "Circles",
  "difficulty": "Easy",
  "type": "mcq",
  "stem": "![Circle with center O; segment AB is tangent at A, forming triangle OAB with angle y° at O and angle x° at B](/figures/december/albert-p2-math-m2e-12-g.png){w=290}\n\nIn the figure shown, point $O$ is the center of the circle and segment $AB$ is tangent to the circle at point $A$. The value of $x$ is 11. What is the value of $y$?",
  "choices": [
   "90",
   "79",
   "22",
   "11"
  ],
  "answer": "B",
  "explanation": "A tangent is perpendicular to the radius, so $\\angle OAB=90^\\circ$ and $y=180-90-11=79$."
 },
 {
  "id": "dec-al-p2-math-m2e-13",
  "source": "December · Albert Paper 2",
  "sourceNumber": 13,
  "domain": "Algebra",
  "skill": "Systems of two linear equations in two variables",
  "difficulty": "Easy",
  "type": "mcq",
  "stem": "Equation A: $y=8x$\nEquation B: $y=-6x+14$\n\nWhen the system of equations consisting of equation A and equation B is graphed in the $xy$-plane, which statement is true about the point $(1,8)$?",
  "choices": [
   "The point $(1,8)$ satisfies only equation A.",
   "The point $(1,8)$ satisfies only equation B.",
   "The point $(1,8)$ satisfies both equations in the system.",
   "The point $(1,8)$ satisfies neither equation in the system."
  ],
  "answer": "C",
  "explanation": "$8(1)=8$ and $-6(1)+14=8$."
 },
 {
  "id": "dec-al-p2-math-m2e-14",
  "source": "December · Albert Paper 2",
  "sourceNumber": 14,
  "domain": "Algebra",
  "skill": "Linear equations in two variables",
  "difficulty": "Easy",
  "type": "mcq",
  "stem": "![Line r with slope 1 crossing the x-axis between 0 and 10 and the y-axis between 0 and −10](/figures/december/albert-p2-math-m2e-14-g.png){w=366}\n\nLine $r$ is shown in the $xy$-plane. Line $s$ (not shown) passes through the point $(0,0)$ and does not intersect line $r$. Which equation defines line $s$?",
  "choices": [
   "$y=8.2x-8.2$",
   "$y=x$",
   "$y=-x$",
   "$y=-8.2x+8.2$"
  ],
  "answer": "B",
  "explanation": "Line $s$ is parallel to line $r$, which has slope 1, and passes through the origin."
 },
 {
  "id": "dec-al-p2-math-m2e-15",
  "source": "December · Albert Paper 2",
  "sourceNumber": 15,
  "domain": "Algebra",
  "skill": "Systems of two linear equations in two variables",
  "difficulty": "Easy",
  "type": "spr",
  "stem": "$$6x-2y=5$$\n$$3x+y=7$$\n\nThe solution to the given system of equations is $(x,y)$. What is the value of $x+y$?",
  "gridAnswers": [
   "3.833",
   "23/6"
  ],
  "explanation": "Adding the first equation to twice the second gives $12x=19$, so $x=\\frac{19}{12}$ and $y=7-\\frac{57}{12}=\\frac{27}{12}$. Then $x+y=\\frac{46}{12}=\\frac{23}{6}$."
 },
 {
  "id": "dec-al-p2-math-m2e-16",
  "source": "December · Albert Paper 2",
  "sourceNumber": 16,
  "domain": "Problem-Solving and Data Analysis",
  "skill": "Percentages",
  "difficulty": "Easy",
  "type": "mcq",
  "stem": "A store has $p$ jigsaw puzzles in its inventory. The number of jigsaw puzzles in the store's inventory that contain nature scenes is represented by the expression $0.49p$. What percentage of the jigsaw puzzles in the store's inventory contain nature scenes?",
  "choices": [
   "$0.49\\%$",
   "$4.9\\%$",
   "$49\\%$",
   "$490\\%$"
  ],
  "answer": "C",
  "explanation": "$0.49=49\\%$."
 },
 {
  "id": "dec-al-p2-math-m2e-17",
  "source": "December · Albert Paper 2",
  "sourceNumber": 17,
  "domain": "Problem-Solving and Data Analysis",
  "skill": "Two-variable data: Models and scatterplots",
  "difficulty": "Easy",
  "type": "mcq",
  "stem": "The scatterplot shows the relationship between two variables, $x$ and $y$.\n\n![Scatterplot of points rising from about (0, 0.8) to about (8, 5.2)](/figures/december/albert-p2-math-m2e-17-g.png){w=347}\n\nAccording to the trend shown by the data, which of the following is closest to the $x$-value that corresponds to a predicted $y$-value of 4?",
  "choices": [
   "0.6",
   "0.8",
   "3.0",
   "5.8"
  ],
  "answer": "D",
  "explanation": "The data reach $y\\approx4$ near $x\\approx5.8$."
 },
 {
  "id": "dec-al-p2-math-m2e-18",
  "source": "December · Albert Paper 2",
  "sourceNumber": 18,
  "domain": "Algebra",
  "skill": "Linear equations in two variables",
  "difficulty": "Easy",
  "type": "mcq",
  "stem": "$$j-9k=11$$\n\nThe given equation relates the distinct positive numbers $j$ and $k$. Which equation correctly expresses $j$ in terms of $k$?",
  "choices": [
   "$j=11-9k$",
   "$j=11+9k$",
   "$j=\\frac{11}{9k}$",
   "$j=\\frac{9k}{11}$"
  ],
  "answer": "B",
  "explanation": "Add $9k$ to both sides."
 },
 {
  "id": "dec-al-p2-math-m2e-19",
  "source": "December · Albert Paper 2",
  "sourceNumber": 19,
  "domain": "Advanced Math",
  "skill": "Nonlinear functions",
  "difficulty": "Easy",
  "type": "mcq",
  "stem": "The function $f$ is defined by $f(x)=12x^2-34x-168$. What is the value of $f(0)$?",
  "choices": [
   "$-168$",
   "$-34$",
   "$0$",
   "$12$"
  ],
  "answer": "A",
  "explanation": "$f(0)=-168$."
 },
 {
  "id": "dec-al-p2-math-m2e-20",
  "source": "December · Albert Paper 2",
  "sourceNumber": 20,
  "domain": "Advanced Math",
  "skill": "Nonlinear equations in one variable and systems of equations in two variables",
  "difficulty": "Easy",
  "type": "mcq",
  "stem": "$$x^2-12x+36=0$$\n\nWhat are all possible solutions to the given equation?",
  "choices": [
   "$6$",
   "$0$",
   "$-6$",
   "$-6$ and $6$"
  ],
  "answer": "A",
  "explanation": "$(x-6)^2=0$, so $x=6$."
 },
 {
  "id": "dec-al-p2-math-m2e-21",
  "source": "December · Albert Paper 2",
  "sourceNumber": 21,
  "domain": "Algebra",
  "skill": "Linear equations in two variables",
  "difficulty": "Easy",
  "type": "spr",
  "stem": "Line $p$ in the $xy$-plane is defined by $y=x+\\frac{3}{11}$ and passes through the points $(a,0)$ and $(0,b)$, where $a$ and $b$ are constants. What is the value of $a$?",
  "gridAnswers": [
   "-.2727",
   "-3/11"
  ],
  "explanation": "$0=a+\\frac{3}{11}$, so $a=-\\frac{3}{11}$."
 },
 {
  "id": "dec-al-p2-math-m2e-22",
  "source": "December · Albert Paper 2",
  "sourceNumber": 22,
  "domain": "Advanced Math",
  "skill": "Nonlinear functions",
  "difficulty": "Easy",
  "type": "spr",
  "stem": "The function $f(t)=224\\left(1+\\frac{4}{100}\\right)^{t-2}$ gives the estimated number of elk in a certain area $t$ years after the start of a study, where $2\\le t\\le10$. According to this function, what was the estimated number of elk in this area 2 years after the start of the study?",
  "gridAnswers": [
   "224"
  ],
  "explanation": "$f(2)=224(1.04)^0=224$."
 }
];

export const alP2MathM2Hard: Question[] = [
 {
  "id": "dec-al-p2-math-m2h-1",
  "source": "December · Albert Paper 2",
  "sourceNumber": 1,
  "domain": "Algebra",
  "skill": "Linear equations in one variable",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "A point is plotted on the $x$-axis of the $xy$-plane at $(2,0)$. The point is then moved 2 units to the right a certain number of times until it is at $(14,0)$. How many times is the point moved to the right?",
  "choices": [
   "6",
   "7",
   "12",
   "14"
  ],
  "answer": "A",
  "explanation": "$\\frac{14-2}{2}=6$."
 },
 {
  "id": "dec-al-p2-math-m2h-2",
  "source": "December · Albert Paper 2",
  "sourceNumber": 2,
  "domain": "Geometry and Trigonometry",
  "skill": "Lines, angles, and triangles",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "![Lines r and p intersect above parallel horizontal lines q and s; angle z° is at the intersection of r and p, angle x° is where p meets q, and angle y° is where r meets s](/figures/december/albert-p2-math-m2h-2-g.png){w=336}\n\nIn the figure, lines $q$ and $s$ are parallel, and lines $r$ and $p$ intersect at a point. If $y=54$ and $z=37$, what is the value of $x$?",
  "choices": [
   "37",
   "89",
   "91",
   "143"
  ],
  "answer": "B",
  "explanation": "The triangle formed by $r$, $p$, and $q$ has angles $z^\\circ=37^\\circ$ (vertical angles), $54^\\circ$ (corresponding to $y$), and $x^\\circ$, so $x=180-37-54=89$."
 },
 {
  "id": "dec-al-p2-math-m2h-3",
  "source": "December · Albert Paper 2",
  "sourceNumber": 3,
  "domain": "Algebra",
  "skill": "Linear functions",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "A truck entered a highway at mile marker 21 and drove at an approximately constant speed for several hours. The equation $y-21=px$ relates the truck's approximate mile marker location $y$, approximate speed $p$, in miles per hour, and time $x$, in hours, on the highway. Which equation correctly expresses the truck's approximate mile marker location in terms of its approximate speed and time on the highway?",
  "choices": [
   "$y=\\frac{px}{21}$",
   "$y=21px$",
   "$y=px+21$",
   "$y=21x+p$"
  ],
  "answer": "C",
  "explanation": "Add 21 to both sides."
 },
 {
  "id": "dec-al-p2-math-m2h-4",
  "source": "December · Albert Paper 2",
  "sourceNumber": 4,
  "domain": "Algebra",
  "skill": "Linear functions",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "The function $h$ is defined by $h(x)=-\\frac{1}{5}(x-40)$. What is the $x$-intercept of the graph of $y=h(x)+8$ in the $xy$-plane?",
  "choices": [
   "$(0,0)$",
   "$\\left(\\frac{32}{5},0\\right)$",
   "$(40,0)$",
   "$(80,0)$"
  ],
  "answer": "D",
  "explanation": "$-\\frac15(x-40)+8=0$ gives $x-40=40$, so $x=80$."
 },
 {
  "id": "dec-al-p2-math-m2h-5",
  "source": "December · Albert Paper 2",
  "sourceNumber": 5,
  "domain": "Geometry and Trigonometry",
  "skill": "Area and volume",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "Rectangle X has a length of 16 millimeters (mm) and a width of 7.5 mm. Right triangle Y has a base of 20 mm. The area of rectangle X is 3 times the area of right triangle Y. What is the height, in mm, of right triangle Y?",
  "choices": [
   "2",
   "4",
   "6",
   "12"
  ],
  "answer": "B",
  "explanation": "$16(7.5)=120=3\\cdot\\frac12(20)h=30h$, so $h=4$."
 },
 {
  "id": "dec-al-p2-math-m2h-6",
  "source": "December · Albert Paper 2",
  "sourceNumber": 6,
  "domain": "Problem-Solving and Data Analysis",
  "skill": "Ratios, rates, proportional relationships, and units",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "The ratio 19 to $x$ is equivalent to the ratio 209 to $y$. Which expression represents $y$ in terms of $x$?",
  "choices": [
   "$\\frac{1}{11}x$",
   "$11x$",
   "$\\frac{1}{19}x$",
   "$19x$"
  ],
  "answer": "B",
  "explanation": "$y=\\frac{209}{19}x=11x$."
 },
 {
  "id": "dec-al-p2-math-m2h-7",
  "source": "December · Albert Paper 2",
  "sourceNumber": 7,
  "domain": "Algebra",
  "skill": "Linear equations in two variables",
  "difficulty": "Hard",
  "type": "spr",
  "stem": "In the $xy$-plane, line $s$ passes through the point $(0,0)$ and is parallel to the line represented by the equation $y=25x+5$. If line $s$ also passes through the point $(9,d)$, what is the value of $d$?",
  "gridAnswers": [
   "225"
  ],
  "explanation": "Line $s$ is $y=25x$, so $d=25(9)=225$."
 },
 {
  "id": "dec-al-p2-math-m2h-8",
  "source": "December · Albert Paper 2",
  "sourceNumber": 8,
  "domain": "Algebra",
  "skill": "Linear inequalities in one or two variables",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "$$y<8x+2$$\n\nFor which of the following tables are all the values of $x$ and their corresponding values of $y$ solutions to the given inequality?",
  "choices": [
   "| $x$ | $y$ |\n|---|---|\n| $2$ | $21$ |\n| $4$ | $37$ |\n| $6$ | $53$ |",
   "| $x$ | $y$ |\n|---|---|\n| $2$ | $15$ |\n| $4$ | $31$ |\n| $6$ | $47$ |",
   "| $x$ | $y$ |\n|---|---|\n| $2$ | $18$ |\n| $4$ | $34$ |\n| $6$ | $50$ |",
   "| $x$ | $y$ |\n|---|---|\n| $2$ | $15$ |\n| $4$ | $37$ |\n| $6$ | $47$ |"
  ],
  "answer": "B",
  "explanation": "The bounds are $y<18$, $y<34$, and $y<50$; only table B satisfies all three."
 },
 {
  "id": "dec-al-p2-math-m2h-9",
  "source": "December · Albert Paper 2",
  "sourceNumber": 9,
  "domain": "Problem-Solving and Data Analysis",
  "skill": "One-variable data: Distributions and measures of center and spread",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "![Histogram titled Distribution of the Number of Home Runs for 24 Baseball Teams: 7 teams 100–140, 11 teams 140–180, 5 teams 180–220, 1 team 220–260](/figures/december/albert-p2-math-m2h-9-g.png){w=341}\n\nBased on the histogram, the greatest possible number of teams that could have had more than 198 home runs is what percent of all the teams?",
  "choices": [
   "$6\\%$",
   "$18\\%$",
   "$21\\%$",
   "$25\\%$"
  ],
  "answer": "D",
  "explanation": "At most $5+1=6$ teams had more than 198 home runs: $\\frac{6}{24}=25\\%$."
 },
 {
  "id": "dec-al-p2-math-m2h-10",
  "source": "December · Albert Paper 2",
  "sourceNumber": 10,
  "domain": "Advanced Math",
  "skill": "Equivalent expressions",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "Which expression is a factor of $42x^4+35x^3-6x^2-5x$?",
  "choices": [
   "$6x-5$",
   "$6x+1$",
   "$7x^2-1$",
   "$7x^2+1$"
  ],
  "answer": "C",
  "explanation": "$x(42x^3+35x^2-6x-5)=x\\left(7x^2(6x+5)-(6x+5)\\right)=x(6x+5)(7x^2-1)$."
 },
 {
  "id": "dec-al-p2-math-m2h-11",
  "source": "December · Albert Paper 2",
  "sourceNumber": 11,
  "domain": "Advanced Math",
  "skill": "Nonlinear functions",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "![Graph of a rational function with a vertical asymptote at x = 5; the right branch crosses the x-axis at x = 6](/figures/december/albert-p2-math-m2h-11-g.png){w=356}\n\nThe graph of $y=f(x)$ is shown in the $xy$-plane. For what value of $x$ does $f(x)=0$?",
  "choices": [
   "$6$",
   "$1$",
   "$0$",
   "$-6$"
  ],
  "answer": "A",
  "explanation": "The graph crosses the $x$-axis at $x=6$."
 },
 {
  "id": "dec-al-p2-math-m2h-12",
  "source": "December · Albert Paper 2",
  "sourceNumber": 12,
  "domain": "Advanced Math",
  "skill": "Nonlinear equations in one variable and systems of equations in two variables",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "$$y=4k$$\n$$y=12x^2-72x$$\n\nIn the given system of equations, $k$ is a constant. The system has exactly one solution. What is the value of $k$?",
  "choices": [
   "$12$",
   "$3$",
   "$-27$",
   "$-108$"
  ],
  "answer": "C",
  "explanation": "The horizontal line must pass through the vertex: $12(3)^2-72(3)=-108=4k$, so $k=-27$."
 },
 {
  "id": "dec-al-p2-math-m2h-13",
  "source": "December · Albert Paper 2",
  "sourceNumber": 13,
  "domain": "Algebra",
  "skill": "Systems of two linear equations in two variables",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "$$ax+by=96$$\n$$2ax+8y=84$$\n\nIn the given system of equations, $a$ and $b$ are constants. The graphs of these equations in the $xy$-plane intersect at the point $(x,6)$. What is the value of $b$?",
  "choices": [
   "13",
   "8",
   "6",
   "4"
  ],
  "answer": "A",
  "explanation": "Doubling the first equation: $2ax+2by=192$. Subtracting the second: $(2b-8)(6)=108$, so $b=13$."
 },
 {
  "id": "dec-al-p2-math-m2h-14",
  "source": "December · Albert Paper 2",
  "sourceNumber": 14,
  "domain": "Geometry and Trigonometry",
  "skill": "Circles",
  "difficulty": "Hard",
  "type": "spr",
  "stem": "Points $P$ and $Q$ lie on a circle and $\\overline{PQ}$ is a diameter of the circle. The length of arc $PQ$ is $48\\pi$ centimeters. What is the length, in centimeters, of $\\overline{PQ}$?",
  "gridAnswers": [
   "96"
  ],
  "explanation": "Arc $PQ$ is a semicircle: $\\pi r=48\\pi$, so $r=48$ and $PQ=96$."
 },
 {
  "id": "dec-al-p2-math-m2h-15",
  "source": "December · Albert Paper 2",
  "sourceNumber": 15,
  "domain": "Algebra",
  "skill": "Linear equations in one variable",
  "difficulty": "Hard",
  "type": "spr",
  "stem": "$$3(kx+16)=\\frac{36}{13}x+45$$\n\nIn the given equation, $k$ is a constant. The equation has no solution. What is the value of $k$?",
  "gridAnswers": [
   "12/13",
   ".923",
   ".9230",
   ".9231"
  ],
  "explanation": "$3kx+48=\\frac{36}{13}x+45$ has no solution when the $x$-coefficients match: $3k=\\frac{36}{13}$, so $k=\\frac{12}{13}$."
 },
 {
  "id": "dec-al-p2-math-m2h-16",
  "source": "December · Albert Paper 2",
  "sourceNumber": 16,
  "domain": "Problem-Solving and Data Analysis",
  "skill": "Two-variable data: Models and scatterplots",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "![Scatterplot of 7 points with an increasing line of best fit from about (0, 2.5) to (15, 16)](/figures/december/albert-p2-math-m2h-16-g.png){w=360}\n\nThe scatterplot shows the relationship between two variables, $x$ and $y$, for the 7 data points in data set W. A line of best fit for data set W is also shown. This line can be represented by an equation in the form $y=s+tx$, where $s$ and $t$ are constants. Data set V consists of all the data points in data set W as well as the point $(14,9)$. A line of best fit for data set V can be represented by the equation $y=r+px$, where $r$ and $p$ are constants. Assuming the lines of best fit are calculated the same way, which of the following statements must be true?\n\nI. $t>p$\nII. $s>r$",
  "choices": [
   "I only",
   "II only",
   "I and II",
   "Neither I nor II"
  ],
  "answer": "A",
  "explanation": "$(14,9)$ lies far below the line at the right end, so the new line is less steep ($p<t$) and its $y$-intercept rises ($r>s$)."
 },
 {
  "id": "dec-al-p2-math-m2h-17",
  "source": "December · Albert Paper 2",
  "sourceNumber": 17,
  "domain": "Geometry and Trigonometry",
  "skill": "Right triangles and trigonometry",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "For angle $A$, the value of $\\tan A=\\frac{\\sqrt3}{3}$. Which of the following could be the measure of angle $A$, in radians?\n\nI. $\\frac{49\\pi}{6}$\nII. $\\frac{29\\pi}{6}$\nIII. $-\\frac{65\\pi}{6}$",
  "choices": [
   "I only",
   "I and II only",
   "I and III only",
   "I, II, and III"
  ],
  "answer": "C",
  "explanation": "$\\tan A=\\frac{\\sqrt3}{3}$ when $A=\\frac{\\pi}{6}+k\\pi$. $\\frac{49\\pi}{6}=8\\pi+\\frac{\\pi}{6}$ and $-\\frac{65\\pi}{6}=-11\\pi+\\frac{\\pi}{6}$ work; $\\frac{29\\pi}{6}=4\\pi+\\frac{5\\pi}{6}$ does not."
 },
 {
  "id": "dec-al-p2-math-m2h-18",
  "source": "December · Albert Paper 2",
  "sourceNumber": 18,
  "domain": "Algebra",
  "skill": "Systems of two linear equations in two variables",
  "difficulty": "Hard",
  "type": "spr",
  "stem": "$$6x-2y=5$$\n$$3x+y=7$$\n\nThe solution to the given system of equations is $(x,y)$. What is the value of $x+y$?",
  "gridAnswers": [
   "3.833",
   "23/6"
  ],
  "explanation": "Adding the first equation to twice the second gives $12x=19$, so $x=\\frac{19}{12}$ and $y=\\frac{27}{12}$. Then $x+y=\\frac{23}{6}$."
 },
 {
  "id": "dec-al-p2-math-m2h-19",
  "source": "December · Albert Paper 2",
  "sourceNumber": 19,
  "domain": "Problem-Solving and Data Analysis",
  "skill": "Percentages",
  "difficulty": "Hard",
  "type": "spr",
  "stem": "A certain white birch tree increased in height by $226\\%$ over a 10-year period. If this birch tree was $x$ feet tall at the start of this period and $kx$ feet tall at the end of this period, what is the value of $k$?",
  "gridAnswers": [
   "3.26"
  ],
  "explanation": "A $226\\%$ increase multiplies the height by $1+2.26=3.26$."
 },
 {
  "id": "dec-al-p2-math-m2h-20",
  "source": "December · Albert Paper 2",
  "sourceNumber": 20,
  "domain": "Advanced Math",
  "skill": "Nonlinear functions",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "$$P(t)=270(1.04)^{\\left(\\frac{3}{2}\\right)t}$$\n\nThe function $P$ models the population, in thousands, of a certain city $t$ years after 2002. According to the model, the population is predicted to increase by $4\\%$ every $n$ months. What is the value of $n$?",
  "choices": [
   "8",
   "12",
   "18",
   "36"
  ],
  "answer": "A",
  "explanation": "The exponent increases by 1 every $\\frac23$ year, which is 8 months."
 },
 {
  "id": "dec-al-p2-math-m2h-21",
  "source": "December · Albert Paper 2",
  "sourceNumber": 21,
  "domain": "Advanced Math",
  "skill": "Nonlinear functions",
  "difficulty": "Hard",
  "type": "spr",
  "stem": "A quadratic function gives the estimated length of daylight $d(t)$, in hours, in a certain city $t$ months after March 1, where $0\\le t\\le7$. According to the function, the estimated length of daylight is 13.52 hours 5 months after March 1 and the maximum estimated length of daylight is 13.97 hours 3.5 months after March 1. Based on this function, what is the estimated length of daylight, in hours, on March 1?",
  "gridAnswers": [
   "11.52",
   "288/25"
  ],
  "explanation": "$d(t)=a(t-3.5)^2+13.97$; $a(1.5)^2=-0.45$ gives $a=-0.2$. $d(0)=13.97-0.2(12.25)=11.52$."
 },
 {
  "id": "dec-al-p2-math-m2h-22",
  "source": "December · Albert Paper 2",
  "sourceNumber": 22,
  "domain": "Advanced Math",
  "skill": "Nonlinear functions",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "In the $xy$-plane, a parabola has vertex $(9,-7)$ and intersects the $x$-axis at two points. If the equation of the parabola is written in the form $y=ax^2+bx+c$, where $a$, $b$, and $c$ are constants, which of the following could be the value of $a+b+c$?",
  "choices": [
   "$-16$",
   "$-12$",
   "$-7$",
   "$-4$"
  ],
  "answer": "D",
  "explanation": "The parabola opens upward with minimum $-7$, so $a+b+c=y(1)>-7$. Only $-4$ works."
 }
];

