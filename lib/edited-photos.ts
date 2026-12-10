import {existsSync} from 'node:fs';
import {join} from 'node:path';

const root = '/images/queen-street/restored/edited/batch-01/';
export const editedPhotos = {
  shave: {file:'01-razor-neck-shave.webp',alt:'A straight razor finishing the neckline of a haircut',width:2332,height:1510},
  station: {file:'02-barber-at-station.webp',alt:'A barber preparing tools at a station beside an American flag',width:2324,height:2306},
  scissors: {file:'03-scissor-work.webp',alt:'A close-up of a barber working with scissors and comb',width:2328,height:1542},
  haircut: {file:'04-haircut-in-progress.webp',alt:'A barber in a patterned shirt cutting hair in the shop',width:2302,height:1510},
  company: {file:'05-barber-and-client.webp',alt:'A barber and a client sharing a moment in the shop',width:2336,height:1498},
  banner: {file:'06-queen-street-banner.webp',alt:'The red Queen Street Barbershop banner with a pair of scissors',width:2330,height:1528},
  interior: {file:'07-shop-interior-detail.webp',alt:'Plants and decorative objects on a shelf inside the barbershop',width:2338,height:1576},
  exterior: {file:'08-shop-exterior.webp',alt:'Queen Street Barbershop neon sign on the shop exterior',width:2304,height:1504},
  clippers: {file:'09-clipper-preparation.webp',alt:'A barber preparing clippers at a work station',width:2320,height:2962},
  work: {file:'10-barber-at-work.webp',alt:'A barber seen from behind beneath a Queen Street banner',width:2336,height:3028},
  client: {file:'11-barber-and-client.webp',alt:"A barber in a light shirt attending to a seated client",width:2340,height:3098,batch:'batch-02'},
  flagFade: {file:'12-flag-and-fade.webp',alt:"A barber finishing a client's fade in front of an American flag",width:2340,height:2834,batch:'batch-02'},
  beard: {file:'13-beard-grooming.webp',alt:"Close-up of a barber grooming a client's beard",width:2340,height:1412,batch:'batch-02'},
  razor: {file:'14-straight-razor-detail.webp',alt:"A razor finishing the area behind a client's ear",width:2340,height:1286,batch:'batch-02'},
  workstation: {file:'15-barber-workstation.webp',alt:"A barber at a workstation filled with grooming tools",width:2340,height:3572,batch:'batch-02'},
  classicCut: {file:'16-classic-clipper-cut.webp',alt:"A barber working on a seated client's haircut",width:2336,height:1288,batch:'batch-02'},
  shears: {file:'17-scissor-cut.webp',alt:"A barber cutting hair with scissors under a Queen Street banner",width:2286,height:1596,batch:'batch-02'},
  fade: {file:'18-side-fade.webp',alt:"A barber working on the side of a client's haircut",width:2340,height:3956,batch:'batch-02'},
  inAction: {file:'19-barber-in-action.webp',alt:"A barber concentrating on a haircut beside the shop mirrors",width:2340,height:3672,batch:'batch-02'},
  classicShop: {file:'20-classic-barbershop.webp',alt:"A barber and seated client in the mirror-lined shop",width:2326,height:1472,batch:'batch-02'},
} as const;
export type EditedPhotoKey = keyof typeof editedPhotos;
export function getEditedPhoto(key:EditedPhotoKey) {
  const photo=editedPhotos[key];
  const src=('batch' in photo ? '/images/queen-street/restored/edited/'+photo.batch+'/' : root)+photo.file;
  return existsSync(join(process.cwd(),'public',src.slice(1))) ? {...photo,src} : null;
}
