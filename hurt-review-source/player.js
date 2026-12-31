import {loopTimelineMarkup,createLoopTimeline} from './loop-timeline.js';
import {songSource} from '../../ear-training-app/src/songs.js';
import {createYouTubeMedia} from './youtube-media.js';
export const formatTime=seconds=>{const n=Math.max(0,Math.floor(Number(seconds)||0));return `${Math.floor(n/60)}:${String(n%60).padStart(2,'0')}`;};
export const validLoop=(start,end,duration)=>Number.isFinite(start)&&Number.isFinite(end)&&start>=0&&end>start+.1&&end<=duration;
export function playerMarkup(song){const source=song? songSource(song):null;return `<section class="song-player panel" aria-label="נגן ההקלטה">${source?.type==='youtube'?`<div class="song-youtube"><div id="song-youtube-frame"></div></div><p id="song-youtube-status" role="status"></p><p id="song-youtube-fallback" hidden><a href="https://www.youtube.com/watch?v=${source.videoId}" target="_blank" rel="noopener">פתיחה ב־YouTube</a></p>`:''}<div class="song-player-top"><label>מהירות<select id="song-rate" dir="ltr"><option value="1">1×</option><option value="0.75">0.75×</option><option value="0.5">0.5×</option></select></label></div><div class="song-seek"><button id="song-back" aria-label="חמש שניות אחורה">−5 שנ׳</button>${loopTimelineMarkup()}<button id="song-forward" aria-label="חמש שניות קדימה">+5 שנ׳</button></div><p id="song-time" dir="ltr">0:00 / 1:00</p><div class="song-loop simple-loop"><div class="loop-mark-buttons" dir="ltr"><button id="song-mark-start" type="button"><bdi>A</bdi> · תחילת לופ</button><button id="song-play" type="button" class="loop-play" aria-label="ניגון" title="ניגון" aria-pressed="false">▶</button><button id="song-mark-end" type="button"><bdi>B</bdi> · סוף לופ</button></div><label class="song-loop-toggle"><input id="song-loop-enabled" type="checkbox">חזרה בלופ בין <bdi>A</bdi> ל־<bdi>B</bdi></label></div><p id="song-loop-error" class="notice" role="alert" hidden></p><p id="song-media-error" class="notice" role="alert" hidden></p></section>`;}
export function createSongPlayer({document,createAudio=()=>document.createElement('audio'),beforePlay=()=>{},requestFrame=fn=>requestAnimationFrame(fn),cancelFrame=id=>cancelAnimationFrame(id)}){
 const audio=createAudio();audio.preload='metadata';let song=null,part=null,start=0,end=0,loop=false,pendingSeek=null,frame=null,active=false,error='';
 const $=id=>document.getElementById('song-'+id);
 const duration=()=>Number.isFinite(audio.duration)&&audio.duration>0?audio.duration:song?.duration??Math.max(0,...(song?.parts??[]).map(part=>part.end));
 const timeline=createLoopTimeline({document,getState:()=>({start,end,duration:duration(),enabled:loop}),setBounds:(a,b)=>{start=a;end=b;$('loop-error').hidden=true;checkBoundary();update();},formatTime});
 function seek(time){const value=Math.max(0,Math.min(duration(),time));try{audio.currentTime=value;pendingSeek=null;}catch{pendingSeek=value;}update();}
 function update(){
 if(!$('seek'))return;const total=duration(),current=Number(audio.currentTime)||0;
 $('seek').max=String(total);$('seek').value=String(current);$('time').textContent=`${formatTime(current)} / ${formatTime(total)}`;
 const playButton=$('play');playButton.textContent=audio.paused?'▶':'■';playButton.setAttribute('aria-label',audio.paused?'ניגון':'עצירה');playButton.title=audio.paused?'ניגון':'עצירה';playButton.setAttribute('aria-pressed',String(!audio.paused));playButton.disabled=('ready' in audio)&&!audio.ready;for(const id of ['mark-start','mark-end'])$(id).disabled=total<=.2;
 $('rate').value=String(audio.playbackRate||1);$('loop-enabled').checked=loop;
 $('media-error').hidden=!error;$('media-error').textContent=error;timeline.update();
 }
 function checkBoundary(){if(active&&loop&&!audio.paused&&(audio.currentTime>=end||audio.currentTime<start-.08))seek(start);}
 function tick(){frame=null;if(!active||audio.paused)return;checkBoundary();update();frame=requestFrame(tick);}
 function pause(){audio.pause();if(frame!==null)cancelFrame(frame);frame=null;update();}
 async function play(){
 beforePlay();error='';if(loop&&(audio.currentTime<start||audio.currentTime>=end))seek(start);
 try{await audio.play();if(!active){pause();return;}if(frame===null)frame=requestFrame(tick);update();}catch(e){if(e?.name!=='AbortError'){error='לא הצלחנו לנגן את ההקלטה. בדקו חיבור ועוצמת מדיה, ונסו שוב.';update();}}
 }
 audio.addEventListener('loadedmetadata',()=>{if(part?.untimed){start=0;end=duration();loop=false;}if(pendingSeek!==null)seek(pendingSeek);update();});
 audio.addEventListener('timeupdate',()=>{checkBoundary();update();});audio.addEventListener('play',()=>{if(!active){pause();return;}checkBoundary();update();if(frame===null)frame=requestFrame(tick);update();});
 audio.addEventListener('pause',()=>{if(frame!==null)cancelFrame(frame);frame=null;update();});
 audio.addEventListener('ended',()=>{if(active&&loop){seek(start);play();}else update();});
 audio.addEventListener('error',()=>{error='לא ניתן לטעון את ההקלטה כרגע. נסו לרענן את הדף.';update();});
 return {
 setPart(nextSong,nextPart,url){const previousTime=Number(audio.currentTime)||0;pause();active=true;const changed=song?.id!==nextSong.id;song=nextSong;part=nextPart;start=part.untimed?0:part.start;end=part.untimed?duration():part.end;loop=false;error='';if(changed){audio.src=url;audio.load();}seek(part.untimed&&!changed?previousTime:start);},
 bind(){active=true;const on=(id,fn)=>{if($(id))$(id).onclick=fn;};on('play',()=>audio.paused?play():pause());on('back',()=>seek(audio.currentTime-5));on('forward',()=>seek(audio.currentTime+5));
 $('seek').oninput=()=>seek(Number($('seek').value));$('rate').onchange=()=>{const rate=Number($('rate').value);audio.playbackRate=[.5,.75,1].includes(rate)?rate:1;audio.preservesPitch=true;audio.webkitPreservesPitch=true;audio.mozPreservesPitch=true;update();};
 on('mark-start',()=>{loop=false;start=Math.max(0,Math.min(duration()-.2,Number(audio.currentTime)||0));if(end<=start+.1)end=duration();$('loop-error').hidden=true;update();});
 on('mark-end',()=>{const value=Math.min(duration(),Number(audio.currentTime)||0);if(!validLoop(start,value,duration())){$('loop-error').textContent='סוף הלופ צריך להיות אחרי תחילתו. סמנו קודם A, המשיכו לנגן ואז סמנו B.';$('loop-error').hidden=false;return;}end=value;loop=true;$('loop-error').hidden=true;checkBoundary();update();});
 $('loop-enabled').onchange=()=>{loop=$('loop-enabled').checked&&validLoop(start,end,duration());checkBoundary();update();};timeline.bind();update();},
 pause,hide(){active=false;pause();},get rate(){return audio.playbackRate||1;},get media(){return audio;}
 };
}

export function createSongMediaPlayer(options){
 const local=createSongPlayer(options),media=createYouTubeMedia({...options,window:options.document.defaultView}),youtube=createSongPlayer({...options,createAudio:()=>media});
 let current=local,source;
 return {setPart(song,part,url){const next=songSource(song);if(current!==(next.type==='youtube'?youtube:local)){current.hide();media.destroy();}source=next;current=next.type==='youtube'?youtube:local;current.setPart(song,part,url);},
 bind(){current.bind();if(current===youtube){const host=options.document.getElementById('songs-recording');if(host&&!host.dataset.mounted){host.dataset.mounted='true';media.mount(source.videoId);}media.refresh();}},
 pause(){current.pause();},hide(){current.hide();media.destroy();},get rate(){return current.rate;},get paused(){return current.media.paused;}};
}
