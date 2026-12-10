export type Location = {slug:string;name:string;address:string[];phone:string;email:string;booking:string;intro:string;hours:string;instagram:string};
export type Barber = {slug:string;name:string;location:string;specialty:string;booking:string;role?:'Owner'};
export const locations:Location[]=[
{slug:'wilmington',name:'Wilmington',address:['615 S 16th St, Suite 130','Wilmington, NC 28401'],phone:'(910) 262-4856',email:'queenstreetbarbershop@yahoo.com',booking:'https://bookedssolid.com/widget?location=wilmington',intro:'Our first shop, opened by Hayden Mingus in 2019 on South 16th Street in Wilmington.',hours:'Seven days a week, by appointment',instagram:'https://www.instagram.com/queenstreetbarbershop/'},
{slug:'surf-city',name:'Surf City',address:['108 Charlie Medlin Dr.','Surf City, NC 28445'],phone:'(910) 541-1202',email:'qsbsc@yahoo.com',booking:'https://bookedssolid.com/widget?location=surf-city',intro:'Opened in 2024 in the town where Hayden and Devin grew up surfing and working locally.',hours:'See current appointment times when booking',instagram:'https://www.instagram.com/queenstreetbarbershop_surfcity/'}];
export const barbers:Barber[]=[
{slug:'madisyn-barnett',name:'Madisyn Barnett',location:'wilmington',specialty:'Long or short, textured or precision cuts',booking:'https://squareup.com/appointments/book/LFDZJ5SV4R43P'},
{slug:'kiersten',name:'Kiersten',location:'wilmington',specialty:'Long hair to skin fades',booking:'https://book.squareup.com/appointments/s1uunfwbvsq252/location/LKRD65BNC9VTP/services'},
{slug:'hanc',name:'Hanc',location:'wilmington',specialty:'Traditional cuts and shaves',booking:'https://hancsbarbershop-queen-street-barber.square.site/'},
{slug:'seth-braden',name:'Seth Braden',location:'wilmington',specialty:'Short traditional haircuts',booking:'https://seth-the-barber-101007.square.site/'},
{slug:'hal-g',name:'Hal G',location:'wilmington',specialty:'Cuts for all hair types',booking:'https://hal-griffin-barbering.square.site/'},
{slug:'hayden-mingus',name:'Hayden Mingus',location:'wilmington',role:'Owner',specialty:'Traditional cuts, mullets and pompadours',booking:'https://square.site/book/7HTZ6KFHJAF1N/queen-street-barbershop-wilmington-nc'},
{slug:'ben-jones',name:'Ben Jones',location:'wilmington',specialty:'Shear work and traditional flat tops',booking:'https://ben-jones-ventures.square.site/'},
{slug:'hannah',name:'Hannah',location:'wilmington',specialty:'The Upstairs studio',booking:'https://hannahrobbinsbarbering.square.site/'},
{slug:'andrew-dunton',name:'Andrew Dunton',location:'wilmington',specialty:'Line-ups and fades in the Upstairs studio',booking:'https://andrew-dunton.square.site/'},
{slug:'devin-kent',name:'Devin Kent',location:'wilmington',specialty:'Razor shaves, longer styles and shampoo',booking:'https://book.squareup.com/appointments/4ugxr986qdx282/location/LN02RG83V3S7S/services'},
{slug:'buddah',name:'Buddah',location:'surf-city',specialty:'Skin fades and precision cuts',booking:'https://book.squareup.com/appointments/lh7kvbjiiw4ls4/location/LP77ZNKB838AA/services'},
{slug:'tito',name:'Tito',location:'surf-city',specialty:'Fades, beard and razor work, scissor cuts',booking:'https://book.squareup.com/appointments/8b6c8f82-5458-4532-91bc-b89d85f41460/location/8GF6337TW7SHF/services'},
{slug:'greg-gilmer',name:'Greg Gilmer',location:'surf-city',specialty:'Skin fades and longer shear cuts',booking:'https://book.squareup.com/appointments/lh7kvbjiiw4ls4/location/LP77ZNKB838AA/services'},
{slug:'oliver',name:'Oliver',location:'surf-city',specialty:'Haircuts and grooming',booking:'https://app.squareup.com/appointments/book/liwn5n5l9yq35i/LFD1K1GN8KET1/start'},
{slug:'allan-willis',name:'Allan Willis',location:'surf-city',specialty:'Precision haircuts',booking:'https://bookedssolid.com/widget?location=surf-city'},
{slug:'devin-patane',name:'Devin Patane',location:'surf-city',role:'Owner',specialty:'Owner and barber',booking:'https://square.site/book/KH8H97CFSRTJE/devin-patane-surf-city-nc'}];
