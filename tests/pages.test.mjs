import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import {runInNewContext, Script} from 'node:vm';
import {randomUUID} from 'node:crypto';
const html=readFileSync('index.html','utf8');
const scripts=Array.from(html.matchAll(/<script>([\s\S]*?)<\/script>/g),m=>m[1]);
test('single landing page, video before offers, no expired Zoom links',()=>{
  assert.equal(readFileSync('CNAME','utf8').trim(),'intelligence.aitodayconsulting.com');
  assert.match(html,/<video src="https:\/\/[^"]+\/webinar\.mp4"[^>]*controls/);
  assert.ok(html.indexOf('<video')<html.indexOf('<form'));
  assert.doesNotMatch(html,/zoom\.us|register\.aitodayconsulting\.com|Save My Free Seat/i);
  for(const f of ['style.css','replay/summit.webp','replay/consulting-lockup.webp']) assert.ok(existsSync(f));
  for(const s of scripts) new Script(s);
});
test('both tiers offer the original full and installment choices directly through Academy',()=>{
  const forms=html.match(/<form [\s\S]*?<\/form>/g);
  assert.equal(forms.length,2);
  for(const [i,tier,price,terms] of [[0,'professional','$997',['$332.34','$332.33']],[1,'accelerator','$1,997',['$665.67','$665.66']]]) {
    const form=forms[i];
    assert.ok(form.includes('action="https://aitoday.academy/webinar/checkout" method="post"'));
    assert.ok(form.includes('name="tier" value="'+tier+'"'));
    assert.ok(form.includes('name="option" value="purchase" checked'));
    assert.ok(form.includes('name="option" value="plan"'));
    for(const label of [price,...terms]) assert.ok(form.includes(label));
  }
});
test('preview blocks orders and live forms reuse an order only for the same payment choice',()=>{
  let listener,order,option='purchase',prevented=false;
  const form={addEventListener(_,cb){listener=cb},querySelector(){return order},append(node){order=node}};
  const doc={querySelectorAll:()=>[form],createElement:()=>({}),querySelector:()=>({focus(){}})};
  const event={preventDefault(){prevented=true}};
  const context={live:false,crypto:{randomUUID},document:doc,FormData:class {get(){return option}}};
  runInNewContext(scripts.find(s=>s.includes('crypto.randomUUID')),context);
  listener(event);assert.ok(prevented);assert.equal(order,undefined);
  context.live=true;prevented=false;
  listener(event);const first=order.value;assert.equal(prevented,false);assert.equal(order.name,'order');
  listener(event);assert.equal(order.value,first);
  option='plan';listener(event);assert.notEqual(order.value,first);
  option='purchase';listener(event);assert.equal(order.value,first);
});
