"use strict";

const quantity = (key, label, value, extra = {}) => ({key, label, value, type: "number", min: 0, step: "any", ...extra});
const area = (key, label, value, hint) => ({key, label, value, hint, type: "textarea"});
const choice = (key, label, value, options) => ({key, label, value, options, type: "select"});
const money = value => value.toLocaleString("en-PK", {style:"currency", currency:"PKR", maximumFractionDigits:2});
const number = value => new Intl.NumberFormat("en", {maximumFractionDigits:2}).format(value);
const date = value => value.toISOString().slice(0,10);

function lines(text, columns) {
  const records = text.trim().split(/\r?\n/).filter(line => line.trim());
  if (!records.length) throw Error("Enter at least one row.");
  return records.map((line, index) => {
    const fields = line.split(",").map(value => value.trim());
    if (fields.length !== columns || fields.some(value => value === "")) throw Error("Check the values in row " + (index + 1) + ".");
    return fields;
  });
}

function amount(text) {
  const value = Number(text);
  if (!Number.isFinite(value) || value < 0) throw Error("Use valid, nonnegative amounts.");
  return value;
}

function parseDate(text) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) throw Error("Use a date in YYYY-MM-DD format.");
  const value = new Date(text + "T00:00:00Z");
  if (!Number.isFinite(+value) || date(value) !== text) throw Error("Enter a valid calendar date.");
  return value;
}

const projects = [
  {
    id:"credit",group:"SAP SD",title:"Credit Exposure Simulator",
    description:"Estimate whether a proposed order fits a credit segment limit using a simplified sum of existing exposure and the new order.",
    fields:[quantity("limit","Segment limit (PKR)",500000),quantity("orders","Open orders (PKR)",100000),quantity("deliveries","Unbilled deliveries (PKR)",70000),quantity("ar","Open receivables (PKR)",230000),quantity("proposed","New order value (PKR)",130000)],
    run({limit,orders,deliveries,ar,proposed}){
      const current = orders + deliveries + ar;
      const after = current + proposed;
      return {headers:["Metric","Result"],rows:[["Current exposure",money(current)],["Exposure after order",money(after)],["Remaining limit",money(limit-after)],["Simulated decision",after > limit ? "Block for review" : "Within credit limit"]]};
    }}
];
if (typeof module !== "undefined") module.exports = projects;
