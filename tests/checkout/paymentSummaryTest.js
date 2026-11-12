import { renderPaymentSummary } from "../../scripts/checkout/paymentSummary.js";
import {cart} from "../../data/cart-class.js";


describe('test suite: renderPaymentSummary', () => {
  const productId1 = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
  const productId2 = '15b6fc6f-327a-4ec4-896f-486349e85a3d';
  beforeEach(() => {
    
    cart.cartItems = [{
      productId:productId1 ,
      quantity: 2,
      deliveryOptionId: '1'
    }, {
      productId: productId2 ,
      quantity: 1,
      deliveryOptionId: '2'
    }];

    document.querySelector('.js-test-container').innerHTML = `
    <div class="js-payment-summary"></div>
    `;

  });

  afterEach(() => {
    document.querySelector('.js-payment-summary').innerHTML = '';
  
  });

  it ('displays the order summary', () => {
    renderPaymentSummary();

    expect(
      document.querySelector('.js-payment-summary').innerHTML
    ).toContain('Order Summary');
  });

  it ('it displays the correct cart quantity', () => {
    renderPaymentSummary();

    let cartQuantity = 0;
    cart.cartItems.forEach((cartItem) => {
      cartQuantity += cartItem.quantity;
    });

    expect(
      document.querySelector('.js-payment-summary').innerHTML
    ).toContain(`Items (${cartQuantity}):`);
  });

  it ('it displays the product price', () => {
    renderPaymentSummary();

    expect(
      document.querySelector('.js-payment-summary').innerHTML
    ).toContain('$42.75');
  });

  it ('it displays the shipping price', () => {
    renderPaymentSummary();

    expect(
      document.querySelector('.js-payment-summary').innerHTML
    ).toContain('$4.99');
  });

  it ('it displays the tax', () => {
    renderPaymentSummary();

    expect(
      document.querySelector('.js-payment-summary').innerHTML
    ).toContain('$4.77');
  });

  it ('it displays the total', () => {
    renderPaymentSummary();

    expect(
      document.querySelector('.js-payment-summary').innerHTML
    ).toContain('$52.51');
  });

  it ('update the shipping price when delivery ontion changes', () => {
    cart.updateDeliveryOption(productId1 , '3');
    renderPaymentSummary();

    expect(
      document.querySelector('.js-payment-summary').innerHTML
    ).toContain('$14.98');
  });

  it ('updates shipping and toral price when we change the delivery option', () => {
    cart.updateDeliveryOption(productId1 , '3')
    renderPaymentSummary();

    expect(
      document.querySelector('.js-payment-summary').innerHTML
    ).toContain('$14.98');

    expect(
      document.querySelector('.js-payment-summary').innerHTML
    ).toContain('$63.50');
  });

  it ('updates the payment summary when a produt is removed', () => {
    cart.removeFromCart(productId1);
    renderPaymentSummary();

    expect(
      document.querySelector('.js-payment-summary').innerHTML
    ).toContain('$20.95');
  });

  it ('updates the payment summary when quaintity changes' , () => {
    cart.updateQuantity(productId2 , '2');
    renderPaymentSummary();

    expect(
      document.querySelector('.js-payment-summary').innerHTML
    ).toContain('$63.70');
  });

  it ('displays $0 when cart is empty', () => {
    cart.cartItems = [];
    renderPaymentSummary();

  expect(
    document.querySelector('.js-payment-summary').innerHTML
  ).toContain('$0.00');
  });

  
});
