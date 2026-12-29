import {cp,mkdir} from 'node:fs/promises';
await mkdir('../progression-singing',{recursive:true});await mkdir('../assets',{recursive:true});
await cp('.build/index.html','../progression-singing/index.html');await cp('.build/assets','../assets',{recursive:true});
