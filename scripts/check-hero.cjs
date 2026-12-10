const fs=require('node:fs');const path=require('node:path');
const files=['desktop.webp','mobile.webp'];
for(const name of files){const file=path.join(process.cwd(),'public','images','midwood','hero',name);if(!fs.existsSync(file)){console.error('Missing Midwood hero asset: '+file);process.exitCode=1;continue;}const b=fs.readFileSync(file);if(b.length<12||b.toString('ascii',0,4)!=='RIFF'||b.toString('ascii',8,12)!=='WEBP'){console.error('Invalid WebP: '+file);process.exitCode=1;}else console.log(name+': '+b.length+' bytes, WebP');}
