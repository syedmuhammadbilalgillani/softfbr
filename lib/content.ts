// Page text. The same data feeds the visible page, structured data and llms.txt.
// Every statement must match what the product really does.
// Do not add approval, licensing or certification claims without proof.

export const features = [
  {
    title: "Send invoices to FBR",
    text: "Submit to FBR's Digital Invoicing gateway with your business's own token and receive the FBR invoice number.",
  },
  {
    title: "Catch errors first",
    text: "Validate an invoice with FBR before recording it, check a buyer's taxpayer status, and read FBR errors in plain language.",
  },
  {
    title: "Fast data entry",
    text: "Enter items row by row, keep drafts, save customers and products, search HS codes and repeat an earlier invoice.",
  },
  {
    title: "Retry when FBR is unreachable",
    text: "The invoice is saved before it is sent, so you can send it again with one click without typing it twice.",
  },
  {
    title: "A4 and thermal printing",
    text: "Print on A4 or 58/80 mm receipt paper with the FBR invoice number, QR code and amount in words.",
  },
  {
    title: "Staff roles and records",
    text: "Separate logins for owner, manager and cashier, a dashboard, invoice search and a log of what was sent to FBR.",
  },
];

export const steps = [
  "We create your company account and owner login.",
  "You add your NTN or CNIC, business details and FBR token.",
  "You test the connection and send test invoices in the FBR sandbox.",
  "You switch to production and start issuing invoices.",
];

export const plans = [
  { name: "Basic", invoices: "0 to 5", price: 500, popular: false },
  { name: "Starter", invoices: "6 to 20", price: 1000, popular: false },
  { name: "Standard", invoices: "21 to 200", price: 2000, popular: true },
  { name: "Custom", invoices: "201+ (no cap)", price: 3000, popular: false },
];

export const planIncludes = [
  "40% annual advance funding bonus",
  "FBR IRIS integration",
  "Phone and online support",
];

export const rupees = (amount: number) => `Rs ${amount.toLocaleString("en-US")}`;

export const faqs = [
  {
    q: "What is FBR digital invoicing?",
    a: "It is the electronic invoicing system of Pakistan's Federal Board of Revenue (FBR). A sales tax invoice is submitted to FBR online, and an accepted invoice receives an FBR invoice number and a QR code.",
  },
  {
    q: "What is Soft FBR Invoice?",
    a: "Soft FBR Invoice is FBR digital invoicing software made by SoftechSol. Businesses use it to create sales tax invoices, send them to FBR and print them with the FBR invoice number and QR code.",
  },
  {
    q: "Does it connect to FBR directly?",
    a: "Yes. Invoices are sent to FBR's Digital Invoicing gateway using your business's own token.",
  },
  {
    q: "How much does FBR digital invoicing software cost?",
    a: `Plans depend on the number of FBR invoices submitted each month: ${plans
      .map((p) => `${p.name} (${p.invoices}) ${rupees(p.price)}`)
      .join(", ")}. A 5% service tax is added.`,
  },
  {
    q: "Can I test before going live?",
    a: "Yes. Each company can use the FBR sandbox first and switch to production later.",
  },
  {
    q: "What happens if FBR is not responding?",
    a: "The invoice stays saved and you can send it again from the invoice screen. It is not resent automatically.",
  },
  {
    q: "Can I edit an invoice after FBR accepts it?",
    a: "No. An accepted invoice cannot be edited or deleted. Drafts and unsent invoices can be changed.",
  },
  {
    q: "Which printers work?",
    a: "Office A4 printers and 58 mm or 80 mm thermal receipt printers, printing from the web browser.",
  },
  {
    q: "Can my staff have their own logins?",
    a: "Yes. There are owner, manager and cashier roles with different permissions.",
  },
];

export const disclaimer =
  "SoftechSol is a software company and is not part of FBR. Please confirm your tax obligations with FBR or your tax consultant.";
