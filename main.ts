f=require('fs');[p]=f.globSync('/input/*');f.writeFileSync(`/out${p.slice(3,-2)}out`,(''+f.readFileSync(p)).replace(/([^\n]+)\n?/g,(_,l)=>[`
`,...l].reverse().join``))