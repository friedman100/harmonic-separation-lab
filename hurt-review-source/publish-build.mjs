import {cp,mkdir} from 'node:fs/promises';
await mkdir('../hurt-review',{recursive:true});await mkdir('../assets',{recursive:true});
await cp('.build/index.html','../hurt-review/index.html');await cp('.build/assets','../assets',{recursive:true});
