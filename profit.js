const data = [["APAC","Accessories","Marketplace",1725.06,953.02,768.61,455.87],["APAC","Accessories","Mobile App",1026.4,1202.74,494.13,604.23],["APAC","Accessories","Web",558.7,757.54,280.66,392.87],["APAC","Apparel","Marketplace",2691.78,2373.83,884.21,917.71],["APAC","Apparel","Mobile App",3772.49,4531.17,1534.04,1882.37],["APAC","Apparel","Web",1632.68,2680.16,697.84,1165.87],["APAC","Beauty & Personal Care","Marketplace",830.84,1131.69,364.04,540.11],["APAC","Beauty & Personal Care","Mobile App",1815.02,2032.12,965.95,1018.37],["APAC","Beauty & Personal Care","Web",742.25,981.22,376.24,507.56],["APAC","Electronics","Marketplace",5903.09,6269.75,253.75,1524.17],["APAC","Electronics","Mobile App",7768.02,6380.2,1779.18,1774.29],["APAC","Electronics","Web",3832.66,5219.49,793.45,1575.13],["APAC","Home & Living","Marketplace",3367.06,2845.33,695.27,925.76],["APAC","Home & Living","Mobile App",3472.41,3291.19,1080.1,1173.99],["APAC","Home & Living","Web",2646.72,3072.89,913.57,1161.29],["APAC","Sports & Outdoors","Marketplace",2829.3,2071.9,686.2,671.54],["APAC","Sports & Outdoors","Mobile App",1486.42,2954.53,558.12,1050.93],["APAC","Sports & Outdoors","Web",2047.81,2399.2,723.95,904.61],["Europe","Accessories","Marketplace",1313.1,997.04,590.76,487.33],["Europe","Accessories","Mobile App",1570.67,1324.39,805.45,678.53],["Europe","Accessories","Web",1432.86,1491.98,736.28,788.13],["Europe","Apparel","Marketplace",2631.28,2478.16,987.62,988.46],["Europe","Apparel","Mobile App",5622.29,4865.42,2248.17,2078.14],["Europe","Apparel","Web",4933.29,5330.7,2195.81,2379.12],["Europe","Beauty & Personal Care","Marketplace",823.34,1159.7,371.86,565.61],["Europe","Beauty & Personal Care","Mobile App",2738.13,2210.8,1292.39,1129.97],["Europe","Beauty & Personal Care","Web",1521.06,1887.78,807.63,994.73],["Europe","Electronics","Marketplace",6141.91,6553.95,182.32,1692.52],["Europe","Electronics","Mobile App",6900.38,6969.95,1643.67,2038.98],["Europe","Electronics","Web",9878.8,10405.57,2406.35,3285.56],["Europe","Home & Living","Marketplace",3312.4,2907.76,996.43,985.33],["Europe","Home & Living","Mobile App",4240.68,3602.64,1410.38,1331.46],["Europe","Home & Living","Web",4538.25,6072.04,1519.42,2370.29],["Europe","Sports & Outdoors","Marketplace",2162.93,2195.54,583.47,741.31],["Europe","Sports & Outdoors","Mobile App",3414.16,3284.69,1197.71,1210.71],["Europe","Sports & Outdoors","Web",4269.96,4868.36,1637.98,1896.29],["Latin America","Accessories","Marketplace",431.67,634.76,166.72,270.1],["Latin America","Accessories","Mobile App",458.12,612.71,208.62,276.94],["Latin America","Accessories","Web",319.01,486.07,148.75,228.39],["Latin America","Apparel","Marketplace",1085.96,1516.07,313.77,491.94],["Latin America","Apparel","Mobile App",1290.14,2214.29,438.72,788.82],["Latin America","Apparel","Web",1498.99,1666.05,529.45,629.43],["Latin America","Beauty & Personal Care","Marketplace",548.59,733.15,215.72,311.1],["Latin America","Beauty & Personal Care","Mobile App",892.1,1022.96,419.18,460.97],["Latin America","Beauty & Personal Care","Web",509.82,590.69,204.15,276.68],["Latin America","Electronics","Marketplace",3400.84,4164.8,-241.81,693.28],["Latin America","Electronics","Mobile App",3494.5,3229.68,387.19,662.09],["Latin America","Electronics","Web",1471.64,3199.25,205.95,739.3],["Latin America","Home & Living","Marketplace",1665.6,1857.15,242.77,477.39],["Latin America","Home & Living","Mobile App",1826.44,1632.29,295.12,475.94],["Latin America","Home & Living","Web",1353.7,1834.99,406.41,577.89],["Latin America","Sports & Outdoors","Marketplace",1138.99,1393.54,218.15,356.31],["Latin America","Sports & Outdoors","Mobile App",349.24,1518.86,110.35,441.18],["Latin America","Sports & Outdoors","Web",1338.47,1515.4,354.27,475.8],["Middle East & Africa","Accessories","Marketplace",230.81,315.55,102.42,143.32],["Middle East & Africa","Accessories","Mobile App",523.61,400.64,256.22,192.04],["Middle East & Africa","Accessories","Web",372.23,384.31,182.85,190.74],["Middle East & Africa","Apparel","Marketplace",967.49,738.44,313.16,264.49],["Middle East & Africa","Apparel","Mobile App",1649.69,1473.33,650.47,572.17],["Middle East & Africa","Apparel","Web",1023.72,1385.22,400.25,566.32],["Middle East & Africa","Beauty & Personal Care","Marketplace",304.16,357.19,70.14,161.83],["Middle East & Africa","Beauty & Personal Care","Mobile App",959.59,679.76,446.94,324.94],["Middle East & Africa","Beauty & Personal Care","Web",353.89,488.75,164.09,241.89],["Middle East & Africa","Electronics","Marketplace",2437.71,2042.57,129.78,424.94],["Middle East & Africa","Electronics","Mobile App",2776.25,2130.62,587.79,521.27],["Middle East & Africa","Electronics","Web",2649.81,2631.83,510.09,709.11],["Middle East & Africa","Home & Living","Marketplace",544.94,886.04,120.49,260.6],["Middle East & Africa","Home & Living","Mobile App",1077.47,1091.5,314.56,356.82],["Middle East & Africa","Home & Living","Web",1325.93,1534.86,485.54,535.82],["Middle East & Africa","Sports & Outdoors","Marketplace",305.11,661.54,-3.96,193.71],["Middle East & Africa","Sports & Outdoors","Mobile App",728.14,1004.76,217.94,327.41],["Middle East & Africa","Sports & Outdoors","Web",696.8,1260.01,207.81,438.73],["North America","Accessories","Marketplace",1231.78,1132.48,578.06,572.87],["North America","Accessories","Mobile App",1547.95,1597.63,831.51,844.55],["North America","Accessories","Web",1800.23,2148.48,968.19,1168.78],["North America","Apparel","Marketplace",2422.71,2705.2,1003.61,1133.34],["North America","Apparel","Mobile App",5707.8,6030.41,2431.67,2691.13],["North America","Apparel","Web",7354.16,7704.66,3326.46,3581.13],["North America","Beauty & Personal Care","Marketplace",1138.42,1267.1,558.64,639.67],["North America","Beauty & Personal Care","Mobile App",2307.67,2726.68,1249.22,1438.17],["North America","Beauty & Personal Care","Web",3101.21,2705.15,1649.35,1468.17],["North America","Electronics","Marketplace",8540.42,7298.38,964.01,2065.59],["North America","Electronics","Mobile App",9185.24,8355.97,2208.76,2641.91],["North America","Electronics","Web",10260.41,14869.02,2617.74,5034.74],["North America","Home & Living","Marketplace",5807.26,3375.15,1662.78,1218.25],["North America","Home & Living","Mobile App",5304.9,4350.92,1951.88,1699.63],["North America","Home & Living","Web",8215.19,8633.16,3215.08,3545.85],["North America","Sports & Outdoors","Marketplace",2588.99,2514.0,807.78,904.46],["North America","Sports & Outdoors","Mobile App",3369.06,3922.71,1400.97,1528.62],["North America","Sports & Outdoors","Web",4941.5,7054.19,2090.86,2891.55]];
const ru = document.documentElement.lang === 'ru';
const t = (a,b) => ru ? a : b;
const app = document.querySelector('#driver-app');
const money = n => Math.round(n).toLocaleString(ru?'ru-RU':'en-US').replace('-', '−');
const signed = n => (Math.round(n)>0?'+':'') + money(n);
const labels = [t('Регион','Region'),t('Категория','Category'),t('Канал','Channel')];
app.innerHTML = '<div class="filterbar">'+labels.slice(0,2).map((label,i)=>
  '<label>'+label+'<select><option value="">'+t('Все','All')+'</option>'+
  Array.from(new Set(data.map(d=>d[i]))).sort().map(v=>'<option>'+v+'</option>').join('')+'</select></label>').join('')+
  '<button type="button">'+t('К примеру','Show example')+'</button><button type="button">'+t('Сбросить','Reset')+'</button></div><div class="report" aria-live="polite"></div>';
const [region,category] = app.querySelectorAll('select');
const [example,reset] = app.querySelectorAll('button');
function render(){
  const dim = !region.value ? 0 : !category.value ? 1 : 2;
  const groups = new Map();
  const total = [0,0,0,0,0];
  for(const row of data){
    const [r,c,ch,net,target,gp,plan] = row;
    if((region.value && region.value!==r)||(category.value && category.value!==c)) continue;
    const rev = (net-target)*plan/target;
    const key = row[dim];
    if(!groups.has(key)) groups.set(key,[0,0,0,0,0]);
    [gp,plan,rev,gp-plan-rev,gp-plan].forEach((v,i)=>{groups.get(key)[i]+=v; total[i]+=v;});
  }
  const rows = [...groups].sort((a,b)=>a[1][4]-b[1][4]);
  const max = Math.max(...rows.map(d=>Math.abs(d[1][4])),1);
  const names = [t('Валовая прибыль','Gross profit'),t('План','Plan'),t('Вклад выручки','Revenue effect'),t('Вклад маржи','Margin effect'),t('Отклонение','Profit gap')];
  function line(key,values,footer){
    const gap=values[4], w=49*Math.abs(gap)/max;
    const bar = '<span class="axis"><i style="width:'+w+'%;left:'+(gap<0?50-w:50)+'%;background:'+(gap<0?'#af4630':'#047668')+'"></i></span>';
    return '<tr><th scope="row">'+key+'</th>'+values.map((v,i)=>'<td>'+(i<2?money(v):signed(v))+'</td>').join('')+'<td aria-hidden="true">'+(footer?'':bar)+'</td></tr>';
  }
  app.querySelector('.report').innerHTML='<div class="metrics">'+[0,2,3,4].map(i=>'<div>'+names[i]+'<b>'+(i?signed(total[i]):money(total[i]))+'</b></div>').join('')+'</div>'+
    '<div class="scrolltable" tabindex="0"><table><thead><tr><th>'+labels[dim]+'</th>'+names.map(n=>'<th>'+n+'</th>').join('')+'<th aria-hidden="true">−　 /　 +</th></tr></thead><tbody>'+
    rows.map(([k,v])=>line(k,v,false)).join('')+'</tbody><tfoot>'+line(t('Итого','Total'),total,true)+'</tfoot></table></div>';
  return total;
}
region.onchange=category.onchange=render;
reset.onclick=()=>{region.value=category.value='';render()};
example.onclick=()=>{region.value='North America';category.value='Electronics';render()};
render();

const mix=document.querySelector('#mix');
function composition(){
 const metric=+mix.querySelector('select').value, sums=new Map();
 for(const row of data){
 const k=row[1]+' · '+row[2];
 sums.set(k,(sums.get(k)||0)+row[metric]);
 }
 const rank=[...sums].sort((a,b)=>b[1]-a[1]),sum=rank.reduce((n,r)=>n+r[1],0);
 const pieces=rank.slice(0,5).concat([[t('Прочие','Other')+' (13)',rank.slice(5).reduce((n,r)=>n+r[1],0)]]);
 const colors=['#142b4b','#2354ac','#087869','#be6227','#8270ae','#d5dfea'];
 const pct=v=>(100*v/sum).toFixed(1)+'%';
 let n=0;
 mix.querySelector('.ring').style.background='conic-gradient('+pieces.map(([k,v],i)=>colors[i]+' '+pct(n)+' '+pct(n+=v)).join(',')+')';
 mix.querySelector('.ring b').textContent=pct(sum-pieces[5][1]);
 mix.querySelector('ol').innerHTML=pieces.map(([k,v],i)=>'<li><i style="background:'+colors[i]+'"></i>'+k+'<b>'+pct(v)+'</b></li>').join('');
 n=0;
 let points='',bars='',cut=0;
 rank.forEach(([k,v],i)=>{
 const x=10+i*24,h=132*v/rank[0][1];
 n+=v;if(!cut&&n>=.8*sum)cut=i+1;
 bars+='<rect x="'+x+'" y="'+(150-h)+'" width="16" height="'+h+'" fill="#3867aa"><title>'+k+' · $'+money(v)+' · '+pct(n)+'</title></rect>';
 points+=(x+8)+','+(150-132*n/sum)+' ';
 });
 mix.querySelector('svg').innerHTML=bars+'<path d="M6 44.4H442" stroke="#667789" stroke-dasharray="4 4"/><text x="444" y="48" font-size="12">80%</text><polyline fill="none" stroke="#087869" stroke-width="3" points="'+points+'"/>';
 mix.querySelector('output').textContent=t('Для достижения 80% нужны '+cut+' из 18 сегментов.',cut+' of 18 segments account for at least 80%.');
}
mix.querySelector('select').onchange=composition;
composition();
const scenario=document.querySelector('#scenario');
const exampleRow=data.find(d=>d[0]==='North America'&&d[1]==='Electronics'&&d[2]==='Marketplace');
const slider=scenario.querySelector('input');
slider.oninput=()=>{
 const [,,,sales,,profit,target]=exampleRow;
 const rate=profit/sales+Number(slider.value)/100;
 scenario.querySelector('output').textContent='+'+slider.value+t(' п.п.',' pp')+' · '+t('Маржа ','Margin ')+(rate*100).toFixed(2)+'%';
 scenario.querySelector('strong').textContent='$'+money(Math.max(0,target/rate-sales));
};
slider.oninput();
