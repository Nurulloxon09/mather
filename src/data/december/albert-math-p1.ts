import type { Question } from "@/lib/types";

/** December · Albert Paper 1, Math. Transcribed from the PDF; every answer was checked by solving. */

export const alP1MathM1: Question[] = [
 {
  "id": "dec-al-p1-math-m1-1",
  "source": "December · Albert Paper 1",
  "sourceNumber": 1,
  "domain": "Algebra",
  "skill": "Linear functions",
  "difficulty": "Medium",
  "type": "mcq",
  "stem": "The function $f$ is defined by $f(x)=25x+20$. What is the value of $f(x)$ when $x=2$?",
  "choices": [
   "47",
   "50",
   "70",
   "90"
  ],
  "answer": "C",
  "explanation": "$25(2)+20=70$."
 },
 {
  "id": "dec-al-p1-math-m1-2",
  "source": "December · Albert Paper 1",
  "sourceNumber": 2,
  "domain": "Advanced Math",
  "skill": "Equivalent expressions",
  "difficulty": "Medium",
  "type": "mcq",
  "stem": "Which expression is equivalent to $4(x^2+3)$?",
  "choices": [
   "$4x^2+1$",
   "$4x^2+3$",
   "$4x^2+7$",
   "$4x^2+12$"
  ],
  "answer": "D",
  "explanation": "$4\\cdot x^2+4\\cdot3=4x^2+12$."
 },
 {
  "id": "dec-al-p1-math-m1-3",
  "source": "December · Albert Paper 1",
  "sourceNumber": 3,
  "domain": "Advanced Math",
  "skill": "Equivalent expressions",
  "difficulty": "Medium",
  "type": "mcq",
  "stem": "$$y=9x^2-54x+45$$\n\nThe given equation represents a parabola in the $xy$-plane. Which of the following equations that represent the same parabola displays the $x$-intercepts as constants or coefficients?",
  "choices": [
   "$y=9(x-1)(x-5)$",
   "$y=9(x-3)^2-36$",
   "$y=9x(x-6)+45$",
   "$y=9(x^2-6x)+45$"
  ],
  "answer": "A",
  "explanation": "$9x^2-54x+45=9(x^2-6x+5)=9(x-1)(x-5)$, so the $x$-intercepts are 1 and 5."
 },
 {
  "id": "dec-al-p1-math-m1-4",
  "source": "December · Albert Paper 1",
  "sourceNumber": 4,
  "domain": "Geometry and Trigonometry",
  "skill": "Area and volume",
  "difficulty": "Medium",
  "type": "mcq",
  "stem": "A figure is composed of a rectangle with an area of 168 square centimeters ($\\text{cm}^2$). Small squares of area 4 $\\text{cm}^2$ are removed from the figure one by one. What is the area of the resulting figure, in $\\text{cm}^2$, after 5 small squares are removed?",
  "choices": [
   "20",
   "148",
   "164",
   "188"
  ],
  "answer": "B",
  "explanation": "$168-5(4)=148$."
 },
 {
  "id": "dec-al-p1-math-m1-5",
  "source": "December · Albert Paper 1",
  "sourceNumber": 5,
  "domain": "Algebra",
  "skill": "Linear inequalities in one or two variables",
  "difficulty": "Medium",
  "type": "mcq",
  "stem": "A car travels at a speed of at least 35 miles per hour but no more than 45 miles per hour for a certain part of a trip. Which inequality represents this situation, where $x$ is the speed of the car, in miles per hour, on this part of the trip?",
  "choices": [
   "$x\\ge35$",
   "$x\\ge45$",
   "$35\\le x\\le45$",
   "$x\\le80$"
  ],
  "answer": "C",
  "explanation": "At least 35 and at most 45."
 },
 {
  "id": "dec-al-p1-math-m1-6",
  "source": "December · Albert Paper 1",
  "sourceNumber": 6,
  "domain": "Algebra",
  "skill": "Linear equations in one variable",
  "difficulty": "Medium",
  "type": "spr",
  "stem": "If $\\frac{x}{3}=5$, what is the value of $\\frac{3}{x}$?",
  "gridAnswers": [
   ".2",
   "1/5"
  ],
  "explanation": "$\\frac{3}{x}$ is the reciprocal of $\\frac{x}{3}$, so it equals $\\frac15$."
 },
 {
  "id": "dec-al-p1-math-m1-7",
  "source": "December · Albert Paper 1",
  "sourceNumber": 7,
  "domain": "Geometry and Trigonometry",
  "skill": "Lines, angles, and triangles",
  "difficulty": "Medium",
  "type": "spr",
  "stem": "In triangle $ABC$, the measures of angles $A$ and $B$ are each $x^\\circ$. If the measure of angle $C$ is $58^\\circ$, what is the value of $x$?",
  "gridAnswers": [
   "61"
  ],
  "explanation": "$2x+58=180$, so $x=61$."
 },
 {
  "id": "dec-al-p1-math-m1-8",
  "source": "December · Albert Paper 1",
  "sourceNumber": 8,
  "domain": "Algebra",
  "skill": "Linear functions",
  "difficulty": "Medium",
  "type": "mcq",
  "stem": "As part of a science experiment on evaporation, Ella measured the height of water in a glass over a period of time. The function $f(x)=33-0.17x$ gives the estimated height, in centimeters (cm), of the water in the glass $x$ days after the start of the experiment. Which of the following is the best interpretation of 33 in this context?",
  "choices": [
   "The estimated height, in cm, of the water at the start of the experiment",
   "The estimated height, in cm, of the water at the end of the experiment",
   "The estimated change in the height, in cm, of the water each day",
   "The estimated number of days for all the water to evaporate"
  ],
  "answer": "A",
  "explanation": "$f(0)=33$: the height when $x=0$."
 },
 {
  "id": "dec-al-p1-math-m1-9",
  "source": "December · Albert Paper 1",
  "sourceNumber": 9,
  "domain": "Geometry and Trigonometry",
  "skill": "Area and volume",
  "difficulty": "Medium",
  "type": "mcq",
  "stem": "![Right triangle with legs 16 and 4](/figures/december/albert-p1-math-m1-9-tri.png){w=305}\n\nThe figure shows the lengths, in centimeters, of two sides of a right triangle. What is the area, in square centimeters, of this triangle?",
  "choices": [
   "12",
   "20",
   "32",
   "40"
  ],
  "answer": "C",
  "explanation": "$\\frac12(16)(4)=32$."
 },
 {
  "id": "dec-al-p1-math-m1-10",
  "source": "December · Albert Paper 1",
  "sourceNumber": 10,
  "domain": "Problem-Solving and Data Analysis",
  "skill": "Two-variable data: Models and scatterplots",
  "difficulty": "Medium",
  "type": "mcq",
  "stem": "The scatterplot shows the relationship between two variables, $x$ and $y$.\n\n![Scatterplot: y stays near 0 until about x = 40, then rises steeply to about 290 at x = 70](/figures/december/albert-p1-math-m1-10-sc.png){w=366}\n\nWhich of the following is the most appropriate exponential model for the data shown?",
  "choices": [
   "$y=0.05(0.11)^{\\frac{x}{10}}$",
   "$y=0.05(1.01)^{\\frac{x}{10}}$",
   "$y=0.05(1.13)^{\\frac{x}{10}}$",
   "$y=0.05(3.47)^{\\frac{x}{10}}$"
  ],
  "answer": "D",
  "explanation": "The data grow from about 0.05 to about 300 over 70 units: $0.05(3.47)^7\\approx300$."
 },
 {
  "id": "dec-al-p1-math-m1-11",
  "source": "December · Albert Paper 1",
  "sourceNumber": 11,
  "domain": "Advanced Math",
  "skill": "Nonlinear functions",
  "difficulty": "Medium",
  "type": "mcq",
  "stem": "A chemist performed an experiment using a set of beakers that can each be modeled by a right circular cylinder with a height of 55 millimeters. The equation $y=55\\pi x^2$ gives the volume $y$, in cubic millimeters, of the right circular cylinder that models a beaker in this set, where $x$ is the radius, in millimeters, of the base of the cylinder. Which graph best represents this equation in the $xy$-plane?",
  "choices": [
   "![Graph A](/figures/december/albert-p1-math-m1-11-a.png){w=289}",
   "![Graph B](/figures/december/albert-p1-math-m1-11-b.png){w=289}",
   "![Graph C](/figures/december/albert-p1-math-m1-11-c.png){w=289}",
   "![Graph D](/figures/december/albert-p1-math-m1-11-d.png){w=289}"
  ],
  "answer": "A",
  "explanation": "The graph starts at the origin and increases; at $x=4$, $y=55\\pi(16)\\approx2{,}765$."
 },
 {
  "id": "dec-al-p1-math-m1-12",
  "source": "December · Albert Paper 1",
  "sourceNumber": 12,
  "domain": "Advanced Math",
  "skill": "Nonlinear functions",
  "difficulty": "Medium",
  "type": "mcq",
  "stem": "| $x$ | $-6$ | $0$ | $9$ |\n|---|---|---|---|\n| $f(x)$ | $-\\frac{1}{8}$ | $-\\frac{1}{2}$ | $\\frac{1}{7}$ |\n\nFor a rational function $f$, the table shows three values of $x$ and their corresponding values of $f(x)$. Which of the following could be the graph of $y=f(x)$?",
  "choices": [
   "![Graph A](/figures/december/albert-p1-math-m1-12-a.png){w=263}",
   "![Graph B](/figures/december/albert-p1-math-m1-12-b.png){w=263}",
   "![Graph C](/figures/december/albert-p1-math-m1-12-c.png){w=263}",
   "![Graph D](/figures/december/albert-p1-math-m1-12-d.png){w=263}"
  ],
  "answer": "D",
  "explanation": "The values match $f(x)=\\frac{1}{x-2}$: a vertical asymptote at $x=2$ and a horizontal asymptote at $y=0$."
 },
 {
  "id": "dec-al-p1-math-m1-13",
  "source": "December · Albert Paper 1",
  "sourceNumber": 13,
  "domain": "Problem-Solving and Data Analysis",
  "skill": "Percentages",
  "difficulty": "Medium",
  "type": "spr",
  "stem": "The price of an item increased by $p\\%$ from $\\$18$ to $\\$21$. What is the value of $p$?",
  "gridAnswers": [
   "16.66",
   "16.67",
   "50/3"
  ],
  "explanation": "$\\frac{21-18}{18}\\times100=16.\\overline{6}$."
 },
 {
  "id": "dec-al-p1-math-m1-14",
  "source": "December · Albert Paper 1",
  "sourceNumber": 14,
  "domain": "Algebra",
  "skill": "Linear equations in two variables",
  "difficulty": "Medium",
  "type": "spr",
  "stem": "Line $p$ in the $xy$-plane is defined by $y=x+\\frac{2}{9}$ and passes through the points $(a,0)$ and $(0,b)$, where $a$ and $b$ are constants. What is the value of $a$?",
  "gridAnswers": [
   "-.2222",
   "-2/9"
  ],
  "explanation": "$0=a+\\frac29$, so $a=-\\frac29$."
 },
 {
  "id": "dec-al-p1-math-m1-15",
  "source": "December · Albert Paper 1",
  "sourceNumber": 15,
  "domain": "Problem-Solving and Data Analysis",
  "skill": "One-variable data: Distributions and measures of center and spread",
  "difficulty": "Medium",
  "type": "mcq",
  "stem": "$$4,\\ 8,\\ 7,\\ 2,\\ 4,\\ 6,\\ 6$$\n\nThe given list shows the 7 values in a data set. Which of the following data sets has the same range as the given list?",
  "choices": [
   "3, 8, 7, 1, 4, 6, 5",
   "5, 8, 7, 3, 4, 6, 7",
   "14, 18, 17, 12, 14, 16, 16",
   "40, 80, 70, 20, 40, 60, 60"
  ],
  "answer": "C",
  "explanation": "The given range is $8-2=6$; choice C is the list plus 10, so its range is $18-12=6$."
 },
 {
  "id": "dec-al-p1-math-m1-16",
  "source": "December · Albert Paper 1",
  "sourceNumber": 16,
  "domain": "Advanced Math",
  "skill": "Nonlinear functions",
  "difficulty": "Medium",
  "type": "mcq",
  "stem": "A ball is kicked from a platform. The equation $h=-4.9t^2+9t+16$ represents this situation, where $h$ is the height, in meters, of the ball above the ground $t$ seconds after it is kicked. Which statement is the best interpretation of 16 in this context?",
  "choices": [
   "The height, in meters, of the ball above the ground when it is kicked",
   "The maximum height, in meters, of the ball above the ground after it is kicked",
   "The speed, in meters per second, of the ball when it is kicked",
   "The time, in seconds, the ball is in the air after it is kicked"
  ],
  "answer": "A",
  "explanation": "When $t=0$, $h=16$."
 },
 {
  "id": "dec-al-p1-math-m1-17",
  "source": "December · Albert Paper 1",
  "sourceNumber": 17,
  "domain": "Problem-Solving and Data Analysis",
  "skill": "Ratios, rates, proportional relationships, and units",
  "difficulty": "Medium",
  "type": "mcq",
  "stem": "The ratio 16 to $x$ is equivalent to the ratio 288 to $y$. Which expression represents $y$ in terms of $x$?",
  "choices": [
   "$\\frac{1}{18}x$",
   "$18x$",
   "$\\frac{1}{16}x$",
   "$16x$"
  ],
  "answer": "B",
  "explanation": "$\\frac{16}{x}=\\frac{288}{y}$, so $y=\\frac{288}{16}x=18x$."
 },
 {
  "id": "dec-al-p1-math-m1-18",
  "source": "December · Albert Paper 1",
  "sourceNumber": 18,
  "domain": "Advanced Math",
  "skill": "Nonlinear equations in one variable and systems of equations in two variables",
  "difficulty": "Medium",
  "type": "mcq",
  "stem": "$$x^2-5x+2=0$$\n\nWhat is one of the solutions to the given equation?",
  "choices": [
   "$\\frac{5+\\sqrt{17}}{2}$",
   "$\\frac{5+\\sqrt{33}}{2}$",
   "$\\frac{-5+\\sqrt{17}}{2}$",
   "$\\frac{-5+\\sqrt{33}}{2}$"
  ],
  "answer": "A",
  "explanation": "$x=\\frac{5\\pm\\sqrt{25-8}}{2}=\\frac{5\\pm\\sqrt{17}}{2}$."
 },
 {
  "id": "dec-al-p1-math-m1-19",
  "source": "December · Albert Paper 1",
  "sourceNumber": 19,
  "domain": "Advanced Math",
  "skill": "Nonlinear equations in one variable and systems of equations in two variables",
  "difficulty": "Medium",
  "type": "spr",
  "stem": "$$y=5x+22$$\n$$\\frac{1}{10}y=\\left(x+\\frac{22}{5}\\right)^2$$\n\nA solution to the given system of equations is $(x,y)$, where $y>0$. What is the value of $x$?",
  "gridAnswers": [
   "-3.9",
   "-39/10"
  ],
  "explanation": "$\\frac{5x+22}{10}=\\frac{x+4.4}{2}=(x+4.4)^2$, so $x+4.4=0$ or $\\frac12$. $x=-4.4$ gives $y=0$, so $x=-3.9$."
 },
 {
  "id": "dec-al-p1-math-m1-20",
  "source": "December · Albert Paper 1",
  "sourceNumber": 20,
  "domain": "Algebra",
  "skill": "Linear equations in two variables",
  "difficulty": "Medium",
  "type": "mcq",
  "stem": "An equation of the line in the $xy$-plane that contains the points $(0,-5)$ and $(-6,0)$ is $Ax+By=4$, where $A$ and $B$ are constants. What is the value of $B$?",
  "choices": [
   "$-\\frac{3}{2}$",
   "$-\\frac{5}{4}$",
   "$-\\frac{4}{5}$",
   "$-\\frac{2}{3}$"
  ],
  "answer": "C",
  "explanation": "At $(0,-5)$: $-5B=4$, so $B=-\\frac45$."
 },
 {
  "id": "dec-al-p1-math-m1-21",
  "source": "December · Albert Paper 1",
  "sourceNumber": 21,
  "domain": "Geometry and Trigonometry",
  "skill": "Circles",
  "difficulty": "Medium",
  "type": "mcq",
  "stem": "A circle in the $xy$-plane intersects the line $y=x$ at exactly one point. Which equation, where $w$ is a positive constant, could define this circle?",
  "choices": [
   "$(x-22)^2+(y-22)^2=w$",
   "$(x+22)^2+(y+22)^2=w$",
   "$x^2+(y-22)^2=w$",
   "$x^2+y^2=w$"
  ],
  "answer": "C",
  "explanation": "The other circles are centered on $y=x$, so they meet it twice. A circle centered at $(0,22)$ is tangent to $y=x$ when $w=242$."
 },
 {
  "id": "dec-al-p1-math-m1-22",
  "source": "December · Albert Paper 1",
  "sourceNumber": 22,
  "domain": "Advanced Math",
  "skill": "Nonlinear equations in one variable and systems of equations in two variables",
  "difficulty": "Medium",
  "type": "spr",
  "stem": "$$\\frac{1}{4}(a-x)=-\\frac{1}{4}(a-x)(9x+7)$$\n\nIn the given equation, $a$ is a positive constant. What is the negative solution to the equation?",
  "gridAnswers": [
   "-.8888",
   "-.8889",
   "-8/9"
  ],
  "explanation": "$\\frac14(a-x)(1+9x+7)=0$, so $x=a$ or $x=-\\frac89$."
 }
];

export const alP1MathM2Easy: Question[] = [
 {
  "id": "dec-al-p1-math-m2e-1",
  "source": "December · Albert Paper 1",
  "sourceNumber": 1,
  "domain": "Algebra",
  "skill": "Systems of two linear equations in two variables",
  "difficulty": "Easy",
  "type": "mcq",
  "stem": "![Two lines in the xy-plane intersecting at (-4, -2)](/figures/december/albert-p1-math-m2e-1-g.png){w=359}\n\nThe graph of a system of linear equations is shown. What is the solution $(x,y)$ to the system?",
  "choices": [
   "$(0,-6)$",
   "$(0,-2)$",
   "$(-4,-2)$",
   "$(-4,0)$"
  ],
  "answer": "C",
  "explanation": "The lines intersect at $(-4,-2)$."
 },
 {
  "id": "dec-al-p1-math-m2e-2",
  "source": "December · Albert Paper 1",
  "sourceNumber": 2,
  "domain": "Advanced Math",
  "skill": "Nonlinear functions",
  "difficulty": "Easy",
  "type": "mcq",
  "stem": "![Upward parabola with vertex at (0, 5)](/figures/december/albert-p1-math-m2e-2-g.png){w=341}\n\nThe graph of the quadratic function $f$ is shown, where $y=f(x)$. Which of the following is true?",
  "choices": [
   "$f(0)=0$",
   "$f(0)=5$",
   "$f(2)=0$",
   "$f(2)=5$"
  ],
  "answer": "B",
  "explanation": "The $y$-intercept is $(0,5)$."
 },
 {
  "id": "dec-al-p1-math-m2e-3",
  "source": "December · Albert Paper 1",
  "sourceNumber": 3,
  "domain": "Problem-Solving and Data Analysis",
  "skill": "Ratios, rates, proportional relationships, and units",
  "difficulty": "Easy",
  "type": "spr",
  "stem": "A customer spent $\\$16$ to purchase apples at $\\$2$ per pound. How many pounds of apples did the customer purchase?",
  "gridAnswers": [
   "8"
  ],
  "explanation": "$16\\div2=8$."
 },
 {
  "id": "dec-al-p1-math-m2e-4",
  "source": "December · Albert Paper 1",
  "sourceNumber": 4,
  "domain": "Algebra",
  "skill": "Linear equations in one variable",
  "difficulty": "Easy",
  "type": "mcq",
  "stem": "What value of $p$ is the solution to the equation $2p+14=28$?",
  "choices": [
   "7",
   "12",
   "21",
   "28"
  ],
  "answer": "A",
  "explanation": "$2p=14$, so $p=7$."
 },
 {
  "id": "dec-al-p1-math-m2e-5",
  "source": "December · Albert Paper 1",
  "sourceNumber": 5,
  "domain": "Geometry and Trigonometry",
  "skill": "Area and volume",
  "difficulty": "Easy",
  "type": "mcq",
  "stem": "What is the area, in square inches, of a rectangle with a length of 3 inches and a width of 4 inches?",
  "choices": [
   "7",
   "10",
   "12",
   "24"
  ],
  "answer": "C",
  "explanation": "$3\\times4=12$."
 },
 {
  "id": "dec-al-p1-math-m2e-6",
  "source": "December · Albert Paper 1",
  "sourceNumber": 6,
  "domain": "Problem-Solving and Data Analysis",
  "skill": "Percentages",
  "difficulty": "Easy",
  "type": "mcq",
  "stem": "During peak rainfall season, a scientist collected 510 samples of soil for a study on plant growth. 51 of these samples had a neutral pH. What percentage of the collected samples had a neutral pH?",
  "choices": [
   "$510\\%$",
   "$100\\%$",
   "$51\\%$",
   "$10\\%$"
  ],
  "answer": "D",
  "explanation": "$\\frac{51}{510}=0.10$."
 },
 {
  "id": "dec-al-p1-math-m2e-7",
  "source": "December · Albert Paper 1",
  "sourceNumber": 7,
  "domain": "Algebra",
  "skill": "Linear functions",
  "difficulty": "Easy",
  "type": "spr",
  "stem": "![Line graph of chirps per minute versus temperature from 42°F (8 chirps) to 56°F (64 chirps), rising 4 chirps per degree](/figures/december/albert-p1-math-m2e-7-g.png){w=460}\n\nThe graph of the function $C$ shows the estimated number of chirps a field cricket makes per minute as a function of the temperature $x$, in degrees Fahrenheit ($^\\circ$F), where $y=C(x)$. According to the graph, what is the estimated number of chirps, to the nearest whole number, a field cricket makes per minute when the temperature is $44^\\circ$F?",
  "gridAnswers": [
   "16"
  ],
  "explanation": "The graph passes through $(44,16)$."
 },
 {
  "id": "dec-al-p1-math-m2e-8",
  "source": "December · Albert Paper 1",
  "sourceNumber": 8,
  "domain": "Geometry and Trigonometry",
  "skill": "Lines, angles, and triangles",
  "difficulty": "Easy",
  "type": "mcq",
  "stem": "![Parallel vertical lines s and t cut by transversal v, with angles labeled 123° and n°](/figures/december/albert-p1-math-m2e-8-g.png){w=305}\n\nIn the figure, line $s$ is parallel to line $t$, and line $v$ intersects both lines. What is the value of $n$?",
  "choices": [
   "33",
   "123",
   "246",
   "303"
  ],
  "answer": "B",
  "explanation": "The angles are corresponding angles formed by parallel lines, so $n=123$."
 },
 {
  "id": "dec-al-p1-math-m2e-9",
  "source": "December · Albert Paper 1",
  "sourceNumber": 9,
  "domain": "Problem-Solving and Data Analysis",
  "skill": "One-variable data: Distributions and measures of center and spread",
  "difficulty": "Easy",
  "type": "mcq",
  "stem": "![Histogram with frequencies 5, 3, 4, 3, 5 for intervals 0–50, 50–100, 100–150, 150–200, 200–250 feet](/figures/december/albert-p1-math-m2e-9-g.png){w=310}\n\nThe histogram shows the distribution of 20 lengths, in feet, in a data set. The first bar represents the lengths that are less than 50 feet, the second bar represents the lengths that are at least 50 feet but less than 100 feet, and so on. Which of the following could be the maximum length, in feet, in this data set?",
  "choices": [
   "84",
   "134",
   "184",
   "234"
  ],
  "answer": "D",
  "explanation": "The last bar has data from 200 to 250 feet, so the maximum is between 200 and 250."
 },
 {
  "id": "dec-al-p1-math-m2e-10",
  "source": "December · Albert Paper 1",
  "sourceNumber": 10,
  "domain": "Advanced Math",
  "skill": "Equivalent expressions",
  "difficulty": "Easy",
  "type": "mcq",
  "stem": "Which expression is equivalent to $36x^2-\\frac{1}{81}$?",
  "choices": [
   "$\\left(6x+\\frac19\\right)\\left(6x+\\frac19\\right)$",
   "$\\left(6x-\\frac19\\right)\\left(6x+\\frac19\\right)$",
   "$\\left(9x+\\frac16\\right)\\left(9x+\\frac16\\right)$",
   "$\\left(9x-\\frac16\\right)\\left(9x+\\frac16\\right)$"
  ],
  "answer": "B",
  "explanation": "Difference of squares: $(6x)^2-\\left(\\frac19\\right)^2$."
 },
 {
  "id": "dec-al-p1-math-m2e-11",
  "source": "December · Albert Paper 1",
  "sourceNumber": 11,
  "domain": "Geometry and Trigonometry",
  "skill": "Right triangles and trigonometry",
  "difficulty": "Easy",
  "type": "mcq",
  "stem": "In triangle $RST$, $RS=ST$ and the length of $\\overline{RT}$ is 76 units. If $\\tan T=\\frac{9}{38}$, what is the area, in square units, of triangle $RST$?",
  "choices": [
   "722",
   "684",
   "342",
   "171"
  ],
  "answer": "C",
  "explanation": "The altitude from $S$ bisects $\\overline{RT}$; its height is $38\\cdot\\frac{9}{38}=9$, so the area is $\\frac12(76)(9)=342$."
 },
 {
  "id": "dec-al-p1-math-m2e-12",
  "source": "December · Albert Paper 1",
  "sourceNumber": 12,
  "domain": "Algebra",
  "skill": "Systems of two linear equations in two variables",
  "difficulty": "Easy",
  "type": "mcq",
  "stem": "$$3x+7y=1$$\n$$2x+5y=1$$\n\nWhat is the solution $(x,y)$ to the given system of equations?",
  "choices": [
   "$(-9,4)$",
   "$(-2,1)$",
   "$(5,-2)$",
   "$(12,-5)$"
  ],
  "answer": "B",
  "explanation": "Multiply the first by 2 and the second by 3 and subtract: $-y=-1$, so $y=1$ and $x=-2$."
 },
 {
  "id": "dec-al-p1-math-m2e-13",
  "source": "December · Albert Paper 1",
  "sourceNumber": 13,
  "domain": "Algebra",
  "skill": "Linear functions",
  "difficulty": "Easy",
  "type": "mcq",
  "stem": "For the linear function $f$, $f(3)=19$ and $f(9)=1$. Which equation defines $f$?",
  "choices": [
   "$f(x)=-\\frac13x+20$",
   "$f(x)=\\frac13x-2$",
   "$f(x)=-3x+22$",
   "$f(x)=-3x+28$"
  ],
  "answer": "D",
  "explanation": "Slope $\\frac{1-19}{9-3}=-3$; $19=-3(3)+b$ gives $b=28$."
 },
 {
  "id": "dec-al-p1-math-m2e-14",
  "source": "December · Albert Paper 1",
  "sourceNumber": 14,
  "domain": "Problem-Solving and Data Analysis",
  "skill": "Probability and conditional probability",
  "difficulty": "Easy",
  "type": "spr",
  "stem": "There are 20 marbles in a bag: 6 pink marbles, 5 yellow marbles, and 9 teal marbles. If one of these marbles is selected at random, what is the probability of selecting a pink marble? (Express your answer as a decimal or fraction, not as a percent.)",
  "gridAnswers": [
   ".3",
   "3/10"
  ],
  "explanation": "$\\frac{6}{20}=\\frac{3}{10}$."
 },
 {
  "id": "dec-al-p1-math-m2e-15",
  "source": "December · Albert Paper 1",
  "sourceNumber": 15,
  "domain": "Algebra",
  "skill": "Linear functions",
  "difficulty": "Easy",
  "type": "mcq",
  "stem": "In the $xy$-plane, the graph of $y=f(x)$ is a line that passes through $(0,21)$ and has a slope of 5. Which equation defines $f$?",
  "choices": [
   "$f(x)=21x$",
   "$f(x)=21x+5$",
   "$f(x)=5x$",
   "$f(x)=5x+21$"
  ],
  "answer": "D",
  "explanation": "Slope 5 and $y$-intercept 21."
 },
 {
  "id": "dec-al-p1-math-m2e-16",
  "source": "December · Albert Paper 1",
  "sourceNumber": 16,
  "domain": "Algebra",
  "skill": "Linear functions",
  "difficulty": "Easy",
  "type": "mcq",
  "stem": "Scientists collected fallen acorns that each housed a colony of the ant species *P. ohioensis* and analyzed each colony's structure. For any of these colonies, if the colony has $x$ worker ants, the equation $y=0.67x+2.6$, where $20\\le x\\le110$, gives the predicted number of larvae, $y$, in the colony. If one of these colonies has 44 worker ants, which of the following is closest to the predicted number of larvae in the colony?",
  "choices": [
   "144",
   "62",
   "47",
   "32"
  ],
  "answer": "D",
  "explanation": "$0.67(44)+2.6=32.08$."
 },
 {
  "id": "dec-al-p1-math-m2e-17",
  "source": "December · Albert Paper 1",
  "sourceNumber": 17,
  "domain": "Advanced Math",
  "skill": "Nonlinear functions",
  "difficulty": "Easy",
  "type": "mcq",
  "stem": "$$y=2^{(x-1)}-3$$\n\nFor which of the following tables are all the values of $x$ and their corresponding values of $y$ solutions to the given equation?",
  "choices": [
   "| $x$ | $y$ |\n|---|---|\n| $0$ | $-\\frac52$ |\n| $1$ | $-2$ |\n| $2$ | $-1$ |",
   "| $x$ | $y$ |\n|---|---|\n| $0$ | $5$ |\n| $1$ | $7$ |\n| $2$ | $11$ |",
   "| $x$ | $y$ |\n|---|---|\n| $0$ | $-1$ |\n| $1$ | $1$ |\n| $2$ | $5$ |",
   "| $x$ | $y$ |\n|---|---|\n| $0$ | $\\frac72$ |\n| $1$ | $4$ |\n| $2$ | $5$ |"
  ],
  "answer": "A",
  "explanation": "$x=0$: $\\frac12-3=-\\frac52$; $x=1$: $1-3=-2$; $x=2$: $2-3=-1$."
 },
 {
  "id": "dec-al-p1-math-m2e-18",
  "source": "December · Albert Paper 1",
  "sourceNumber": 18,
  "domain": "Advanced Math",
  "skill": "Nonlinear functions",
  "difficulty": "Easy",
  "type": "mcq",
  "stem": "A toy car is rolled along an elevated track. A quadratic equation models the car's height above the ground $y$, in inches, $x$ seconds after it started rolling. The model shows that after 1 second the car was at a height of 11 inches and after 5 seconds the car was at its minimum height of 3 inches. Which of the following could be the graph of this model?",
  "choices": [
   "![Graph A](/figures/december/albert-p1-math-m2e-18-a.png){w=270}",
   "![Graph B](/figures/december/albert-p1-math-m2e-18-b.png){w=270}",
   "![Graph C](/figures/december/albert-p1-math-m2e-18-c.png){w=260}",
   "![Graph D](/figures/december/albert-p1-math-m2e-18-d.png){w=260}"
  ],
  "answer": "C",
  "explanation": "The graph must pass through $(1,11)$ and have its vertex at $(5,3)$."
 },
 {
  "id": "dec-al-p1-math-m2e-19",
  "source": "December · Albert Paper 1",
  "sourceNumber": 19,
  "domain": "Geometry and Trigonometry",
  "skill": "Right triangles and trigonometry",
  "difficulty": "Easy",
  "type": "mcq",
  "stem": "![Right triangle with legs 4 and 25; angle x° is at the vertex opposite the side of length 25](/figures/december/albert-p1-math-m2e-19-g.png){w=287}\n\nIn the triangle shown, what is the value of $\\tan x^\\circ$?",
  "choices": [
   "$\\frac{1}{25}$",
   "$\\frac{21}{25}$",
   "$\\frac{25}{4}$",
   "$\\frac{29}{4}$"
  ],
  "answer": "C",
  "explanation": "$\\tan x^\\circ=\\frac{\\text{opposite}}{\\text{adjacent}}=\\frac{25}{4}$."
 },
 {
  "id": "dec-al-p1-math-m2e-20",
  "source": "December · Albert Paper 1",
  "sourceNumber": 20,
  "domain": "Advanced Math",
  "skill": "Nonlinear functions",
  "difficulty": "Easy",
  "type": "mcq",
  "stem": "$$f(x)=5{,}000(0.90)^x$$\n\nA conservation scientist implemented a program to reduce a certain invasive insect population in an area. The given function estimates this insect species' population $x$ years after 2008, where $x\\le8$. Which of the following is the best interpretation of $5{,}000$ in this context?",
  "choices": [
   "The estimated initial insect population for this species and area in 2008",
   "The estimated insect population for this species and area 8 years after 2008",
   "The estimated percent decrease in the insect population for this species and area each year after 2008",
   "The estimated percent decrease in the insect population for this species and area every 8 years after 2008"
  ],
  "answer": "A",
  "explanation": "$f(0)=5{,}000$."
 },
 {
  "id": "dec-al-p1-math-m2e-21",
  "source": "December · Albert Paper 1",
  "sourceNumber": 21,
  "domain": "Advanced Math",
  "skill": "Nonlinear equations in one variable and systems of equations in two variables",
  "difficulty": "Easy",
  "type": "spr",
  "stem": "$$\\sqrt{x^2+79x-72}=\\sqrt{x+7}$$\n\nWhat is the solution to the given equation?",
  "gridAnswers": [
   "1"
  ],
  "explanation": "$x^2+78x-79=0$, so $x=1$ or $x=-79$; $x=-79$ makes $x+7<0$."
 },
 {
  "id": "dec-al-p1-math-m2e-22",
  "source": "December · Albert Paper 1",
  "sourceNumber": 22,
  "domain": "Advanced Math",
  "skill": "Nonlinear equations in one variable and systems of equations in two variables",
  "difficulty": "Easy",
  "type": "mcq",
  "stem": "The function $r$ is defined by $r(t)=-3t^4+8t^2-11$. For what positive value of $t$ does $r(t)=-62$?",
  "choices": [
   "$\\sqrt{\\frac{17}{3}}$",
   "$\\frac{\\sqrt{17}}{3}$",
   "$\\frac{17}{3}$",
   "$\\frac{289}{9}$"
  ],
  "answer": "A",
  "explanation": "$3t^4-8t^2-51=0$ gives $(3t^2-17)(t^2+3)=0$, so $t^2=\\frac{17}{3}$."
 }
];

export const alP1MathM2Hard: Question[] = [
 {
  "id": "dec-al-p1-math-m2h-1",
  "source": "December · Albert Paper 1",
  "sourceNumber": 1,
  "domain": "Algebra",
  "skill": "Linear inequalities in one or two variables",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "![Region to the right of a dashed vertical line between x = −5 and x = −4 is shaded](/figures/december/albert-p1-math-m2h-1-g.png){w=348}\n\nThe shaded region shown represents all the solutions to which inequality?",
  "choices": [
   "$y>-4.2$",
   "$y<-4.2$",
   "$x>-4.2$",
   "$x<-4.2$"
  ],
  "answer": "C",
  "explanation": "The boundary is a dashed vertical line and the region to its right is shaded."
 },
 {
  "id": "dec-al-p1-math-m2h-2",
  "source": "December · Albert Paper 1",
  "sourceNumber": 2,
  "domain": "Algebra",
  "skill": "Linear equations in one variable",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "$$-72x=-72x$$\n\nHow many solutions does the given equation have?",
  "choices": [
   "Exactly one",
   "Exactly two",
   "Infinitely many",
   "Zero"
  ],
  "answer": "C",
  "explanation": "The equation is true for every $x$."
 },
 {
  "id": "dec-al-p1-math-m2h-3",
  "source": "December · Albert Paper 1",
  "sourceNumber": 3,
  "domain": "Algebra",
  "skill": "Linear equations in two variables",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "$$\\frac{3}{7}x+\\frac{3}{5}y=4$$\n\nWhich table gives three values of $x$ and their corresponding values of $y$ for the given equation?",
  "choices": [
   "| $x$ | $y$ |\n|---|---|\n| $1$ | $\\frac{125}{21}$ |\n| $2$ | $\\frac{110}{21}$ |\n| $4$ | $\\frac{80}{21}$ |",
   "| $x$ | $y$ |\n|---|---|\n| $1$ | $\\frac{160}{21}$ |\n| $2$ | $\\frac{145}{21}$ |\n| $4$ | $\\frac{115}{21}$ |",
   "| $x$ | $y$ |\n|---|---|\n| $1$ | $\\frac{67}{7}$ |\n| $2$ | $\\frac{64}{7}$ |\n| $4$ | $\\frac{58}{7}$ |",
   "| $x$ | $y$ |\n|---|---|\n| $1$ | $\\frac{104}{35}$ |\n| $2$ | $\\frac{89}{35}$ |\n| $4$ | $\\frac{59}{35}$ |"
  ],
  "answer": "A",
  "explanation": "$y=\\frac{20}{3}-\\frac{5}{7}x$: $x=1$ gives $\\frac{125}{21}$, $x=2$ gives $\\frac{110}{21}$, $x=4$ gives $\\frac{80}{21}$."
 },
 {
  "id": "dec-al-p1-math-m2h-4",
  "source": "December · Albert Paper 1",
  "sourceNumber": 4,
  "domain": "Geometry and Trigonometry",
  "skill": "Area and volume",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "Rectangle X has a length of 40 millimeters (mm) and a width of 10.5 mm. Right triangle Y has a base of 20 mm. The area of rectangle X is 3 times the area of right triangle Y. What is the height, in mm, of right triangle Y?",
  "choices": [
   "7",
   "14",
   "21",
   "42"
  ],
  "answer": "B",
  "explanation": "$40(10.5)=420=3\\cdot\\frac12(20)h=30h$, so $h=14$."
 },
 {
  "id": "dec-al-p1-math-m2h-5",
  "source": "December · Albert Paper 1",
  "sourceNumber": 5,
  "domain": "Geometry and Trigonometry",
  "skill": "Right triangles and trigonometry",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "In triangle $RST$, $RS=ST$ and the length of $\\overline{RT}$ is 76 units. If $\\tan T=\\frac{9}{38}$, what is the area, in square units, of triangle $RST$?",
  "choices": [
   "722",
   "684",
   "342",
   "171"
  ],
  "answer": "C",
  "explanation": "The altitude from $S$ bisects $\\overline{RT}$; its height is $38\\cdot\\frac{9}{38}=9$, so the area is $\\frac12(76)(9)=342$."
 },
 {
  "id": "dec-al-p1-math-m2h-6",
  "source": "December · Albert Paper 1",
  "sourceNumber": 6,
  "domain": "Algebra",
  "skill": "Systems of two linear equations in two variables",
  "difficulty": "Hard",
  "type": "spr",
  "stem": "$$4x+\\frac{5}{2}y=17$$\n$$8x+\\frac{9}{2}y=33$$\n\nThe solution to the given system of equations is $(x,y)$. What is the value of $16x+\\frac{19}{2}y$?",
  "gridAnswers": [
   "67"
  ],
  "explanation": "Twice the first equation plus the second gives $16x+\\frac{19}{2}y=34+33=67$."
 },
 {
  "id": "dec-al-p1-math-m2h-7",
  "source": "December · Albert Paper 1",
  "sourceNumber": 7,
  "domain": "Algebra",
  "skill": "Linear functions",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "At an amusement park, visitors wait in line for a certain ride. People in this line get on the ride at a rate of 10 people per minute. At the end of a certain day, 209 people are in line for the ride when the line closes. If these 209 people will get on the ride and no additional people are allowed to get in line, which function $p$ models the number of people who remain in line $t$ minutes after it closes?",
  "choices": [
   "$p(t)=-10t+209$",
   "$p(t)=10t+209$",
   "$p(t)=10t-209$",
   "$p(t)=219t$"
  ],
  "answer": "A",
  "explanation": "The line starts at 209 and decreases by 10 each minute."
 },
 {
  "id": "dec-al-p1-math-m2h-8",
  "source": "December · Albert Paper 1",
  "sourceNumber": 8,
  "domain": "Algebra",
  "skill": "Systems of two linear equations in two variables",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "Which system of equations has no solution?",
  "choices": [
   "$\\begin{aligned}7x+6y=42\\\\ y=-\\frac{7}{6}x+6\\end{aligned}$",
   "$\\begin{aligned}7x+6y=42\\\\ y=\\frac{7}{6}x+6\\end{aligned}$",
   "$\\begin{aligned}6x+7y=42\\\\ y=-\\frac{7}{6}x+6\\end{aligned}$",
   "$\\begin{aligned}6x+7y=42\\\\ y=\\frac{7}{6}x+6\\end{aligned}$"
  ],
  "answer": "A",
  "explanation": "$7x+6y=42$ is $y=-\\frac76x+7$, which is parallel to $y=-\\frac76x+6$."
 },
 {
  "id": "dec-al-p1-math-m2h-9",
  "source": "December · Albert Paper 1",
  "sourceNumber": 9,
  "domain": "Geometry and Trigonometry",
  "skill": "Lines, angles, and triangles",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "Quadrilaterals $PQRS$ and $WXYZ$ are similar, where $P$, $Q$, and $R$ correspond to $W$, $X$, and $Y$, respectively. The measure of $\\angle S$ is $140^\\circ$, $PS=40$, and $WZ=8$. What is the measure of $\\angle Z$?",
  "choices": [
   "$5^\\circ$",
   "$28^\\circ$",
   "$40^\\circ$",
   "$140^\\circ$"
  ],
  "answer": "D",
  "explanation": "Corresponding angles of similar figures are congruent: $\\angle Z\\cong\\angle S$."
 },
 {
  "id": "dec-al-p1-math-m2h-10",
  "source": "December · Albert Paper 1",
  "sourceNumber": 10,
  "domain": "Advanced Math",
  "skill": "Nonlinear functions",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "The function $f$ is defined by $f(x)=2(a^x)-b$, where $a$ and $b$ are positive constants. In the $xy$-plane, the graph of $y=f(x)$ has a $y$-intercept at $(0,-22)$. What is the value of $b$?",
  "choices": [
   "20",
   "22",
   "23",
   "24"
  ],
  "answer": "D",
  "explanation": "$f(0)=2-b=-22$, so $b=24$."
 },
 {
  "id": "dec-al-p1-math-m2h-11",
  "source": "December · Albert Paper 1",
  "sourceNumber": 11,
  "domain": "Advanced Math",
  "skill": "Nonlinear equations in one variable and systems of equations in two variables",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "$$\\sqrt{(x+6)^2}=x+6$$\n\nWhat is the least value of $x$ that is a solution to the given equation?",
  "choices": [
   "$-7$",
   "$-6$",
   "$0$",
   "$6$"
  ],
  "answer": "B",
  "explanation": "$|x+6|=x+6$ exactly when $x\\ge-6$."
 },
 {
  "id": "dec-al-p1-math-m2h-12",
  "source": "December · Albert Paper 1",
  "sourceNumber": 12,
  "domain": "Algebra",
  "skill": "Linear functions",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "For the linear function $f$, $f(3)=19$ and $f(9)=1$. Which equation defines $f$?",
  "choices": [
   "$f(x)=-\\frac13x+20$",
   "$f(x)=\\frac13x-2$",
   "$f(x)=-3x+22$",
   "$f(x)=-3x+28$"
  ],
  "answer": "D",
  "explanation": "Slope $\\frac{1-19}{9-3}=-3$; $19=-3(3)+b$ gives $b=28$."
 },
 {
  "id": "dec-al-p1-math-m2h-13",
  "source": "December · Albert Paper 1",
  "sourceNumber": 13,
  "domain": "Problem-Solving and Data Analysis",
  "skill": "Percentages",
  "difficulty": "Hard",
  "type": "spr",
  "stem": "A researcher surveyed undergraduate students, graduate students, and postdoctoral students. The number of undergraduate students surveyed was $7{,}150\\%$ of the number of postdoctoral students surveyed and the number of graduate students surveyed was $28\\%$ of the number of undergraduate students surveyed. If there were 4,004 graduate students surveyed, what was the sum of the number of undergraduate students and postdoctoral students surveyed?",
  "gridAnswers": [
   "14500"
  ],
  "explanation": "Undergraduates: $4{,}004\\div0.28=14{,}300$. Postdoctoral: $14{,}300\\div71.5=200$. Sum: $14{,}500$."
 },
 {
  "id": "dec-al-p1-math-m2h-14",
  "source": "December · Albert Paper 1",
  "sourceNumber": 14,
  "domain": "Advanced Math",
  "skill": "Nonlinear functions",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "The number of bacteria in a growth medium is expected to increase by $160\\%$ every 3 hours during a period of observation. The number of bacteria in the growth medium was estimated to be 7,000 when the period of observation began. Which function $P$ gives the expected number of bacteria in this growth medium $t$ hours after the period of observation began?",
  "choices": [
   "$P(t)=7{,}000(1.60)^{\\frac{t}{3}}$",
   "$P(t)=7{,}000(1.60)^{3t}$",
   "$P(t)=7{,}000(2.60)^{\\frac{t}{3}}$",
   "$P(t)=7{,}000(2.60)^{3t}$"
  ],
  "answer": "C",
  "explanation": "A $160\\%$ increase multiplies by 2.60, once every 3 hours."
 },
 {
  "id": "dec-al-p1-math-m2h-15",
  "source": "December · Albert Paper 1",
  "sourceNumber": 15,
  "domain": "Geometry and Trigonometry",
  "skill": "Right triangles and trigonometry",
  "difficulty": "Hard",
  "type": "spr",
  "stem": "Triangle $ABC$ is similar to triangle $DEF$, where angle $A$ corresponds to angle $D$ and angles $C$ and $F$ are right angles. The length of $\\overline{AB}$ is 2.8 times the length of $\\overline{DE}$. If $\\tan A=\\frac{20}{21}$, what is the value of $\\sin D$?",
  "gridAnswers": [
   "20/29",
   ".6896",
   ".6897"
  ],
  "explanation": "Legs 20 and 21 give hypotenuse 29, so $\\sin D=\\sin A=\\frac{20}{29}$."
 },
 {
  "id": "dec-al-p1-math-m2h-16",
  "source": "December · Albert Paper 1",
  "sourceNumber": 16,
  "domain": "Problem-Solving and Data Analysis",
  "skill": "Two-variable data: Models and scatterplots",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "![Scatterplot of 7 points with an increasing line of best fit from about (0, 2.5) to (14, 15)](/figures/december/albert-p1-math-m2h-16-g.png){w=357}\n\nThe scatterplot shows the relationship between two variables, $x$ and $y$, for the 7 data points in data set W. A line of best fit for data set W is also shown. This line can be represented by an equation in the form $y=s+tx$, where $s$ and $t$ are constants. Data set V consists of all the data points in data set W as well as the point $(14,8)$. A line of best fit for data set V can be represented by the equation $y=r+px$, where $r$ and $p$ are constants. Assuming the lines of best fit are calculated the same way, which of the following statements must be true?\n\nI. $t>p$\nII. $s>r$",
  "choices": [
   "I only",
   "II only",
   "I and II",
   "Neither I nor II"
  ],
  "answer": "A",
  "explanation": "$(14,8)$ lies far below the line at the right end, so the new line is less steep ($p<t$) and its $y$-intercept rises ($r>s$)."
 },
 {
  "id": "dec-al-p1-math-m2h-17",
  "source": "December · Albert Paper 1",
  "sourceNumber": 17,
  "domain": "Advanced Math",
  "skill": "Equivalent expressions",
  "difficulty": "Hard",
  "type": "spr",
  "stem": "If the expression $\\sqrt[4]{p^t}\\cdot\\sqrt{p^7}$ is equivalent to $\\sqrt[4]{p^9}$ for all positive values of $p$, what is the value of $t$?",
  "gridAnswers": [
   "-5"
  ],
  "explanation": "$\\frac{t}{4}+\\frac{7}{2}=\\frac{9}{4}$, so $t=-5$."
 },
 {
  "id": "dec-al-p1-math-m2h-18",
  "source": "December · Albert Paper 1",
  "sourceNumber": 18,
  "domain": "Geometry and Trigonometry",
  "skill": "Right triangles and trigonometry",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "For angle $A$, the value of $\\tan A=\\frac{\\sqrt3}{3}$. Which of the following could be the measure of angle $A$, in radians?\n\nI. $\\frac{25\\pi}{6}$\nII. $\\frac{65\\pi}{6}$\nIII. $-\\frac{41\\pi}{6}$",
  "choices": [
   "I only",
   "I and II only",
   "I and III only",
   "I, II, and III"
  ],
  "answer": "C",
  "explanation": "$\\tan A=\\frac{\\sqrt3}{3}$ when $A=\\frac{\\pi}{6}+k\\pi$. $\\frac{25\\pi}{6}=4\\pi+\\frac{\\pi}{6}$ and $-\\frac{41\\pi}{6}=-7\\pi+\\frac{\\pi}{6}$ work; $\\frac{65\\pi}{6}=10\\pi+\\frac{5\\pi}{6}$ does not."
 },
 {
  "id": "dec-al-p1-math-m2h-19",
  "source": "December · Albert Paper 1",
  "sourceNumber": 19,
  "domain": "Problem-Solving and Data Analysis",
  "skill": "Inference from sample statistics and margin of error",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "Four different research groups each surveyed a random sample of students from a certain high school to estimate the percentage of students at the school who speak a second language. The table shows the resulting estimates and their associated margins of error.\n\n| Group | Percentage of students who speak a second language | Margin of error |\n|---|---|---|\n| 1 | $42\\%$ | $13\\%$ |\n| 2 | $44\\%$ | $11\\%$ |\n| 3 | $44\\%$ | $8\\%$ |\n| 4 | $46\\%$ | $15\\%$ |\n\nAssuming the margins of error were calculated in the same way, which group had the largest sample size?",
  "choices": [
   "Group 4",
   "Group 3",
   "Group 2",
   "Group 1"
  ],
  "answer": "B",
  "explanation": "The smallest margin of error comes from the largest sample: Group 3."
 },
 {
  "id": "dec-al-p1-math-m2h-20",
  "source": "December · Albert Paper 1",
  "sourceNumber": 20,
  "domain": "Advanced Math",
  "skill": "Equivalent expressions",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "$$\\frac{1}{R}=\\frac{1}{p}+\\frac{1}{q}+\\frac{1}{s}+\\frac{1}{24}$$\n\nA parallel electric circuit contains four resistors with resistances of $p$ ohms, $q$ ohms, $s$ ohms, and 24 ohms. The given equation relates the resistance $R$, in ohms, of the circuit, to the resistances of the four individual resistors it contains. Which equation correctly expresses $R$ in terms of $p$, $q$, and $s$?",
  "choices": [
   "$R=\\frac{24pqs}{p+q+s+24}$",
   "$R=\\frac{24pqs}{24qs+24ps+24pq+pqs}$",
   "$R=\\frac{24qs+24ps+24pq+pqs}{24pqs}$",
   "$R=p+q+s+24$"
  ],
  "answer": "B",
  "explanation": "With common denominator $24pqs$: $\\frac1R=\\frac{24qs+24ps+24pq+pqs}{24pqs}$; take the reciprocal."
 },
 {
  "id": "dec-al-p1-math-m2h-21",
  "source": "December · Albert Paper 1",
  "sourceNumber": 21,
  "domain": "Advanced Math",
  "skill": "Nonlinear functions",
  "difficulty": "Hard",
  "type": "spr",
  "stem": "A quadratic function gives the estimated length of daylight $d(t)$, in hours, in a certain city $t$ months after March 1, where $0\\le t\\le7$. According to the function, the estimated length of daylight is 12.64 hours 6 months after March 1 and the maximum estimated length of daylight is 13.89 hours 3.5 months after March 1. Based on this function, what is the estimated length of daylight, in hours, on March 1?",
  "gridAnswers": [
   "11.44",
   "286/25"
  ],
  "explanation": "$d(t)=a(t-3.5)^2+13.89$; $a(2.5)^2=-1.25$ gives $a=-0.2$. $d(0)=13.89-0.2(12.25)=11.44$."
 },
 {
  "id": "dec-al-p1-math-m2h-22",
  "source": "December · Albert Paper 1",
  "sourceNumber": 22,
  "domain": "Advanced Math",
  "skill": "Nonlinear functions",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "In the $xy$-plane, a parabola has vertex $(10,-8)$ and intersects the $x$-axis at two points. If the equation of the parabola is written in the form $y=ax^2+bx+c$, where $a$, $b$, and $c$ are constants, which of the following could be the value of $a+b+c$?",
  "choices": [
   "$-18$",
   "$-12$",
   "$-8$",
   "$-7$"
  ],
  "answer": "D",
  "explanation": "The parabola opens upward with minimum $-8$, so $a+b+c=y(1)>-8$. Only $-7$ works."
 }
];

