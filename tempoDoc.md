------------------------------------------
            Checkout Page
------------------------------------------

# ARIFKEGNA

[ Logo ]


[ Progress Bar ] (ex: Step 1 > Step 2 > Step 3)


----------------------------------------------------
Step 1: Choose Your Plan
----------------------------------------------------
( ) 1 Month - 899 ETB
( ) 3 Months - 2499 ETB
( ) 6 Months - 4699 ETB


----------------------------------------------------
Step 2: Delivery Options
----------------------------------------------------
( ) I want to choose a delivery day
    [ Input: Pick day (1-28) ]


( ) Surprise me! Deliver randomly


----------------------------------------------------
Step 3: Is this a gift?
----------------------------------------------------
( ) Yes, this is a gift
    - Recipient Name: [ ________ ]
    - Recipient Phone: [ ________ ]
    - Recipient Address: [ ________ ]
    - Add Gift Message (optional): [ ________ ]


( ) No, deliver to me


----------------------------------------------------
Step 4: Payment Details
----------------------------------------------------
- Name
- Email
- Phone Number
- Delivery Address (if not gifting)
- Payment Method:
  ( ) Telebirr
  ( ) CBE Birr
  ( ) Stripe (for international)


[ Pay and Subscribe Button ]


----------------------------------------------------


✅ After payment → Show "Success Page" with thank you message and subscription details.


---


# 2) 🛠 How the Delivery System Logic Works (Internal Table)


| User Choice | Internal Action | Note |
|:------------|:----------------|:-----|
| Fixed delivery day | Schedule delivery every month around their chosen day (e.g., 10th) | Allow 1-2 days flexibility |
| Random delivery | Randomly pick any day between 1st - 28th of the month | Add a surprise notification email 1 day before delivery |
| Gift subscription | Send boxes to recipient’s address, not buyer’s address | Gift message included in first box |
| Normal subscription | Deliver box to buyer’s address | |


✅ If subscription is **multi-month (3 or 6 months)** → Repeat delivery each month.


✅ If subscription is **1 month** → Deliver only once.


---


# 3) 🗂️ Database Model: Subscribers and Gift Subscribers


You will need a **Subscriptions Table** like this:


| Field Name | Data Type | Example | Notes |
|:-----------|:----------|:--------|:------|
| id | String (UUID) | `sub_abc123` | Unique |
| buyerName | String | "John Doe" | |
| buyerEmail | String | "john@example.com" | |
| buyerPhone | String | "+251912345678" | |
| planType | Enum ("1_month", "3_month", "6_month") | "3_month" | |
| deliveryOption | Enum ("fixed", "random") | "fixed" | |
| deliveryDay | Integer (nullable) | 10 | Only if fixed delivery |
| isGift | Boolean | true / false | |
| recipientName | String (nullable) | "Sarah Abebe" | Only if gift |
| recipientPhone | String (nullable) | "+251911234567" | Only if gift |
| recipientAddress | Text (nullable) | "Bole, Addis Ababa" | Only if gift |
| giftMessage | String (nullable) | "Happy Birthday!" | Only if gift |
| shippingAddress | Text | "Bole, Addis Ababa" | If not gifting, from buyer |
| paymentStatus | Enum ("pending", "paid", "failed") | "paid" | |
| subscriptionStartDate | Date | 2025-04-26 | |
| subscriptionEndDate | Date | 2025-07-26 (for 3 months) | Calculate based on plan |
| createdAt | Timestamp | | Auto |
| updatedAt | Timestamp | | Auto |


✅ **If it's a gift**, the `recipientName`, `recipientAddress` fields are filled.  
✅ **If not a gift**, `recipientName`, `recipientAddress` are null, and you use `shippingAddress` from the buyer info.


---


# 🧠 How You Handle It in Code:


When someone subscribes:
- Save all data in your `subscriptions` table.
- If gift = true → show recipient info in your admin delivery list.
- If gift = false → use buyer's info.
- Every month → check who needs a box → generate delivery tasks based on `deliveryOption` (fixed/random).



# 🚀 Ready for Next Step?

- Setting up a **basic subscription flow UI** (Next.js pages structure) 🚀
- Building a **simple admin dashboard** to manage orders 📦
- Choosing a **payment integration strategy** (local: Telebirr, international: Stripe)



#  Full Homepage Structure Sketch (Wireframe Style)

----------------------------------------------
[ Navbar ]
  - Logo (left)
  - Menu Links (Home | How It Works | Gift a Box | FAQ | Contact)
  - [Subscribe Button] (highlighted)

----------------------------------------------
[ Hero Section (Top Banner) ]
  - Big heading: "Unbox Happiness, Ethiopian Style."
  - Subheading: "Monthly surprise boxes filled with local treasures."
  - [Subscribe Now] button

  (Optional: Image of a surprise box opening with colorful stuff popping out)

----------------------------------------------
[ How It Works Section ]
  Step 1: Choose your plan
  Step 2: Pick a delivery day or let us surprise you
  Step 3: Get ready to unbox happiness!

  (Small icons for each step)

----------------------------------------------
[ Featured Boxes Section ]
  - 3 sample boxes:
    • Coffee & Treats Box
    • Self-Care & Relaxation Box
    • Artisan Craft Box
  (Each with a "View Details" or "Subscribe" button)

----------------------------------------------
[ Customer Testimonials Section ]
  - Real or placeholder reviews
  - "This made my month!"
  - "Best gift I ever got!"

----------------------------------------------
[ About Section ]
  - Short story about your mission: "Spreading joy through Ethiopian treasures."

----------------------------------------------
[ Call to Action Banner ]
  - "Ready to start your surprise journey?"
  - [Subscribe Now] Button

----------------------------------------------
[ Footer ]
  - Quick Links (Home, About, FAQ, Contact)
  - Social Media icons (Instagram, Facebook, TikTok)
  - Small copyright

----------------------------------------------

