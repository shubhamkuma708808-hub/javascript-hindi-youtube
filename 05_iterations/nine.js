const myNums = [1,2,3]

// const mytotal = myNums.reduce(function(acc, currval) {
//     console.log(`acc:${acc} and currval: ${currval}`);
    
//     return acc + currval
// }, 0)

const mytotal = myNums.reduce( (acc, curr) => acc+curr, 0 )

// console.log(mytotal);

const shopingCard = [{
   qitemName: "js course" ,
   price: 2999
},
{
   qitemName: "py course" ,
   price: 3999
},
{
   qitemName: "data science course" ,
   price: 12999
},

]

const priceToPay = shopingCard.reduce( (acc, item) => acc + item.price, 0 )
console.log(priceToPay);

