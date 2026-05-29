// JavaScript Map with Month as Key and Date as Value

let months = new Map();

months.set("January", "2026-01-01");
months.set("February", "2026-02-01");
months.set("March", "2026-03-01");
months.set("April", "2026-04-01");
months.set("May", "2026-05-01");
months.set("June", "2026-06-01");
months.set("July", "2026-07-01");
months.set("August", "2026-08-01");
months.set("September", "2026-09-01");
months.set("October", "2026-10-01");
months.set("November", "2026-11-01");
months.set("December", "2026-12-01");

// Print all months and dates
for (let [month, date] of months) {
    console.log(month + " : " + date);
}