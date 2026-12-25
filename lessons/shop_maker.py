"""Writes the folder shop/ for step 6: an invented web shop, with 8 documents, 6 code files and 24 questions with their place."""
import json, os

FILES = {
"docs/install.md": """# Installation

The shop needs Python 3.11 or newer and a PostgreSQL database.

## First start

1. Copy the file `.env.example` to `.env`.
2. Write the address of your database in `DATABASE_URL`.
3. Run `make install`, then `make start`.

The server listens on port 8080. To choose another port, set the variable `SHOP_PORT`.

## Problems at the start

If you see `connection refused`, the database is not running. Start it with `make db`.
If you see `missing secret`, the variable `SECRET_KEY` is empty. Write a long random text in it.
""",
"docs/orders.md": """# Orders

An order has one of these states: `new`, `paid`, `sent`, `delivered` or `cancelled`.

## Create an order

The customer puts products in the cart and confirms. The shop creates the order in the state `new` and keeps the products for 30 minutes. If there is no payment after 30 minutes, the order becomes `cancelled` and the products go back to the stock.

## Change an order

A customer can change the address only before the state is `sent`. After that, contact the support team.

## Maximum size

One order can contain at most 50 different products.
""",
"docs/payments.md": """# Payments

We accept credit cards and bank transfer. We do not accept cash.

## Failed payments

When a card is refused, the shop tries again after 1 hour, and then after 24 hours. After 3 failures the order is cancelled and the customer receives an email.

## Security

The shop never saves the number of a card. The payment provider gives us a token, and we save only this token. All the requests of the provider are signed. A request with a wrong signature is refused with the code 401.
""",
"docs/shipping.md": """# Shipping

## Price

Shipping costs 5 euros. It is free for orders over 60 euros. For islands, add 8 euros.

## Time

A normal parcel needs 3 to 5 days. An express parcel arrives the next day if the order is paid before 14:00.

## Lost parcels

A parcel is lost if there is no news for 10 days. Then we send a new one for free.
""",
"docs/refunds.md": """# Refunds

A customer can send a product back during 30 days. The product must be new and in its box.

## How long does it take?

We give the money back in 5 working days after the parcel arrives in our building. The money goes to the same card.

## What cannot be refunded

Gift cards, opened games and food cannot be refunded.
""",
"docs/accounts.md": """# Accounts

## Password

A password has at least 12 characters. After 5 wrong tries, the account is locked for 15 minutes.
To reset a password, click on "Forgot password". The link in the email works for 1 hour.

## Delete an account

A customer can delete the account in the settings. We remove the personal data after 7 days. We keep the invoices for 10 years, because the law asks for it.

## Roles

There are three roles: `customer`, `support` and `admin`. Only an `admin` can change prices.
""",
"docs/api.md": """# API

Every request needs a key in the header `X-Shop-Key`.

## Limits

One key can make 100 requests per minute. After that, the server answers with the code 429. Wait for the number of seconds in the header `Retry-After`.

## Pages

Lists are cut into pages of 20 elements. Use `?page=2` for the next page. The biggest page size is 100.

## Errors

- 400: the request is not valid
- 401: the key is missing or wrong
- 404: this object does not exist
""",
"docs/faq.md": """# Questions that people often ask

**Can I pay when I receive the parcel?** No. You pay online when you confirm.

**Do you send to other countries?** Yes, to all of Europe and to Morocco. Taxes are not included.

**How can I use a promo code?** Write it in the cart. Only one code per order. A code cannot be used for gift cards.

**Is there a real shop that I can visit?** No, we only sell online.
""",
"src/cart.py": '''"""The cart of a customer."""

MAX_PRODUCTS = 50


class Cart:
    def __init__(self):
        self.lines = {}

    def add(self, product, quantity=1):
        """Add a product. If it is already in the cart, increase the quantity."""
        if quantity < 1:
            raise ValueError("quantity must be 1 or more")
        if product.id not in self.lines and len(self.lines) >= MAX_PRODUCTS:
            raise CartFull(MAX_PRODUCTS)
        self.lines[product.id] = self.lines.get(product.id, 0) + quantity

    def total(self, prices, promo=None):
        """Sum of all the lines, minus the promo code."""
        total = sum(prices[i] * n for i, n in self.lines.items())
        if promo:
            total = total * (100 - promo.percent) / 100
        return round(total, 2)


class CartFull(Exception):
    pass
''',
"src/payments.py": '''"""Talk with the payment provider."""
import hashlib
import hmac

RETRY_HOURS = [1, 24]


def verify_signature(body, signature, secret):
    """Check that a webhook really comes from the provider."""
    expected = hmac.new(secret, body, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, signature)


def charge(order, provider):
    """Ask the provider for the money. Returns True if it worked."""
    answer = provider.charge(order.card_token, order.amount)
    order.attempts += 1
    if answer.ok:
        order.state = "paid"
        return True
    if order.attempts > len(RETRY_HOURS):
        order.state = "cancelled"
    else:
        order.retry_in = RETRY_HOURS[order.attempts - 1]
    return False


def refund(order, provider):
    """Give the money back to the same card."""
    if order.state not in ("paid", "sent", "delivered"):
        raise ValueError("this order was never paid")
    provider.refund(order.card_token, order.amount)
    order.state = "cancelled"
''',
"src/shipping.py": '''"""Prices and dates of the parcels."""
from datetime import timedelta

BASE_PRICE = 5
FREE_FROM = 60
ISLAND_EXTRA = 8


def shipping_price(amount, island=False):
    """Price of the shipping in euros."""
    price = 0 if amount > FREE_FROM else BASE_PRICE
    return price + (ISLAND_EXTRA if island else 0)


def is_lost(last_news, now):
    """A parcel without news for 10 days is lost."""
    return now - last_news > timedelta(days=10)


def express_date(paid_at):
    """The next day if it is paid before 14:00, else one day later."""
    days = 1 if paid_at.hour < 14 else 2
    return (paid_at + timedelta(days=days)).date()
''',
"src/auth.py": '''"""Login and roles."""
import secrets
from datetime import timedelta

MAX_TRIES = 5
LOCK_TIME = timedelta(minutes=15)
RESET_TIME = timedelta(hours=1)


def login(user, password, now, check_hash):
    """Returns True if the password is right. Locks the account after too many tries."""
    if user.locked_until and now < user.locked_until:
        return False
    if check_hash(password, user.password_hash):
        user.tries = 0
        return True
    user.tries += 1
    if user.tries >= MAX_TRIES:
        user.locked_until = now + LOCK_TIME
        user.tries = 0
    return False


def make_reset_link(user, now):
    """A secret link for a new password."""
    user.reset_token = secrets.token_urlsafe(32)
    user.reset_until = now + RESET_TIME
    return f"/reset/{user.reset_token}"


def can_change_prices(user):
    return user.role == "admin"
''',
"src/stock.py": '''"""How many products are left."""
import threading
from datetime import timedelta

HOLD_TIME = timedelta(minutes=30)
_lock = threading.Lock()


def reserve(stock, product_id, quantity, now):
    """Keep products for an order that is not paid yet."""
    with _lock:
        if stock.free(product_id) < quantity:
            raise OutOfStock(product_id)
        stock.holds.append((product_id, quantity, now + HOLD_TIME))


def release_old_holds(stock, now):
    """Called every minute: products of unpaid orders go back to the stock."""
    with _lock:
        stock.holds = [h for h in stock.holds if h[2] > now]


class OutOfStock(Exception):
    pass
''',
"src/emails.py": '''"""Send emails to customers."""
import time

TEMPLATES = {
    "paid": "Thank you! We received your payment.",
    "sent": "Your parcel is on its way.",
    "failed": "Your card was refused. Please check it.",
}


def send(client, address, kind, tries=3):
    """Send one email. Waits longer after each failure."""
    for i in range(tries):
        try:
            return client.send(address, TEMPLATES[kind])
        except ConnectionError:
            time.sleep(2 ** i)
    raise RuntimeError(f"cannot send an email to {address}")
''',
}

# question, file, a part of the file that contains the answer
QUESTIONS = [
    ("Which port does the server use?", "docs/install.md", "The server listens on port 8080."),
    ("What does the error missing secret mean?", "docs/install.md", "If you see `missing secret`, the variable `SECRET_KEY` is empty."),
    ("How long does the shop keep the products of an order without payment?", "docs/orders.md", "keeps the products for 30 minutes"),
    ("How many different products can one order contain?", "docs/orders.md", "One order can contain at most 50 different products."),
    ("What happens when a card is refused?", "docs/payments.md", "When a card is refused, the shop tries again after 1 hour, and then after 24 hours."),
    ("How much is the delivery to an island?", "docs/shipping.md", "For islands, add 8 euros."),
    ("When will I get my money back?", "docs/refunds.md", "We give the money back in 5 working days"),
    ("Which items can never be returned?", "docs/refunds.md", "Gift cards, opened games and food cannot be refunded."),
    ("How many characters must a password have?", "docs/accounts.md", "A password has at least 12 characters."),
    ("How long are invoices kept?", "docs/accounts.md", "We keep the invoices for 10 years"),
    ("How many requests per minute can one key make?", "docs/api.md", "One key can make 100 requests per minute."),
    ("Do you ship abroad?", "docs/faq.md", "Yes, to all of Europe and to Morocco."),
    ("Which function checks the signature of a webhook?", "src/payments.py", "def verify_signature(body, signature, secret):"),
    ("Where is RETRY_HOURS defined?", "src/payments.py", "RETRY_HOURS = [1, 24]"),
    ("Which function gives the money back?", "src/payments.py", "def refund(order, provider):"),
    ("Which exception is raised when the cart is full?", "src/cart.py", "raise CartFull(MAX_PRODUCTS)"),
    ("Where is the promo code used in the total?", "src/cart.py", "total = total * (100 - promo.percent) / 100"),
    ("How is the shipping price calculated in the code?", "src/shipping.py", "price = 0 if amount > FREE_FROM else BASE_PRICE"),
    ("Which function says that a package has disappeared?", "src/shipping.py", "def is_lost(last_news, now):"),
    ("Which function blocks a user after too many wrong logins?", "src/auth.py", "user.locked_until = now + LOCK_TIME"),
    ("How is the link to reset a password made?", "src/auth.py", "user.reset_token = secrets.token_urlsafe(32)"),
    ("What does reserve do when there are not enough products?", "src/stock.py", "raise OutOfStock(product_id)"),
    ("Which code runs every minute?", "src/stock.py", "def release_old_holds(stock, now):"),
    ("How long does the program wait before it sends an email again?", "src/emails.py", "time.sleep(2 ** i)"),
]

def write_files():
    for name, text in FILES.items():
        os.makedirs("shop/" + os.path.dirname(name), exist_ok=True)
        with open("shop/" + name, "w") as f: f.write(text)
    out = []
    for q, name, part in QUESTIONS:
        start = FILES[name].index(part)
        out.append({"question": q, "file": name, "start": start, "end": start + len(part)})
    with open("shop/questions.json", "w") as f: json.dump(out, f, indent=1)
