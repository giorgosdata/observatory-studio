import { defineField, defineType } from "sanity";

export default defineType({
  name: "post",
  title: "Άρθρο",
  type: "document",
  fields: [
    defineField({
      name: "isPublished",
      title: "Δημοσιευμένο",
      type: "boolean",
      initialValue: false,
    }),

    defineField({
  name: "penName",
  title: "Ψευδώνυμο συντάκτη",
  type: "string",
  validation: (Rule) => Rule.required().min(2).max(40),
}),

    defineField({
  name: "pinned",
  title: "Καρφιτσωμένο",
  type: "boolean",
  initialValue: false,
}),

defineField({
  name: "coverImage",
  title: "Φωτογραφία εξωφύλλου",
  type: "image",
  options: { hotspot: true },
  fields: [
    defineField({
      name: "alt",
      title: "Alt text",
      type: "string",
    }),
  ],
}),

    defineField({
      name: "title",
      title: "Τίτλος",
      type: "object",
      fields: [
        defineField({ name: "el", title: "Ελληνικά", type: "string" }),
        defineField({ name: "en", title: "English", type: "string" }),
      ],
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title.el",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "excerpt",
      title: "Περίληψη",
      type: "object",
      fields: [
        defineField({ name: "el", title: "Ελληνικά", type: "text", rows: 3 }),
        defineField({ name: "en", title: "English", type: "text", rows: 3 }),
      ],
    }),

defineField({
  name: "body",
  title: "Κείμενο",
  type: "object",
  fields: [
    defineField({
      name: "el",
      title: "Ελληνικά",
      type: "array",
      of: [
        { type: "block" },
        {
          type: "image",
          options: { hotspot: true },
          fields: [{ name: "alt", title: "Alt text", type: "string" }],
        },
      ],
    }),
    defineField({
      name: "en",
      title: "English",
      type: "array",
      of: [
        { type: "block" },
        {
          type: "image",
          options: { hotspot: true },
          fields: [{ name: "alt", title: "Alt text", type: "string" }],
        },
      ],
    }),
  ],
}),

defineField({
  name: "metaTitle",
      title: "Meta Title (προαιρετικό)",
      type: "object",
      fields: [
        defineField({ name: "el", title: "Ελληνικά", type: "string" }),
        defineField({ name: "en", title: "English", type: "string" }),
      ],
    }),

    defineField({
      name: "metaDescription",
      title: "Meta Description (προαιρετικό)",
      type: "object",
      fields: [
        defineField({ name: "el", title: "Ελληνικά", type: "text", rows: 3 }),
        defineField({ name: "en", title: "English", type: "text", rows: 3 }),
      ],
    }),

    defineField({
      name: "publishedAt",
      title: "Ημερομηνία",
      type: "datetime",
    }),
  ],
});
