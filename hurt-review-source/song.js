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

// User-supplied verse timing: one whole bar, then two half-bar chords, repeating.
song.parts[0].rows.forEach((row,rowIndex)=>{const indices=rowIndices(song.parts[0],rowIndex);row.durations=indices.map(i=>i%3===0?1:.5);});
export function barsForRow(part,rowIndex){
 const row=part.rows[rowIndex];if(!row.durations)return null;
 const indices=rowIndices(part,rowIndex),bars=[];let used=0,number=1+part.rows.slice(0,rowIndex).reduce((sum,r)=>sum+(r.durations?.reduce((a,b)=>a+b,0)??0),0);
 row.durations.forEach((duration,local)=>{if(!used)bars.push({number:number++,chords:[]});bars.at(-1).chords.push({index:indices[local],duration});used+=duration;if(used===1)used=0;});
 return bars;
}
// User-supplied chorus timing: every chord occupies one whole bar.
song.parts[1].rows.forEach(row=>{row.durations=row.chords.map(()=>1);});
