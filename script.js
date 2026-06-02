function parseShipment(rawData) {
  let ans;
  let obj = {};
  let ansArr = [];
  let a = Array.isArray(rawData);
  console.log(a);
  for (let arr of rawData) {
    ans = arr.split("|");
  }
  if (ans.at(-1).includes("-")) obj.zone = 'general';
  for (let i=0;i<ans.length;i++) {
    if (i === 0) {
      obj.sku = ans[i];
    } else if (i === 1) {
      obj.name = ans[i];
    } else if (i === 2) {
      obj.qty = +ans[i];
    } else if (i === 3) {
      obj.expires = ans[i];
    } else if (i === 4) {
      obj.zone = ans[i];
    }
  }
  ansArr.push(obj);
  return ansArr;
}

function planRestock(pantry, shipment) {
  let ansArr = [];
  let obj = {};
  for (let i = 0; i < shipment.length; i++) {
    console.log(shipment[i]);
    console.log(`${shipment.length} length of shipment`);
    obj.item = shipment[i];
    if (pantry.sku == shipment.sku) obj.type = "restock";
    if (shipment[i].qty <= 0) obj.type = "discard";
    if (pantry.length === 0) obj.type = "donate";
    ansArr.push(obj);
  }
  return ansArr;
  
}

function groupByZone(actions) {
  let ans = {};
  for (let zone in actions) {
    if (actions[zone]["item"].zone == "fridge") {
      ans.fridge = [actions[zone]];
    } else if (actions[zone]["item"].zone == "pantry") {
      ans.pantry = [actions[zone]];
    }
  }
  return ans;
}

function clonePantry(pantry) {
  const arr = [].concat(pantry);
  for (let stuff of pantry) {
    arr.push(stuff);
  }
  return structuredClone(arr);
}

const pantry = [{
  sku: "A10", name: "Tomatoes", qty: 4, expires: "2027-01-01", zone: "fridge"
}, {
  sku: "D43", name: "Leeks", qty: 3, expires: "2027-01-01", zone: "general"
}]

const rawData = [
  "A10|Tomatoes|5|2027-01-01", 
  "B21|Bananas|10|2027-01-01|fridge", 
  "C32|Eggs|3|2027-01-01|pantry",
  "C32|Eggs|3|2027-01-01",
  "D43|Leeks|0|2027-01-01",
  "E54|Carrots|-1|2027-01-01|fridge"
];

const shipment = parseShipment(rawData);
const pantryCopy = clonePantry(pantry);
const actions = planRestock(pantryCopy, shipment);
const grouped = groupByZone(actions);
console.log(grouped);

