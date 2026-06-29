import { defineField, defineType } from "sanity";

export default defineType({
  name: "guestPost",
  title: "Guest Άρθρα",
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
      title: "Όνομα Συγγραφέα",
      type: "string",
      validation: (Rule) => Rule.required(),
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
      options: { source: "title.el", maxLength: 96 },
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

    defineField({ name: "publishedAt", title: "Ημερομηνία", type: "datetime" }),
  ],
});
