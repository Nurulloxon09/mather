import type { Question } from "@/lib/types";

/** December · Bluecorn Paper 4, Math Module 2 (hard). Transcribed from the PDF; every answer was checked by solving. */

export const bcP4MathM2Hard: Question[] = [
 {
  "id": "dec-bc-p4-math-m2h-1",
  "source": "December · Bluecorn Paper 4",
  "sourceNumber": 1,
  "domain": "Advanced Math",
  "skill": "Nonlinear functions",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "The function $g$ is defined by $g(x)=|2x-9|+|x|$. What is the value of $g(-10)$?",
  "choices": [
   "$-39$",
   "$-21$",
   "$21$",
   "$39$"
  ],
  "answer": "D",
  "explanation": "$|-29|+|-10|=29+10=39$."
 },
 {
  "id": "dec-bc-p4-math-m2h-2",
  "source": "December · Bluecorn Paper 4",
  "sourceNumber": 2,
  "domain": "Algebra",
  "skill": "Linear equations in one variable",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "$$47x=47x$$\n\nHow many solutions does the given equation have?",
  "choices": [
   "Exactly one",
   "Exactly two",
   "Infinitely many",
   "Zero"
  ],
  "answer": "C",
  "explanation": "The equation is true for every value of $x$."
 },
 {
  "id": "dec-bc-p4-math-m2h-3",
  "source": "December · Bluecorn Paper 4",
  "sourceNumber": 3,
  "domain": "Algebra",
  "skill": "Linear equations in two variables",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "$$\\frac23x+\\frac2{11}y=5$$\n\nWhich table gives three values of $x$ and their corresponding values of $y$ for the given equation?",
  "choices": [
   "| $x$ | $y$ |\n|---|---|\n| $1$ | $\\frac{137}{33}$ |\n| $2$ | $\\frac{115}{33}$ |\n| $4$ | $\\frac{71}{33}$ |",
   "| $x$ | $y$ |\n|---|---|\n| $1$ | $\\frac{28}{3}$ |\n| $2$ | $\\frac{26}{3}$ |\n| $4$ | $\\frac{22}{3}$ |",
   "| $x$ | $y$ |\n|---|---|\n| $1$ | $\\frac{88}{3}$ |\n| $2$ | $\\frac{77}{3}$ |\n| $4$ | $\\frac{55}{3}$ |",
   "| $x$ | $y$ |\n|---|---|\n| $1$ | $\\frac{143}{6}$ |\n| $2$ | $\\frac{121}{6}$ |\n| $4$ | $\\frac{77}{6}$ |"
  ],
  "answer": "D",
  "explanation": "$y=\\frac{11}{2}\\left(5-\\frac23x\\right)$. For $x=1$: $\\frac{11}{2}\\cdot\\frac{13}{3}=\\frac{143}{6}$; for $x=2$: $\\frac{121}{6}$; for $x=4$: $\\frac{77}{6}$."
 },
 {
  "id": "dec-bc-p4-math-m2h-4",
  "source": "December · Bluecorn Paper 4",
  "sourceNumber": 4,
  "domain": "Geometry and Trigonometry",
  "skill": "Lines, angles, and triangles",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "In triangle $RST$, the measure of angle $R$ is $23$ degrees. Which statement provides sufficient information to prove that triangle $RST$ is isosceles?",
  "choices": [
   "The measure of angle $S$ is $23$ degrees.",
   "The measure of angle $S$ is $46$ degrees.",
   "The measure of angle $S$ is $67$ degrees.",
   "The measure of angle $S$ is $157$ degrees."
  ],
  "answer": "A",
  "explanation": "Two equal angles ($R=S=23^\\circ$) make the triangle isosceles."
 },
 {
  "id": "dec-bc-p4-math-m2h-5",
  "source": "December · Bluecorn Paper 4",
  "sourceNumber": 5,
  "domain": "Geometry and Trigonometry",
  "skill": "Area and volume",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "Rectangle X has a length of $40$ millimeters (mm) and a width of $10.5$ mm. Right triangle Y has a base of $20$ mm. The area of rectangle X is $3$ times the area of right triangle Y. What is the height, in mm, of right triangle Y?",
  "choices": [
   "$7$",
   "$14$",
   "$21$",
   "$42$"
  ],
  "answer": "B",
  "explanation": "Rectangle: $40(10.5)=420$. Triangle: $140=\\frac12(20)h$, so $h=14$."
 },
 {
  "id": "dec-bc-p4-math-m2h-6",
  "source": "December · Bluecorn Paper 4",
  "sourceNumber": 6,
  "domain": "Algebra",
  "skill": "Linear equations in one variable",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "If $3-2x=42$, what is the value of $\\frac16(3-2x)$?",
  "choices": [
   "$6$",
   "$7$",
   "$42$",
   "$252$"
  ],
  "answer": "B",
  "explanation": "$\\frac16(42)=7$."
 },
 {
  "id": "dec-bc-p4-math-m2h-7",
  "source": "December · Bluecorn Paper 4",
  "sourceNumber": 7,
  "domain": "Algebra",
  "skill": "Systems of two linear equations in two variables",
  "difficulty": "Hard",
  "type": "spr",
  "stem": "$$\\begin{aligned}4x+\\frac52y=17\\\\ 8x+\\frac92y=33\\end{aligned}$$\n\nThe solution to the given system of equations is $(x,y)$. What is the value of $16x+\\frac{19}{2}y$?",
  "gridAnswers": [
   "67"
  ],
  "explanation": "$2(4x+\\frac52y)+(8x+\\frac92y)=16x+\\frac{19}2y=2(17)+33=67$."
 },
 {
  "id": "dec-bc-p4-math-m2h-8",
  "source": "December · Bluecorn Paper 4",
  "sourceNumber": 8,
  "domain": "Algebra",
  "skill": "Linear functions",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "The amount of water $y$, in gallons, in a reservoir $x$ minutes after the reservoir begins to drain using a pump is given by the equation $y=4{,}500-9x$. If the equation is graphed in the $xy$-plane, which of the following is the best interpretation of the $x$-intercept?",
  "choices": [
   "The reservoir drains at a rate of $9$ gallons per minute.",
   "There are $500$ gallons of water in the reservoir before it begins to drain.",
   "There are $4{,}500$ gallons of water in the reservoir before it begins to drain.",
   "The water will completely drain from the reservoir $500$ minutes after the reservoir begins to drain."
  ],
  "answer": "D",
  "explanation": "$y=0$ when $x=500$: the reservoir is empty after 500 minutes."
 },
 {
  "id": "dec-bc-p4-math-m2h-9",
  "source": "December · Bluecorn Paper 4",
  "sourceNumber": 9,
  "domain": "Advanced Math",
  "skill": "Nonlinear functions",
  "difficulty": "Hard",
  "type": "spr",
  "stem": "| $x$ | $g(x)$ |\n|---|---|\n| $0$ | $-2$ |\n| $-1$ | $-7$ |\n| $-2$ | $-2$ |\n\nFor the quadratic function $g$, the table shows three values of $x$ and their corresponding values of $g(x)$. Function $g$ is defined by $g(x)=5x^2+bx+c$, where $b$ and $c$ are constants. What is the value of $bc$?",
  "gridAnswers": [
   "-20"
  ],
  "explanation": "$g(0)=c=-2$. $g(-1)=5-b-2=-7$, so $b=10$. $bc=-20$."
 },
 {
  "id": "dec-bc-p4-math-m2h-10",
  "source": "December · Bluecorn Paper 4",
  "sourceNumber": 10,
  "domain": "Algebra",
  "skill": "Systems of two linear equations in two variables",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "Which system of equations has no solution?",
  "choices": [
   "$\\begin{aligned}x+6y=6\\\\ y=-\\frac16x+6\\end{aligned}$",
   "$\\begin{aligned}x+6y=6\\\\ y=\\frac16x+6\\end{aligned}$",
   "$\\begin{aligned}6x+y=6\\\\ y=-\\frac16x+6\\end{aligned}$",
   "$\\begin{aligned}6x+y=6\\\\ y=\\frac16x+6\\end{aligned}$"
  ],
  "answer": "A",
  "explanation": "$x+6y=6$ is $y=-\\frac16x+1$: same slope as $y=-\\frac16x+6$ but a different intercept, so the lines are parallel."
 },
 {
  "id": "dec-bc-p4-math-m2h-11",
  "source": "December · Bluecorn Paper 4",
  "sourceNumber": 11,
  "domain": "Advanced Math",
  "skill": "Equivalent expressions",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "Which expression is a factor of $56x^4+40x^3-7x^2-5x$?",
  "choices": [
   "$8x^2-1$",
   "$8x^2+1$",
   "$7x-5$",
   "$7x+1$"
  ],
  "answer": "A",
  "explanation": "$x\\left(8x^2(7x+5)-(7x+5)\\right)=x(8x^2-1)(7x+5)$."
 },
 {
  "id": "dec-bc-p4-math-m2h-12",
  "source": "December · Bluecorn Paper 4",
  "sourceNumber": 12,
  "domain": "Advanced Math",
  "skill": "Nonlinear equations in one variable and systems of equations in two variables",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "$$\\sqrt{(x+9)^2}=x+9$$\n\nWhat is the least value of $x$ that is a solution to the given equation?",
  "choices": [
   "$-10$",
   "$-9$",
   "$0$",
   "$9$"
  ],
  "answer": "B",
  "explanation": "$\\sqrt{(x+9)^2}=|x+9|$, which equals $x+9$ only when $x+9\\ge0$, so $x\\ge-9$."
 },
 {
  "id": "dec-bc-p4-math-m2h-13",
  "source": "December · Bluecorn Paper 4",
  "sourceNumber": 13,
  "domain": "Algebra",
  "skill": "Linear functions",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "For groups of $9$ or more people, a tour guide charges $\\$15$ for the first person in the group and $\\$11$ for each additional person. Which function $g$ gives the total charge, in dollars, for a tour with a group of $n$ people, where $n\\ge9$?",
  "choices": [
   "$g(n)=11n+15$",
   "$g(n)=11n+4$",
   "$g(n)=26n$",
   "$g(n)=26n-15$"
  ],
  "answer": "B",
  "explanation": "$15+11(n-1)=11n+4$."
 },
 {
  "id": "dec-bc-p4-math-m2h-14",
  "source": "December · Bluecorn Paper 4",
  "sourceNumber": 14,
  "domain": "Geometry and Trigonometry",
  "skill": "Circles",
  "difficulty": "Hard",
  "type": "spr",
  "stem": "Points $P$ and $Q$ lie on a circle and $\\overline{PQ}$ is a diameter of the circle. The length of arc $PQ$ is $33\\pi$ centimeters. What is the length, in centimeters, of $\\overline{PQ}$?",
  "gridAnswers": [
   "66"
  ],
  "explanation": "Arc $PQ$ is a semicircle: $\\pi r=33\\pi$, so $r=33$ and $PQ=66$."
 },
 {
  "id": "dec-bc-p4-math-m2h-15",
  "source": "December · Bluecorn Paper 4",
  "sourceNumber": 15,
  "domain": "Advanced Math",
  "skill": "Nonlinear functions",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "A computer program models the total mass of the population of a certain type of algae after the algae was placed in an environment where it has no natural predators. According to the model, the estimated total mass of this population of algae at the end of every $6$-hour period is $122\\%$ greater than the estimated total mass of this population of algae at the end of the previous $6$-hour period, and the estimated total mass of this population of algae is $570.25$ grams after $18$ hours. Which equation best represents this model, where $A$ is the estimated total mass, in grams, of the population of algae after $x$ hours, and $x<50$?",
  "choices": [
   "$A=31.68(1.22)^{\\frac x6}$",
   "$A=31.68(2.22)^{\\frac x6}$",
   "$A=52.12(2.22)^{\\frac x6}$",
   "$A=314.04(1.22)^{\\frac x6}$"
  ],
  "answer": "C",
  "explanation": "Growth factor $2.22$ per 6 hours; $a(2.22)^3=570.25$ gives $a\\approx52.12$."
 },
 {
  "id": "dec-bc-p4-math-m2h-16",
  "source": "December · Bluecorn Paper 4",
  "sourceNumber": 16,
  "domain": "Problem-Solving and Data Analysis",
  "skill": "Two-variable data: Models and scatterplots",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "![Scatterplot of 7 points with a line of best fit through about (0, 2) and (14, 15)](/figures/december/bluecorn-p4-math-m2h-16-sc.png){w=366}\n\nThe scatterplot shows the relationship between two variables, $x$ and $y$, for the 7 data points in data set W. A line of best fit for data set W is also shown. This line can be represented by an equation in the form $y=s+tx$, where $s$ and $t$ are constants. Data set V consists of all the data points in data set W as well as the point $(14,9)$. A line of best fit for data set V can be represented by the equation $y=r+px$, where $r$ and $p$ are constants. Assuming the lines of best fit are calculated the same way, which of the following statements must be true?\n\nI. $t>p$\nII. $s>r$",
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
  "id": "dec-bc-p4-math-m2h-17",
  "source": "December · Bluecorn Paper 4",
  "sourceNumber": 17,
  "domain": "Algebra",
  "skill": "Linear equations in one variable",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "If $|12-2x|=48$, which of the following is a value of $6-x$?",
  "choices": [
   "$0$",
   "$6$",
   "$24$",
   "$36$"
  ],
  "answer": "C",
  "explanation": "$|2(6-x)|=48$, so $6-x=\\pm24$."
 },
 {
  "id": "dec-bc-p4-math-m2h-18",
  "source": "December · Bluecorn Paper 4",
  "sourceNumber": 18,
  "domain": "Problem-Solving and Data Analysis",
  "skill": "Inference from sample statistics and margin of error",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "Four different research groups each surveyed a random sample of students from a certain high school to estimate the percentage of students at the school who speak a second language. The table shows the resulting estimates and their associated margins of error.\n\n| Group | Percentage of students who speak a second language | Margin of error |\n|---|---|---|\n| 1 | 41% | 13% |\n| 2 | 45% | 11% |\n| 3 | 45% | 9% |\n| 4 | 47% | 15% |\n\nAssuming the margins of error were calculated in the same way, which group had the largest sample size?",
  "choices": [
   "Group 4",
   "Group 3",
   "Group 2",
   "Group 1"
  ],
  "answer": "B",
  "explanation": "The smallest margin of error (9%) comes from the largest sample."
 },
 {
  "id": "dec-bc-p4-math-m2h-19",
  "source": "December · Bluecorn Paper 4",
  "sourceNumber": 19,
  "domain": "Problem-Solving and Data Analysis",
  "skill": "Percentages",
  "difficulty": "Hard",
  "type": "spr",
  "stem": "A certain white birch tree increased in height by $221\\%$ over a 10-year period. If this birch tree was $x$ feet tall at the start of this period and $kx$ feet tall at the end of this period, what is the value of $k$?",
  "gridAnswers": [
   "3.21",
   "321/100"
  ],
  "explanation": "$k=1+2.21=3.21$."
 },
 {
  "id": "dec-bc-p4-math-m2h-20",
  "source": "December · Bluecorn Paper 4",
  "sourceNumber": 20,
  "domain": "Advanced Math",
  "skill": "Equivalent expressions",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "$$\\frac1R=\\frac1p+\\frac1q+\\frac1s+\\frac1{27}$$\n\nA parallel electric circuit contains four resistors with resistances of $p$ ohms, $q$ ohms, $s$ ohms, and $27$ ohms. The given equation relates the resistance $R$, in ohms, of the circuit, to the resistances of the four individual resistors it contains. Which equation correctly expresses $R$ in terms of $p$, $q$, and $s$?",
  "choices": [
   "$R=\\frac{27pqs}{p+q+s+27}$",
   "$R=\\frac{27pqs}{27qs+27ps+27pq+pqs}$",
   "$R=\\frac{27qs+27ps+27pq+pqs}{27pqs}$",
   "$R=p+q+s+27$"
  ],
  "answer": "B",
  "explanation": "Combine the fractions over the common denominator and take the reciprocal."
 },
 {
  "id": "dec-bc-p4-math-m2h-21",
  "source": "December · Bluecorn Paper 4",
  "sourceNumber": 21,
  "domain": "Advanced Math",
  "skill": "Nonlinear functions",
  "difficulty": "Hard",
  "type": "spr",
  "stem": "A quadratic function gives the estimated length of daylight $d(t)$, in hours, in a certain city $t$ months after March 1, where $0\\le t\\le7$. According to the function, the estimated length of daylight is $13.48$ hours $5$ months after March 1 and the maximum estimated length of daylight is $13.93$ hours $3.5$ months after March 1. Based on this function, what is the estimated length of daylight, in hours, on March 1?",
  "gridAnswers": [
   "11.48",
   "287/25"
  ],
  "explanation": "$d(t)=13.93-a(t-3.5)^2$. $13.93-2.25a=13.48$, so $a=0.2$. $d(0)=13.93-0.2(12.25)=11.48$."
 },
 {
  "id": "dec-bc-p4-math-m2h-22",
  "source": "December · Bluecorn Paper 4",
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
   "$-6$"
  ],
  "answer": "D",
  "explanation": "The parabola opens up ($a>0$). $a+b+c=y(1)=81a-8>-8$; only $-6$ works."
 }
];
