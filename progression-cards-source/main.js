import {createProgressionScreen} from './screen.js';
import '../../ear-training-app/src/style.css';
import './style.css';
// An isolated in-memory store: exercise five's production keys are never read or written.
const values=new Map([['ear-training-chord-progression-mode-v1','free']]);
const storage={getItem:key=>values.get(key)??null,setItem:(key,value)=>values.set(key,String(value))};
const labels=['לשמוע ולשיר','לשיר ולזהות מרווחים','לשיר ולזהות אקורדים','הוצאת בס משמיעה','הוצאת מהלך אקורדים משמיעה','הוצאת שירים משמיעה'];
const navigation=()=>`<nav class="path-navigation" aria-label="בחירת מסלול — תצוגת בדיקה"><!-- The surrounding navigation mirrors the app; only exercise five runs here. -->${labels.map((label,i)=>`<button data-section="${i+1}" aria-pressed="${i===4}" ${i===4?'':'disabled title="בסביבת הבדיקה זמין רק תרגיל 5"'}>${i+1}. ${label}</button>`).join('')}</nav>`;
const screen=createProgressionScreen({app:document.getElementById('app'),storage,navigation,bindNavigation:()=>{}});
screen.show();window.addEventListener('pagehide',()=>screen.hide());

window.addEventListener('pageshow',event=>{if(event.persisted)screen.show();});
