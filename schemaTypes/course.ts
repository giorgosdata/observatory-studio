import { defineField, defineType } from "sanity";

export default defineType({
  name: "course",
  title: "Σεμινάριο (Course)",
  type: "document",
  fields: [
    defineField({ name: "isPublished", title: "Δημοσιευμένο", type: "boolean", initialValue: false }),
    defineField({ name: "title", title: "Τίτλος", type: "string", validation: (Rule) => Rule.required() }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "category",
      title: "Κατηγορία",
      type: "reference",
      to: [{ type: "courseCategory" }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: "description", title: "Περιγραφή", type: "text", rows: 4 }),
    defineField({ name: "cover", title: "Εικόνα", type: "image", options: { hotspot: true } }),
    defineField({ name: "price", title: "Τιμή (EUR)", type: "number", validation: (Rule) => Rule.min(0) }),
    defineField({
      name: "paymentProvider",
      title: "Πάροχος Πληρωμής",
      type: "string",
      options: {
        list: [
          { title: "Stripe", value: "stripe" },
          { title: "Viva Wallet", value: "viva" },
        ],
        layout: "radio",
      },
      initialValue: "stripe",
    }),
    defineField({ name: "publishedAt", title: "Ημερομηνία", type: "datetime" }),
  ],
});
