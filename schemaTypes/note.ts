import { defineField, defineType } from "sanity";

export default defineType({
  name: "note",
  title: "Σημείωση",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Τίτλος",
      type: "string",
      validation: (r) => r.required().min(2).max(80),
    }),

    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (r) => r.required(),
    }),

    defineField({
      name: "body",
      title: "Κείμενο (2–4 προτάσεις)",
      type: "text",
      validation: (r) => r.required().max(400),
    }),

    defineField({
      name: "publishedAt",
      title: "Ημερομηνία",
      type: "datetime",
    }),

    defineField({
      name: "isPublished",
      title: "Δημοσιευμένο",
      type: "boolean",
      initialValue: false,
    }),
  ],

  preview: {
    select: { title: "title", subtitle: "body" },
    prepare({ title, subtitle }) {
      const s = subtitle || "";
      return {
        title: title || "Untitled note",
        subtitle: s.slice(0, 60) + (s.length > 60 ? "…" : ""),
      };
    },
  },
});
