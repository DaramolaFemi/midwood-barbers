import {getEditedPhoto,type EditedPhotoKey} from '@/lib/edited-photos';
import JournalViewer from './JournalViewer';
const chairPhotos = [
  {
    "src": "/images/queen-street/gallery/chair-01.webp",
    "alt": "Curly textured haircut with a clean taper",
    "width": 1435,
    "height": 1096
  },
  {
    "src": "/images/queen-street/gallery/chair-02.webp",
    "alt": "Short textured haircut with a fade and shaved design",
    "width": 1183,
    "height": 1330
  },
  {
    "src": "/images/queen-street/gallery/chair-03.webp",
    "alt": "Close-cropped haircut with a blended fade and beard",
    "width": 1182,
    "height": 1331
  },
  {
    "src": "/images/queen-street/gallery/chair-04.webp",
    "alt": "Swept-back haircut with a tapered fade",
    "width": 1103,
    "height": 1426
  },
  {
    "src": "/images/queen-street/gallery/chair-05.webp",
    "alt": "Children’s textured haircut with a shaved design",
    "width": 1170,
    "height": 909
  }
];
const peoplePhotos = [
  {
    "src": "/images/queen-street/gallery/people-01.webp",
    "alt": "A barber in a striped shirt using clippers beside a seated client",
    "width": 1536,
    "height": 979
  },
  {
    "src": "/images/queen-street/gallery/people-02.webp",
    "alt": "A barber cutting a client's hair with scissors in the shop",
    "width": 1536,
    "height": 1004
  },
  {
    "src": "/images/queen-street/services/haircuts.webp",
    "alt": "A barber smiling while using clippers around a client's ear",
    "width": 1448,
    "height": 1086
  },
  {
    "src": "/images/queen-street/barbers/greg-gilmer.webp",
    "alt": "A barber smiling beside a client with braided hair",
    "width": 1453,
    "height": 1083
  },
  {
    "src": "/images/queen-street/gallery/people-05.webp",
    "alt": "A barber combing a client's hair at a mirror-lined station",
    "width": 1448,
    "height": 1086
  },
  {
    "src": "/images/queen-street/barbers/seth-braden.webp",
    "alt": "A smiling barber working with scissors and comb",
    "width": 1039,
    "height": 1514
  },
  {
    "src": "/images/queen-street/barbers/ben-jones.webp",
    "alt": "A barber using a straight razor to finish a haircut",
    "width": 1131,
    "height": 1391
  },
  {
    "src": "/images/queen-street/gallery/people-08.webp",
    "alt": "A barber preparing tools at a station beside an American flag",
    "width": 1306,
    "height": 1204
  },
  {
    "src": "/images/queen-street/barbers/hanc.webp",
    "alt": "A barber holding a mirror to show a client his finished haircut",
    "width": 1338,
    "height": 1086
  },
  {
    "src": "/images/queen-street/barbers/devin-kent.webp",
    "alt": "A barber arranging a client's neck strip",
    "width": 1024,
    "height": 1536
  }
];
const shopPhotos = [
  {
    "src": "/images/queen-street/gallery/shop-01.webp",
    "width": 1462,
    "height": 1076,
    "alt": "Barbershop floor with blue and cream striped capes on the chairs"
  },
  {
    "src": "/images/queen-street/gallery/shop-02.webp",
    "width": 1457,
    "height": 1080,
    "alt": "Green barber chairs and wooden workstations"
  },
  {
    "src": "/images/queen-street/gallery/shop-03.webp",
    "width": 1536,
    "height": 988,
    "alt": "Queen Street Barbershop sign outside the Wilmington shop"
  },
  {
    "src": "/images/queen-street/gallery/shop-04.webp",
    "width": 1137,
    "height": 1383,
    "alt": "A woman in a yellow cap beside the shop floor"
  },
  {
    "src": "/images/queen-street/gallery/shop-06.webp",
    "width": 1536,
    "height": 1003,
    "alt": "Red Queen Street Barbershop banner with scissors"
  },
  {
    "src": "/images/queen-street/gallery/shop-05.webp",
    "width": 1111,
    "height": 1415,
    "alt": "Waiting area with brown seats, artwork and coastal decor"
  },
  {
    "src": "/images/queen-street/gallery/shop-07.webp",
    "width": 1115,
    "height": 1411,
    "alt": "Hands cleaning a clipper at a barber workstation"
  },
  {
    "src": "/images/queen-street/gallery/shop-08.webp",
    "width": 1452,
    "height": 1083,
    "alt": "Waiting area with leather chairs and a wall-mounted surfboard"
  },
  {
    "src": "/images/queen-street/gallery/shop-09.webp",
    "width": 1528,
    "height": 1029,
    "alt": "Black bear grooming sculpture displayed among plants"
  },
  {
    "src": "/images/queen-street/gallery/shop-10.webp",
    "width": 1426,
    "height": 1103,
    "alt": "Sunlit waiting area with a leather sofa, barber pole and vintage decor"
  }
];
const chapters: {title:string;note:string;keys:EditedPhotoKey[]}[]=[
  {title:'The chair',note:'Finished haircuts, from textured styles to clean fades.',keys:[]},
  {title:'The hands',note:'Scissors, straight razors and beard work.',keys:['beard','shave','razor','scissors','shears']},
  {title:'The people',note:'The barbers at work, across Wilmington and Surf City.',keys:[]},
  {title:'The shop',note:'The signs, tools and interiors of Queen Street.',keys:[]},
];
export default function ShopJournal(){
 const stories=chapters.map(ch=>({title:ch.title,note:ch.note,photos:ch.title==='The chair'?chairPhotos:ch.title==='The people'?peoplePhotos:ch.title==='The shop'?shopPhotos:ch.keys.flatMap(k=>{const p=getEditedPhoto(k);return p?[{src:p.src,alt:p.alt,width:p.width,height:p.height}]:[]})})).filter(ch=>ch.photos.length>0);
 return stories.length?<JournalViewer chapters={stories}/>:null;
}
