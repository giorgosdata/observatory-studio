import { defineField, defineType } from "sanity";

export default defineType({
  name: "lesson",
  title: "Μάθημα (Lesson)",
  type: "document",
  fields: [
    defineField({
      name: "course",
      title: "Σεμινάριο",
      type: "reference",
      to: [{ type: "course" }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: "title", title: "Τίτλος", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "order", title: "Σειρά", type: "number", initialValue: 0 }),

    // ✅ Επιλογή τρόπου βίντεο
    defineField({
      name: "videoSource",
      title: "Πηγή Βίντεο",
      type: "string",
      options: {
        list: [
          { title: "Upload (Sanity)", value: "upload" },
          { title: "Link (Vimeo/YouTube/Direct)", value: "url" },
        ],
        layout: "radio",
      },
      initialValue: "url",
      validation: (Rule) => Rule.required(),
    }),

    // ✅ Upload βίντεο
    defineField({
      name: "videoFile",
      title: "Video αρχείο (Upload)",
      type: "file",
      options: {
        accept: "video/*",
      },
      hidden: ({ parent }) => parent?.videoSource !== "upload",
    }),

    // ✅ URL βίντεο
    defineField({
      name: "videoUrl",
      title: "Video URL",
      type: "url",
      hidden: ({ parent }) => parent?.videoSource !== "url",
    }),

    defineField({ name: "durationMinutes", title: "Διάρκεια (λεπτά)", type: "number" }),
    defineField({ name: "isPreview", title: "Δωρεάν Preview", type: "boolean", initialValue: false }),
  ],
});
