"""Run python verify.py from any directory. Standard library only."""
from pathlib import Path
import csv, io, sqlite3, zipfile

base = Path(__file__).resolve().parent
db = sqlite3.connect(':memory:')
with zipfile.ZipFile(base/'downloads/northstar-commerce-executive-demo.twbx') as book:
    for name in ['sales', 'returns', 'plans']:
        reader = csv.reader(io.StringIO(book.read('Data/Data/'+name+'.csv').decode('utf-8-sig')))
        fields = next(reader)
        db.execute(f"CREATE TABLE {name} ({','.join(fields)})")
        db.executemany(f"INSERT INTO {name} VALUES ({','.join('?' for _ in fields)})", reader)
db.executescript("""
CREATE UNIQUE INDEX lines ON sales(line_id);
CREATE UNIQUE INDEX events ON returns(return_id);
CREATE UNIQUE INDEX targets ON plans(plan_month,region,category,channel);
""")
db.executescript((base/'review.sql').read_text())
def one(sql):
    return db.execute(sql).fetchone()
assert one('SELECT count(*) FROM returns LEFT JOIN sales USING(line_id) WHERE order_id IS NULL') == (0,)
for table in ['plans','monthly_actual','review']:
    assert one('SELECT count(*) FROM '+table) == (2160,)
result = one('SELECT count(*),round(sum(revenue),2),round(sum(profit),2),round(sum(gap),2),round(sum(revenue_effect),2),round(sum(margin_effect),2) FROM july')
print(result)
assert result == (90,242420.27,74759.64,-19257.61,-5516.74,-13740.87)


for metric in ['revenue','profit']:
    print(metric, db.execute(f"""
        WITH ranked AS (SELECT category, SUM({metric}) AS usd FROM july GROUP BY category)
        SELECT category, ROUND(usd,2), ROUND(100*SUM(usd) OVER (
            ORDER BY usd DESC ROWS UNBOUNDED PRECEDING)/SUM(usd) OVER (),1)
        FROM ranked ORDER BY usd DESC""").fetchall())
    print(db.execute(f"SELECT channel, ROUND(SUM({metric}),2) FROM july GROUP BY channel").fetchall())
for pp in (0,5,10):
    print(pp, db.execute("SELECT region, ROUND(SUM(gap+revenue*?/100.0),2) FROM july GROUP BY region ORDER BY 2",(pp,)).fetchall())
