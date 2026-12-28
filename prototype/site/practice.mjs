// Practice for Units 3, 4 and 5. Every number is worked out here, so the answers and exam lines always agree.
import { propInterval, propTest, twoPropInterval, twoPropTest, chiSquare, meanInterval, meanTest, twoMeanInterval, twoMeanTest, summary, regression } from "./stats.mjs";

const n = (x, d = 4) => x.toFixed(d).replace("-", "−");
const interval = (q, i, level, what, d = 4) => ({
  q: `${q} Find the lower end of a ${level}% confidence interval.`, answer: i.lower,
  examLine: `We are ${level}% confident that the interval from ${n(i.lower, d)} to ${n(i.upper, d)} captures ${what}.`,
  badLine: `(${n(i.lower, d)}, ${n(i.upper, d)})`, badWhy: "doesn’t say what the numbers mean",
});
const end = (p, claim) => p < 0.05
  ? `Because the p-value of ${n(p)} is less than 0.05, we reject H₀. There is convincing evidence that ${claim}.`
  : `Because the p-value of ${n(p)} is greater than 0.05, we fail to reject H₀. There is not convincing evidence that ${claim}.`;
const test = (q, stat, p, claim) => ({
  q: `${q} Find the p-value.`, answer: p, probability: true,
  examLine: `${stat}. ${end(p, claim)}`,
  badLine: p < 0.05 ? `p = ${n(p)}, so it’s true.` : `p = ${n(p)}, so we accept H₀.`,
  badWhy: p < 0.05 ? "doesn’t compare with α or give a conclusion in context" : "never accept H₀, and give the conclusion in context",
});
const z = (t) => `z ≈ ${n(t.stat, 2)}`, t = (x) => `t ≈ ${n(x.stat, 2)}, df ${Number.isInteger(x.df) ? `= ${x.df}` : `≈ ${n(x.df, 1)}`}`;
const T = {
  a: propTest(0.5, 116, 200), b: propTest(0.15, 14, 120), c: propTest(0.6, 170, 250),
  d: twoPropTest(48, 80, 39, 85), e: twoPropTest(30, 150, 42, 160), f: twoPropTest(90, 200, 70, 200),
  g: meanTest(8, 8.3, 1.1, 45), h: meanTest(30, 28.6, 5.2, 50), i: meanTest(70, 71.2, 6.5, 32),
  j: twoMeanTest(82.4, 7.5, 34, 78.9, 8.1, 36), k: twoMeanTest(12.1, 3.2, 40, 13.0, 2.9, 42), l: twoMeanTest(5.6, 1.4, 50, 4.9, 1.7, 45),
};
const X1 = [[40, 30], [25, 45]], X2 = [[20, 15, 25], [18, 22, 20]], X3 = [[34, 26, 20], [18, 25, 27]], C1 = chiSquare(X1), C2 = chiSquare(X2), C3 = chiSquare(X3);
const pairs = (list) => { const s = summary(list); return meanTest(0, s.mean, s.sd, s.n); };
const P1 = pairs([2, 4, -1, 3, 5, -2, 2]), P2 = pairs([-3, 1, -4, -2, 0, -5, 2, -1]);
const temp = regression([10, 15, 20, 25, 30], [22, 31, 45, 52, 65]), age = regression([1, 3, 4, 6, 8], [18, 15, 13, 10, 5]);

export const PRACTICE = {
  "one-prop-interval": [
    interval("In a random sample of 150 voters, 87 support a new park.", propInterval(87, 150, 0.95), 95, "the true proportion of all voters who support the park"),
    interval("In a random sample of 400 phones from a large factory, 36 are scratched.", propInterval(36, 400, 0.99), 99, "the true proportion of all phones from the factory that are scratched"),
    interval("In a random sample of 90 teens in a city, 63 play a sport.", propInterval(63, 90, 0.9), 90, "the true proportion of all teens in the city who play a sport"),
  ],
  "one-prop-test": [
    test("In a random sample of 200 residents, 116 want a longer library day. Do more than half of all residents want it?", z(T.a), T.a.right, "more than half of all residents want a longer library day"),
    test("A company says 15% of its packages arrive late. In a random sample of 120, 14 are late. Is the true proportion less than 15%?", z(T.b), T.b.left, "less than 15% of all packages arrive late"),
    test("Last year 60% of students walked to school. In a random sample of 250 students this year, 170 walk. Has the proportion changed?", z(T.c), T.c.two, "the proportion of all students who walk to school has changed"),
  ],
  "two-prop-interval": [
    interval("In separate random samples, 72 of 110 cat owners and 60 of 125 dog owners work from home. Use cat − dog.", twoPropInterval(72, 110, 60, 125, 0.95), 95, "the true difference (cat − dog) in the proportions of owners who work from home"),
    interval("In separate random samples, 45 of 150 people in Town A and 38 of 160 in Town B ride a bike to work. Use A − B.", twoPropInterval(45, 150, 38, 160, 0.95), 95, "the true difference (Town A − Town B) in the proportions who ride a bike to work"),
    interval("In separate random samples, 130 of 200 seniors and 96 of 180 freshmen eat breakfast. Use seniors − freshmen.", twoPropInterval(130, 200, 96, 180, 0.9), 90, "the true difference (seniors − freshmen) in the proportions who eat breakfast"),
  ],
  "two-prop-test": [
    test("Volunteers were randomly assigned to an app or a workbook. 48 of 80 app users and 39 of 85 workbook users passed. Is the app’s pass rate higher?", z(T.d), T.d.right, "the app gives a higher pass rate than the workbook for people like these"),
    test("In separate random samples, 30 of 150 adults and 42 of 160 teens skipped lunch. Is the proportion lower for adults?", z(T.e), T.e.left, "a smaller proportion of adults than teens skip lunch"),
    test("A website randomly showed visitors a red or a blue button. 90 of 200 clicked red and 70 of 200 clicked blue. Is there a difference?", z(T.f), T.f.two, "the two button colors get different click rates from visitors like these"),
  ],
  "chi-square": [
    test("A random sample of 140 people was sorted by age and whether they shop online. Under 40: 40 yes, 30 no. 40 and over: 25 yes, 45 no. Is there an association?", `χ² ≈ ${n(C1.stat, 2)}, df = ${C1.df}`, C1.p, "there is an association between age and shopping online"),
    test("A random sample of 120 students was sorted by grade and favorite season (summer, fall, winter). Juniors: 20, 15, 25. Seniors: 18, 22, 20. Is there an association?", `χ² ≈ ${n(C2.stat, 2)}, df = ${C2.df}`, C2.p, "there is an association between grade and favorite season"),
    test("In separate random samples, 80 people in Town A and 70 in Town B said how they get to work (car, bus, bike). Town A: 34, 26, 20. Town B: 18, 25, 27. Is the distribution different in the two towns?", `χ² ≈ ${n(C3.stat, 2)}, df = ${C3.df}`, C3.p, "the distribution of how people get to work is different in the two towns"),
  ],
  "one-mean-interval": [
    interval("A random sample of 50 apples from a large orchard has a mean weight of 152 grams and an SD of 14 grams.", meanInterval(152, 14, 50, 0.95), 95, "the true mean weight, in grams, of all apples in the orchard", 2),
    interval("A random sample of 32 drivers in a city has a mean trip of 24.5 minutes and an SD of 6.3 minutes.", meanInterval(24.5, 6.3, 32, 0.99), 99, "the true mean trip time, in minutes, of all drivers in the city", 2),
    interval("A random sample of 64 calls to a help line has a mean length of 7.2 minutes and an SD of 2.4 minutes.", meanInterval(7.2, 2.4, 64, 0.9), 90, "the true mean length, in minutes, of all calls to the help line", 3),
  ],
  "one-mean-test": [
    test("A random sample of 45 employees works a mean of 8.3 hours a day, with an SD of 1.1. Is the true mean more than 8 hours?", t(T.g), T.g.right, "the mean work day of all employees is more than 8 hours"),
    test("A battery is supposed to last 30 hours. A random sample of 50 lasts a mean of 28.6 hours, with an SD of 5.2. Is the true mean less than 30?", t(T.h), T.h.left, "the mean life of all batteries is less than 30 hours"),
    test("A random sample of 32 people has a mean resting pulse of 71.2, with an SD of 6.5. Is the true mean different from 70?", t(T.i), T.i.two, "the mean resting pulse of all people in the population is different from 70"),
  ],
  "matched-pairs": [
    test("Seven randomly chosen runners were timed with old and new shoes. The differences in seconds (old − new) are 2, 4, −1, 3, 5, −2, 2. Are the new shoes faster, on average?", t(P1), P1.right, "runners are faster in the new shoes, on average"),
    test("Eight randomly chosen teens tried a no-phone hour. The differences in screen time, in hours a week (after − before), are −3, 1, −4, −2, 0, −5, 2, −1. Did screen time go down, on average?", t(P2), P2.left, "screen time goes down with a no-phone hour, on average"),
  ],
  "two-mean-interval": [
    interval("Two separate random samples of bags. Brand A: n = 40, mean 50.6 g, SD 2.1. Brand B: n = 38, mean 49.2 g, SD 2.6. Use A − B.", twoMeanInterval(50.6, 2.1, 40, 49.2, 2.6, 38, 0.95), 95, "the true difference (Brand A − Brand B) in mean weight, in grams"),
    interval("Two separate random samples of students. Juniors: n = 36, mean 3.4 hours of homework, SD 1.2. Freshmen: n = 41, mean 2.5, SD 0.9. Use juniors − freshmen.", twoMeanInterval(3.4, 1.2, 36, 2.5, 0.9, 41, 0.95), 95, "the true difference (juniors − freshmen) in mean hours of homework"),
  ],
  "two-mean-test": [
    test("Volunteers were randomly assigned to study with or without music. Quiet: n = 34, mean 82.4, SD 7.5. Music: n = 36, mean 78.9, SD 8.1. Is the mean higher without music?", t(T.j), T.j.right, "the mean score is higher without music for people like these"),
    test("Two separate random samples of tomato plants. Shade: n = 40, mean 12.1 tomatoes, SD 3.2. Sun: n = 42, mean 13.0, SD 2.9. Is the mean lower in the shade?", t(T.k), T.k.left, "the mean number of tomatoes is lower in the shade"),
    test("Two separate random samples of teens. City: n = 50, mean 5.6 hours of screen time, SD 1.4. Country: n = 45, mean 4.9, SD 1.7. Is there a difference?", t(T.l), T.l.two, "the mean screen time of city teens and country teens is different"),
  ],
  scatterplot: [
    { q: "Hours of sun: 2, 4, 5, 7, 8, 9. Plant height in cm: 11, 15, 17, 8, 23, 25. One point is far from the pattern. How many hours of sun did it get?", answer: 7, examLine: "There is a strong, positive, linear association between hours of sun and plant height, except for one unusual point at 7 hours and 8 cm.", badLine: "It goes up.", badWhy: "doesn’t name the variables or describe the form, strength or unusual points" },
    { q: "Car age in years: 1, 2, 4, 5, 7. Price in thousands of dollars: 24, 21, 16, 14, 9. What is the price of the oldest car, in thousands of dollars?", answer: 9, examLine: "There is a strong, negative, linear association between car age and price, with no unusual points.", badLine: "Strong negative correlation.", badWhy: "doesn’t name the variables" },
  ],
  "regression-line": [
    { q: "Temperature in °C: 10, 15, 20, 25, 30. Ice creams sold: 22, 31, 45, 52, 65. Find the slope of the regression line for predicting sales.", answer: temp.b, examLine: `For each additional degree Celsius, the predicted number of ice creams sold increases by about ${n(temp.b, 2)}.`, badLine: `The slope is ${n(temp.b, 2)}.`, badWhy: "not in context, and doesn’t say “predicted”" },
    { q: "Age of a laptop in years: 1, 3, 4, 6, 8. Battery life in hours: 18, 15, 13, 10, 5. Predict the battery life of a 5-year-old laptop.", answer: age.at(5), examLine: `predicted battery life = ${n(age.a, 2)} − ${n(-age.b, 3)}(5) ≈ ${n(age.at(5), 2)} hours`, badLine: `y = ${n(age.at(5), 2)}`, badWhy: "doesn’t show the equation or name what y is" },
    { q: "A regression of weight on height has r = 0.80. What is r²?", answer: 0.64, examLine: "About 64% of the variation in weight is explained by the linear relationship with height.", badLine: "The line is 64% correct.", badWhy: "that isn’t what r² means" },
  ],
  "residual-plot": [
    { q: "The regression line is: predicted price = 26.1 − 2.4(age), in thousands of dollars. A 4-year-old car costs 15 thousand dollars. Find its residual, in thousands of dollars.", answer: 15 - (26.1 - 9.6), examLine: "Residual = actual − predicted = 15 − 16.5 = −1.5 thousand dollars. The line predicted too high by 1.5 thousand dollars.", badLine: "1.5", badWhy: "wrong sign, no units and no meaning" },
    { q: "The regression line is: predicted height = 7.5 + 1.9(hours of sun), in cm. A plant with 6 hours of sun is 20 cm tall. Find its residual, in cm.", answer: 20 - (7.5 + 11.4), examLine: "Residual = actual − predicted = 20 − 18.9 = 1.1 cm. The line predicted too low by 1.1 cm.", badLine: "The residual is 1.1.", badWhy: "no units and no meaning" },
  ],
};
