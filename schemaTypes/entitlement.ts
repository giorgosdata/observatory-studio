// entitlement.ts
import { defineField, defineType } from "sanity";

export default defineType({
  name: "entitlement",
  title: "Πρόσβαση (Entitlement)",
  type: "document",
  fields: [
    defineField({ name: "userEmail", title: "Email Χρήστη", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "course", title: "Σεμινάριο", type: "reference", to: [{ type: "course" }], validation: (Rule) => Rule.required() }),
    defineField({ name: "sourcePurchase", title: "Από Αγορά", type: "reference", to: [{ type: "purchase" }] }),
    defineField({ name: "grantedAt", title: "Ημερομηνία", type: "datetime" }),
  ],
});
