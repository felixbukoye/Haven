export const renter = { name:'Felix Bukoye', age:29, role:'Product manager', workplace:'Victoria Island', phone:'+234 801 234 5678', avatar:'https://i.pravatar.cc/100?img=47', budget:{rent:3500000,total:4500000}, wants:['2 bedrooms','Steady power','Good security'] };
export const agent = {name:'Mrs Folake Okoro', company:'Bright Keys Realty', location:'Lekki', verified:true, response:'1 h 40 min'};
const propertyPhotos={gbagada:'/images/home-apartment-bedroom.jpg',surulere:'/images/home-apartment-modern.jpg',ikoyi:'/images/home-estate-exterior.jpg',maryland:'/images/home-apartment-bedroom.jpg',magodo:'/images/home-estate-exterior.jpg',lekki2:'/images/home-apartment-bedroom.jpg',yaba2:'/images/home-apartment-modern.jpg'};
const base = (id,area,title,rent,score,beds,baths,size,fee,service,features,verified=true,photo) => ({id,area,title,rent,monthly:Math.round(rent/12/100)*100,score,beds,baths,size,agencyFee:Math.round(rent*.1),legalFee:Math.round(rent*.1),cautionFee:150000,serviceCharge:service,total:rent+Math.round(rent*.2)+150000+service,features,verified,agent,photo:photo||propertyPhotos[id]||'/images/home-apartment-modern.jpg'});
export const homes = [
{...base('lekki','Lekki Phase 1','2 bed flat',3200000,92,2,2,110,320000,250000,['Gated estate','24-hour security','Estate power with inverter backup','Borehole water','Parking for one car']),photo:'/images/home-apartment-modern.jpg'},
{...base('yaba','Yaba','2 bed flat',2400000,81,2,2,95,240000,100000,['Prepaid meter','Shared generator','Borehole','Gated compound with security']),photo:'/images/home-apartment-bedroom.jpg'},
{...base('gbagada','Gbagada','2 bed flat',2000000,74,2,2,88,200000,80000,['Prepaid meter','Borehole water','Secure compound'])},
{...base('ajah','Ajah','3 bed terrace',3800000,68,3,3,145,380000,200000,['Estate security','Water treatment','Parking']),photo:'/images/home-estate-exterior.jpg'},
{...base('surulere','Surulere','2 bed flat',2200000,79,2,2,90,220000,120000,['Borehole','Prepaid meter','Security'])},
{...base('ikeja-gra','Ikeja GRA','3 bed duplex',4500000,72,3,3,180,450000,300000,['24-hour power','Gated estate','Parking']),photo:'/images/home-estate-exterior.jpg'},
{...base('ikoyi','Ikoyi','2 bed flat',6500000,67,2,2,130,650000,450000,['Generator','Pool','Concierge'])},
{...base('maryland','Maryland','2 bed flat',2600000,77,2,2,96,260000,150000,['Borehole','Inverter backup','Security'])},
{...base('magodo','Magodo','3 bed terrace',3500000,83,3,3,155,350000,220000,['Gated estate','Borehole','24-hour security'])},
{...base('lekki2','Lekki','Self-contain',1200000,71,1,1,45,120000,80000,['Prepaid meter','Water','Secure entry'])},
{...base('yaba2','Yaba','2 bed flat',2800000,75,2,2,100,280000,130000,['Inverter','Parking','Borehole'],false)}
];
export const areas = [
{name:'Lekki',average:3200000,commute:70,power:'Estate power and inverter options',goodFor:'Young professionals and coastal living',photo:'/images/home-estate-exterior.jpg'},
{name:'Yaba',average:2400000,commute:75,power:'Mix of prepaid and shared generator',goodFor:'Tech workers and campus life',photo:'/images/home-apartment-modern.jpg'},
{name:'Ikeja',average:3500000,commute:80,power:'Reliable estate options',goodFor:'Families and airport access',photo:'/images/home-estate-exterior.jpg'},
{name:'Surulere',average:2200000,commute:65,power:'Prepaid meters are common',goodFor:'Central access and local culture',photo:'/images/home-apartment-bedroom.jpg'},
{name:'Ajah',average:3800000,commute:100,power:'Newer estates with backup power',goodFor:'More space and quieter streets',photo:'/images/home-estate-exterior.jpg'}
];
export const scoreBreakdown={Budget:95,Commute:92,'Power and security':94,Space:86};
export const commutes={ 'Lekki Phase 1':{offPeak:15,peak:35},Yaba:{offPeak:35,peak:70},Gbagada:{offPeak:40,peak:85},Ajah:{offPeak:50,peak:100} };
export const feeRules={agency:'10% of annual rent',legal:'10% of annual rent',caution:150000,service:'As listed'};
export const dashboard={activeListings:12,newEnquiries:9,viewingsThisWeek:4,responseTime:'1 h 40 min'};
export const enquiries=[{name:'Felix Bukoye',home:'Lekki Phase 1, 2 bed flat',request:'Saturday at 11:00 am',status:'Viewing requested'},{name:'Chika Nwosu',home:'Yaba, 2 bed flat',request:'Asked about power',status:'New'},{name:'Amina Bello',home:'Gbagada, 2 bed flat',request:'Viewing requested',status:'Responded'},{name:'Femi Oladipo',home:'Surulere, 2 bed flat',request:'Asked about parking',status:'New'},{name:'Tolu James',home:'Magodo, 3 bed terrace',request:'Application started',status:'In progress'},{name:'Ada Okafor',home:'Ikeja GRA, 3 bed duplex',request:'Viewing completed',status:'Completed'}];
export const viewingRequest={homeId:'lekki',day:'Saturday',time:'11:00 am'};
export const initialStore={user:renter,preferences:{...renter.budget,wants:renter.wants,location:'Lagos',bedrooms:2,rentLimit:3500000,areas:[],mustHave:['Steady power','Security'],workplace:renter.workplace},savedHomes:[],recentlyViewed:[],compareList:[],conversation:[],matches:homes.slice(0,4),weights:{budget:30,commute:30,power:25,space:15},viewingRequest,messages:[],application:null,agentListings:homes.slice(0,12),enquiries,viewings:[viewingRequest]};