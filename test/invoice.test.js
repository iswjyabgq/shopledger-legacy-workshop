'use strict';

var test = require('node:test');
var assert = require('node:assert/strict');
var invoice = require('../lib/invoice');

// Updated from CURRENT BEHAVIOUR: the coupon applies to subtotal before GST.
test('invoice applies percentage coupons to the taxable subtotal', function () {
  var figures = invoice.computeInvoiceFigures({
    items: [{ name: 'Tea', price: 100, qty: 1 }],
    coupon: 'WELCOME'
  });

  assert.deepEqual({
    subtotal: figures.subtotal,
    discount: figures.discount,
    tax: figures.tax,
    total: figures.total
  }, { subtotal: 100, discount: 5, tax: 17.1, total: 112.1 });
});

// Updated from CURRENT BEHAVIOUR: HSN slabs determine the GST rate.
test('invoice uses the HSN GST slab for an item', function () {
  var figures = invoice.computeInvoiceFigures({
    items: [{ name: 'Rice', price: 100, qty: 1, hsn: '1006' }],
    coupon: ''
  });

  assert.equal(figures.tax, 5);
  assert.equal(figures.total, 105);
});
