// Non-generative, repeatable photo restoration. Source assets are never changed.
const sharp=require('sharp');
const {mkdir,readdir,readFile,writeFile}=require('node:fs/promises');
const {join,dirname}=require('node:path');
const root=join(process.cwd(),'public','images','queen-street');

async function restore(relative){
 const input=join(root,relative);
 const output=join(root,'restored',relative);
 const original=await readFile(input);
 const metadata=await sharp(original).metadata();
 const {width,height}=metadata;
 if(!width||!height)throw Error('Invalid photograph: '+relative);
 const sample=await sharp(original).resize({width:1000,withoutEnlargement:true}).toBuffer();
 const {sharpness}=await sharp(sample).stats();
 let result=original,mode='preserved';
 if(!metadata.hasAlpha&&sharpness<2.2){
  const softer=sharpness<1.25;
  const settings={sigma:softer?1.1:.8,m1:.2,m2:softer?1.5:1.0,x1:2,y2:7,y3:10};
  result=await sharp(original).sharpen(settings).webp({quality:91,effort:4}).toBuffer();
  mode=softer?'soft-detail restoration':'light sharpening';
  if(result.length>original.length*2){
   result=await sharp(original).sharpen(settings).webp({quality:87,effort:4}).toBuffer();
  }
 }
 const after=await sharp(result).metadata();
 if(after.width!==width||after.height!==height||after.hasAlpha!==metadata.hasAlpha)throw Error('Photo geometry changed: '+relative);
 await mkdir(dirname(output),{recursive:true});
 await writeFile(output,result);
 console.log('[photos]',mode,sharpness.toFixed(2),width+'x'+height,original.length+' -> '+result.length,relative);
}

async function main(){
 const sources=[];
 for(const batch of ['batch-01','batch-02']){
  const dir=join('edited',batch);
  const names=(await readdir(join(root,dir))).filter(name=>/\.webp$/i.test(name)).sort();
  if(names.length!==10)throw Error('Expected ten photographs in '+batch);
  for(const name of names)sources.push(join(dir,name));
 }
 sources.push(join('brand','hero-shop.webp'),join('brand','hero-detail.webp'));
 for(const relative of sources)await restore(relative);
 console.log('[photos] Prepared '+sources.length+' photographs; original assets retained.');
}
main().catch(error=>{console.error(error);process.exitCode=1});
