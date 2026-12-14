x=require('fs');a=x.readdirSync('/input')[0]
x.writeFileSync('/output/'+a.slice(0,-2)+'out',(''+x.readFileSync('/input/'+a)).replace(/^\d+\n|(.)\1*/g,(r,c)=>c?r.length+c:''))
