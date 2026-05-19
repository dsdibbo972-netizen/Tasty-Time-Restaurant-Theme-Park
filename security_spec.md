# Security Specification - Lumina Dining

## Data Invariants
1. A menu item must have a name, price, and category.
2. An order must be tied to a valid user ID.
3. Users can only read and write their own orders.
4. Only admins can modify the menu or deals.

## The Dirty Dozen Payloads
1. Create a menu item as a non-admin.
2. Update another user's order.
3. Read another user's order.
4. Delete a menu item as a non-admin.
5. Create an order with a massive document ID.
6. Create an order with a forged `userId`.
7. Update an order's status after it's been delivered.
8. Inject a 1MB string into a menu item description.
9. Modify `loyaltyPoints` in user profile as a customer.
10. Create a deal without an expiry date.
11. Read private user PII as another user.
12. Bulk download the entire orders collection as a customer.
