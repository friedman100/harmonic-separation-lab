import {createBassStudy} from '../bass-singing-source/model.js';
import {bassChords,bassPlan,bassChordPlan} from '../../ear-training-app/src/bass.js';
import {parallelAnswerPlan} from '../../ear-training-app/src/parallel-progression.js';
export {bassPlan,bassChordPlan};
export function createProgressionStudy(random=Math.random){
 const bass=createBassStudy(random);let qualities,qualityResult,qualityAttempts,firstQuality;
 function resetColors(){qualities=Array(4).fill(null);qualityResult=Array(4).fill(null);qualityAttempts=Array(4).fill(0);firstQuality=Array(4).fill(null);}
 resetColors();
 const combined=i=>bass.state.checked[i]===true&&qualityResult[i]===true?true:bass.state.checked[i]===false||qualityResult[i]===false?false:null;
 return {get state(){return {...bass.state,qualities,qualityResult,qualityAttempts,firstQuality,bassResult:bass.state.checked,checked:[0,1,2,3].map(combined)};},get done(){return [0,1,2,3].every(i=>combined(i)===true);},get target(){return bass.target;},next(){bass.next();resetColors();},pause:()=>bass.pause(),select:i=>bass.select(i),heard:i=>bass.heard(i),help:()=>bass.help(),read:(d,t)=>bass.read(d,t),audition:n=>bass.audition(n),insert(){if(!bass.insert())return false;bass.state.preview=null;return true;},choose(quality){const i=bass.state.active;if(!bass.state.sung[i]||!['major','minor'].includes(quality))return false;if(qualities[i]!==quality){qualities[i]=quality;qualityResult[i]=null;}return true;},check(){const i=bass.state.active;if(!bass.state.sung[i]||combined(i)===true)return null;const hasBass=bass.state.answers[i]!==null,hasColor=qualities[i]!==null;if(!hasBass&&!hasColor)return null;if(hasBass)bass.check();if(hasColor&&qualityResult[i]!==true){qualityAttempts[i]++;qualityResult[i]=qualities[i]===bassChords(bass.state.q)[i].quality;if(firstQuality[i]===null)firstQuality[i]=qualityResult[i];}return {bass:bass.state.checked[i],quality:qualityResult[i]};},answerPlan(index=null,broken=false){return parallelAnswerPlan({answer:bass.state.answers,qualities},index,broken);},retrySinging:()=>bass.retrySinging()};
}
