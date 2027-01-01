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

// Continuous-chart trial: only the intro and the two supplied sections. No lyrics.
const introChords=['Am','C','D','Am','C','D'].map(chord);
const suppliedSections=[{id:'intro',name:'פתיח',rows:[{name:'שורה 1',chords:introChords,durations:[1,.5,.5,1,.5,.5]}]},...song.parts.map((p,i)=>({...p,name:i===0?'בית ראשון':'פזמון ראשון'}))];
export const BARS_PER_ROW=4;
function reflowBars(section){
 const events=section.rows.flatMap(row=>row.chords.map((chord,i)=>({chord,duration:row.durations[i]}))),rows=[];let current=[],length=0;
 const flush=()=>{if(!current.length)return;rows.push({name:`שורה ${rows.length+1}`,chords:current.map(e=>e.chord),durations:current.map(e=>e.duration)});current=[];length=0;};
 for(const event of events){current.push(event);length+=event.duration;if(length===BARS_PER_ROW)flush();}
 flush();return {...section,rows};
}
const sourceSections=suppliedSections.map(reflowBars);
let chartIndex=0,chartRow=0;
export const chartSections=sourceSections.map(section=>{const start=chartIndex,startRow=chartRow;chartIndex+=section.rows.reduce((n,r)=>n+r.chords.length,0);chartRow+=section.rows.length;return {id:section.id,name:section.name,start,end:chartIndex,startRow,endRow:chartRow};});
const chartRows=sourceSections.flatMap(section=>section.rows.map((row,i)=>({...row,sectionId:section.id,sectionName:section.name,sectionRow:i+1,firstInSection:i===0})));
export const chartSong={...song,id:'johnny-cash-hurt-continuous-chart',parts:[{id:'intro-verse-chorus',name:'פתיח, בית ראשון ופזמון ראשון',untimed:true,start:null,end:null,rows:chartRows,chords:chartRows.flatMap(row=>row.chords)}]};
export const chartSectionIndices=id=>{const section=chartSections.find(s=>s.id===id);return section?Array.from({length:section.end-section.start},(_,i)=>section.start+i):[];};
export const chartSectionForIndex=index=>chartSections.find(s=>index>=s.start&&index<s.end);
