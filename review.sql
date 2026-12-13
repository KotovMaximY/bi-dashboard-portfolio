-- SQLite. Returns are assigned to the original sale month.
-- Collapse return events before joining to avoid multiplying sales.
CREATE TEMP VIEW monthly_actual AS
WITH refunds AS (
 SELECT line_id, SUM(refund_usd) AS refund, SUM(recovered_cogs_usd) AS recovery
 FROM returns GROUP BY line_id
)
SELECT sales_month AS plan_month, region, category, channel,
 ROUND(SUM(gross_sales_usd - discount_usd - COALESCE(refund,0)),2) AS revenue,
 ROUND(SUM(gross_sales_usd - discount_usd - COALESCE(refund,0)
           - cogs_usd + COALESCE(recovery,0)),2) AS profit
FROM sales LEFT JOIN refunds USING(line_id)
GROUP BY sales_month, region, category, channel;

-- Match the plan grain before joining. Unique indexes checked by verify.py.
CREATE TEMP VIEW review AS
SELECT *, ROUND(profit-planned_gross_profit_usd,2) AS gap,
 (revenue-planned_net_revenue_usd)*planned_gross_profit_usd/
 NULLIF(planned_net_revenue_usd,0) AS revenue_effect
FROM plans JOIN monthly_actual USING(plan_month,region,category,channel);

CREATE TEMP VIEW july AS
SELECT *, gap-revenue_effect AS margin_effect
FROM review WHERE plan_month='2026-07-01';
