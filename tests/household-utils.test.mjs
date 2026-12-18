import test from "node:test";
import assert from "node:assert/strict";
import { isMorivaBackup, nextMaintenanceDate, parseBrazilianCurrency } from "../src/lib/household-utils.ts";

test("interpreta preços no padrão brasileiro", () => {
  assert.equal(parseBrazilianCurrency("R$ 1.299,90"), 1299.9);
  assert.equal(parseBrazilianCurrency("1.299"), 1299);
  assert.equal(parseBrazilianCurrency("99,90"), 99.9);
  assert.equal(parseBrazilianCurrency(45.5), 45.5);
});

test("rejeita valores monetários inválidos", () => {
  assert.equal(parseBrazilianCurrency(""), null);
  assert.equal(parseBrazilianCurrency("preço indisponível"), null);
  assert.equal(parseBrazilianCurrency("-10"), null);
});

test("aceita backup Moriva básico e legado", () => {
  assert.equal(isMorivaBackup({ profile: null, items: [] }), true);
  assert.equal(isMorivaBackup({ profile: { living: "Sozinho(a)", type: "Casa", roomCount: 2, rooms: ["Sala"], furniture: [], utensils: [] }, items: [], products: [], roomDetails: [{ room: "Sala", area: "12" }], budget: 0, monthly: 0 }), true);
});

test("rejeita backup malformado ou excessivo", () => {
  assert.equal(isMorivaBackup(null), false);
  assert.equal(isMorivaBackup({ items: [] }), false);
  assert.equal(isMorivaBackup({ profile: null, items: [null] }), false);
  assert.equal(isMorivaBackup({ profile: {}, items: [] }), false);
  assert.equal(isMorivaBackup({ profile: null, items: [{ id: "1", name: "Sofá" }] }), false);
  assert.equal(isMorivaBackup({ profile: null, items: [], roomDetails: "inválido" }), false);
  assert.equal(isMorivaBackup({ profile: null, items: [], maintenanceTasks: [{ id: "1", title: "Limpar filtro", room: "Sala", asset: "", dueDate: "2026-12-20", frequency: "Mensal", notes: "", done: false, createdAt: "2026-12-10" }] }), true);
  assert.equal(isMorivaBackup({ profile: null, items: [], maintenanceTasks: [{ id: "1", title: "Sem data" }] }), false);
  assert.equal(isMorivaBackup({ profile: null, items: [], products: "não é lista" }), false);
});

test("valida backup estendido com compras reais e auditoria", () => {
  const purchase = { id: "p1", kind: "item", itemId: "i1", name: "Cadeira", room: "Sala", quantity: 2, unitPrice: 80, total: 160, store: "Loja local", date: "2026-12-18T10:00:00.000Z" };
  const activity = { id: "a1", title: "Compra registrada", detail: "2 × Cadeira", createdAt: "2026-12-18T10:00:00.000Z", amount: 160 };
  assert.equal(isMorivaBackup({ profile: null, items: [], purchaseHistory: [purchase], activityLog: [activity] }), true);
  assert.equal(isMorivaBackup({ profile: null, items: [], purchaseHistory: [{ ...purchase, quantity: 0 }] }), false);
  assert.equal(isMorivaBackup({ profile: null, items: [], activityLog: [{ ...activity, createdAt: 10 }] }), false);
  assert.equal(isMorivaBackup({ profile: null, items: [{ id: "i1", name: "Cadeira", room: "Sala", estimate: 80, bought: false, situation: "unknown" }] }), false);
});

test("calcula recorrências sem pular o mês no fim do calendário", () => {
  assert.equal(nextMaintenanceDate("2026-01-31", "Mensal"), "2026-02-28");
  assert.equal(nextMaintenanceDate("2028-01-31", "Mensal"), "2028-02-29");
  assert.equal(nextMaintenanceDate("2028-02-29", "Anual"), "2029-02-28");
  assert.equal(nextMaintenanceDate("2026-12-10", "Trimestral"), "2027-03-10");
  assert.equal(nextMaintenanceDate("2026-12-10", "Única"), null);
});
