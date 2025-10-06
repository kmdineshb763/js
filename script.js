let item={
    name:'phone',
    price:25000,
    quantity:1,
    categories:['phone','iphone'],
    dimension:{
        length:7,
        width:6,
        height:10
    }
}
console.log(item)

let item2=new Object();

item2.name="iphone"
//dot notion
item.price=26000
console.log(item.price)
//adding new property
item.returnable=true
console.log(item)
//adding backet notation
console.log(item['price'])
item['returnable']=false

let key='price'
item[key]=30000
console.log(item.categories)
console.log(item.dimension)
console.log(item.dimension.length)
//adding a method
item={
    name:'phone',
    price:25000,
    quantity:1,
    buy:
        function(){
            console.log('item added to card')
        },
        addTOList(){
            console.log('item added to list')
        }

}
item.buy()
item.addTOList()