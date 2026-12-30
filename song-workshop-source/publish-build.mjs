import {cp,mkdir} from 'node:fs/promises';
await mkdir('../song-workshop',{recursive:true});await mkdir('../assets',{recursive:true});
await cp('.build/index.html','../song-workshop/index.html');await cp('.build/assets','../assets',{recursive:true});
