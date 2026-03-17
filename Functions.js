// function greet(name){
//     console.log(`Hello  ${name}`);
// }
// greet("Aman");

// function makeTea(typeOfTea){
//     return (`Making ${typeOfTea}`);
// }
//  let teaOrder = makeTea("Masala tea");
//  console.log(teaOrder);

// function orderTea(teaType){
//     function confirmOrder(){
//         return `Order confrimed for chai`;
//     }
//     return confirmOrder()
// }
// console.log(orderTea());

// function greet() {}      // Function
// const greet = () => {}   //Arrow Function

// const calculateTotal = (price, quantity) => price*quantity   
// const calculateTotal = (price, quantity) => {
//     return price*quantity;
// }
// let totalCost = calculateTotal(499, 100)
// console.log(totalCost)

// function makeTea(typeOfTea){
//     return `maketea : ${typeOfTea}`;
// }

// function processTeaOrder(teaFunction){
//     return teaFunction('earl grey')
// }

// let order = processTeaOrder(makeTea)
// console.log(order)

function createTeaMaker(name){
    return function(teaType){
        return `Making ${teaType} ${name}`;
    };
}

let teaMaker = createTeaMaker("aman");
console.log(teaMaker("green tea"))