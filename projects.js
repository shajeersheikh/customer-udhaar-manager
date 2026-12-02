"use strict";

const area = (key,label,value,hint) => ({key,label,value,hint,type:"textarea"});
const money = value => value.toLocaleString("en-PK",{style:"currency",currency:"PKR",maximumFractionDigits:2});

const projects = [{
  id:"udhaar-portfolio",
  group:"Customer accounts",
  title:"Customer Udhaar & Credit Manager",
  description:"Review several customer accounts together. Enter each customer's credit limit, current unpaid balance, new udhaar and payment received to calculate closing balances and available credit.",
  fields:[
    area("accounts","Customer account rows",
      "Ahmed,10000,3500,1200,500\nBilal,15000,9000,2000,1000\nSana,8000,2500,0,500",
      "One customer per line: name, credit limit, current udhaar, new udhaar, payment received. Use plain comma-separated values; do not include a header row.")
  ],
  run({accounts}){
    const lines=accounts.trim().split(/\r?\n/).filter(line=>line.trim());
    if(!lines.length) throw Error("Enter at least one customer account.");
    const seen=new Set();
    const rows=[];
    let overLimit=0,totalLimit=0,totalOpening=0,totalNew=0,totalPaid=0,totalClosing=0,totalAvailable=0;
    for(let i=0;i<lines.length;i++){
      const fields=lines[i].split(",").map(value=>value.trim());
      if(fields.length!==5||fields.some(value=>value==="")) throw Error("Row "+(i+1)+": enter name, limit, current udhaar, new udhaar and payment.");
      const [name,limitText,openingText,newText,paymentText]=fields;
      const key=name.toLocaleLowerCase();
      if(seen.has(key)) throw Error("Row "+(i+1)+": customer names must be unique.");
      seen.add(key);
      const [limit,opening,newDebt,payment]=[limitText,openingText,newText,paymentText].map(Number);
      if(![limit,opening,newDebt,payment].every(value=>Number.isFinite(value)&&value>=0)) throw Error("Row "+(i+1)+": amounts must be valid non-negative numbers.");
      if(payment>opening) throw Error("Row "+(i+1)+": payment cannot exceed current udhaar.");
      const cents=value=>Math.round(value*100)/100+0; // whole paisa, and never -0
      const closing=cents(opening-payment+newDebt);
      const available=cents(limit-closing);
      const status=available<0?"Over credit limit":"Within credit limit";
      rows.push([name,money(limit),money(opening),money(newDebt),money(payment),money(closing),money(available),status]);
      totalLimit+=limit;totalOpening+=opening;totalNew+=newDebt;totalPaid+=payment;totalClosing+=closing;totalAvailable+=available;overLimit+=available<0?1:0;
    }
    rows.push(["PORTFOLIO TOTAL",money(totalLimit),money(totalOpening),money(totalNew),money(totalPaid),money(totalClosing),money(totalAvailable),overLimit?overLimit+" over limit":""]);
    return {headers:["Customer","Credit limit","Opening udhaar","New udhaar","Payment","Closing udhaar","Available credit","Status"],rows};
  }
},
{
  id:"udhaar-aging",
  group:"Customer accounts",
  title:"Udhaar Aging Analyzer",
  description:"Group outstanding customer balances into overdue buckets so a shop can prioritize follow-up using anonymized account data.",
  fields:[
    area("balances","Outstanding customer rows",
      "Ahmed,4200,12\nBilal,7800,38\nSana,2500,74\nUsman,1100,105",
      "One customer per line: customer label, outstanding balance (PKR), days overdue. Use anonymized labels; do not paste real customer identifiers.")
  ],
  run({balances}){
    const lines=balances.trim().split(/\r?\n/).filter(line=>line.trim());
    if(!lines.length) throw Error("Enter at least one outstanding account.");
    const seen=new Set();
    const accounts=lines.map((line,index)=>{
      const fields=line.split(",").map(value=>value.trim());
      if(fields.length!==3||fields.some(value=>value==="")) throw Error("Row "+(index+1)+": enter customer label, balance and days overdue.");
      const [name,balanceText,daysText]=fields;
      const key=name.toLocaleLowerCase();
      if(seen.has(key)) throw Error("Row "+(index+1)+": customer labels must be unique.");
      seen.add(key);
      const balance=Number(balanceText),days=Number(daysText);
      if(!Number.isFinite(balance)||balance<0||!Number.isFinite(days)||!Number.isInteger(days)||days<0) throw Error("Row "+(index+1)+": balance must be non-negative and overdue days a non-negative whole number.");
      const bucket=days<=30?"0–30 days":days<=60?"31–60 days":days<=90?"61–90 days":"90+ days";
      return {name,balance,days,bucket};
    });
    const buckets=["0–30 days","31–60 days","61–90 days","90+ days"];
    const total=accounts.reduce((sum,item)=>sum+item.balance,0);
    const rows=buckets.map(bucket=>{
      const group=accounts.filter(item=>item.bucket===bucket);
      return [bucket,String(group.length),money(group.reduce((sum,item)=>sum+item.balance,0))];
    });
    const oldest=[...accounts].sort((a,b)=>b.days-a.days)[0];
    rows.push(["TOTAL",String(accounts.length),money(total)]);
    rows.push(["Oldest account",oldest.name,oldest.days+" days overdue"]);
    return {headers:["Aging bucket","Accounts / customer","Outstanding (PKR)"],rows};
  }
}
];

if (typeof module !== "undefined") module.exports = projects;
