import { defineField, defineType } from "sanity";

export default defineType({
  name: "product",
  title: "Προϊόν",
  type: "document",
  fields: [
    defineField({
      name: "kind",
      title: "Τύπος",
      type: "string",
      options: {
        list: [
          { title: "E-book (Gumroad)", value: "ebook" },
          { title: "Video Seminar (Course)", value: "course" },
        ],
        layout: "radio",
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: "title", title: "Τίτλος", type: "string", validation: (Rule) => Rule.required() }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: "cover", title: "Εικόνα", type: "image", options: { hotspot: true } }),
    defineField({ name: "price", title: "Τιμή (EUR)", type: "number", validation: (Rule) => Rule.min(0) }),

defineField({
  name: "gumroadUrl",
  title: "Gumroad URL",
  type: "url",
  hidden: ({ parent }) => parent?.kind !== "ebook",
}),


    defineField({
      name: "course",
      title: "Σεμινάριο (μόνο για course)",
      type: "reference",
      to: [{ type: "course" }],
      hidden: ({ parent }) => parent?.kind !== "course",
    }),

    defineField({
      name: "paymentProvider",
      title: "Πάροχος Πληρωμής (μόνο για course)",
      type: "string",
      options: { list: [{ title: "Stripe", value: "stripe" }, { title: "Viva Wallet", value: "viva" }], layout: "radio" },
      initialValue: "stripe",
      hidden: ({ parent }) => parent?.kind !== "course",
    }),

    defineField({ name: "isPublished", title: "Δημοσιευμένο", type: "boolean", initialValue: false }),
  ],
});
