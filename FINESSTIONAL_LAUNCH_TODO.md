# FINESSTIONAL Launch TODO

Checkout must stay disabled until these details are confirmed.

## Required Before Launch

- Final product price
- Final size run
- Inventory counts
- Shipping rules, rates, and handling windows
- Refund and return policy
- Payment provider: Shopify or Stripe
- Tax setup

## Integration Notes

- Keep `data/merch.ts` `commerceConfig.enabled` set to `false` until launch details are complete.
- Add the real Shopify product handle or Stripe checkout/product IDs only after payment, tax, and fulfillment details are approved.
- Replace the local/mock notify form with a configured email or SMS provider before sending real alerts.
