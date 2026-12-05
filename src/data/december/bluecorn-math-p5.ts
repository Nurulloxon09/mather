import type { Question } from "@/lib/types";

/** December · Bluecorn Paper 5, Math Module 2 (hard). Transcribed from the PDF; every answer was checked by solving. */

export const bcP5MathM2Hard: Question[] = [
 {
  "id": "dec-bc-p5-math-m2h-1",
  "source": "December · Bluecorn Paper 5",
  "sourceNumber": 1,
  "domain": "Geometry and Trigonometry",
  "skill": "Lines, angles, and triangles",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "![Parallel lines q and s cut by lines r and p, which cross above q; angle z at the crossing, angle x at line q, angle y at line s](/figures/december/bluecorn-p5-math-m2h-1-fig.png){w=334}\n\nIn the figure, lines $q$ and $s$ are parallel, and lines $r$ and $p$ intersect at a point. If $y=67$ and $z=26$, what is the value of $x$?",
  "choices": [
   "$26$",
   "$87$",
   "$93$",
   "$154$"
  ],
  "answer": "B",
  "explanation": "The angles $x$, $y$ and $z$ match the angles of the triangle formed by $r$, $p$ and $q$: $x=180-67-26=87$."
 },
 {
  "id": "dec-bc-p5-math-m2h-2",
  "source": "December · Bluecorn Paper 5",
  "sourceNumber": 2,
  "domain": "Advanced Math",
  "skill": "Nonlinear functions",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "$$f(x)=5{,}000(0.85)^x$$\n\nA conservation scientist implemented a program to reduce a certain invasive insect population in an area. The given function estimates this insect species' population $x$ years after $2008$, where $x\\le8$. Which of the following is the best interpretation of $5{,}000$ in this context?",
  "choices": [
   "The estimated initial insect population for this species and area in $2008$",
   "The estimated insect population for this species and area $8$ years after $2008$",
   "The estimated percent decrease in the insect population for this species and area each year after $2008$",
   "The estimated percent decrease in the insect population for this species and area every $8$ years after $2008$"
  ],
  "answer": "A",
  "explanation": "$f(0)=5{,}000$."
 },
 {
  "id": "dec-bc-p5-math-m2h-3",
  "source": "December · Bluecorn Paper 5",
  "sourceNumber": 3,
  "domain": "Algebra",
  "skill": "Linear functions",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "The function $h$ is defined by $h(x)=-\\frac15(x-35)$. What is the $x$-intercept of the graph of $y=h(x)+7$ in the $xy$-plane?",
  "choices": [
   "$(0,0)$",
   "$\\left(\\frac{28}{5},0\\right)$",
   "$(35,0)$",
   "$(70,0)$"
  ],
  "answer": "D",
  "explanation": "$-\\frac15(x-35)+7=0$ gives $x-35=35$, so $x=70$."
 },
 {
  "id": "dec-bc-p5-math-m2h-4",
  "source": "December · Bluecorn Paper 5",
  "sourceNumber": 4,
  "domain": "Advanced Math",
  "skill": "Nonlinear functions",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "| $x$ | $f(x)$ |\n|---|---|\n| $0$ | $7$ |\n| $1$ | $-2$ |\n| $2$ | $-92$ |\n\nFor the function $f$, the table shows three values of $x$ and their corresponding values of $f(x)$. Which equation could define $f$?",
  "choices": [
   "$f(x)=-10^x+8$",
   "$f(x)=-10^x+7$",
   "$f(x)=10^x+10$",
   "$f(x)=10^x-3$"
  ],
  "answer": "A",
  "explanation": "$-1+8=7$, $-10+8=-2$, $-100+8=-92$."
 },
 {
  "id": "dec-bc-p5-math-m2h-5",
  "source": "December · Bluecorn Paper 5",
  "sourceNumber": 5,
  "domain": "Algebra",
  "skill": "Systems of two linear equations in two variables",
  "difficulty": "Hard",
  "type": "spr",
  "stem": "$$\\begin{aligned}3x+\\frac52y=20\\\\ 6x+\\frac72y=37\\end{aligned}$$\n\nThe solution to the given system of equations is $(x,y)$. What is the value of $12x+\\frac{17}{2}y$?",
  "gridAnswers": [
   "77"
  ],
  "explanation": "$2(3x+\\frac52y)+(6x+\\frac72y)=12x+\\frac{17}2y=40+37=77$."
 },
 {
  "id": "dec-bc-p5-math-m2h-6",
  "source": "December · Bluecorn Paper 5",
  "sourceNumber": 6,
  "domain": "Advanced Math",
  "skill": "Nonlinear functions",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "What is the $x$-intercept of the graph of $y=\\frac{45-x}{ax+b}$ in the $xy$-plane, where $a$ and $b$ are positive constants?",
  "choices": [
   "$\\left(-\\frac ba,0\\right)$",
   "$\\left(0,\\frac{45}b\\right)$",
   "$(0,-45)$",
   "$(45,0)$"
  ],
  "answer": "D",
  "explanation": "$y=0$ when $45-x=0$."
 },
 {
  "id": "dec-bc-p5-math-m2h-7",
  "source": "December · Bluecorn Paper 5",
  "sourceNumber": 7,
  "domain": "Algebra",
  "skill": "Linear functions",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "At an amusement park, visitors wait in line for a certain ride. People in this line get on the ride at a rate of $15$ people per minute. At the end of a certain day, $251$ people are in line for the ride when the line closes. If these $251$ people will get on the ride and no additional people are allowed to get in line, which function $p$ models the number of people who remain in line $t$ minutes after it closes?",
  "choices": [
   "$p(t)=-15t+251$",
   "$p(t)=15t+251$",
   "$p(t)=15t-251$",
   "$p(t)=266t$"
  ],
  "answer": "A",
  "explanation": "Start at 251 and lose 15 per minute."
 },
 {
  "id": "dec-bc-p5-math-m2h-8",
  "source": "December · Bluecorn Paper 5",
  "sourceNumber": 8,
  "domain": "Algebra",
  "skill": "Linear equations in two variables",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "In the $xy$-plane, line $k$ is defined by $x+18y=0$. Line $j$ is perpendicular to line $k$, and the $y$-intercept of line $j$ is $(0,-3)$. Which equation defines line $j$?",
  "choices": [
   "$18x-y=-108$",
   "$x+18y=-3$",
   "$18x-y=3$",
   "$x-18y=108$"
  ],
  "answer": "C",
  "explanation": "Line $k$ has slope $-\\frac1{18}$, so $j$ has slope 18: $y=18x-3$, or $18x-y=3$."
 },
 {
  "id": "dec-bc-p5-math-m2h-9",
  "source": "December · Bluecorn Paper 5",
  "sourceNumber": 9,
  "domain": "Problem-Solving and Data Analysis",
  "skill": "One-variable data: Distributions and measures of center and spread",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "![Histogram of home runs for 30 teams: 100–140: 11 teams; 140–180: 13; 180–220: 5; 220–260: 1](/figures/december/bluecorn-p5-math-m2h-9-h.png){w=338}\n\nBased on the histogram, the greatest possible number of teams that could have had more than $195$ home runs is what percent of all the teams?",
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
  "id": "dec-bc-p5-math-m2h-10",
  "source": "December · Bluecorn Paper 5",
  "sourceNumber": 10,
  "domain": "Algebra",
  "skill": "Systems of two linear equations in two variables",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "Which system of equations has no solution?",
  "choices": [
   "$\\begin{aligned}5x+4y=20\\\\ y=-\\frac54x+4\\end{aligned}$",
   "$\\begin{aligned}5x+4y=20\\\\ y=\\frac54x+4\\end{aligned}$",
   "$\\begin{aligned}4x+5y=20\\\\ y=-\\frac54x+4\\end{aligned}$",
   "$\\begin{aligned}4x+5y=20\\\\ y=\\frac54x+4\\end{aligned}$"
  ],
  "answer": "A",
  "explanation": "$5x+4y=20$ is $y=-\\frac54x+5$: same slope as $y=-\\frac54x+4$, different intercept."
 },
 {
  "id": "dec-bc-p5-math-m2h-11",
  "source": "December · Bluecorn Paper 5",
  "sourceNumber": 11,
  "domain": "Advanced Math",
  "skill": "Nonlinear equations in one variable and systems of equations in two variables",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "$$\\begin{aligned}y=4k\\\\ y=12x^2-72x\\end{aligned}$$\n\nIn the given system of equations, $k$ is a constant. The system has exactly one solution. What is the value of $k$?",
  "choices": [
   "$12$",
   "$3$",
   "$-27$",
   "$-108$"
  ],
  "answer": "C",
  "explanation": "The line $y=4k$ must touch the vertex: $12(3)^2-72(3)=-108$, so $4k=-108$ and $k=-27$."
 },
 {
  "id": "dec-bc-p5-math-m2h-12",
  "source": "December · Bluecorn Paper 5",
  "sourceNumber": 12,
  "domain": "Geometry and Trigonometry",
  "skill": "Right triangles and trigonometry",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "An equilateral triangle has a height of $29\\sqrt3$ units. What is the length, in units, of one side of this triangle?",
  "choices": [
   "$58\\sqrt3$",
   "$58$",
   "$29\\sqrt3$",
   "$29$"
  ],
  "answer": "B",
  "explanation": "Height $=\\frac{\\sqrt3}2s$, so $s=58$."
 },
 {
  "id": "dec-bc-p5-math-m2h-13",
  "source": "December · Bluecorn Paper 5",
  "sourceNumber": 13,
  "domain": "Geometry and Trigonometry",
  "skill": "Circles",
  "difficulty": "Hard",
  "type": "spr",
  "stem": "Points $P$ and $Q$ lie on a circle and $\\overline{PQ}$ is a diameter of the circle. The length of arc $PQ$ is $46\\pi$ centimeters. What is the length, in centimeters, of $\\overline{PQ}$?",
  "gridAnswers": [
   "92"
  ],
  "explanation": "$\\pi r=46\\pi$, so $r=46$ and $PQ=92$."
 },
 {
  "id": "dec-bc-p5-math-m2h-14",
  "source": "December · Bluecorn Paper 5",
  "sourceNumber": 14,
  "domain": "Algebra",
  "skill": "Linear equations in one variable",
  "difficulty": "Hard",
  "type": "spr",
  "stem": "$$3(kx+19)=\\frac{39}{14}x+54$$\n\nIn the given equation, $k$ is a constant. The equation has no solution. What is the value of $k$?",
  "gridAnswers": [
   "13/14",
   ".9285",
   ".9286"
  ],
  "explanation": "No solution when the $x$-coefficients match and the constants differ: $3k=\\frac{39}{14}$, so $k=\\frac{13}{14}$ (and $57\\ne54$)."
 },
 {
  "id": "dec-bc-p5-math-m2h-15",
  "source": "December · Bluecorn Paper 5",
  "sourceNumber": 15,
  "domain": "Problem-Solving and Data Analysis",
  "skill": "Two-variable data: Models and scatterplots",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "![Scatterplot of 7 points with a line of best fit through about (0, 2) and (14, 15)](/figures/december/bluecorn-p5-math-m2h-15-sc.png){w=361}\n\nThe scatterplot shows the relationship between two variables, $x$ and $y$, for the 7 data points in data set W. A line of best fit for data set W is also shown. This line can be represented by an equation in the form $y=s+tx$, where $s$ and $t$ are constants. Data set V consists of all the data points in data set W as well as the point $(14,8)$. A line of best fit for data set V can be represented by the equation $y=r+px$, where $r$ and $p$ are constants. Assuming the lines of best fit are calculated the same way, which of the following statements must be true?\n\nI. $t>p$\nII. $s>r$",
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
  "id": "dec-bc-p5-math-m2h-16",
  "source": "December · Bluecorn Paper 5",
  "sourceNumber": 16,
  "domain": "Algebra",
  "skill": "Systems of two linear equations in two variables",
  "difficulty": "Hard",
  "type": "spr",
  "stem": "$$\\begin{aligned}4x-7y=3\\\\ 2x+y=9\\end{aligned}$$\n\nThe solution to the given system of equations is $(x,y)$. What is the value of $x+y$?",
  "gridAnswers": [
   "16/3",
   "5.333"
  ],
  "explanation": "$y=9-2x$; $4x-63+14x=3$, so $x=\\frac{11}3$ and $y=\\frac53$. $x+y=\\frac{16}3$."
 },
 {
  "id": "dec-bc-p5-math-m2h-17",
  "source": "December · Bluecorn Paper 5",
  "sourceNumber": 17,
  "domain": "Problem-Solving and Data Analysis",
  "skill": "Inference from sample statistics and margin of error",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "Four different research groups each surveyed a random sample of students from a certain high school to estimate the percentage of students at the school who speak a second language. The table shows the resulting estimates and their associated margins of error.\n\n| Group | Percentage of students who speak a second language | Margin of error |\n|---|---|---|\n| 1 | 42% | 13% |\n| 2 | 44% | 12% |\n| 3 | 44% | 8% |\n| 4 | 46% | 15% |\n\nAssuming the margins of error were calculated in the same way, which group had the largest sample size?",
  "choices": [
   "Group 4",
   "Group 3",
   "Group 2",
   "Group 1"
  ],
  "answer": "B",
  "explanation": "The smallest margin of error (8%) comes from the largest sample."
 },
 {
  "id": "dec-bc-p5-math-m2h-18",
  "source": "December · Bluecorn Paper 5",
  "sourceNumber": 18,
  "domain": "Problem-Solving and Data Analysis",
  "skill": "Percentages",
  "difficulty": "Hard",
  "type": "spr",
  "stem": "A certain white birch tree increased in height by $224\\%$ over a 10-year period. If this birch tree was $x$ feet tall at the start of this period and $kx$ feet tall at the end of this period, what is the value of $k$?",
  "gridAnswers": [
   "3.24",
   "81/25"
  ],
  "explanation": "$k=1+2.24=3.24$."
 },
 {
  "id": "dec-bc-p5-math-m2h-19",
  "source": "December · Bluecorn Paper 5",
  "sourceNumber": 19,
  "domain": "Advanced Math",
  "skill": "Equivalent expressions",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "Which expression is equivalent to $\\frac{y+6}{x-4}+\\frac{y(x-4)}{x^2y-4xy}$?",
  "choices": [
   "$\\frac{xy+y+2}{x^3y-8x^2y+16xy}$",
   "$\\frac{xy+5y+6}{x^2y-4xy+x-4}$",
   "$\\frac{xy^2+7xy-4y}{x^2y-4xy}$",
   "$\\frac{xy^2+7xy-4y}{x^3y-8x^2y+16xy}$"
  ],
  "answer": "C",
  "explanation": "The second fraction is $\\frac1x$. $\\frac{y+6}{x-4}+\\frac1x=\\frac{xy+6x+x-4}{x(x-4)}$; multiply top and bottom by $y$."
 },
 {
  "id": "dec-bc-p5-math-m2h-20",
  "source": "December · Bluecorn Paper 5",
  "sourceNumber": 20,
  "domain": "Advanced Math",
  "skill": "Equivalent expressions",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "$$\\frac1R=\\frac1p+\\frac1q+\\frac1s+\\frac1{17}$$\n\nA parallel electric circuit contains four resistors with resistances of $p$ ohms, $q$ ohms, $s$ ohms, and $17$ ohms. The given equation relates the resistance $R$, in ohms, of the circuit, to the resistances of the four individual resistors it contains. Which equation correctly expresses $R$ in terms of $p$, $q$, and $s$?",
  "choices": [
   "$R=\\frac{17pqs}{p+q+s+17}$",
   "$R=\\frac{17pqs}{17qs+17ps+17pq+pqs}$",
   "$R=\\frac{17qs+17ps+17pq+pqs}{17pqs}$",
   "$R=p+q+s+17$"
  ],
  "answer": "B",
  "explanation": "Combine the fractions over the common denominator and take the reciprocal."
 },
 {
  "id": "dec-bc-p5-math-m2h-21",
  "source": "December · Bluecorn Paper 5",
  "sourceNumber": 21,
  "domain": "Advanced Math",
  "skill": "Nonlinear functions",
  "difficulty": "Hard",
  "type": "spr",
  "stem": "A quadratic function gives the estimated length of daylight $d(t)$, in hours, in a certain city $t$ months after March 1, where $0\\le t\\le7$. According to the function, the estimated length of daylight is $13.41$ hours $5$ months after March 1 and the maximum estimated length of daylight is $13.86$ hours $3.5$ months after March 1. Based on this function, what is the estimated length of daylight, in hours, on March 1?",
  "gridAnswers": [
   "11.41"
  ],
  "explanation": "$13.86-2.25a=13.41$, so $a=0.2$. $d(0)=13.86-0.2(12.25)=11.41$."
 },
 {
  "id": "dec-bc-p5-math-m2h-22",
  "source": "December · Bluecorn Paper 5",
  "sourceNumber": 22,
  "domain": "Advanced Math",
  "skill": "Nonlinear functions",
  "difficulty": "Hard",
  "type": "mcq",
  "stem": "In the $xy$-plane, a parabola has vertex $(9,-15)$ and intersects the $x$-axis at two points. If the equation of the parabola is written in the form $y=ax^2+bx+c$, where $a$, $b$, and $c$ are constants, which of the following could be the value of $a+b+c$?",
  "choices": [
   "$-24$",
   "$-20$",
   "$-15$",
   "$-12$"
  ],
  "answer": "D",
  "explanation": "$a>0$ and $a+b+c=y(1)=64a-15>-15$; only $-12$ works."
 }
];
