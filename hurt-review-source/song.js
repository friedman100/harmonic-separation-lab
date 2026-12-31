// Only chord symbols explicitly supplied in the user's screenshot, in reading order.
const chord=symbol=>({root:({Am:57,C:48,D:50,G:55,F:53})[symbol],quality:symbol==='Am'?'minor':'major',english:symbol==='Am'?'A':symbol,hebrew:({Am:'לה',C:'דו',D:'רה',G:'סול',F:'פה'})[symbol]});
function section(id,name,rows){return {id,name,untimed:true,start:null,end:null,rows:rows.map((symbols,i)=>({name:`שורה ${i+1}`,chords:symbols.map(chord)})),chords:rows.flat().map(chord)};}
export const song={id:'johnny-cash-hurt-review',title:'Hurt',artist:'Johnny Cash',source:{type:'youtube',videoId:'8AHCfZTRGiI'},parts:[
 section('verse','בית',[
 ['Am','C','D','Am','C','D','Am'],
 ['C','D','Am','C','D','Am'],
 ['C','D','Am','C','D','Am'],
 ['C','D','Am','C','D','G']
 ]),
 section('chorus','פזמון',[
 ['Am','F','C','G'],
 ['Am','F','C','G'],
 ['Am','F','G','G'],
 ['Am','F','G','Am']
 ])
]};
export function rowIndices(part,row){const start=part.rows.slice(0,row).reduce((n,r)=>n+r.chords.length,0);return Array.from({length:part.rows[row].chords.length},(_,i)=>start+i);}
export function rowForIndex(part,index){let total=0;return part.rows.findIndex(row=>index<(total+=row.chords.length));}
