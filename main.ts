f=require("fs"),[n]=f.readdirSync("/input")
f.writeFileSync("/output/"+n.slice(0,-2)+"out",(f.readFileSync("/input/"+n)+"").replace(/([^\n])([^\n])/gu,"$2$1"))