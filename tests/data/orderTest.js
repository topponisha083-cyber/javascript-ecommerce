import { orders, addOrder, getOrder } from "../../data/orders.js";
import {cart} from "../../data/cart-class.js"

describe('test suite: addOrder', () => {

  it ('adds a new order to the orders', () => {

    const order = {
      id: '123',
      totalCostCents: 5000
    };

    addOrder(order);
    
    expect(orders[0]).toEqual(order);
  });

  it ('adds the newest order to the beginning ', () => {
   const order1 = {id: '1'};
   const order2 = {id: '2'};

   addOrder(order1);
   addOrder(order2);

   expect(orders[0]).toEqual(order2);
  });

  it ('returns the matching order', () => {
    const order = {
      id: 'test-123',
      totalCostCents: 5000
    };

    addOrder(order);

    const result = getOrder('test-123');
    expect(result).toEqual(order);
  });

  it ('returns undefined if no matching order is found', () => {
    
   const result = getOrder('wrong-id-999');
   
   expect(result).toEqual(undefined);
  });

  it ('saves the order in localStorage', () => {
    const order = {
      id: 'storage-test-123',
      totalCostCents: 5000
    };

    addOrder(order);

    const savedOrders = JSON.parse(localStorage.getItem('orders'));

    expect(savedOrders[0]).toEqual(order);
  })
});