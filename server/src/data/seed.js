export const warehouses = [
  {
    id: "WH-BLR-01",
    name: "Bengaluru Fulfilment Hub",
    city: "Bengaluru",
    zones: 8,
    dockDoors: 12,
    coldStorage: true
  }
];

export const inventory = [
  {
    sku: "PKG-101",
    name: "Corrugated Boxes M",
    category: "Packaging",
    zone: "A1",
    stock: 1180,
    capacity: 1600,
    safetyStock: 220,
    unitWeight: 0.42,
    leadTimeDays: 3,
    supplier: "PackRight",
    demandHistory: [96, 111, 104, 119, 126, 138, 142]
  },
  {
    sku: "LAB-204",
    name: "Thermal Shipping Labels",
    category: "Packaging",
    zone: "A2",
    stock: 420,
    capacity: 1100,
    safetyStock: 180,
    unitWeight: 0.08,
    leadTimeDays: 4,
    supplier: "LabelWorks",
    demandHistory: [68, 72, 91, 84, 93, 102, 118]
  },
  {
    sku: "ELC-512",
    name: "Smart Sensor Kit",
    category: "Electronics",
    zone: "B4",
    stock: 172,
    capacity: 620,
    safetyStock: 130,
    unitWeight: 1.6,
    leadTimeDays: 6,
    supplier: "IoTLink",
    demandHistory: [38, 44, 49, 57, 61, 68, 73]
  },
  {
    sku: "APP-330",
    name: "Cotton Hoodie Black",
    category: "Apparel",
    zone: "C1",
    stock: 345,
    capacity: 900,
    safetyStock: 160,
    unitWeight: 0.72,
    leadTimeDays: 5,
    supplier: "UrbanWear",
    demandHistory: [52, 59, 66, 79, 84, 91, 96]
  },
  {
    sku: "MED-778",
    name: "First Aid Refill Pack",
    category: "Healthcare",
    zone: "D2",
    stock: 94,
    capacity: 500,
    safetyStock: 112,
    unitWeight: 0.38,
    leadTimeDays: 7,
    supplier: "CareSupply",
    demandHistory: [29, 31, 35, 41, 47, 52, 58]
  },
  {
    sku: "HOM-624",
    name: "Kitchen Storage Set",
    category: "Home",
    zone: "E3",
    stock: 650,
    capacity: 1200,
    safetyStock: 150,
    unitWeight: 2.3,
    leadTimeDays: 5,
    supplier: "HomeCrate",
    demandHistory: [60, 71, 76, 82, 88, 91, 99]
  },
  {
    sku: "FNB-912",
    name: "Protein Snack Carton",
    category: "Grocery",
    zone: "F1",
    stock: 238,
    capacity: 860,
    safetyStock: 190,
    unitWeight: 1.1,
    leadTimeDays: 4,
    supplier: "NutriPack",
    demandHistory: [77, 86, 95, 111, 126, 131, 148]
  },
  {
    sku: "RET-440",
    name: "Returnable Tote Bin",
    category: "Operations",
    zone: "G2",
    stock: 820,
    capacity: 1300,
    safetyStock: 115,
    unitWeight: 3.8,
    leadTimeDays: 2,
    supplier: "CrateLoop",
    demandHistory: [43, 48, 52, 56, 63, 67, 72]
  }
];

export const orders = [
  { id: "ORD-9011", customer: "North Retail Cluster", priority: "urgent", route: "N-12", items: [{ sku: "FNB-912", qty: 52 }, { sku: "PKG-101", qty: 80 }, { sku: "LAB-204", qty: 44 }], status: "queued" },
  { id: "ORD-9012", customer: "East Express Lane", priority: "urgent", route: "E-07", items: [{ sku: "ELC-512", qty: 22 }, { sku: "APP-330", qty: 45 }, { sku: "PKG-101", qty: 64 }], status: "queued" },
  { id: "ORD-9013", customer: "South Wholesale Hub", priority: "standard", route: "S-18", items: [{ sku: "HOM-624", qty: 39 }, { sku: "RET-440", qty: 50 }, { sku: "LAB-204", qty: 36 }], status: "queued" },
  { id: "ORD-9014", customer: "West Same-Day Zone", priority: "urgent", route: "W-05", items: [{ sku: "MED-778", qty: 28 }, { sku: "FNB-912", qty: 41 }, { sku: "PKG-101", qty: 72 }], status: "queued" },
  { id: "ORD-9015", customer: "Central Replenishment", priority: "standard", route: "C-02", items: [{ sku: "RET-440", qty: 80 }, { sku: "HOM-624", qty: 30 }, { sku: "APP-330", qty: 34 }], status: "queued" }
];

export const routes = [
  { id: "N-12", name: "North Retail Cluster", priority: "urgent", distanceKm: 34, capacityUnits: 480, demandShare: 0.28 },
  { id: "E-07", name: "East Express Lane", priority: "urgent", distanceKm: 22, capacityUnits: 420, demandShare: 0.21 },
  { id: "S-18", name: "South Wholesale Hub", priority: "standard", distanceKm: 48, capacityUnits: 620, demandShare: 0.19 },
  { id: "W-05", name: "West Same-Day Zone", priority: "urgent", distanceKm: 17, capacityUnits: 360, demandShare: 0.17 },
  { id: "C-02", name: "Central Replenishment", priority: "standard", distanceKm: 11, capacityUnits: 540, demandShare: 0.15 }
];
