// Personal practice notes; isolated from exercise answers and shared song data.
export function mountRowNotes({document,storage,songId,rows}){
 const key=`harmonic-lab-row-notes-v1:${songId}`;
 let notes={};try{const value=JSON.parse(storage.getItem(key));if(value&&typeof value==='object'&&!Array.isArray(value))notes=value;}catch{}
 const toggle=document.getElementById('edit-row-notes'),status=document.getElementById('row-notes-status');
 const entries=[...document.querySelectorAll('[data-row-note]')].map(area=>{
  const row=rows[Number(area.dataset.rowNote)],id=`${row.sectionId}:${row.sectionRow}`,view=area.querySelector('[data-note-view]'),input=area.querySelector('textarea');
  input.value=typeof notes[id]==='string'?notes[id].slice(0,1000):'';
  const paint=()=>{view.textContent=input.value;view.hidden=!input.value||toggle.getAttribute('aria-pressed')==='true';};
  input.oninput=()=>{if(input.value)notes[id]=input.value;else delete notes[id];try{storage.setItem(key,JSON.stringify(notes));status.textContent='ההערות נשמרו בדפדפן הזה בלבד';}catch{status.textContent='לא ניתן לשמור בדפדפן. ההערות זמינות עד סגירת הדף.';}paint();};
  paint();return {area,input,view,paint};
 });
 toggle.onclick=()=>{const edit=toggle.getAttribute('aria-pressed')!=='true';toggle.setAttribute('aria-pressed',String(edit));toggle.textContent=edit?'סיום עריכת הערות':'עריכת הערות';for(const e of entries){e.area.querySelector('label').hidden=!edit;e.input.hidden=!edit;e.paint();}};
}
