"use strict";
const test=require("node:test");const assert=require("node:assert/strict");const project=require("../projects.js")[0];
test("customer closing balances and portfolio totals reconcile",()=>{const r=project.run({accounts:"Ahmed,10000,3500,1200,500\nBilal,15000,9000,2000,1000"});assert.match(r.rows[0][5],/4,200/);assert.match(r.rows[1][5],/10,000/);assert.equal(r.rows[2][0],"PORTFOLIO TOTAL");assert.match(r.rows[2][5],/14,200/);});
test("over-limit accounts are flagged without overstating available credit",()=>{const r=project.run({accounts:"A,100,150,20,0"});assert.match(r.rows[0][7],/Over credit/);assert.match(r.rows[0][6],/70/);assert.match(r.rows[1][6],/0/);});
test("udhaar input rejects duplicate names, bad amounts and excess payment",()=>{assert.throws(()=>project.run({accounts:"Ali,100,20,0,0\nali,100,20,0,0"}));assert.throws(()=>project.run({accounts:"Ali,-1,20,0,0"}));assert.throws(()=>project.run({accounts:"Ali,100,20,0,21"}));});

test("udhaar aging groups balances and identifies oldest account",()=>{const r=require("../projects.js").find(item=>item.id==="udhaar-aging").run({balances:"Ahmed,4200,12\nBilal,7800,38\nSana,2500,74\nUsman,1100,105"});assert.deepEqual(r.rows[0],["0–30 days","1","Rs 4,200"]);assert.deepEqual(r.rows[3],["90+ days","1","Rs 1,100"]);assert.equal(r.rows[4][0],"TOTAL");assert.deepEqual(r.rows[5],["Oldest account","Usman","105 days overdue"]);});
test("udhaar aging rejects duplicate labels, invalid amounts and negative days",()=>{const run=args=>require("../projects.js").find(item=>item.id==="udhaar-aging").run(args);assert.throws(()=>run({balances:"Ali,100,5\nali,200,8"}));assert.throws(()=>run({balances:"Ali,-1,5"}));assert.throws(()=>run({balances:"Ali,100,-5"}));});

test("portfolio total available credit equals the column sum, and over-limit accounts are counted",()=>{
  const r=project.run({accounts:"A,100,150,20,0\nB,100,10,0,0"});
  assert.match(r.rows[0][6],/70/);               // A is Rs 70 over its limit (negative)
  assert.match(r.rows[1][6],/90/);
  assert.match(r.rows[2][6],/20/);               // -70 + 90, so the total reconciles
  assert.equal(r.rows[2][7],"1 over limit");
});
test("a sub-paisa overshoot does not show as -Rs 0 with an over-limit status",()=>{
  const r=project.run({accounts:"A,100,100,0.004,0"});
  assert.doesNotMatch(r.rows[0][6],/-/);
  assert.equal(r.rows[0][7],"Within credit limit");
});
test("aging bucket boundaries at exactly 30, 31, 60, 61, 90 and 91 days",()=>{
  const aging=require("../projects.js").find(item=>item.id==="udhaar-aging");
  const r=aging.run({balances:"a,1,30\nb,1,31\nc,1,60\nd,1,61\ne,1,90\nf,1,91"});
  const counts=r.rows.slice(0,4).map(row=>row[1]);
  assert.deepEqual(counts,["1","2","2","1"]);
});
