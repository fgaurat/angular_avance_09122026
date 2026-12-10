const o = {
    name:"fred"
} as const

console.log(o)

o.name ="truc"
console.log(o)

o = {"key":"valu"}
console.log(o)