let teaFlavors = ["green tea", "black tea", "oolong tea"];
let firstTea = teaFlavors[0];
console.log(firstTea);

let cities = ["London", "Tokyo", "Paris", "New York"] 
let favoriteCity = cities[2]
console.log(favoriteCity)

let teaTypes = ["herbal tea", "white tea", "masala tea"]
teaTypes[1] = "jasmine tea"
console.log(teaTypes[1])

let citiesVisited = ["mumbai", "sydney"]
// citiesVisited[2] = "Berlin"
// citiesVisited[citiesVisited.length] = "Berlin"
citiesVisited.push("Berlin")
console.log(citiesVisited)

let teaOrders = ["chai", "iced tea", "matcha", "earl grey"]
// const lastOrders = teaOrders.pop(teaOrders.length-1)
const lastOrders = teaOrders.pop()
console.log(teaOrders)
console.log(lastOrders)

let popularTeas = ["green tea", "oolong tea", "chai"]
let softCopy = popularTeas
popularTeas.pop()
console.log(softCopy)
console.log(popularTeas)

let topCities = ["Berlin", "Singapore", "New York"]
let hardCopyCities = [...topCities]
// let hardCopyCities = topCities.slice()
topCities.pop()
console.log(hardCopyCities)
console.log(topCities)

let europeanCities = ["Paris", "Rome"]
let asianCities = ["Tokyo", "BangKok"]
// let worldCities = [europeanCities, asianCities]
let worldCities = europeanCities.concat(asianCities)
console.log(worldCities)

let teaMenu = ["masala chai", "oolong tea", "green tea", "earl grey"]
let menuLength = teaMenu.length
console.log(menuLength)

let cityBucketList = ["Kyoto", "London", "Cape Town", "Vancouver"]
let isLondonInList = cityBucketList.includes("London")
console.log(isLondonInList)