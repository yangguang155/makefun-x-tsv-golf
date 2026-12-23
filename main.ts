f=require('fs'),[n]=f.readdirSync('/input'),t=s=>s.split('	')[1].replace(/\d+/g,m=>m.padStart(99,0)),r=(''+f.readFileSync('/input/'+n)).split('\n')
r.pop()
r.sort((a,b)=>(t(a)>t(b))-(t(a)<t(b)))
f.writeFileSync('/output/'+n.slice(0,-2)+'out',r.join('\n')+'\n')
