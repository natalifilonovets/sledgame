'use strict';
globalThis.Gear=(()=>{
const sleds=[
  {name:'Classic',art:'hero',price:0,perk:'Traditional wooden sled',gold:3},
  {name:'Aurora',art:'aurora',price:12,perk:'One shield per district',gold:3,rim:'#78eff9'},
  {name:'Comet',art:'comet',price:25,perk:'Gold fruit is worth 5',gold:5,rim:'#ffc34a'}
];
const key='mandarin-garage-1';
function load(){
  const wallet={balance:0,owned:[0],sled:0};
  try{
    const data=JSON.parse(localStorage.getItem(key));
    if(Number.isSafeInteger(data?.balance)&&data.balance>=0)wallet.balance=data.balance;
    for(let i=1;i<sleds.length;i++)if(data?.owned?.includes(i))wallet.owned.push(i);
  }catch{}
  return wallet;
}
function save({balance,owned}){
  try{localStorage.setItem(key,JSON.stringify({balance,owned}))}catch{}
}
function buy(wallet,i){
  if(!sleds[i])return false;
  if(!wallet.owned.includes(i)){
    if(wallet.balance<sleds[i].price)return false;
    wallet.balance-=sleds[i].price;
    wallet.owned.push(i);
    save(wallet);
  }
  return true;
}
function equip(wallet,i){
  if(!buy(wallet,i))return false;
  wallet.sled=i;return true;
}
function applyToRide(wallet,ride,protectedDistricts){
  ride.goldValue=sleds[wallet.sled].gold;
  const district=ride.stage.district;
  if(wallet.sled===1&&!protectedDistricts.has(district)){
    ride.shield=true;
    protectedDistricts.add(district);
  }
}
return {sleds,load,save,buy,equip,applyToRide};
})();
