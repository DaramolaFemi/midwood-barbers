// Portraits supplied and named by the site designer. Add only confirmed identities.
type Portrait={src:string;width:number;height:number;position:string;role?:string};
export const barberPortraits:Record<string,Portrait>={
 'Luan':{src:'/images/midwood/barbers/luan.webp',width:960,height:1075,position:'50% 38%'},
 'Eric (Eazy)':{src:'/images/midwood/barbers/eric.webp',width:960,height:1195,position:'50% 34%'},
 'Howard (Ho)':{src:'/images/midwood/barbers/howard.webp',width:863,height:1100,position:'50% 35%'},
 'Joe (JoeBad)':{src:'/images/midwood/barbers/joe.webp',width:720,height:1100,position:'50% 34%'},
 'Joey The Barber':{src:'/images/midwood/barbers/joey.webp',width:960,height:794,position:'50% 28%',role:'Owner / Master Barber'},
 'José (Brazil)':{src:'/images/midwood/barbers/jose.webp',width:960,height:938,position:'36% 35%'},
};
