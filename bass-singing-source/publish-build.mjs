import {cp,mkdir} from 'node:fs/promises';
await mkdir('../bass-singing',{recursive:true});await mkdir('../assets',{recursive:true});
await cp('.build/index.html','../bass-singing/index.html');await cp('.build/assets','../assets',{recursive:true});
