const tool={
 sample:'CREATE TABLE customers (id INT PRIMARY KEY, name VARCHAR(80));\nCREATE TABLE orders (\n id INT PRIMARY KEY,\n customer_id INT REFERENCES customers(id),\n total DECIMAL(10,2)\n);\nCREATE TABLE items (order_id INT, sku TEXT, FOREIGN KEY (order_id) REFERENCES orders(id));',
 run(text){
  const tables=[],links=[]
  const sql=text.replace(/--[^\n]*|\/\*[\s\S]*?\*\//g,' ').replace(/'[^']*'/g,"''").replace(/[\[\]"]/g,'').replaceAll(String.fromCharCode(96),'')
  for(const m of sql.matchAll(/create\s+table\s+(?:if\s+not\s+exists\s+)?([\w.]+)\s*\(/gi)){
   const table=m[1],columns=[],keys=[]
   let start=m.index+m[0].length,level=1
   for(let i=start;i<sql.length;i++){
    if(sql[i]==='(')level++
    if(sql[i]===')')level--
    if(!level||level===1&&sql[i]===','){
     const part=sql.slice(start,i).trim().replace(/^constraint\s+\w+\s+/i,'')
     start=i+1
     const [col,type]=part.split(/\s+/)
     if(!/^(primary|unique|check|foreign|key|index)$/i.test(col)&&col)columns.push(col+' '+(type||''))
     if(/primary\s+key/i.test(part))keys.push(part.match(/^primary\s+key\s*\(([^)]+)\)/i)?.[1]||col)
     const ref=part.match(/\breferences\s+([\w.]+)(?:\s*\(([^)]+)\))?/i)
     if(ref)links.push([table,part.match(/foreign\s+key\s*\(([^)]+)\)/i)?.[1]||col,ref[1],ref[2]||'PK'])
     if(!level)break
    }
   }
   if(level)throw Error('Unclosed table definition for '+table)
   tables.push({table,columns,primaryKey:keys})
  }
  if(!tables.length)throw Error('Include at least one CREATE TABLE statement.')
  const known=new Set(tables.map(t=>t.table.toLowerCase()))
  const id=s=>'T_'+s.replace(/\W/g,'_')
  return {tables,relationships:links.map(([a,b,c,d])=>a+'.'+b+' → '+c+'.'+d),
   missingTables:[...new Set(links.map(l=>l[2]).filter(t=>!known.has(t.toLowerCase())))],
   mermaid:['flowchart LR',...tables.map(t=>id(t.table)+'["'+t.table+'"]'),...links.map(([a,b,c])=>id(a)+' -->|'+b.replace(/[^\w, ]/g,'')+'| '+id(c))].join('\n')}
 }
}
