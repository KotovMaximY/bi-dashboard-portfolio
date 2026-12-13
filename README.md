# BI Dashboard Portfolio

[English website](https://kotovmaximy.github.io/bi-dashboard-portfolio/) · [Портфолио на русском](https://kotovmaximy.github.io/bi-dashboard-portfolio/index-ru.html)

Business intelligence dashboards designed to make performance easy to read and investigate. The featured Tableau project below uses a fictional commerce scenario and synthetic data.

## Northstar Commerce · Revenue and gross profit vs plan

**Tableau Desktop · Dec 2024–Nov 2026 · 5 regions**

The executive overview answers three questions: How did net revenue perform against plan? Where did the shortfall come from? What happened in July 2026? A linked deep dive connects regional comparisons with category and channel detail and a gross-to-net waterfall.

[Explore July profit drivers online](https://kotovmaximy.github.io/bi-dashboard-portfolio/northstar-commerce.html#profit). The third Tableau dashboard reconciles gross profit variance by region, category and channel. Revenue and margin effects are calculated per segment before aggregation.

![Northstar Commerce executive overview: four KPIs, monthly actual versus plan, and regional variance](assets/northstar-overview.jpg)

| Headline metric | Result |
| --- | ---: |
| Plan attainment | 98.0% |
| Net revenue | $5.57M |
| Variance to plan | −$113.02K |
| Gross margin | 35.5% |

The monthly chart uses a shared, zero-based revenue axis. A red data-driven mark highlights the July 2026 plan gap and responds to the region filter. The July dashboard shows actual bars beside plan ticks, variance labels, a linked detail table, and a gross-to-net waterfall.

![July 2026 deep dive: actual versus plan by region, revenue detail, and waterfall](assets/northstar-july-deep-dive.jpg)

**[View the case study](https://kotovmaximy.github.io/bi-dashboard-portfolio/northstar-commerce.html)** · **[Читать кейс на русском](https://kotovmaximy.github.io/bi-dashboard-portfolio/northstar-commerce-ru.html)** · **[Download the packaged Tableau workbook](downloads/northstar-commerce-executive-demo.twbx)**

The `.twbx` includes the workbook and four CSV sources, so it opens without reconnecting local files. Use Tableau Desktop or Tableau Reader to explore the filters and navigation. The screenshots are static previews. All company names, transactions, plans, and results in this case are fictional.

## Other dashboard work

The [portfolio site](https://kotovmaximy.github.io/bi-dashboard-portfolio/) also presents a Submission Flow redesign and three Visiology dashboard examples. Those layouts use fictional scenarios and synthetic data.

## Sales mix and scenario analysis

![Tableau sales mix and margin scenario](assets/northstar-mix.jpg)

Open Mix in the packaged workbook. Revenue and Gross profit control the category Pareto and channel donut. The margin parameter changes the lower chart independently. Each percentage point adds 1% of current net revenue to gross profit. Sales, channel mix and planned profit remain fixed.

The web companion ranks 18 category-channel pairs. Tableau compares six categories and shows the three channels separately.

Run `python verify.py` from the repository with Python 3 and SQLite window functions. The script reads the three transactional and planning CSVs directly from the workbook, runs [review.sql](review.sql) in memory, verifies unique keys, return coverage, row counts and July totals, then prints category contributions, channel totals and regional scenarios for 0, 5 and 10 points.
