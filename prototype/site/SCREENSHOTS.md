# Screenshots to take

205 in total. Pages share screenshots, so each one is listed only once, under the first page that needs it.
Save each as `screens/<name>.png`, then run `node prototype/site/build.mjs`. This file is made by that command.

## Binomial: exactly

- [x] `home`: The home screen
- [x] `add-page`: The list of page types after choosing New
- [x] `calc-empty`: An empty Calculator page
- [x] `calc-menu`: The menu on a Calculator page, just opened
- [x] `calc-probability`: The Probability list, just opened
- [x] `calc-dist`: The Distributions list, just opened
- [x] `binompdf-empty`: The Binomial Pdf box, just opened
- [x] `binompdf-n`: The Binomial Pdf box with 20 as the number of trials
- [x] `binompdf-p`: The Binomial Pdf box with 0.10 typed as the chance of success
- [x] `binompdf-x`: The Binomial Pdf box with 4 typed as the X Value
- [x] `binompdf-ok`: The Binomial Pdf box, all filled in, with OK highlighted

## Binomial: at least

- [x] `binomcdf-empty`: The Binomial Cdf box, just opened
- [x] `binomcdf-n`: The Binomial Cdf box with 20 as the number of trials
- [x] `binomcdf-p`: The Binomial Cdf box with 0.10 typed as the chance of success
- [x] `binomcdf-at-least-lower`: The Binomial Cdf box with 4 typed as the lower bound
- [x] `binomcdf-at-least-upper`: The Binomial Cdf box with 20 typed as the upper bound
- [x] `binomcdf-at-least-ok`: The Binomial Cdf box, all filled in, with OK highlighted

## Binomial: at most

- [x] `binomcdf-at-most-upper`: The Binomial Cdf box with 4 typed as the upper bound

## Binomial: between

- [x] `binomcdf-between-lower`: The Binomial Cdf box with 2 typed as the lower bound
- [x] `binomcdf-between-upper`: The Binomial Cdf box with 4 typed as the upper bound

## Normal: area above a value

- [x] `normcdf-empty`: The Normal Cdf box, just opened
- [x] `normcdf-above-lower`: The Normal Cdf box with 120 as the lower bound
- [x] `normcdf-above-upper`: The Normal Cdf box with 10000 as the upper bound
- [x] `normcdf-above-mean`: The Normal Cdf box with 100 typed as the mean
- [x] `normcdf-above-sd`: The Normal Cdf box with 15 typed as the standard deviation

## Normal: area below a value

- [x] `normcdf-below-lower`: The Normal Cdf box, after leaving −∞ as the lower bound
- [x] `normcdf-below-upper`: The Normal Cdf box with 85 typed as the upper bound
- [x] `normcdf-below-mean`: The Normal Cdf box with 100 typed as the mean
- [x] `normcdf-below-ok`: The Normal Cdf box all filled in, with OK highlighted

## Normal: area between two values

- [x] `normcdf-between-lower`: The Normal Cdf box with 85 typed as the lower bound
- [x] `normcdf-between-upper`: The Normal Cdf box with 120 typed as the upper bound
- [x] `normcdf-between-mean`: The Normal Cdf box with 100 typed as the mean
- [x] `normcdf-between-sd`: The Normal Cdf box with 15 typed as the standard deviation
- [x] `normcdf-between-ok`: The Normal Cdf box all filled in, with OK highlighted

## Normal: value from a percent

- [x] `invnorm-empty`: The Inverse Normal box, just opened
- [x] `invnorm-area`: The Inverse Normal box with 0.90 typed as the area
- [x] `invnorm-mean`: The Inverse Normal box with 100 typed as the mean
- [x] `invnorm-sd`: The Inverse Normal box with 15 typed as the standard deviation
- [x] `invnorm-ok`: The Inverse Normal box all filled in, with OK highlighted

## Mean, SD and quartiles

- [x] `list-empty`: An empty Lists & Spreadsheet page
- [x] `list-named`: The name minutes at the top of column A
- [x] `list-minutes`: The minutes list with all five values typed in
- [x] `stats-menu`: The spreadsheet menu, open on Statistics
- [x] `stats-list`: The Stat Calculations list, on One-Variable Statistics
- [x] `onevar-lists`: The box that asks for the number of lists
- [x] `onevar-minutes`: The One-Variable Statistics box, with a[] as the X1 List
- [x] `onevar-results`: The results in columns B and C, with the values replaced by question marks
- [x] `onevar-more`: The rest of the results: the quartiles, the median and the maximum, with the values replaced by question marks

## Histogram and dotplot

- [x] `sleep-named`: The name sleep at the top of column A
- [x] `list-sleep`: The sleep list with all five values typed in
- [x] `page-list`: The list of page types, opened with ctrl and doc
- [x] `data-empty`: A new Data & Statistics page with scattered dots and the pointer on Click to add variable at the bottom
- [x] `variable-list`: The list of names that opens at the bottom of the graph, showing sleep
- [x] `dotplot-sleep`: The dotplot of sleep
- [x] `graph-menu`: The menu on a graph page, just opened
- [x] `plot-type`: The Plot Type menu, just opened
- [x] `histogram-sleep`: The histogram of sleep
- [x] `graph-menu-bars`: The menu, open over the histogram
- [x] `histogram-menu`: The Plot Properties menu, on Histogram Properties
- [x] `histogram-properties`: The Histogram Properties list, just opened
- [x] `bin-settings`: The Bin Settings list, on Equal Bin Width
- [x] `bin-width`: The Equal Bin Width Settings box, before typing
- [x] `bin-width-2`: The Equal Bin Width Settings box with a width of 2 typed in
- [x] `histogram-cut-off`: The histogram with a bar width of 2, with the tallest bar cut off
- [x] `graph-menu-cut-off`: The menu, open over the cut-off histogram
- [x] `window-zoom`: The Window/Zoom list, just opened
- [x] `zoom-out`: The graph after choosing Zoom - Out, with a magnifying glass as the pointer
- [x] `histogram-zoomed`: The whole histogram after zooming out

## Boxplot and outliers

- [x] `apps-named`: The name apps at the top of column A
- [x] `list-apps`: The apps list, showing the first five of its six values
- [x] `data-apps`: A new Data & Statistics page with the apps values as scattered dots
- [x] `variable-apps`: The list of names that opens at the bottom of the graph, showing apps
- [x] `dotplot-apps`: The dotplot of apps
- [x] `apps-menu`: The menu, open over the dotplot of apps
- [x] `apps-plot-type`: The Plot Type menu, open over the dotplot of apps
- [x] `boxplot-apps`: The boxplot of apps, with a separate dot at 25
- [x] `boxplot-q1`: The boxplot with the pointer on the left end of the box, showing Q1: 5
- [x] `boxplot-median`: The boxplot with the pointer on the line inside the box, showing Median: 6
- [x] `boxplot-q3`: The boxplot with the pointer on the right end of the box, showing Q3: 8
- [x] `boxplot-dot`: The boxplot with the pointer on the separate dot, showing 25

## Comparing two groups

- [x] `lhand-named`: The name lhand at the top of column A
- [x] `rhand-named`: The names lhand and rhand at the top of columns A and B
- [x] `list-hands`: The lhand and rhand lists, both filled in
- [x] `data-hands`: A new Data & Statistics page with the lhand values as scattered dots
- [x] `variable-hands`: The list of names that opens at the bottom of the graph, showing lhand and rhand
- [x] `dotplot-lhand`: The dotplot of lhand
- [x] `lhand-menu`: The menu, open over the dotplot of lhand
- [x] `lhand-plot-type`: The Plot Type menu, open over the dotplot of lhand
- [x] `boxplot-left`: The boxplot of lhand
- [x] `boxplot-left-menu`: The menu, open over the boxplot of lhand
- [x] `boxplot-properties`: The Plot Properties list, with Add X Variable at number 5
- [x] `add-variable`: The small list that opens after Add X Variable, showing lhand and rhand
- [x] `boxplot-hands`: Both boxplots on one scale
- [x] `median-lhand`: Both boxplots, with the pointer on the line inside the lhand box, showing Median: 310
- [x] `median-rhand`: Both boxplots, with the pointer on the line inside the rhand box, showing Median: 280

## Mean and SD of a probability table

- [x] `pets-named`: The name pets at the top of column A
- [x] `prob-named`: The name prob at the top of column B
- [x] `list-pets`: The pets list with 0, 1, 2 and 3
- [x] `list-prob`: The pets and prob lists, both filled in
- [x] `pets-menu`: The spreadsheet menu, just opened
- [x] `pets-stats`: The Statistics list, just opened
- [x] `pets-stat-list`: The Stat Calculations list, just opened
- [x] `pets-lists`: The box that asks for the number of lists, over the pets table
- [x] `onevar-pets`: The One-Variable Statistics box, with c[] as the X1 List
- [x] `onevar-pets-x1`: The X1 List names, open on pets
- [x] `onevar-pets-freq`: The Frequency List names, just opened
- [x] `onevar-pets-prob`: The Frequency List names, with prob highlighted
- [x] `onevar-pets-ok`: The One-Variable Statistics box with pets, prob and OK highlighted
- [x] `pets-results`: The results in columns C and D, with the answers replaced by question marks
- [x] `pets-more`: More results, starting with the standard deviation, which is replaced by a question mark

## Random sample and random groups

- [x] `calc-random`: The Random list, just opened
- [x] `randint-empty`: randInt() with nothing typed in it yet
- [x] `randint-class`: randInt(1,25,10) typed, before pressing enter
- [x] `randint-list`: A list of 10 random numbers from 1 to 25, with 6 in it twice

## Simulation

- [x] `randint-shots`: randInt(1,10,10) typed, before pressing enter
- [x] `randint-game`: One game: a list of 10 random numbers from 1 to 10
- [x] `randint-games`: Three games, one on each line

## New document

- [x] `multiply`: 0.35×120 typed on a Calculator page, before pressing enter
- [x] `multiply-result`: 0.35 times 120 after pressing enter, with the answer replaced by a question mark

## Entering data

- [x] `list-top`: The top cell of column A, selected
- [x] `hours-named`: The name hours at the top of column A
- [x] `list-hours`: The hours list with all five values typed in
- [x] `calc-second`: An empty Calculator page, as page 1.2
- [x] `sum-hours`: sum(hours) typed on a Calculator page, before pressing enter
- [x] `sum-result`: sum(hours) after pressing enter, with the answer replaced by a question mark

## Decimal places

- [x] `settings-list`: The Settings list, just opened
- [x] `settings`: The Document Settings box, with Display Digits at Float 12
- [x] `settings-digits`: The Display Digits choices, just opened
- [x] `settings-fix-list`: The Display Digits choices, with Fix 4 highlighted
- [x] `settings-ok`: The Document Settings box with Fix 4 chosen and OK highlighted
- [x] `divide`: 20.0÷3 typed on a Calculator page, before pressing enter
- [x] `divide-result`: 20.0 divided by 3 after pressing enter, with the answer replaced by a question mark

## One proportion: interval

- [ ] `calc-stat-menu`: The Statistics list on a Calculator page, just opened
- [ ] `calc-intervals`: The Confidence Intervals list, just opened
- [ ] `prop-interval-empty`: The 1-Prop z Interval box, just opened
- [ ] `prop-interval-ok`: The 1-Prop z Interval box with 124, 200 and 0.95 typed in, and OK highlighted
- [ ] `prop-interval-results`: The 1-Prop z Interval results, with CLower, CUpper, p̂ and ME replaced by question marks

## One proportion: test

- [ ] `calc-tests`: The Stat Tests list, just opened
- [ ] `prop-test-empty`: The 1-Prop z Test box, just opened
- [ ] `prop-test-ok`: The 1-Prop z Test box, all filled in, with “prop > p0” chosen and OK highlighted
- [ ] `prop-test-ha`: The 1-Prop z Test box with 0.30, 57 and 150 typed in, and the Alternate Hyp list open
- [ ] `prop-test-results`: The 1-Prop z Test results, with z, PVal and p̂ replaced by question marks

## Two proportions: interval

- [ ] `two-prop-interval-empty`: The 2-Prop z Interval box, just opened
- [ ] `two-prop-interval-ok`: The 2-Prop z Interval box with 84, 120, 65, 130 and 0.95 typed in, and OK highlighted
- [ ] `two-prop-interval-results`: The 2-Prop z Interval results, with CLower, CUpper, p̂Diff and ME replaced by question marks

## Two proportions: test

- [ ] `two-prop-test-empty`: The 2-Prop z Test box, just opened
- [ ] `two-prop-test-ok`: The 2-Prop z Test box, all filled in, with “p1 > p2” chosen and OK highlighted
- [ ] `two-prop-test-ha`: The 2-Prop z Test box with 64, 100, 45 and 90 typed in, and the Alternate Hyp list open
- [ ] `two-prop-test-results`: The 2-Prop z Test results, with z, PVal and the three p̂ values replaced by question marks

## Two-way table: chi-square test

- [ ] `matrix-menu`: The Matrix & Vector list, just opened
- [ ] `matrix-create`: The Create list, just opened
- [ ] `matrix-size-empty`: The Create a Matrix box, just opened
- [ ] `matrix-size`: The Create a Matrix box with 2 rows and 3 columns, and OK highlighted
- [ ] `matrix-empty`: An empty table with 2 rows and 3 columns
- [ ] `matrix-filled`: The table with all six counts typed in
- [ ] `matrix-stored`: The table stored as obs, after pressing enter
- [ ] `chi-square-empty`: The χ² 2-way Test box, just opened
- [ ] `chi-square-ok`: The χ² 2-way Test box with obs chosen and OK highlighted
- [ ] `chi-square-results`: The χ² 2-way Test results, with χ² and PVal replaced by question marks
- [ ] `chi-square-expected`: The table of expected counts, with the numbers replaced by question marks

## One mean: interval

- [ ] `input-method`: The t Interval box that asks for the Data Input Method, just opened
- [ ] `input-stats`: The Data Input Method box with Stats chosen
- [ ] `mean-interval-empty`: The t Interval box, just opened
- [ ] `mean-interval-ok`: The t Interval box with 6.8, 1.2, 36 and 0.95 typed in, and OK highlighted
- [ ] `mean-interval-results`: The t Interval results, with CLower, CUpper and ME replaced by question marks

## One mean: test

- [ ] `mean-test-empty`: The t Test box, just opened
- [ ] `mean-test-ok`: The t Test box, all filled in, with “μ < μ0” chosen and OK highlighted
- [ ] `mean-test-ha`: The t Test box with 500, 497.5, 7.2 and 40 typed in, and the Alternate Hyp list open
- [ ] `mean-test-results`: The t Test results, with t and PVal replaced by question marks

## Matched pairs: test

- [ ] `diff-named`: The name diff at the top of column A
- [ ] `list-diff`: The diff list, showing the first five of its six values
- [ ] `input-data`: The t Test box that asks for the Data Input Method, over the spreadsheet, with Data chosen
- [ ] `pairs-test-empty`: The t Test box for a list, just opened
- [ ] `pairs-test-ok`: The t Test box with 0, diff and “μ > μ0”, and OK highlighted
- [ ] `pairs-test-list`: The t Test box with 0 typed in and the List names open on diff
- [ ] `pairs-test-ha`: The t Test box with 0 and diff filled in, and the Alternate Hyp list open
- [ ] `pairs-test-results`: The results in columns B and C, with t and PVal replaced by question marks

## Two means: interval

- [ ] `two-mean-interval-empty`: The 2-Sample t Interval box, just opened
- [ ] `two-mean-interval-ok`: The 2-Sample t Interval box, all filled in, with Pooled at No and OK highlighted
- [ ] `two-mean-interval-results`: The 2-Sample t Interval results, with CLower, CUpper, x̄Diff and ME replaced by question marks

## Two means: test

- [ ] `two-mean-test-empty`: The 2-Sample t Test box, just opened
- [ ] `two-mean-test-ok`: The 2-Sample t Test box, all filled in, with “μ1 > μ2” chosen, Pooled at No and OK highlighted
- [ ] `two-mean-test-ha`: The 2-Sample t Test box with all six numbers typed in, and the Alternate Hyp list open
- [ ] `two-mean-test-results`: The 2-Sample t Test results, with t, PVal and df replaced by question marks

## Scatterplot

- [ ] `study-named`: The names hours and score at the top of columns A and B
- [ ] `list-study`: The hours and score lists, showing the first five rows
- [ ] `data-study`: A new Data & Statistics page with the hours values as scattered dots
- [ ] `variable-study`: The list of names that opens at the bottom of the graph, showing hours and score
- [ ] `dotplot-hours`: The dotplot of hours
- [ ] `variable-score`: The list of names that opens at the left of the graph, showing hours and score
- [ ] `scatter`: The scatterplot of score against hours
- [ ] `scatter-point`: The scatterplot with the pointer on the point above 5, with its score replaced by a question mark

## Regression line, r and r²

- [ ] `regression-empty`: The Linear Regression (a+bx) box, just opened
- [ ] `regression-x`: The X List names, open on hours
- [ ] `regression-y`: The Y List names, open on score
- [ ] `regression-ok`: The Linear Regression (a+bx) box with hours, score and OK highlighted
- [ ] `regression-results`: The results in columns C and D, with a and b replaced by question marks
- [ ] `regression-more`: More results, with r² and r replaced by question marks

## Residual plot

- [ ] `scatter-menu`: The menu, open over the scatterplot
- [ ] `scatter-analyze`: The Analyze list, just opened, with Regression at number 6 and Residuals at number 7
- [ ] `scatter-regression`: The Regression list, just opened
- [ ] `scatter-line`: The scatterplot with its regression line, and the numbers in the equation replaced by question marks
- [ ] `scatter-residuals`: The Residuals list, just opened
- [ ] `residuals`: The residual plot under the scatterplot
- [ ] `residual-point`: The residual plot with the pointer on the dot for 5 hours, and its residual replaced by a question mark
