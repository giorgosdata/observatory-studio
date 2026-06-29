import { defineField, defineType } from "sanity";

export default defineType({
  name: "courseCategory",
  title: "Κατηγορία Σεμιναρίων",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Τίτλος",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "order",
      title: "Σειρά",
      type: "number",
      initialValue: 0,
    }),
  ],
});
