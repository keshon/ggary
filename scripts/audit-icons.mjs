import { chromium } from 'playwright'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const folder = 'packages/icons/svg'
const icons = readdirSync(folder).filter(n => n.endsWith('.svg')).map(file => ({
  name: file.slice(0,-4), svg: readFileSync(join(folder,file),'utf8')
}))
const browser = await chromium.launch({channel:process.env.CHROME_CHANNEL || undefined})
try {
  const page = await browser.newPage({viewport:{width:1080,height:600}})
  const metrics = await page.evaluate(async icons => {
    document.body.style = 'display:grid;grid-template-columns:repeat(6,1fr);font:11px system-ui'
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d',{willReadFrequently:true})
    const rows = []
    for (const {name,svg} of icons) {
      const row = document.createElement('div')
      row.style = 'display:flex;align-items:center;gap:6px;padding:7px 4px;border-bottom:1px solid #eee'
      document.body.append(row)
      for (const size of [12,16,20,128]) {
        const image = new Image(size,size)
        image.src = 'data:image/svg+xml,' + encodeURIComponent(svg)
        await image.decode()
        if (size < 128) row.append(image)
        canvas.width = canvas.height = size
        ctx.drawImage(image,0,0,size,size)
        const pixels = ctx.getImageData(0,0,size,size).data
        let l=size,t=size,r=0,b=0,ink=0,xsum=0,ysum=0
        for(let i=0;i<size*size;i++){
          const a=pixels[4*i+3]/255,x=i%size,y=Math.floor(i/size)
          ink+=a
          xsum+=(x+.5)*a
          ysum+=(y+.5)*a
          if(a<.1)continue
          l=Math.min(l,x);r=Math.max(r,x+1)
          t=Math.min(t,y);b=Math.max(b,y+1)
        }
        rows.push({name,size,width:r-l,height:b-t,ink:Math.round(ink*1000/size**2)/10,
          dx:+((xsum/ink-size/2)*16/size).toFixed(2),dy:+((ysum/ink-size/2)*16/size).toFixed(2)})
      }
      row.append(name)
    }
    return rows
  },icons)
  await page.screenshot({path:join(tmpdir(),'gg-icons.png'),fullPage:true})
  writeFileSync(join(tmpdir(),'gg-icons.json'),JSON.stringify(metrics,null,2))
  console.log(icons.length,'glyphs; output',tmpdir())
  if(process.argv[2]){
    const routes = [...readFileSync('apps/docs/src/manifest.ts','utf8').matchAll(/id: '([^']+)', title: '([^']+)'/g)]
    await Promise.all(['react','svelte'].map(async framework=>{
      const tab=await browser.newPage()
      const results={}
      for(const [,id,title] of routes){
        try {
          await tab.goto(new URL(framework+'.html#/'+id,process.argv[2]).href)
          await tab.waitForFunction(title=>document.querySelector('main h1')?.textContent.trim()===title,title,{timeout:10000})
          await tab.waitForSelector('main .specimen-label',{state:'attached',timeout:8000})
          await tab.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))))
          results[id]=await tab.locator('main [data-icon]').evaluateAll(nodes=>nodes.filter(n=>n.getClientRects().length).map(n=>({
            name:n.dataset.icon,scope:n.dataset.scope,part:n.dataset.part,w:n.offsetWidth,h:n.offsetHeight,masked:getComputedStyle(n).maskImage!=='none'
          })))
        } catch (error) {console.warn(framework,id,error.message.slice(0,160));results[id]=null;process.exitCode=1}
      }
      writeFileSync(join(tmpdir(),'gg-icons-'+framework+'.json'),JSON.stringify(results))
      console.log(framework,routes.length,'skipped',Object.keys(results).filter(k=>!results[k]))
    }))
  }
} finally { await browser.close() }
