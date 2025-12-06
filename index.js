// let x=10
// console.log(x,typeof(x))
// let y='men'
// y='sen'
// console.log(y,typeof(y));
// let z;
// console.log(z,typeof(z));
// let a = true;
// a=false
// console.log(a,typeof(a));
// let b=[1,2,3,4,5,6]
// console.log(b,typeof(b));
// let c={
//      name:"Abdulaziz",
//      Age:27
// }
// console.log(c,typeof(c));


// 11.11.2025 Massivlar
// console.log(guruh1);
// document.getElementById('demo').innerHTML=guruh1;
// console.log(guruh1[0])
// document.getElementById('demo').innerHTML=
// `guruh2 ichidagi a'zolar soni = ${guruh2.length} ta`
// guruh2[2]='Nodirbek'
// guruh2[5]='Umrbek'
// console.log(guruh2)

// const sinf=guruh1.concat(guruh2);
// console.log(sinf.concat('Joshqin','sarvar'))
//  console.log(guruh1.toString())
//  console.log(guruh1.join('va'))

// console.log(guruh2)
// console.log(guruh2[4]);
// console.log(guruh2.at(-2));

// let meva=['olma','gilos','olcha','nok','uzum','behi'];
// console.log(meva);
// console.log(meva.pop())
// console.log(meva.pop())
// console.log(meva.shift())
// console.log(meva.shift())

// console.log(meva.push('anor'))
// console.log(meva.unshift(`o'rik`))

// let sonlar=[[1,2], [3,4],[5,6]];
// console.log(sonlar)
// console.log(sonlar.flat());
  

// let sons=[1,2[3,4[5,6[7,8[9,10]]]]]
// console.log(sons)
// console.log(sons.flat(4))

// 13.11.2025 Massivlar
// let meva2=['olma','gilos','olcha','nok','uzum','behi'];
// console.log(meva2);
// console.log(meva2.splice(2,3));
// console.log(meva2);

// let meva3=meva2.toSpliced(2,3);
// console.log(meva3);
// console.log(meva2)

// let meva4=meva2.toSpliced(2,3);
// console.log(meva4)

// let sinf2=guruh1.concat(guruh2)
// console.log(sinf2)

//  console.log(sinf2.indexOf('Aslbek',5))
//  console.log(sinf2.lastIndexOf('Aslbek',5))
//  console.log(sinf2.includes('Begoyin'));

//  let son2=[50,10,60,30,40,20];
// console.log(son2.find((Abdulaziz) => (Abdulaziz+30)%9==1))
// console.log(son2.findIndex((b) => (b-30)/3== 10)) 

// 15.11.2025 massivlar filter()

// console.log(son2.filter((i) => i%4==0))

// console.log(son2.some((i => i>=30)))
// console.log(son2.every((i => i>20 )))

// let person = [
//    {ism: 'Abdulaziz',fam: "Allaberganov", baho: 75},
//    {ism: 'Aslbek',fam: "Omonboyev", baho: 70},
//    {ism: 'Nodirbek',fam: "Norimonov", baho: 50}
// ]
  
// console.log(person)
// console.log(person.filter((i) => i.baho < 55));

// console.log(sinf)
// console.log(sinf.sort())

  // let son3=[2,5,1,7,3,8,6,9,4];
  // console.log(son1);
  // console.log(son2.sort());
  // console.log(son3.s)

  // 20.11.2025

  // let sonlar=[12,5,8,130,44,27,33,90];

  // console.log(sonlar.folter((a)=> a % 2 == 0).sort((a,b) => b-a))

//   let matn = "JavaScript dasturlash tili juda qiziqarli va kuchli";
//   console.log(matn)
// // console.log(matn.split())
// // console.log(matn.split(""))
// console.log(matn.split("").filter(a => a.length >=5).sort((a,b) => a.length-b.length))
// // console.log(matn.split("t"))

// let mevalar=['Olma', 'Gilos', 'Shaftoli', 'Uzum']
// console.log(mevalar)
// mevalar.forEach((qiymat, index) =>{
// console.log(`${index+1}) ${qiymat+1}  ---forEach`)
// })

// let mson=[1,2,3,4,5];
// console.log(mson);
// console.log(mson.map(a=> a**3))

// mson.forEach((a) =>{
//      console.log(a ** 3);
// })

// let oquvchilar=[
//   {Ism:"Ali",baho:95},
//   {Ism:"Vali",baho:78},
//   {Ism:"Salim",baho:88},
//   {Ism:"Zokir",baho:65}
// ];
// console.log() 
// let ishchilar=[
//   { ism: "Ali", maosh: 500 },
//   { ism: "Vali", maosh: 700 },
//   { ism: "Salim", maosh: 900 },
//   { ism: "Zokir", maosh: 1200 }

// ]
// console.log(ishchilar)
// ishchilar.forEach((qiymat,indexs) =>)
//   console.lo(a,b)


//   let mahsulotlar = [
//     { nomi: "Noutbuk", narx: 2000 },
//     { nomi: "Telefon", narx: 1500 },
//     { nomi: "Planshet", narx: 1000 },
//     { nomi: "Quloqchin", narx: 200 }
// ];
// mahsulotlar.forEach((a,b) => {
//   console.log(`${b+1}) ${a.nomi} asl narxi ${a.narxi}$ -chegirma bolan
//     ${a.narx-a.narx/5}`)
// })

let odamlar =[
 {ism:"Mirzobek",Familya:"Rozmetov"},
 {ism:"Abdulaziz",Familya:"Allaberganov"},
 {ism:"Islombek",Familya:"Sobirov"},1
 {ism:"Jahongir",Familya:"Urazmetov"},
];
console.log(odamlar.map(a=> `${a.ism} ${a.Familya}`))