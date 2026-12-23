f=require('fs'),[n]=f.readdirSync('/input'),e=s=>s.split('	')[1].replace(/\d+/g,m=>m.padStart(99,0)),r=(''+f.readFileSync('/input/'+n)).split('\n')
r.pop()
r.sort((a,b)=>(e(a)>e(b))-(e(a)<e(b)))
f.writeFileSync('/output/'+n.slice(0,-2)+'out',r.join('\n')+'\n')
