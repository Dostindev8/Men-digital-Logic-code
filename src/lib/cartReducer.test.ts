import { describe, expect, it, beforeEach } from "vitest";
import {
  cartInitialState,
  cartReducer,
  loadCartFromStorage,
  saveCartToStorage,
} from "../state/cartReducer";
import { safeLocalStorage } from "./storage";

describe("cartReducer", () => {
  beforeEach(() => {
    safeLocalStorage.remove("buen-sabor-cart-v1");
  });

  it("suma cantidad al agregar el mismo ítem", () => {
    let state = cartInitialState;
    state = cartReducer(state, {
      type: "addItem",
      payload: { itemId: "pizza", name: "Pizza", price: 450 },
    });
    state = cartReducer(state, {
      type: "addItem",
      payload: { itemId: "pizza", name: "Pizza", price: 450 },
    });
    expect(state.lines).toHaveLength(1);
    expect(state.lines[0]?.quantity).toBe(2);
  });

  it("limita cantidad a 1–99", () => {
    let state = cartReducer(cartInitialState, {
      type: "addItem",
      payload: { itemId: "a", name: "A", price: 10, quantity: 150 },
    });
    expect(state.lines[0]?.quantity).toBe(99);

    state = cartReducer(state, {
      type: "setQuantity",
      payload: { itemId: "a", quantity: 0 },
    });
    expect(state.lines[0]?.quantity).toBe(1);
  });

  it("quita ítem", () => {
    let state = cartReducer(cartInitialState, {
      type: "addItem",
      payload: { itemId: "a", name: "A", price: 10 },
    });
    state = cartReducer(state, { type: "removeItem", payload: { itemId: "a" } });
    expect(state.lines).toHaveLength(0);
  });

  it("nota distinta crea línea distinta", () => {
    let state = cartReducer(cartInitialState, {
      type: "addItem",
      payload: { itemId: "a", name: "A", price: 10, note: "sin cebolla" },
    });
    state = cartReducer(state, {
      type: "addItem",
      payload: { itemId: "a", name: "A", price: 10, note: "extra queso" },
    });
    expect(state.lines).toHaveLength(2);
  });

  it("vacía el carrito", () => {
    let state = cartReducer(cartInitialState, {
      type: "addItem",
      payload: { itemId: "a", name: "A", price: 10 },
    });
    state = cartReducer(state, { type: "clear" });
    expect(state).toEqual(cartInitialState);
  });

  it("ignora localStorage corrupto", () => {
    safeLocalStorage.set("buen-sabor-cart-v1", "{not-json");
    expect(loadCartFromStorage()).toEqual(cartInitialState);

    safeLocalStorage.set(
      "buen-sabor-cart-v1",
      JSON.stringify({ lines: [{ itemId: "x", name: "X", price: -1, quantity: 1 }] }),
    );
    expect(loadCartFromStorage()).toEqual(cartInitialState);
  });

  it("persiste y restaura carrito válido", () => {
    const state = cartReducer(cartInitialState, {
      type: "addItem",
      payload: { itemId: "a", name: "A", price: 100, quantity: 2 },
    });
    saveCartToStorage(state);
    expect(loadCartFromStorage().lines[0]?.quantity).toBe(2);
  });
});
