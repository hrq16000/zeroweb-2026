const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/chromium',headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--single-process','--disable-gpu']});
 const url=process.env.JK_URL||'http://localhost:4198/';
 const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,permissions:['clipboard-read','clipboard-write'],reducedMotion:'reduce'});
 let pageErrors=[]; page.on('pageerror',e=>pageErrors.push(e.message));
 let handoff=null;
 await page.route('https://wa.me/**',r=>{handoff=r.request().url();return r.fulfill({status:200,body:'WhatsApp intercepted (no message sent)'})});
 await page.goto(url,{waitUntil:'networkidle'});
 await page.getByRole('heading',{name:'Nosso cardápio'}).waitFor();
 await page.getByRole('button',{name:'Copiar divulgação'}).click();
 await page.getByText('Divulgação copiada! Pronta para colar e compartilhar.').waitFor();
 const copied=await page.evaluate(()=>navigator.clipboard.readText());
 assert.match(copied,/https:\/\/jk-delicias-gourmet-0web\.vercel\.app\//);
 assert.match(copied,/#0WEB/);
 assert.equal(await page.locator('.jk-product').count(),23);
 await page.getByRole('heading',{name:'Perguntas frequentes'}).scrollIntoViewIfNeeded();
 await page.getByText('Posso pedir para entrega?',{exact:true}).click();
 assert(await page.getByText('Sim, você pode solicitar uma entrega', {exact:false}).isVisible());
 const related=await page.locator('.jk-related-grid a').evaluateAll(links=>links.map(a=>a.href));
 assert.deepEqual(related,[
  'https://0web.com.br/portfolio/cris-presentes-colonia-rio-grande',
  'https://0web.com.br/portfolio/mimo-salgados-doces',
  'https://0web.com.br/portfolio/catharine-lima-studio',
 ]);
 await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));
 await page.getByRole('button',{name:'Voltar ao topo'}).waitFor();
 assert(Math.abs((await page.locator('.jk-header-shell').boundingBox()).y)<2,'sticky header');
 await page.getByRole('button',{name:'Voltar ao topo'}).click();
 await page.waitForFunction(()=>window.scrollY===0);
 assert.equal(await page.locator('.jk-product').count(),23);
 await page.getByRole('searchbox').fill('chineque'); assert.equal(await page.locator('.jk-product').count(),3);
 await page.getByRole('searchbox').fill('');
 await page.getByRole('button',{name:'Adicionar Pães caseiros Caseiro tradicional',exact:true}).click();
 await page.getByRole('button',{name:'Adicionar Pães caseiros Caseiro tradicional',exact:true}).click();
 await page.getByRole('button',{name:'Adicionar Mini pizzas Carne com batata palha',exact:true}).click();
 await page.getByRole('button',{name:'Adicionar Mini pizzas Carne com batata palha',exact:true}).click();
 await page.getByRole('button',{name:'Adicionar Mini pizzas Carne com batata palha',exact:true}).click();
 await page.getByRole('button',{name:'Adicionar Chinéque Amendoim',exact:true}).click();
 assert.match(await page.locator('.jk-floater').innerText(),/6 itens.*32,50/);
 await page.reload({waitUntil:'networkidle'});
 assert.match(await page.locator('.jk-floater').innerText(),/6 itens.*32,50/);
 await page.locator('.jk-floater button').click();
 await page.getByRole('dialog').getByRole('button',{name:'Continuar',exact:true}).click();
 await page.getByLabel('Seu nome').fill('Pedido de teste — não enviar');
 await page.getByLabel('Consultar entrega').check();
 await page.getByLabel('Rua / avenida').fill('Rua de teste'); await page.getByLabel('Número',{exact:true}).fill('123');
 await page.getByLabel('Bairro',{exact:true}).fill('Bairro teste'); await page.getByLabel('Cidade',{exact:true}).fill('São José dos Pinhais');
 await page.getByLabel('Observações (opcional)').fill('Teste interceptado');
 await page.getByRole('dialog').getByRole('button',{name:'Revisar pedido',exact:true}).click();
 assert.match(await page.getByRole('dialog').innerText(),/32,50/);
 const send=page.getByRole('button',{name:'Enviar pedido pelo WhatsApp'});
 assert(await send.isDisabled()); await page.getByRole('checkbox').check(); assert(await send.isEnabled());
 await page.screenshot({path:'/tmp/jk-checkout.png'});
 if(process.env.JK_DRY_SEND!=='1') {
   await send.click(); await page.waitForURL('https://wa.me/**');
   assert(handoff); const parsed=new URL(handoff);
   assert.equal(parsed.pathname,'/554198798191'); const msg=parsed.searchParams.get('text');
   assert.match(msg,/32,50/); assert.match(msg,/Rua de teste/); assert.match(msg,/3× Mini pizzas/); assert.match(msg,/Origem: https:\/\/0web\.com\.br\/portfolio\/jk-delicias-gourmet/);
 }
 assert.deepEqual(pageErrors,[]);
 for(const [name,width,height] of [['mobile',390,844],['tablet',768,1024],['desktop',1440,900]]){
 const p=page; await p.setViewportSize({width,height});
 await p.goto(url,{waitUntil:'networkidle'}); await p.getByRole('heading',{name:'Nosso cardápio'}).waitFor();
 await p.screenshot({path:'/tmp/jk-'+name+'.png',fullPage:false});
 await p.getByRole('heading',{name:'Perguntas frequentes'}).scrollIntoViewIfNeeded();
 await p.getByRole('button',{name:'Voltar ao topo'}).waitFor();
 assert(Math.abs((await p.locator('.jk-header-shell').boundingBox()).y)<2,'sticky header '+name);
 await p.screenshot({path:'/tmp/jk-'+name+'-scrolled.png',fullPage:false});
 await p.getByRole('button',{name:'Voltar ao topo'}).click();
 await p.waitForFunction(()=>window.scrollY===0);
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'horizontal overflow '+name);
 if(name==='desktop'){
   const menuAdd=p.getByRole('button',{name:'Adicionar Pães caseiros Caseiro tradicional',exact:true});
   const cartRemove=p.getByRole('button',{name:'Remover uma unidade de Pães caseiros Caseiro tradicional na cesta',exact:true});
   assert.equal(await menuAdd.count(),1);
   assert.equal(await cartRemove.count(),1);
   await menuAdd.click(); await menuAdd.click();
   assert.match(await p.locator('.jk-floater').innerText(),/8 itens.*52,50/);
   await cartRemove.click(); await cartRemove.click();
   assert.match(await p.locator('.jk-floater').innerText(),/6 itens.*32,50/);
 }

 }
 console.log('PASS copy text, FAQ, 3 related links, sticky header and back-to-top, desktop menu/cart unique controls; 23 menu items, search, quantity, subtotal, reload, delivery/review/consent, intercepted handoff, 390/768/1440 without horizontal overflow');
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
