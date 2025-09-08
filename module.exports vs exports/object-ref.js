// const obj1 = {
//     name:'bruce wayne'
// }

// let obj2 = obj1
// obj2.name = 'clark kent'
// console.log(obj1.name);

//when we assign obj1 to obj2 and change the property value in obj2, obj1 property value also get changed

const obj1 = {
    name:'bruce wayne'
}

let obj2 = obj1
obj2 = {
    name:'clark kent'
}
console.log(obj1.name);

//instead of updating the property if we assign new object to the obj22 the referemce link between obj2 and obj1
//get broken. In module system exports is obj2 which is reference to the module.exports and obj1 is module.exports.when we assign a new object to export
//the reference link btw these two will get broken. so always export with module.export to maintain the link