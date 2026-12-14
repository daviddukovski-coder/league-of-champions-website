const {chromium}=require('playwright');
const posters=[
 {file:'graz-1000',photo:'graz.jpg',pos:'50% 20%',tier:'1000',season:'SEASON 2026',stop:'STOP 05 / 18',city:'GRAZ',region:'AUSTRIA',dates:'05 – 07 JUN 2026',url:'PLAYERLOC.COM'},
 {file:'matosinhos-500',photo:'matosinhos.jpg',pos:'50% 85%',tier:'500',season:'SEASON 2026',stop:'STOP 15 / 18',city:'MATOSINHOS',region:'PORTO · PORTUGAL',dates:'21 – 23 AUG 2026',url:'PLAYERLOC.COM'},
 {file:'mandal-100',photo:'mandal.jpg',pos:'72% 50%',tier:'100',season:'SEASON 2026',stop:'STOP 11 / 18',city:'MANDAL',region:'NORWAY',dates:'25 – 26 JUL 2026',url:'PLAYERLOC.COM'},
];
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:Number(process.argv[2]||1)});
for(const p of posters){const q=new URLSearchParams(p).toString();
 await pg.goto('file://'+__dirname+'/template.html?'+q);await pg.waitForSelector('body[data-ready]');await pg.waitForTimeout(200);
 await pg.screenshot({path:(process.argv[3]||'.')+'/'+p.file+'.png'});}
await b.close();})();
