import { getProduct, products } from "../../data/products.js";

describe('test suite: getProduct', () => {
  it('returns the correct prodcuct', () => {
    const product = getProduct('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');

    expect(product.id).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(product.name).toEqual('Black and Gray Athletic Cotton Socks - 6 Pairs');
    expect(product.priceCents).toEqual(1090);
  });

  it('returns undefined if product is not found', () => {
    const product = getProduct('invalid-id');

    expect(product).toBeUndefined();
  });
  
});