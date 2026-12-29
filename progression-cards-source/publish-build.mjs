import {cp,mkdir} from 'node:fs/promises';
await mkdir('../progression-cards',{recursive:true});await mkdir('../assets',{recursive:true});
await cp('.build/index.html','../progression-cards/index.html');await cp('.build/assets','../assets',{recursive:true});
