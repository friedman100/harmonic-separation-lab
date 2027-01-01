// Personal practice notes; isolated from exercise answers and shared song data.
export function mountRowNotes({document,storage,songId,rows}){
 const key=`harmonic-lab-row-notes-v1:${songId}`;
 let notes={};try{const value=JSON.parse(storage.getItem(key));if(value&&typeof value==='object'&&!Array.isArray(value))notes=value;}catch{}
 const toggle=document.getElementById('edit-row-notes'),status=document.getElementById('row-notes-status');
 const entries=[...document.querySelectorAll('[data-row-note]')].map(area=>{
  const row=rows[Number(area.dataset.rowNote)],id=`${row.sectionId}:${row.sectionRow}`,view=area.querySelector('[data-note-view]'),input=area.querySelector('textarea'),label=area.querySelector('label');
  const editButton=document.createElement('button');editButton.type='button';editButton.className='row-note-edit';editButton.setAttribute('aria-controls',input.id);area.prepend(editButton);
  const savedStatus=document.createElement('small');savedStatus.className='row-note-save-status';savedStatus.setAttribute('role','status');area.append(savedStatus);
  let editing=false;
  input.value=typeof notes[id]==='string'?notes[id].slice(0,1000):'';
  const resize=()=>{if(!input.hidden){input.style.height='auto';input.style.height=Math.max(96,input.scrollHeight)+'px';}};
  const paint=()=>{view.textContent=input.value;view.hidden=!input.value||editing;label.hidden=!editing;input.hidden=!editing;savedStatus.hidden=!editing;editButton.textContent=editing?'סיום עריכה':input.value?'עריכת הערה':'＋ הוספת הערה';editButton.setAttribute('aria-expanded',String(editing));resize();};
  const setEditing=value=>{editing=value;paint();};
  editButton.onclick=()=>{setEditing(!editing);if(editing)input.focus();};
  input.onfocus=resize;
  input.oninput=()=>{if(input.value)notes[id]=input.value;else delete notes[id];try{storage.setItem(key,JSON.stringify(notes));status.textContent='ההערות נשמרו בדפדפן הזה בלבד';savedStatus.textContent='נשמר בדפדפן הזה';}catch{status.textContent='לא ניתן לשמור בדפדפן. ההערות זמינות עד סגירת הדף.';savedStatus.textContent=status.textContent;}paint();};
  paint();return {setEditing};
 });
 toggle.onclick=()=>{const edit=toggle.getAttribute('aria-pressed')!=='true';toggle.setAttribute('aria-pressed',String(edit));toggle.textContent=edit?'סיום עריכת הערות':'עריכת הערות';for(const e of entries)e.setEditing(edit);};
}
