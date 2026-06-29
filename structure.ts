import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Περιεχόμενο")
    .items([
      S.listItem()
        .title("Ρυθμίσεις Site")
        .schemaType("settings")
        .child(
          S.document()
            .schemaType("settings")
            .documentId("siteSettings")
            .title("Ρυθμίσεις Site")
        ),

      S.divider(),

      S.documentTypeListItem("post").title("Άρθρα"),
      S.documentTypeListItem("guestPost").title("Guest Άρθρα"),
      S.documentTypeListItem("note").title("Σημειώσεις"),
      S.documentTypeListItem("observer").title("Observer"),
      S.documentTypeListItem("oracle").title("Oracle"),
      S.documentTypeListItem("author").title("Συγγραφείς"),
      S.documentTypeListItem("category").title("Κατηγορίες"),

      // ✅ ΝΕΟ SECTION: Mindset
      S.divider(),
      S.listItem()
        .title("Mindset")
        .child(
          S.list()
            .title("Mindset")
            .items([
              S.documentTypeListItem("courseCategory").title("Κατηγορίες"),
              S.documentTypeListItem("course").title("Σεμινάρια"),
              S.documentTypeListItem("lesson").title("Μαθήματα"),
              S.documentTypeListItem("product").title("Προϊόντα"),
              S.documentTypeListItem("purchase").title("Αγορές"),
              S.documentTypeListItem("entitlement").title("Πρόσβαση"),
            ])
        ),

      // Κρύψε τα περιττά (για να μην εμφανίζονται διπλά κάτω)
      ...S.documentTypeListItems().filter((item) => {
        const id = item.getId();
        return ![
          "settings",
          "post",
          "guestPost",
          "note",
          "observer",
          "oracle",
          "author",
          "category",
          // kept here to exclude from auto-list (they have explicit entries above)

          // ✅ πρόσθεσε και αυτά:
          "courseCategory",
          "course",
          "lesson",
          "product",
          "purchase",
          "entitlement",
        ].includes(id ?? "");
      }),
    ]);

export default structure;
