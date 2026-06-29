// purchase.ts
import { defineField, defineType } from "sanity";

export default defineType({
  name: "purchase",
  title: "Αγορά",
  type: "document",
  fields: [
    defineField({ name: "userEmail", title: "Email Χρήστη", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "product", title: "Προϊόν", type: "reference", to: [{ type: "product" }], validation: (Rule) => Rule.required() }),
    defineField({
      name: "provider",
      title: "Provider",
      type: "string",
      options: { list: [{ title: "Stripe", value: "stripe" }, { title: "Viva Wallet", value: "viva" }, { title: "Gumroad", value: "gumroad" }] },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      options: { list: [{ title: "Paid", value: "paid" }, { title: "Pending", value: "pending" }, { title: "Refunded", value: "refunded" }, { title: "Failed", value: "failed" }] },
      initialValue: "paid",
    }),
    defineField({ name: "amount", title: "Ποσό", type: "number" }),
    defineField({ name: "currency", title: "Νόμισμα", type: "string", initialValue: "EUR" }),
    defineField({ name: "externalId", title: "External Payment ID", type: "string" }),
    defineField({ name: "purchasedAt", title: "Ημερομηνία", type: "datetime" }),
  ],
});
