const data = require('lodash')

const items =[1,[2,[3,[4]]]]
const newItems = data.flattenDeep(items)
console.log(newItems)
