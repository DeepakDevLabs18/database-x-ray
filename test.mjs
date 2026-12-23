import assert from 'node:assert/strict'
import fs from 'node:fs'
function load(name){
 const source=fs.readFileSync(new URL('./tool.js',import.meta.url),'utf8')
 return Function(source+';return tool')()
}
async function sample(name){
 const t=load(name)
 return t.run(t.sample,[],[])
}
const db=await sample('database-x-ray')
assert.equal(db.relationships.length,2)
assert.equal(db.tables[1].columns.length,3)
assert.throws(()=>load('database-x-ray').run('CREATE TABLE broken (id INT'))
console.log('database-x-ray tests passed')
