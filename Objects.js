//Singleton
//Object.create

//Object Literals

const mysym = Symbol("key1")

const Jsuser = {
    name: "aman",
    "fullname":"aman chauhan",
    [mysym]: "mykey1",           //Symbol
    age: 18,
    location: "agra",
    email: "aman.google.com",
    isLoggedIn: false,
    latLoginInDays: ["monday", "saturdy"]
}

// console.log(Jsuser.email);      // These are 
// console.log(Jsuser["email"])    // the two ways to access Objects
// console.log(Jsuser.fullname);      // These are 

// console.log(Jsuser[mysym])

Jsuser.email = "amanff.com"
// Object.freeze(Jsuser)
Jsuser.email = "amancoc.com"
// console.log(Jsuser)

Jsuser.greeting = function(){
    console.log("hello JS user")
}

Jsuser.greeting2 = function(){
    console.log(`hello JS user, ${this.name}`)
}

console.log(Jsuser.greeting())
console.log(Jsuser.greeting2())