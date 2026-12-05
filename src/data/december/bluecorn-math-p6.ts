import type { Question } from "@/lib/types";

/** December · Bluecorn Paper 6, Math Module 2 (hard). Transcribed from the PDF; every answer was checked by solving. */

export const bcP6MathM2Hard: Question[] = [
 {
  "id": "dec-bc-p6-math-m2h-1",
  "source": "December · Bluecorn Paper 6",
  "sourceNumber": 1,
  "domain": "Algebra",
  "skill": "Linear equations in one variable",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "A point is plotted on the $x$-axis of the $xy$-plane at $(30,0)$. The point is then moved $6$ units to the right a certain number of times until it is at $(60,0)$. How many times is the point moved to the right?",
  "choices": [
   "$5$",
   "$10$",
   "$30$",
   "$60$"
  ],
  "answer": "A",
  "explanation": "$\\frac{60-30}6=5$."
 },
 {
  "id": "dec-bc-p6-math-m2h-2",
  "source": "December · Bluecorn Paper 6",
  "sourceNumber": 2,
  "domain": "Geometry and Trigonometry",
  "skill": "Lines, angles, and triangles",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "![Parallel lines q and s cut by lines r and p, which cross above q; angle z at the crossing, angle x at line q, angle y at line s](/figures/december/bluecorn-p6-math-m2h-2-fig.png){w=333}\n\nIn the figure, lines $q$ and $s$ are parallel, and lines $r$ and $p$ intersect at a point. If $y=64$ and $z=51$, what is the value of $x$?",
  "choices": [
   "$51$",
   "$65$",
   "$115$",
   "$129$"
  ],
  "answer": "B",
  "explanation": "$x=180-64-51=65$."
 },
 {
  "id": "dec-bc-p6-math-m2h-3",
  "source": "December · Bluecorn Paper 6",
  "sourceNumber": 3,
  "domain": "Algebra",
  "skill": "Linear equations in two variables",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "A truck entered a highway at mile marker $46$ and drove at an approximately constant speed for several hours. The equation $y-46=px$ relates the truck's approximate mile marker location $y$, approximate speed $p$, in miles per hour, and time $x$, in hours, on the highway. Which equation correctly expresses the truck's approximate mile marker location in terms of its approximate speed and time on the highway?",
  "choices": [
   "$y=\\frac{px}{46}$",
   "$y=46px$",
   "$y=px+46$",
   "$y=46x+p$"
  ],
  "answer": "C",
  "explanation": "Add 46 to both sides."
 },
 {
  "id": "dec-bc-p6-math-m2h-4",
  "source": "December · Bluecorn Paper 6",
  "sourceNumber": 4,
  "domain": "Algebra",
  "skill": "Linear functions",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "The function $h$ is defined by $h(x)=-\\frac12(x-14)$. What is the $x$-intercept of the graph of $y=h(x)+7$ in the $xy$-plane?",
  "choices": [
   "$(0,0)$",
   "$\\left(\\frac72,0\\right)$",
   "$(14,0)$",
   "$(28,0)$"
  ],
  "answer": "D",
  "explanation": "$-\\frac12(x-14)+7=0$ gives $x=28$."
 },
 {
  "id": "dec-bc-p6-math-m2h-5",
  "source": "December · Bluecorn Paper 6",
  "sourceNumber": 5,
  "domain": "Problem-Solving and Data Analysis",
  "skill": "Two-variable data: Models and scatterplots",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "The scatterplot shows the relationship between two variables, $x$ and $y$.\n\n![Scatterplot of 7 points rising from about (0, 100) to about (700, 670)](/figures/december/bluecorn-p6-math-m2h-5-sc.png){w=364}\n\nWhich of the following equations is the most appropriate linear model for the data shown?",
  "choices": [
   "$y=-0.90x$",
   "$y=66.15x$",
   "$y=0.90+66.15x$",
   "$y=66.15+0.90x$"
  ],
  "answer": "D",
  "explanation": "The data rise about 0.9 per unit and start near 66–100, so the slope is 0.90 and the intercept 66.15."
 },
 {
  "id": "dec-bc-p6-math-m2h-6",
  "source": "December · Bluecorn Paper 6",
  "sourceNumber": 6,
  "domain": "Geometry and Trigonometry",
  "skill": "Area and volume",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "Rectangle X has a length of $20$ millimeters (mm) and a width of $7.5$ mm. Right triangle Y has a base of $50$ mm. The area of rectangle X is $3$ times the area of right triangle Y. What is the height, in mm, of right triangle Y?",
  "choices": [
   "$1$",
   "$2$",
   "$3$",
   "$6$"
  ],
  "answer": "B",
  "explanation": "Rectangle: $150$. Triangle: $50=\\frac12(50)h$, so $h=2$."
 },
 {
  "id": "dec-bc-p6-math-m2h-7",
  "source": "December · Bluecorn Paper 6",
  "sourceNumber": 7,
  "domain": "Problem-Solving and Data Analysis",
  "skill": "Ratios, rates, proportional relationships, and units",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "The ratio $11$ to $x$ is equivalent to the ratio $143$ to $y$. Which expression represents $y$ in terms of $x$?",
  "choices": [
   "$\\frac1{13}x$",
   "$13x$",
   "$\\frac1{11}x$",
   "$11x$"
  ],
  "answer": "B",
  "explanation": "$\\frac{11}x=\\frac{143}y$, so $y=13x$."
 },
 {
  "id": "dec-bc-p6-math-m2h-8",
  "source": "December · Bluecorn Paper 6",
  "sourceNumber": 8,
  "domain": "Algebra",
  "skill": "Linear equations in two variables",
  "difficulty": "Hard",
  "type": "spr",
  "stem": "In the $xy$-plane, line $s$ passes through the point $(0,0)$ and is parallel to the line represented by the equation $y=63x+7$. If line $s$ also passes through the point $(4,d)$, what is the value of $d$?",
  "gridAnswers": [
   "252"
  ],
  "explanation": "Line $s$ is $y=63x$, so $d=252$."
 },
 {
  "id": "dec-bc-p6-math-m2h-9",
  "source": "December · Bluecorn Paper 6",
  "sourceNumber": 9,
  "domain": "Algebra",
  "skill": "Linear inequalities in one or two variables",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "$$y<3x+2$$\n\nFor which of the following tables are all the values of $x$ and their corresponding values of $y$ solutions to the given inequality?",
  "choices": [
   "| $x$ | $y$ |\n|---|---|\n| $2$ | $8$ |\n| $4$ | $14$ |\n| $6$ | $20$ |",
   "| $x$ | $y$ |\n|---|---|\n| $2$ | $4$ |\n| $4$ | $18$ |\n| $6$ | $16$ |",
   "| $x$ | $y$ |\n|---|---|\n| $2$ | $12$ |\n| $4$ | $18$ |\n| $6$ | $24$ |",
   "| $x$ | $y$ |\n|---|---|\n| $2$ | $4$ |\n| $4$ | $10$ |\n| $6$ | $16$ |"
  ],
  "answer": "D",
  "explanation": "The bounds are $8$, $14$, $20$; only $4<8$, $10<14$, $16<20$ all hold."
 },
 {
  "id": "dec-bc-p6-math-m2h-10",
  "source": "December · Bluecorn Paper 6",
  "sourceNumber": 10,
  "domain": "Problem-Solving and Data Analysis",
  "skill": "One-variable data: Distributions and measures of center and spread",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "![Histogram of home runs for 30 teams: 100–140: 11 teams; 140–180: 13; 180–220: 5; 220–260: 1](/figures/december/bluecorn-p6-math-m2h-10-h.png){w=337}\n\nBased on the histogram, the greatest possible number of teams that could have had more than $191$ home runs is what percent of all the teams?",
  "choices": [
   "$6\\%$",
   "$17\\%$",
   "$20\\%$",
   "$24\\%$"
  ],
  "answer": "C",
  "explanation": "At most $5+1=6$ teams, and $\\frac6{30}=20\\%$."
 },
 {
  "id": "dec-bc-p6-math-m2h-11",
  "source": "December · Bluecorn Paper 6",
  "sourceNumber": 11,
  "domain": "Advanced Math",
  "skill": "Equivalent expressions",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "Which expression is a factor of $40x^4+32x^3-5x^2-4x$?",
  "choices": [
   "$5x-4$",
   "$5x+1$",
   "$8x^2-1$",
   "$8x^2+1$"
  ],
  "answer": "C",
  "explanation": "$x\\left(8x^2(5x+4)-(5x+4)\\right)=x(8x^2-1)(5x+4)$."
 },
 {
  "id": "dec-bc-p6-math-m2h-12",
  "source": "December · Bluecorn Paper 6",
  "sourceNumber": 12,
  "domain": "Advanced Math",
  "skill": "Nonlinear equations in one variable and systems of equations in two variables",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "$$\\begin{aligned}y=5k\\\\ y=20x^2-80x\\end{aligned}$$\n\nIn the given system of equations, $k$ is a constant. The system has exactly one solution. What is the value of $k$?",
  "choices": [
   "$10$",
   "$2$",
   "$-16$",
   "$-80$"
  ],
  "answer": "C",
  "explanation": "The vertex is at $x=2$: $y=80-160=-80$, so $5k=-80$ and $k=-16$."
 },
 {
  "id": "dec-bc-p6-math-m2h-13",
  "source": "December · Bluecorn Paper 6",
  "sourceNumber": 13,
  "domain": "Algebra",
  "skill": "Systems of two linear equations in two variables",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "$$\\begin{aligned}ax+by=76\\\\ 2ax+6y=48\\end{aligned}$$\n\nIn the given system of equations, $a$ and $b$ are constants. The graphs of these equations in the $xy$-plane intersect at the point $(x,4)$. What is the value of $b$?",
  "choices": [
   "$3$",
   "$4$",
   "$6$",
   "$16$"
  ],
  "answer": "D",
  "explanation": "With $y=4$: $2ax+24=48$, so $ax=12$. Then $12+4b=76$, so $b=16$."
 },
 {
  "id": "dec-bc-p6-math-m2h-14",
  "source": "December · Bluecorn Paper 6",
  "sourceNumber": 14,
  "domain": "Geometry and Trigonometry",
  "skill": "Circles",
  "difficulty": "Hard",
  "type": "spr",
  "stem": "Points $P$ and $Q$ lie on a circle and $\\overline{PQ}$ is a diameter of the circle. The length of arc $PQ$ is $28\\pi$ centimeters. What is the length, in centimeters, of $\\overline{PQ}$?",
  "gridAnswers": [
   "56"
  ],
  "explanation": "$\\pi r=28\\pi$, so $r=28$ and $PQ=56$."
 },
 {
  "id": "dec-bc-p6-math-m2h-15",
  "source": "December · Bluecorn Paper 6",
  "sourceNumber": 15,
  "domain": "Algebra",
  "skill": "Linear functions",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "| $x$ | $t(x)$ |\n|---|---|\n| $29$ | $15$ |\n| $32$ | $\\frac{33}{2}$ |\n| $51$ | $26$ |\n\nFor the linear function $t$, the table shows three values of $x$ and their corresponding values of $t(x)$. Function $v$ is defined by $v(x)=t(x)-4$. What is the $x$-intercept of the graph of $y=v(x)$ in the $xy$-plane?",
  "choices": [
   "$(-1,0)$",
   "$(3,0)$",
   "$(7,0)$",
   "$(8,0)$"
  ],
  "answer": "C",
  "explanation": "Slope $\\frac12$: $t(x)=\\frac12x+\\frac12$. $v(x)=\\frac12x-\\frac72=0$ at $x=7$."
 },
 {
  "id": "dec-bc-p6-math-m2h-16",
  "source": "December · Bluecorn Paper 6",
  "sourceNumber": 16,
  "domain": "Algebra",
  "skill": "Linear equations in one variable",
  "difficulty": "Hard",
  "type": "spr",
  "stem": "$$3(kx+13)=\\frac{39}{14}x+42$$\n\nIn the given equation, $k$ is a constant. The equation has no solution. What is the value of $k$?",
  "gridAnswers": [
   "13/14",
   ".9285",
   ".9286"
  ],
  "explanation": "$3k=\\frac{39}{14}$, so $k=\\frac{13}{14}$ (and $39\\ne42$)."
 },
 {
  "id": "dec-bc-p6-math-m2h-17",
  "source": "December · Bluecorn Paper 6",
  "sourceNumber": 17,
  "domain": "Problem-Solving and Data Analysis",
  "skill": "Two-variable data: Models and scatterplots",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "![Scatterplot of 7 points with a line of best fit through about (0, 2) and (14, 15)](/figures/december/bluecorn-p6-math-m2h-17-sc.png){w=359}\n\nThe scatterplot shows the relationship between two variables, $x$ and $y$, for the 7 data points in data set W. A line of best fit for data set W is also shown. This line can be represented by an equation in the form $y=s+tx$, where $s$ and $t$ are constants. Data set V consists of all the data points in data set W as well as the point $(14,8)$. A line of best fit for data set V can be represented by the equation $y=r+px$, where $r$ and $p$ are constants. Assuming the lines of best fit are calculated the same way, which of the following statements must be true?\n\nI. $t>p$\nII. $s>r$",
  "choices": [
   "I only",
   "II only",
   "I and II",
   "Neither I nor II"
  ],
  "answer": "A",
  "explanation": "The new point lies well below the line at the far right, so it pulls the right end of the line down: the slope decreases ($t>p$) and the $y$-intercept increases ($r>s$). So only I must be true."
 },
 {
  "id": "dec-bc-p6-math-m2h-18",
  "source": "December · Bluecorn Paper 6",
  "sourceNumber": 18,
  "domain": "Geometry and Trigonometry",
  "skill": "Right triangles and trigonometry",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "For angle $A$, the value of $\\tan A=\\frac{\\sqrt3}3$. Which of the following could be the measure of angle $A$, in radians?\n\nI. $\\frac{61\\pi}6$\nII. $\\frac{41\\pi}6$\nIII. $-\\frac{77\\pi}6$",
  "choices": [
   "I only",
   "I and II only",
   "I and III only",
   "I, II, and III"
  ],
  "answer": "C",
  "explanation": "$\\tan A=\\frac{\\sqrt3}3$ when $A=\\frac\\pi6+n\\pi$. $\\frac{61\\pi}6=10\\pi+\\frac\\pi6$ and $-\\frac{77\\pi}6=-13\\pi+\\frac\\pi6$ work; $\\frac{41\\pi}6=6\\pi+\\frac{5\\pi}6$ gives $-\\frac{\\sqrt3}3$."
 },
 {
  "id": "dec-bc-p6-math-m2h-19",
  "source": "December · Bluecorn Paper 6",
  "sourceNumber": 19,
  "domain": "Problem-Solving and Data Analysis",
  "skill": "Percentages",
  "difficulty": "Hard",
  "type": "spr",
  "stem": "A certain white birch tree increased in height by $225\\%$ over a 10-year period. If this birch tree was $x$ feet tall at the start of this period and $kx$ feet tall at the end of this period, what is the value of $k$?",
  "gridAnswers": [
   "3.25",
   "13/4"
  ],
  "explanation": "$k=1+2.25=3.25$."
 },
 {
  "id": "dec-bc-p6-math-m2h-20",
  "source": "December · Bluecorn Paper 6",
  "sourceNumber": 20,
  "domain": "Advanced Math",
  "skill": "Nonlinear functions",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "$$P(t)=280(1.03)^{\\left(\\frac64\\right)t}$$\n\nThe function $P$ models the population, in thousands, of a certain city $t$ years after $2008$. According to the model, the population is predicted to increase by $3\\%$ every $n$ months. What is the value of $n$?",
  "choices": [
   "$72$",
   "$18$",
   "$12$",
   "$8$"
  ],
  "answer": "D",
  "explanation": "The exponent grows by 1 every $\\frac46$ year $=8$ months."
 },
 {
  "id": "dec-bc-p6-math-m2h-21",
  "source": "December · Bluecorn Paper 6",
  "sourceNumber": 21,
  "domain": "Advanced Math",
  "skill": "Nonlinear functions",
  "difficulty": "Hard",
  "type": "spr",
  "stem": "A quadratic function gives the estimated length of daylight $d(t)$, in hours, in a certain city $t$ months after March 1, where $0\\le t\\le7$. According to the function, the estimated length of daylight is $12.69$ hours $6$ months after March 1 and the maximum estimated length of daylight is $13.94$ hours $3.5$ months after March 1. Based on this function, what is the estimated length of daylight, in hours, on March 1?",
  "gridAnswers": [
   "11.49"
  ],
  "explanation": "$13.94-6.25a=12.69$, so $a=0.2$. $d(0)=13.94-0.2(12.25)=11.49$."
 },
 {
  "id": "dec-bc-p6-math-m2h-22",
  "source": "December · Bluecorn Paper 6",
  "sourceNumber": 22,
  "domain": "Advanced Math",
  "skill": "Nonlinear functions",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "In the $xy$-plane, a parabola has vertex $(6,-20)$ and intersects the $x$-axis at two points. If the equation of the parabola is written in the form $y=ax^2+bx+c$, where $a$, $b$, and $c$ are constants, which of the following could be the value of $a+b+c$?",
  "choices": [
   "$-26$",
   "$-24$",
   "$-20$",
   "$-18$"
  ],
  "answer": "D",
  "explanation": "$a>0$ and $a+b+c=y(1)=25a-20>-20$; only $-18$ works."
 }
];
