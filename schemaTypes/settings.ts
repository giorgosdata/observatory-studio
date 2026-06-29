import { defineField, defineType } from "sanity";

export default defineType({
  name: "settings",
  title: "Ρυθμίσεις Site",
  type: "document",
  fields: [
    defineField({
      name: "appointmentsEnabled",
      title: "Ραντεβού ενεργά",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "appointmentsEmbedUrl",
      title: "URL Embed (Calendly/Cal.com)",
      type: "url",
    }),
    defineField({
      name: "contactEmail",
      title: "Email Επικοινωνίας",
      type: "string",
    }),
    defineField({
  name: "contentMode",
  title: "Ρυθμός Περιεχομένου",
  type: "string",
  initialValue: "active",
  options: {
    list: [
      { title: "Active (δείχνει περιεχόμενο)", value: "active" },
      { title: "Quiet (χωρίς θόρυβο)", value: "quiet" },
    ],
    layout: "radio",
  },
}),

defineField({
  name: "quietMessage",
  title: "Μήνυμα (Quiet mode)",
  type: "text",
  description: "Μικρό κείμενο 1–3 γραμμές που εμφανίζεται στην Αρχική όταν είμαστε σε Quiet mode.",
}),

  ],
});
