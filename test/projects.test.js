"use strict";
const test=require("node:test");const assert=require("node:assert/strict");const project=require("../projects.js")[0];
test("customer closing balances and portfolio totals reconcile",()=>{const r=project.run({accounts:"Ahmed,10000,3500,1200,500\nBilal,15000,9000,2000,1000"});assert.match(r.rows[0][5],/4,200\.00/);assert.match(r.rows[1][5],/10,000\.00/);assert.equal(r.rows[2][0],"PORTFOLIO TOTAL");assert.match(r.rows[2][5],/14,200\.00/);});
test("over-limit accounts are flagged without overstating available credit",()=>{const r=project.run({accounts:"A,100,150,20,0"});assert.match(r.rows[0][7],/Over credit/);assert.match(r.rows[0][6],/50\.00/);assert.match(r.rows[1][6],/0\.00/);});
test("udhaar input rejects duplicate names, bad amounts and excess payment",()=>{assert.throws(()=>project.run({accounts:"Ali,100,20,0,0\nali,100,20,0,0"}));assert.throws(()=>project.run({accounts:"Ali,-1,20,0,0"}));assert.throws(()=>project.run({accounts:"Ali,100,20,0,21"}));});
