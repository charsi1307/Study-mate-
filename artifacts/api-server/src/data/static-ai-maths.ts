import type { ChapterStatic } from "./static-ai";

// Pre-written summaries and MCQs for CBSE Class 9 Maths (served without any AI key).
// MCQ tuple format: [question, [4 options], correctIndex (0-3), explanation]
export const mathsStatic: Record<string, ChapterStatic> = {
  "maths-1": {
    summary:
      "Number Systems introduces the set of real numbers. Natural numbers, whole numbers and integers are all rational numbers, because each can be written as p/q with q not equal to zero. A rational number has a decimal expansion that either terminates, like 0.25, or repeats, like 0.333. Irrational numbers, such as √2, √3 and π, have decimals that never end and never repeat. Together, rational and irrational numbers make up the real numbers, and every real number has a unique point on the number line. Between any two real numbers there are infinitely many rational and irrational numbers. Irrational numbers like √2 can be placed on the number line using the Pythagoras theorem. To rationalise a denominator, multiply the top and bottom by its conjugate. The laws of exponents, aᵐ × aⁿ = aᵐ⁺ⁿ and (aᵐ)ⁿ = aᵐⁿ, help simplify expressions with powers and roots.",
    keyPoints: [
      "Rational numbers are of the form p/q (q ≠ 0); their decimals either terminate or repeat",
      "Irrational numbers have non-terminating, non-repeating decimals (√2, √3, π)",
      "Real numbers = rational + irrational numbers; every real number has a place on the number line",
      "To rationalise 1/(a + √b), multiply by the conjugate (a − √b)",
      "Laws of exponents: aᵐ × aⁿ = aᵐ⁺ⁿ, (aᵐ)ⁿ = aᵐⁿ, aᵐ / aⁿ = aᵐ⁻ⁿ",
    ],
    hinglishSummary:
      "Number Systems chapter mein hum real numbers ko samajhte hain. Natural numbers, whole numbers aur integers sab rational numbers hi hote hain, kyunki unhe p/q ke form mein likh sakte hain (q kabhi zero nahi). Rational number ka decimal ya to khatam ho jata hai, jaise 0.25, ya ek pattern mein repeat hota hai, jaise 0.333. Irrational numbers jaise √2, √3 aur π ke decimal kabhi khatam nahi hote aur repeat bhi nahi hote. Rational aur irrational milkar real numbers bante hain, aur number line par har real number ki apni ek jagah hoti hai. Do real numbers ke beech mein infinite rational aur irrational numbers aate hain. √2 ko number line par Pythagoras theorem se dikhate hain. Denominator rationalise karna ho to upar-neeche conjugate se multiply karo. Exponents ke laws yaad rakho, exam mein ye bahut aate hain.",
    hinglishKeyPoints: [
      "Rational number = p/q form, q kabhi 0 nahi. Decimal ya to khatam hota hai ya repeat hota hai",
      "Irrational number ka decimal na khatam hota hai na repeat: √2, √3, π",
      "Rational + irrational milkar real numbers bante hain",
      "Rationalise karna ho to denominator ke conjugate se multiply karo: 1/(a+√b) ke liye (a−√b)",
      "Exponents: power multiply karte waqt base same ho to powers add hote hain, divide mein subtract",
    ],
    mcqs: [
      ["Which of the following is an irrational number?", ["√16", "22/7", "√5", "0.25"], 2, "√16 = 4 and 0.25 = 1/4 are rational, 22/7 is a fraction. √5 is not a perfect square, so it is irrational."],
      ["The decimal expansion of 1/3 is", ["terminating", "non-terminating and repeating", "non-terminating and non-repeating", "none of these"], 1, "1/3 = 0.333… which never ends but repeats the digit 3, so it is non-terminating repeating."],
      ["The value of 1/(√3 + √2) is", ["√3 − √2", "√3 + √2", "5", "1/5"], 0, "Multiply by (√3 − √2): (√3 + √2)(√3 − √2) = 3 − 2 = 1, so the value is √3 − √2."],
      ["The value of (2³)² is", ["2⁵", "2⁶", "2⁹", "2¹"], 1, "(aᵐ)ⁿ = aᵐⁿ, so (2³)² = 2⁶."],
      ["Between any two distinct real numbers there are", ["exactly one rational number", "exactly two rational numbers", "infinitely many rational numbers", "no rational number"], 2, "Between any two distinct real numbers there are infinitely many rational (and irrational) numbers."],
    ],
  },
  "maths-2": {
    summary:
      "A polynomial in one variable is an expression such as 3x² − 5x + 7, where every power of x is a whole number. The highest power is called the degree, and polynomials of degree 1, 2 and 3 are called linear, quadratic and cubic. A zero of a polynomial p(x) is a number k for which p(k) equals zero, and a polynomial of degree n has at most n zeroes. The Remainder Theorem says that when p(x) is divided by (x − a), the remainder is p(a). The Factor Theorem says that (x − a) is a factor of p(x) exactly when p(a) is zero. These theorems help us factorise cubic polynomials without long division. Identities like (a + b)² = a² + 2ab + b² are very useful for factorising and for finding values quickly.",
    keyPoints: [
      "Degree is the highest power of x: linear (1), quadratic (2), cubic (3)",
      "k is a zero of p(x) if p(k) = 0; a degree-n polynomial has at most n zeroes",
      "Remainder Theorem: remainder of p(x) ÷ (x − a) is p(a)",
      "Factor Theorem: (x − a) is a factor of p(x) if and only if p(a) = 0",
      "Identity: (a + b)² = a² + 2ab + b²; if a + b + c = 0 then a³ + b³ + c³ = 3abc",
    ],
    hinglishSummary:
      "Polynomial woh expression hai jisme variable x ki power hamesha whole number hoti hai, jaise 3x² − 5x + 7. Sabse badi power ko degree kehte hain. Degree 1 ho to linear, 2 ho to quadratic aur 3 ho to cubic polynomial kehte hain. Agar p(k) = 0 ho jaye to k ko polynomial ka zero kehte hain. Degree n wale polynomial ke zyada se zyada n zeroes ho sakte hain. Remainder Theorem kehta hai ki p(x) ko (x − a) se divide karo to remainder p(a) hota hai. Factor Theorem kehta hai ki agar p(a) = 0 ho to (x − a) us polynomial ka factor hai. In dono theorems se cubic polynomial ko bina lambi division ke factorise kar sakte hain. Identities jaise (a + b)² = a² + 2ab + b² yaad rakho, kyunki exam mein inse questions jaldi hal ho jate hain.",
    hinglishKeyPoints: [
      "Degree = sabse badi power. 1 degree linear, 2 quadratic, 3 cubic",
      "Zero woh k hai jisse p(k) = 0 ho. Degree n ho to zeroes zyada se zyada n",
      "Remainder theorem: (x − a) se divide karo to remainder p(a) milta hai",
      "Factor theorem: p(a) = 0 ho to (x − a) factor hai. Exam ka favourite",
      "Identities yaad rakho: (a+b)² = a² + 2ab + b² aur a+b+c=0 ho to a³+b³+c³ = 3abc",
    ],
    mcqs: [
      ["The degree of the polynomial 3x⁴ − 2x² + 7 is", ["2", "3", "4", "7"], 2, "The highest power of x is 4, so the degree is 4."],
      ["The zero of the polynomial p(x) = 2x − 5 is", ["−5/2", "5/2", "2/5", "5"], 1, "Put 2x − 5 = 0, so x = 5/2."],
      ["The remainder when x³ + 1 is divided by (x + 1) is", ["0", "1", "−1", "2"], 0, "p(−1) = (−1)³ + 1 = 0, so the remainder is 0 and (x + 1) is a factor."],
      ["Which of the following is a factor of x² − 5x + 6?", ["x − 2", "x + 2", "x + 3", "x − 6"], 0, "x² − 5x + 6 = (x − 2)(x − 3), so (x − 2) is a factor."],
      ["(x + y)² is equal to", ["x² + y²", "x² + 2xy + y²", "x² − 2xy + y²", "x² + xy + y²"], 1, "By the standard identity, (x + y)² = x² + 2xy + y²."],
    ],
  },
  "maths-3": {
    summary:
      "Coordinate Geometry helps us describe the position of a point on a plane using numbers. The plane is formed by a horizontal line called the x-axis and a vertical line called the y-axis, which meet at the origin, (0, 0). The two axes divide the plane into four parts called quadrants. A point is written as (x, y), where x is the abscissa, its distance from the y-axis, and y is the ordinate, its distance from the x-axis. In the first quadrant both x and y are positive, in the second x is negative and y is positive, in the third both are negative, and in the fourth x is positive and y is negative. Points on the x-axis have y equal to zero, and points on the y-axis have x equal to zero. The order matters, so (3, 5) and (5, 3) are different points.",
    keyPoints: [
      "x-axis is horizontal, y-axis is vertical, and they meet at the origin (0, 0)",
      "Quadrants: I (+, +), II (−, +), III (−, −), IV (+, −)",
      "In a point (x, y), x is the abscissa and y is the ordinate",
      "A point on the x-axis looks like (x, 0); on the y-axis like (0, y)",
      "(x, y) and (y, x) are different points unless x = y",
    ],
    hinglishSummary:
      "Coordinate Geometry mein hum plane par kisi bhi point ki jagah numbers se batate hain. Plane do lines se banta hai: ek horizontal x-axis aur ek vertical y-axis. Dono jahan milte hain use origin kehte hain, aur uske coordinates (0, 0) hote hain. Dono axes plane ko chaar hisson mein baant dete hain, jinhe quadrants kehte hain. Point ko (x, y) likhte hain, jisme x abscissa hai aur y ordinate hai. Pehle quadrant mein x aur y dono positive hote hain. Doosre mein x negative aur y positive. Teesre mein dono negative. Chauthe mein x positive aur y negative hota hai. x-axis par har point ka y zero hota hai, aur y-axis par x zero hota hai. Order ka dhyan rakho, kyunki (3, 5) aur (5, 3) alag points hain.",
    hinglishKeyPoints: [
      "Origin (0, 0) hai, wahin dono axes milte hain",
      "Quadrant trick: I (+,+), II (−,+), III (−,−), IV (+,−)",
      "(x, y) mein pehla number abscissa (x), doosra ordinate (y)",
      "x-axis par y = 0 hota hai, y-axis par x = 0",
      "(3, 5) aur (5, 3) alag points hain. Order mat ulto",
    ],
    mcqs: [
      ["The point (−3, 4) lies in the", ["first quadrant", "second quadrant", "third quadrant", "fourth quadrant"], 1, "x is negative and y is positive, which is the second quadrant."],
      ["The coordinates of the origin are", ["(0, 0)", "(1, 0)", "(0, 1)", "(1, 1)"], 0, "The origin is where both axes meet, so x = 0 and y = 0."],
      ["Which of the following points lies on the x-axis?", ["(0, 5)", "(5, 0)", "(5, 5)", "(−5, −5)"], 1, "A point on the x-axis has y = 0, so (5, 0) lies on it."],
      ["The abscissa of the point (7, −2) is", ["−2", "7", "5", "0"], 1, "The abscissa is the x-coordinate, which is 7."],
      ["The point (−2, −5) lies in the", ["first quadrant", "second quadrant", "third quadrant", "fourth quadrant"], 2, "Both x and y are negative, so the point is in the third quadrant."],
    ],
  },
  "maths-4": {
    summary:
      "A linear equation in two variables is written as ax + by + c = 0, where a and b are not both zero. Unlike an equation in one variable, it has infinitely many solutions, and each solution is a pair of values (x, y). To find a solution, we put a value for one variable and solve for the other. Every solution can be plotted as a point, and all these points lie on a straight line, so the graph of a linear equation in two variables is always a straight line. Two points are enough to draw the line, and a third point is used to check it. Every point on the line is a solution, and every solution is a point on the line. The equation y = 0 is the x-axis, x = 0 is the y-axis, x = k is parallel to the y-axis and y = k is parallel to the x-axis.",
    keyPoints: [
      "General form: ax + by + c = 0 with a and b not both zero",
      "It has infinitely many solutions, and its graph is a straight line",
      "Two points are enough to draw the line; plot a third to check",
      "y = 0 is the x-axis and x = 0 is the y-axis",
      "x = k is a line parallel to the y-axis; y = k is parallel to the x-axis",
    ],
    hinglishSummary:
      "Linear equation in two variables ka form ax + by + c = 0 hota hai, jisme a aur b dono ek saath zero nahi hote. Ek variable wali equation ka ek hi solution hota hai, lekin isme infinite solutions hote hain. Har solution ek pair (x, y) hota hai. Solution nikalne ke liye ek variable ki value rakho aur doosre ko solve karo. Har solution ko point ki tarah plot kar sakte hain, aur ye saare points ek seedhi line par aate hain. Isliye iska graph hamesha ek straight line hota hai. Line banane ke liye do points kaafi hain, aur teesra point check karne ke liye lete hain. Line ka har point ek solution hai. y = 0 x-axis ki equation hai aur x = 0 y-axis ki. x = k y-axis ke parallel hoti hai aur y = k x-axis ke parallel.",
    hinglishKeyPoints: [
      "Form yaad rakho: ax + by + c = 0",
      "Infinite solutions hote hain, graph hamesha straight line",
      "Line banane ke liye 2 points kaafi hain, 3rd point se check karo",
      "x-axis ki equation y = 0, y-axis ki equation x = 0",
      "x = 3 jaisi line y-axis ke parallel hoti hai, y = 2 x-axis ke parallel",
    ],
    mcqs: [
      ["A linear equation in two variables has", ["only one solution", "exactly two solutions", "infinitely many solutions", "no solution"], 2, "Every point on its line is a solution, so there are infinitely many solutions."],
      ["Which of the following is a solution of x + 2y = 6?", ["(2, 2)", "(1, 2)", "(3, 1)", "(0, 2)"], 0, "For (2, 2): 2 + 2 × 2 = 6. The other pairs do not satisfy the equation."],
      ["The graph of a linear equation in two variables is a", ["parabola", "circle", "straight line", "point"], 2, "The graph of ax + by + c = 0 is always a straight line."],
      ["The equation of the y-axis is", ["x = 0", "y = 0", "x = y", "x + y = 0"], 0, "Every point on the y-axis has x-coordinate 0."],
      ["If (2, k) is a solution of 3x + y = 10, then k is", ["2", "4", "6", "10"], 1, "3(2) + k = 10, so 6 + k = 10 and k = 4."],
    ],
  },
  "maths-5": {
    summary:
      "Euclid was a Greek mathematician who organised geometry in a logical way. He started with definitions, such as a point is that which has no part and a line is length without breadth. Then he stated axioms, which are general truths used in all of mathematics, and postulates, which are assumptions specific to geometry. For example, things equal to the same thing are equal to one another, and the whole is greater than the part. His postulates include that a straight line can be drawn between any two points and that all right angles are equal. Using these, he proved statements called theorems. Euclid's fifth postulate is about lines meeting on one side of a transversal. An equivalent form, called Playfair's axiom, says that for a line and a point not on it, there is exactly one line through the point parallel to the given line.",
    keyPoints: [
      "Euclid defined a point as that which has no part",
      "Axioms are general truths; postulates are assumptions specific to geometry",
      "Things equal to the same thing are equal to one another",
      "The whole is greater than the part",
      "Playfair's axiom: through a point not on a line, exactly one parallel line can be drawn",
    ],
    hinglishSummary:
      "Euclid ek Greek mathematician the jinhone geometry ko logic ke saath organise kiya. Unhone sabse pehle definitions diye, jaise point woh hai jiska koi part nahi hota aur line sirf length hai, breadth nahi. Phir unhone axioms aur postulates diye. Axioms har subject mein kaam aane wale general sach hain, jaise jo cheezein ek hi cheez ke barabar hon woh aapas mein barabar hoti hain, aur whole part se bada hota hai. Postulates sirf geometry ki assumptions hain, jaise kisi bhi do points ko ek straight line se jod sakte hain aur saare right angles barabar hote hain. In sabke use se jo statements prove hote hain unhe theorems kehte hain. Euclid ka fifth postulate parallel lines se juda hai. Uska aasan roop Playfair axiom hai: line ke bahar ke point se uske parallel sirf ek hi line ban sakti hai.",
    hinglishKeyPoints: [
      "Point woh hai jiska koi hissa (part) nahi hota",
      "Axiom = general sach, Postulate = geometry ki assumption",
      "Jo cheezein ek hi cheez ke barabar hon, woh aapas mein barabar hoti hain",
      "Whole (poora) part (hisse) se bada hota hai",
      "Playfair: line ke bahar ke point se uske parallel sirf ek line",
    ],
    mcqs: [
      ["Euclid defined a point as", ["that which has no part", "that which has length", "that which has breadth", "the centre of a circle"], 0, "In Euclid's definitions, a point is that which has no part."],
      ["“The whole is greater than the part” is an example of an", ["definition", "postulate", "axiom", "theorem"], 2, "It is one of Euclid's axioms (common notions)."],
      ["The number of lines that can pass through two distinct points is", ["0", "1", "2", "infinitely many"], 1, "Exactly one line passes through two distinct points."],
      ["A statement that is proved using axioms and postulates is called a", ["definition", "theorem", "axiom", "postulate"], 1, "Statements that are proved logically are called theorems."],
      ["According to Playfair's axiom, through a point not on a given line the number of lines parallel to it is", ["exactly one", "exactly two", "none", "infinitely many"], 0, "Playfair's axiom states that exactly one parallel line can be drawn."],
    ],
  },
  "maths-6": {
    summary:
      "Lines and Angles studies how angles behave when lines meet or cross. When a ray stands on a line, the two adjacent angles form a linear pair and add up to 180 degrees. When two lines intersect, the vertically opposite angles are equal. If a transversal cuts two parallel lines, then corresponding angles are equal, alternate interior angles are equal, and the interior angles on the same side of the transversal add up to 180 degrees. The converse is also true: if these angle pairs satisfy the conditions, the lines are parallel. In a triangle, the three angles always add up to 180 degrees, which is called the angle sum property. An exterior angle of a triangle equals the sum of its two interior opposite angles. Drawing a neat figure and marking all the known angles makes these problems easy.",
    keyPoints: [
      "Linear pair of angles adds up to 180°",
      "Vertically opposite angles are equal",
      "Parallel lines with a transversal: corresponding and alternate interior angles are equal; co-interior angles add up to 180°",
      "Angle sum of a triangle is 180°",
      "Exterior angle of a triangle = sum of the two interior opposite angles",
    ],
    hinglishSummary:
      "Lines and Angles chapter mein dekhte hain ki lines milne ya cross karne par angles kaise behave karte hain. Jab ek ray kisi line par khadi hoti hai, to dono adjacent angles linear pair banate hain aur unka sum 180° hota hai. Jab do lines intersect karti hain to saamne wale (vertically opposite) angles barabar hote hain. Agar transversal do parallel lines ko kaate, to corresponding angles barabar hote hain, alternate interior angles barabar hote hain, aur same side ke interior angles ka sum 180° hota hai. Ulta bhi sach hai: ye conditions poori hon to lines parallel hoti hain. Triangle ke teeno angles ka sum hamesha 180° hota hai. Triangle ka exterior angle uske do interior opposite angles ke sum ke barabar hota hai. Figure saaf banao aur diye hue angles mark karo, questions aasan ho jayenge.",
    hinglishKeyPoints: [
      "Linear pair: dono angles ka sum 180°",
      "Vertically opposite angles hamesha barabar",
      "Parallel lines + transversal: corresponding aur alternate angles barabar, co-interior ka sum 180°",
      "Triangle ke teen angles ka sum = 180°",
      "Exterior angle = andar ke do door wale (interior opposite) angles ka sum",
    ],
    mcqs: [
      ["The sum of the angles of a linear pair is", ["90°", "180°", "270°", "360°"], 1, "Angles of a linear pair lie on a straight line, so they add up to 180°."],
      ["Two lines intersect and one of the angles is 65°. Its vertically opposite angle is", ["25°", "65°", "115°", "180°"], 1, "Vertically opposite angles are equal."],
      ["If two parallel lines are cut by a transversal, the interior angles on the same side add up to", ["90°", "180°", "360°", "120°"], 1, "Co-interior (same side interior) angles are supplementary."],
      ["The angles of a triangle are in the ratio 1 : 2 : 3. The largest angle is", ["60°", "90°", "120°", "100°"], 1, "The angles are 30°, 60° and 90° because 180° ÷ 6 = 30°."],
      ["An exterior angle of a triangle is 110° and one interior opposite angle is 50°. The other interior opposite angle is", ["40°", "60°", "70°", "80°"], 1, "Exterior angle = sum of interior opposite angles, so 110° − 50° = 60°."],
    ],
  },
  "maths-7": {
    summary:
      "Two triangles are congruent when they have exactly the same shape and size, so all their corresponding sides and angles are equal. We can prove congruence using five rules: SAS, ASA, AAS, SSS and RHS. The rules AAA and SSA do not prove congruence. After proving two triangles congruent, we can say that their remaining corresponding parts are equal, and this is called CPCT. In an isosceles triangle, the angles opposite the equal sides are equal, and conversely, if two angles are equal then the sides opposite to them are equal. In any triangle, the sum of two sides is greater than the third side. The larger side of a triangle has the larger angle opposite to it, and the larger angle has the larger side opposite to it. Always write the congruence in the correct order of vertices.",
    keyPoints: [
      "Congruence rules: SAS, ASA, AAS, SSS and RHS",
      "AAA and SSA are not congruence rules",
      "CPCT: Corresponding Parts of Congruent Triangles are equal",
      "In a triangle, equal sides have equal opposite angles, and vice versa",
      "Sum of two sides > third side; the larger side has the larger opposite angle",
    ],
    hinglishSummary:
      "Do triangles congruent tab hote hain jab unka shape aur size bilkul same ho, yaani unki saari corresponding sides aur angles barabar hon. Congruence prove karne ke paanch rules hain: SAS, ASA, AAS, SSS aur RHS. AAA aur SSA se congruence prove nahi hota. Jab triangles congruent prove ho jayein, to unke baaki corresponding parts barabar likh sakte hain, ise CPCT kehte hain. Isosceles triangle mein barabar sides ke saamne wale angles barabar hote hain, aur ulta bhi sach hai. Kisi bhi triangle mein do sides ka sum teesri side se bada hota hai. Triangle mein badi side ke saamne bada angle hota hai, aur bade angle ke saamne badi side. Congruence likhte waqt vertices ka order sahi rakhna mat bhoolna.",
    hinglishKeyPoints: [
      "Rules yaad rakho: SAS, ASA, AAS, SSS, RHS",
      "AAA aur SSA se congruence prove nahi hota",
      "CPCT sirf congruent prove karne ke BAAD likhte hain",
      "Isosceles triangle: barabar sides ke opposite angles barabar",
      "Kisi bhi do sides ka sum teesri side se bada hona chahiye",
    ],
    mcqs: [
      ["Which of the following is NOT a rule for congruence of triangles?", ["SSS", "SAS", "AAA", "RHS"], 2, "Three equal angles only show similarity of shape, not congruence."],
      ["In triangle ABC, AB = AC and ∠B = 50°. Then ∠C is", ["40°", "50°", "80°", "130°"], 1, "Angles opposite equal sides are equal, so ∠C = ∠B = 50°."],
      ["Which set of lengths can form a triangle?", ["3 cm, 4 cm, 8 cm", "2 cm, 3 cm, 5 cm", "4 cm, 5 cm, 8 cm", "1 cm, 2 cm, 4 cm"], 2, "Only for 4, 5, 8 is the sum of the two smaller sides (9) greater than the third side (8)."],
      ["CPCT is used after we have proved that two triangles are", ["congruent", "similar", "equal in perimeter", "right-angled"], 0, "CPCT means corresponding parts of congruent triangles are equal."],
      ["In the RHS congruence rule, RHS stands for", ["Right angle – Hypotenuse – Side", "Right angle – Height – Side", "Ray – Hypotenuse – Side", "Right angle – Half – Side"], 0, "RHS applies to right-angled triangles: right angle, hypotenuse and one side."],
    ],
  },
  "maths-8": {
    summary:
      "A quadrilateral has four sides, and the sum of its four angles is 360 degrees. A parallelogram is a quadrilateral whose opposite sides are parallel. In a parallelogram, the opposite sides are equal, the opposite angles are equal, and the diagonals bisect each other. A quadrilateral is a parallelogram if one pair of opposite sides is both equal and parallel. A rectangle is a parallelogram with one right angle, and its diagonals are equal. A rhombus has all four sides equal, and its diagonals bisect each other at right angles. A square has all the properties of both a rectangle and a rhombus. The mid-point theorem states that the line segment joining the mid-points of two sides of a triangle is parallel to the third side and is half of it. Its converse is also true.",
    keyPoints: [
      "Angle sum of a quadrilateral is 360°",
      "Parallelogram: opposite sides and angles equal; diagonals bisect each other",
      "Rectangle: a parallelogram with a right angle; diagonals are equal",
      "Rhombus: all sides equal; diagonals bisect each other at right angles",
      "Mid-point theorem: the segment joining mid-points is parallel to the third side and half of it",
    ],
    hinglishSummary:
      "Quadrilateral ki chaar sides hoti hain aur uske chaaron angles ka sum 360° hota hai. Jis quadrilateral ki saamne wali sides parallel hon use parallelogram kehte hain. Parallelogram mein saamne ki sides barabar hoti hain, saamne ke angles barabar hote hain aur diagonals ek-doosre ko beech mein bisect karte hain. Agar kisi quadrilateral ki ek pair saamne ki sides barabar aur parallel ho, to woh parallelogram hota hai. Rectangle ek parallelogram hai jisme ek angle 90° hota hai aur uske diagonals barabar hote hain. Rhombus ki chaaron sides barabar hoti hain aur diagonals ek-doosre ko 90° par bisect karte hain. Square mein rectangle aur rhombus dono ki properties hoti hain. Mid-point theorem kehta hai ki triangle ki do sides ke mid-points ko jodne wali line teesri side ke parallel aur uski aadhi hoti hai. Iska converse bhi sach hai.",
    hinglishKeyPoints: [
      "Quadrilateral ke angles ka sum = 360°",
      "Parallelogram: saamne ki sides/angles barabar, diagonals ek-doosre ko bisect karte hain",
      "Rectangle: ek angle 90°, diagonals barabar",
      "Rhombus: saari sides barabar, diagonals 90° par bisect",
      "Mid-point theorem: parallel bhi aur aadhi bhi",
    ],
    mcqs: [
      ["The sum of the angles of a quadrilateral is", ["180°", "270°", "360°", "540°"], 2, "A quadrilateral splits into two triangles, so the sum is 2 × 180° = 360°."],
      ["The diagonals of a parallelogram", ["are always equal", "bisect each other", "are always perpendicular", "do none of these"], 1, "A key property of a parallelogram is that its diagonals bisect each other."],
      ["Which quadrilateral has diagonals that bisect each other at right angles?", ["Rectangle", "Rhombus", "Trapezium", "Kite"], 1, "A rhombus has diagonals that bisect each other at right angles."],
      ["In triangle ABC, D and E are the mid-points of AB and AC and BC = 10 cm. Then DE is", ["5 cm", "10 cm", "20 cm", "2.5 cm"], 0, "By the mid-point theorem, DE = ½ BC = 5 cm."],
      ["The opposite angles of a parallelogram are", ["supplementary", "equal", "complementary", "unequal"], 1, "In a parallelogram, opposite angles are equal."],
    ],
  },
  "maths-9": {
    summary:
      "This chapter compares the areas of triangles and parallelograms that stand on the same base and lie between the same parallel lines. The area of a parallelogram is its base multiplied by its height. Parallelograms on the same base and between the same parallels have equal areas, because they have the same base and the same height. If a triangle and a parallelogram are on the same base and between the same parallels, then the area of the triangle is half the area of the parallelogram. Similarly, triangles on the same base and between the same parallels have equal areas, and triangles with equal areas on the same base lie between the same parallels. A median of a triangle divides it into two triangles of equal area. These results are used to prove many area-based theorems, so draw the parallels clearly and mark the common base.",
    keyPoints: [
      "Area of a parallelogram = base × corresponding height",
      "Parallelograms on the same base and between the same parallels have equal area",
      "A triangle on the same base and between the same parallels as a parallelogram has half its area",
      "Triangles on the same base and between the same parallels have equal area",
      "A median divides a triangle into two triangles of equal area",
    ],
    hinglishSummary:
      "Is chapter mein triangles aur parallelograms ke areas ki tulna hoti hai jab woh same base par aur same parallel lines ke beech mein hon. Parallelogram ka area base × height hota hai. Same base aur same parallels ke beech ke parallelograms ka area barabar hota hai, kyunki unka base aur height dono same hote hain. Agar triangle aur parallelogram same base par aur same parallels ke beech mein hon, to triangle ka area parallelogram ke area ka aadha hota hai. Isi tarah, same base aur same parallels ke beech ke triangles ka area barabar hota hai. Triangle ki median use do barabar area wale triangles mein baant deti hai. In results se bahut saare theorems prove hote hain. Figure banate waqt parallel lines aur common base ko saaf dikhao.",
    hinglishKeyPoints: [
      "Parallelogram ka area = base × height",
      "Same base + same parallels ke parallelograms ka area barabar",
      "Same base + same parallels ka triangle = parallelogram ka aadha",
      "Same base + same parallels ke triangles ka area barabar",
      "Median triangle ko do equal area wale triangles mein todti hai",
    ],
    mcqs: [
      ["The area of a parallelogram with base 8 cm and height 5 cm is", ["13 cm²", "20 cm²", "40 cm²", "80 cm²"], 2, "Area = base × height = 8 × 5 = 40 cm²."],
      ["A triangle and a parallelogram are on the same base and between the same parallels. The area of the triangle is", ["equal to the parallelogram", "half of the parallelogram", "double the parallelogram", "one-third of the parallelogram"], 1, "The triangle's area is half the area of the parallelogram."],
      ["A median of a triangle divides it into two triangles of", ["equal perimeter", "equal area", "equal angles", "unequal area"], 1, "A median bisects the base, and both triangles have the same height, so their areas are equal."],
      ["Parallelograms on the same base and between the same parallels are", ["equal in area", "double in area", "half in area", "different in area"], 0, "They have the same base and the same height, so their areas are equal."],
      ["The area of triangle ABC is 24 cm² and D is the mid-point of BC. The area of triangle ABD is", ["6 cm²", "12 cm²", "24 cm²", "48 cm²"], 1, "AD is a median, so it divides the triangle into two equal parts of 12 cm² each."],
    ],
  },
  "maths-10": {
    summary:
      "Circles studies the properties of chords, arcs and angles in a circle. Equal chords of a circle subtend equal angles at the centre, and chords that subtend equal angles at the centre are equal. Equal chords are at equal distances from the centre. The perpendicular drawn from the centre to a chord bisects the chord, and the line joining the centre to the mid-point of a chord is perpendicular to it. The angle subtended by an arc at the centre is double the angle subtended by it at any point on the remaining part of the circle. Angles in the same segment of a circle are equal, and the angle in a semicircle is a right angle. A quadrilateral whose four vertices lie on a circle is called a cyclic quadrilateral, and its opposite angles add up to 180 degrees.",
    keyPoints: [
      "Equal chords subtend equal angles at the centre and are equidistant from the centre",
      "The perpendicular from the centre to a chord bisects the chord",
      "Angle at the centre = 2 × angle at the circumference on the same arc",
      "Angles in the same segment are equal; the angle in a semicircle is 90°",
      "Opposite angles of a cyclic quadrilateral are supplementary (sum 180°)",
    ],
    hinglishSummary:
      "Circles chapter mein chord, arc aur angles ke rules padhte hain. Circle ke barabar chords centre par barabar angle banate hain, aur jo chords centre par barabar angle banayein woh barabar hote hain. Barabar chords centre se barabar doori par hote hain. Centre se chord par khincha gaya perpendicular chord ko bisect karta hai. Ek arc centre par jo angle banata hai woh circle ke bache hue hisse ke kisi bhi point par bane angle se double hota hai. Same segment ke angles barabar hote hain aur semicircle ka angle hamesha 90° hota hai. Jis quadrilateral ke chaaron vertices circle par ho use cyclic quadrilateral kehte hain, aur uske saamne ke angles ka sum 180° hota hai. Exam mein in theorems ke proofs aur numerical dono aate hain.",
    hinglishKeyPoints: [
      "Barabar chords = barabar angle at centre = centre se barabar doori",
      "Centre se chord par perpendicular chord ko bisect karta hai",
      "Centre par angle = circumference par angle ka double",
      "Same segment ke angles barabar, semicircle ka angle 90°",
      "Cyclic quadrilateral ke opposite angles ka sum 180°",
    ],
    mcqs: [
      ["The angle in a semicircle is", ["60°", "90°", "120°", "180°"], 1, "The angle in a semicircle is always a right angle."],
      ["The opposite angles of a cyclic quadrilateral are", ["equal", "complementary", "supplementary", "unequal"], 2, "They add up to 180°, so they are supplementary."],
      ["An arc subtends an angle of 80° at the centre. The angle it subtends at a point on the remaining part of the circle is", ["40°", "80°", "160°", "20°"], 0, "The angle at the centre is double, so the other angle is 80° ÷ 2 = 40°."],
      ["The perpendicular from the centre of a circle to a chord of length 8 cm divides the chord into two parts of length", ["4 cm each", "8 cm each", "3 cm each", "2 cm each"], 0, "The perpendicular from the centre bisects the chord, so each part is 4 cm."],
      ["The longest chord of a circle is its", ["radius", "diameter", "tangent", "arc"], 1, "The diameter passes through the centre and is the longest chord."],
    ],
  },
  "maths-11": {
    summary:
      "Constructions teaches us to draw accurate figures using only an unmarked ruler and a compass. We learn to construct the bisector of a given angle and the perpendicular bisector of a line segment. We also construct angles such as 60 degrees by using an arc, 90 degrees by drawing a perpendicular, and then 30, 45 and 15 degrees by bisecting these angles. The second part deals with triangles. We can construct a triangle when we know its base, one base angle and the sum of the other two sides, or the base, one base angle and the difference of the other two sides, or its perimeter and two base angles. Each construction should be written with clear steps, and the arcs should be left visible. The justification of each step follows from congruence of triangles.",
    keyPoints: [
      "Only an unmarked ruler and a compass are used",
      "Angle bisector: draw arcs from the arms, then arcs from those points to meet",
      "Perpendicular bisector: arcs of the same radius (more than half the segment) from both ends",
      "60° is made with an equilateral arc; bisect it to get 30°, and bisect 90° to get 45°",
      "Triangle constructions: base + sum of sides + base angle; base + difference of sides + base angle; perimeter + two base angles",
    ],
    hinglishSummary:
      "Constructions chapter mein hum sirf bina marks wale ruler aur compass se sahi figures banana seekhte hain. Pehle angle ka bisector aur line segment ka perpendicular bisector banate hain. Phir 60° arc se, 90° perpendicular se, aur bisect karke 30°, 45° aur 15° jaise angles banate hain. Doosre hisse mein triangles banate hain. Triangle tab ban sakta hai jab base, ek base angle aur baaki do sides ka sum diya ho. Ya base, ek base angle aur baaki do sides ka difference diya ho. Ya perimeter aur do base angles diye hon. Har construction ke steps saaf likho aur arcs mitao mat, exam mein marks inhi par milte hain. Har step ka reason triangles ki congruence se aata hai.",
    hinglishKeyPoints: [
      "Sirf ruler (bina marks) aur compass allowed hai",
      "Angle bisector ke liye arms par arcs lagao, phir un points se arcs cross karo",
      "Perpendicular bisector: dono end se same radius ke arcs (aadhe se zyada)",
      "60° banao, bisect karke 30° milega; 90° bisect karke 45°",
      "Triangle: base + sides ka sum + base angle ya perimeter + do base angles",
    ],
    mcqs: [
      ["Constructions in Class 9 are done using", ["a protractor and ruler", "an unmarked ruler and a compass", "set squares only", "a compass only"], 1, "Only an unmarked ruler and a compass are allowed."],
      ["A 30° angle is constructed by", ["bisecting a 60° angle", "bisecting a 90° angle", "doubling a 60° angle", "adding 60° and 90°"], 0, "Half of 60° is 30°, so we bisect a 60° angle."],
      ["Every point on the perpendicular bisector of a segment AB is equidistant from", ["A and B", "only A", "only B", "no point"], 0, "The perpendicular bisector is the set of points at equal distance from both A and B."],
      ["Which data is enough to construct a triangle?", ["All three angles", "Base, sum of the other two sides and one base angle", "Two sides only", "One side only"], 1, "Base, sum of the other two sides and one base angle are a standard construction case."],
      ["The bisector of an angle divides it into", ["two equal angles", "two right angles", "two unequal angles", "three parts"], 0, "An angle bisector splits the angle into two equal parts."],
    ],
  },
  "maths-12": {
    summary:
      "Heron's formula lets us find the area of a triangle when we know all three sides but not the height. If the sides are a, b and c, first find the semi-perimeter s, which is (a + b + c) divided by 2. Then the area is the square root of s(s − a)(s − b)(s − c). For example, a triangle with sides 13, 14 and 15 has s equal to 21, and its area is the square root of 21 × 8 × 7 × 6, which is 84 square units. For an equilateral triangle with side a, the area is (√3/4) a². To find the area of a quadrilateral, draw a diagonal, split it into two triangles, find each area using Heron's formula and add them. Always write the units, and check the sides before using the formula.",
    keyPoints: [
      "Semi-perimeter s = (a + b + c) / 2",
      "Area = √[s(s − a)(s − b)(s − c)]",
      "Equilateral triangle: area = (√3 / 4) × side²",
      "Use it when all three sides are known but the height is not",
      "Quadrilateral: split it into two triangles using a diagonal, then add the areas",
    ],
    hinglishSummary:
      "Jab triangle ki teeno sides pata hon par height na pata ho, tab Heron's formula se area nikalte hain. Agar sides a, b aur c hain, to pehle semi-perimeter s = (a + b + c) / 2 nikalo. Phir area = √[s(s − a)(s − b)(s − c)] hota hai. Jaise 13, 14 aur 15 sides wale triangle mein s = 21 aata hai, aur area √(21 × 8 × 7 × 6) = 84 square units hota hai. Equilateral triangle ki side a ho to uska area (√3/4) a² hota hai. Quadrilateral ka area nikalne ke liye ek diagonal kheencho, use do triangles mein todo, har triangle ka area Heron's formula se nikalo aur dono jodo. Answer mein units likhna mat bhoolna. Formula lagane se pehle sides ek baar check kar lo.",
    hinglishKeyPoints: [
      "Pehle s = (a+b+c)/2 nikalo",
      "Area = √[s(s−a)(s−b)(s−c)]",
      "Equilateral triangle ka area = (√3/4) × side²",
      "Height nahi pata aur teeno sides pata hain to Heron's formula lagao",
      "Quadrilateral ko diagonal se do triangles mein todo aur areas jodo",
    ],
    mcqs: [
      ["The semi-perimeter of a triangle with sides 5 cm, 12 cm and 13 cm is", ["15 cm", "30 cm", "10 cm", "18 cm"], 0, "s = (5 + 12 + 13) ÷ 2 = 15 cm."],
      ["The area of a triangle with sides 3 cm, 4 cm and 5 cm is", ["6 cm²", "12 cm²", "10 cm²", "7.5 cm²"], 0, "s = 6, area = √(6 × 3 × 2 × 1) = √36 = 6 cm²."],
      ["The area of an equilateral triangle of side 4 cm is", ["4√3 cm²", "8√3 cm²", "16√3 cm²", "2√3 cm²"], 0, "Area = (√3/4) × 4² = 4√3 cm²."],
      ["Heron's formula is used to find the area of a triangle when", ["all three sides are known", "only the angles are known", "only the radius is known", "the triangle is right-angled only"], 0, "It needs only the three side lengths."],
      ["The area of a triangle with sides 13 cm, 14 cm and 15 cm is", ["84 cm²", "42 cm²", "168 cm²", "100 cm²"], 0, "s = 21, area = √(21 × 8 × 7 × 6) = √7056 = 84 cm²."],
    ],
  },
  "maths-13": {
    summary:
      "Surface Areas and Volumes deals with solid shapes. Surface area is the total area of all the faces of a solid, while the curved or lateral surface area leaves out the top and bottom. For a cuboid the total surface area is 2(lb + bh + hl) and the volume is l × b × h. A cube of side a has surface area 6a² and volume a³. A cylinder has curved surface area 2πrh, total surface area 2πr(r + h) and volume πr²h. A cone has slant height l equal to the square root of r² + h², curved surface area πrl and volume one-third πr²h. A sphere has surface area 4πr² and volume four-thirds πr³. A hemisphere has curved surface area 2πr², total surface area 3πr² and volume two-thirds πr³. Learn the formulas carefully and keep the units consistent.",
    keyPoints: [
      "Cuboid: TSA = 2(lb + bh + hl), volume = l × b × h; cube: TSA = 6a², volume = a³",
      "Cylinder: CSA = 2πrh, TSA = 2πr(r + h), volume = πr²h",
      "Cone: slant height l = √(r² + h²), CSA = πrl, TSA = πr(r + l), volume = ⅓πr²h",
      "Sphere: surface area = 4πr², volume = ⁴⁄₃πr³",
      "Hemisphere: CSA = 2πr², TSA = 3πr², volume = ⅔πr³",
    ],
    hinglishSummary:
      "Surface Areas and Volumes chapter 3D shapes ke baare mein hai. Surface area solid ki saari faces ka total area hota hai, jabki curved ya lateral surface area mein upar aur neeche ke flat hisse nahi gine jate. Cuboid ka total surface area 2(lb + bh + hl) aur volume l × b × h hota hai. Cube ka surface area 6a² aur volume a³ hota hai. Cylinder ka curved surface area 2πrh, total surface area 2πr(r + h) aur volume πr²h hota hai. Cone mein pehle slant height l = √(r² + h²) nikalte hain, phir curved surface area πrl aur volume ⅓πr²h hota hai. Sphere ka surface area 4πr² aur volume ⁴⁄₃πr³ hota hai. Hemisphere ka curved surface area 2πr², total surface area 3πr² aur volume ⅔πr³ hota hai. Formulas achhe se yaad karo aur units same rakho.",
    hinglishKeyPoints: [
      "Cube: TSA = 6a², volume = a³. Cuboid: TSA = 2(lb+bh+hl), volume = lbh",
      "Cylinder: CSA = 2πrh, TSA = 2πr(r+h), volume = πr²h",
      "Cone: pehle l = √(r²+h²), CSA = πrl, volume = ⅓πr²h",
      "Sphere: surface area 4πr², volume ⁴⁄₃πr³",
      "Hemisphere: CSA 2πr², TSA 3πr², volume ⅔πr³",
    ],
    mcqs: [
      ["The volume of a cube of side 3 cm is", ["9 cm³", "18 cm³", "27 cm³", "81 cm³"], 2, "Volume = a³ = 3³ = 27 cm³."],
      ["The curved surface area of a cylinder of radius r and height h is", ["πr²h", "2πrh", "2πr(r + h)", "πrl"], 1, "CSA of a cylinder = 2πrh."],
      ["The slant height of a cone with radius 3 cm and height 4 cm is", ["5 cm", "7 cm", "12 cm", "25 cm"], 0, "l = √(3² + 4²) = √25 = 5 cm."],
      ["The surface area of a sphere of radius r is", ["4πr²", "2πr²", "⁴⁄₃πr³", "3πr²"], 0, "The surface area of a sphere is 4πr²."],
      ["The volume of a cone compared with a cylinder of the same base and height is", ["one-third", "half", "double", "equal"], 0, "Volume of cone = ⅓πr²h, which is one-third of the cylinder's πr²h."],
    ],
  },
  "maths-14": {
    summary:
      "Statistics is the study of collecting, organising, presenting and interpreting data. Raw data is arranged in a frequency distribution table, and for large data we group it into classes. Data can be shown using a bar graph, a histogram or a frequency polygon. A histogram has rectangles with no gaps between them, and a frequency polygon is drawn by joining the mid-points of the tops of the bars. The class mark of a class is the average of its upper and lower limits. To summarise the data we use measures of central tendency. The mean is the sum of all observations divided by their number. The median is the middle value when the data is arranged in order, and for an even number of observations it is the average of the two middle values. The mode is the observation that occurs most often. The range is the highest value minus the lowest.",
    keyPoints: [
      "Mean = sum of all observations ÷ number of observations",
      "Median is the middle value after arranging the data in order",
      "Mode is the observation with the highest frequency",
      "Histograms have bars without gaps; a frequency polygon joins the mid-points of the class tops",
      "Range = highest − lowest; class mark = (upper limit + lower limit) / 2",
    ],
    hinglishSummary:
      "Statistics mein data ko collect karke organise karte hain, graph se dikhate hain aur uska matlab nikalte hain. Raw data ko frequency distribution table mein likhte hain, aur bade data ko classes mein baant dete hain. Data ko bar graph, histogram ya frequency polygon se dikha sakte hain. Histogram ke rectangles ke beech gap nahi hota, aur frequency polygon bars ke upar ke mid-points ko jodkar banta hai. Kisi class ka class mark uski upper aur lower limit ka average hota hai. Data ko ek number mein samajhne ke liye central tendency ke measures lete hain. Mean saari values ka sum ÷ values ki ginti hota hai. Median data ko order mein lagane par beech wali value hoti hai, aur values ki ginti even ho to beech ki do values ka average. Mode woh value hai jo sabse zyada baar aati hai. Range sabse badi value minus sabse chhoti value hoti hai.",
    hinglishKeyPoints: [
      "Mean = saari values ka sum ÷ values ki ginti",
      "Median = order mein lagane ke baad beech wali value",
      "Mode = jo value sabse zyada baar aaye",
      "Histogram ke bars ke beech gap nahi hota",
      "Range = sabse badi − sabse chhoti; class mark = (upper + lower) / 2",
    ],
    mcqs: [
      ["The mean of 2, 4, 6 and 8 is", ["4", "5", "6", "20"], 1, "Sum = 20 and there are 4 observations, so the mean = 20 ÷ 4 = 5."],
      ["The median of 3, 7, 5, 9, 1 is", ["3", "5", "7", "9"], 1, "In order the data is 1, 3, 5, 7, 9, and the middle value is 5."],
      ["The mode of 2, 3, 3, 4, 5, 3, 6 is", ["2", "3", "4", "5"], 1, "The value 3 occurs the most times (three times)."],
      ["The class mark of the class 10–20 is", ["10", "15", "20", "30"], 1, "Class mark = (10 + 20) ÷ 2 = 15."],
      ["The range of the data 4, 12, 9, 20, 7 is", ["8", "16", "20", "4"], 1, "Range = highest − lowest = 20 − 4 = 16."],
    ],
  },
  "maths-15": {
    summary:
      "Probability measures how likely it is that an event will happen. In this chapter we study the experimental or empirical approach, where we perform an experiment many times and record the results. The probability of an event E is the number of trials in which E happens divided by the total number of trials. For example, if a coin is tossed 100 times and a head comes up 55 times, then the probability of a head is 55/100. The probability of any event always lies between 0 and 1. An event that cannot happen has probability 0, and an event that is certain to happen has probability 1. The sum of the probabilities of all the possible outcomes of an experiment is 1, so the probability of E plus the probability of not E equals 1. The more trials we do, the more reliable the probability becomes.",
    keyPoints: [
      "Empirical probability P(E) = number of trials where E occurs ÷ total number of trials",
      "Probability always lies between 0 and 1",
      "Impossible event has probability 0; sure event has probability 1",
      "P(E) + P(not E) = 1",
      "The probabilities of all outcomes of an experiment add up to 1",
    ],
    hinglishSummary:
      "Probability batati hai ki koi event hone ke kitne chances hain. Is chapter mein hum experimental ya empirical approach padhte hain, jisme experiment bahut baar karke results note karte hain. Event E ki probability = jitni baar E hua ÷ total trials. Jaise agar coin 100 baar uchhala aur head 55 baar aaya, to head ki probability 55/100 hai. Kisi bhi event ki probability hamesha 0 se 1 ke beech hoti hai. Jo event ho hi nahi sakta uski probability 0 hoti hai, aur jo pakka hoga uski probability 1 hoti hai. Ek experiment ke saare possible outcomes ki probabilities ka sum 1 hota hai, isliye P(E) + P(E nahi hua) = 1. Jitne zyada trials karte hain, probability utni hi bharosemand hoti hai.",
    hinglishKeyPoints: [
      "P(E) = event kitni baar hua ÷ total trials",
      "Probability 0 se 1 ke beech hi hoti hai",
      "Impossible event ki probability 0, sure event ki 1",
      "P(E) + P(E nahi hua) = 1",
      "Saare outcomes ki probabilities ka sum 1 hota hai",
    ],
    mcqs: [
      ["Which of the following cannot be the probability of an event?", ["0", "1/2", "1", "1.5"], 3, "Probability always lies between 0 and 1, so 1.5 is not possible."],
      ["A coin is tossed 100 times and a head comes up 55 times. The empirical probability of getting a tail is", ["0.45", "0.55", "0.5", "0.05"], 0, "Tails = 100 − 55 = 45, so the probability is 45/100 = 0.45."],
      ["The probability of a sure event is", ["0", "0.5", "1", "2"], 2, "A sure event always happens, so its probability is 1."],
      ["If P(E) = 0.3, then P(not E) is", ["0.3", "0.7", "1.3", "0"], 1, "P(not E) = 1 − 0.3 = 0.7."],
      ["A die is thrown 60 times and 6 appears 12 times. The empirical probability of getting a 6 is", ["1/5", "1/6", "1/12", "12"], 0, "Probability = 12/60 = 1/5."],
    ],
  },
};
