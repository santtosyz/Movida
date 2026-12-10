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

test("calcula recorrências sem pular o mês no fim do calendário", () => {
  assert.equal(nextMaintenanceDate("2026-01-31", "Mensal"), "2026-02-28");
  assert.equal(nextMaintenanceDate("2028-01-31", "Mensal"), "2028-02-29");
  assert.equal(nextMaintenanceDate("2028-02-29", "Anual"), "2029-02-28");
  assert.equal(nextMaintenanceDate("2026-12-10", "Trimestral"), "2027-03-10");
  assert.equal(nextMaintenanceDate("2026-12-10", "Única"), null);
});

test("valida despensa, despesas e documentos domésticos", () => {
  const valid = {
    profile: null,
    items: [],
    pantryItems: [{ id: "p1", name: "Arroz", quantity: 2, unit: "kg", minQuantity: 1, expiresAt: "2027-01-10", location: "Despensa", category: "Alimentos", notes: "" }],
    expenses: [{ id: "e1", description: "Detergente", amount: 12.9, category: "Limpeza", room: "Cozinha", date: "2026-12-10", kind: "Realizado" }],
    documents: [{ id: "d1", title: "Nota fiscal", category: "Nota fiscal", room: "Cozinha", relatedItemId: "", url: "https://drive.google.com/file", notes: "", createdAt: "2026-12-10T12:00:00Z" }]
  };
  assert.equal(isMorivaBackup(valid), true);
  assert.equal(isMorivaBackup({ profile: null, items: [], pantryItems: [{ id: "p1", name: "Arroz", quantity: -1 }] }), false);
  assert.equal(isMorivaBackup({ profile: null, items: [], expenses: [{ id: "e1", description: "Compra", amount: "dez" }] }), false);
  assert.equal(isMorivaBackup({ profile: null, items: [], documents: [{ id: "d1", title: "Arquivo", category: "Manual", room: "", relatedItemId: "", url: "http://inseguro", notes: "", createdAt: "" }] }), false);
});

test("rejeita URLs inseguras importadas em backups", () => {
  assert.equal(isMorivaBackup({ profile: null, items: [], products: [{ id: "p1", name: "Item", link: "javascript:alert(1)" }] }), false);
  assert.equal(isMorivaBackup({ profile: null, items: [{ id: "i1", name: "Geladeira", room: "Cozinha", estimate: 0, bought: false, invoiceUrl: "data:text/html,teste" }] }), false);
});
