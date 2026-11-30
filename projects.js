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
    let totalLimit=0,totalOpening=0,totalNew=0,totalPaid=0,totalClosing=0,totalAvailable=0;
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
      const closing=opening-payment+newDebt;
      const available=limit-closing;
      const status=available<0?"Over credit limit":"Within credit limit";
      rows.push([name,money(limit),money(opening),money(newDebt),money(payment),money(closing),money(available),status]);
      totalLimit+=limit;totalOpening+=opening;totalNew+=newDebt;totalPaid+=payment;totalClosing+=closing;totalAvailable+=Math.max(0,available);
    }
    rows.push(["PORTFOLIO TOTAL",money(totalLimit),money(totalOpening),money(totalNew),money(totalPaid),money(totalClosing),money(totalAvailable),""]);
    return {headers:["Customer","Credit limit","Opening udhaar","New udhaar","Payment","Closing udhaar","Available credit","Status"],rows};
  }
}];

if (typeof module !== "undefined") module.exports = projects;
