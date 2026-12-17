// Fragrance families. General perfumery knowledge only: no brands, prices or product claims.
const FAMILIES = {
  fresh:    { name: "منعش / حمضي", notes: "برغموت، ليمون، نعناع، نوتات بحرية" },
  floral:   { name: "زهري",        notes: "ورد، ياسمين، زهر البرتقال، سوسن" },
  woody:    { name: "خشبي",        notes: "خشب الصندل، الأرز، الفيتيفر، الباتشولي" },
  oriental: { name: "شرقي / عنبري", notes: "عنبر، فانيليا، توابل، راتنجات" },
};

const QUESTIONS = [
  { text: "وقتاش تلبس العطر؟", options: [
    { label: "في النهار والخدمة", score: { fresh: 2, floral: 1 } },
    { label: "في السهرات والمناسبات", score: { oriental: 2, woody: 1 } } ] },
  { text: "أي فصل؟", options: [
    { label: "الصيف", score: { fresh: 2 } },
    { label: "الشتاء", score: { oriental: 2, woody: 1 } },
    { label: "الربيع والخريف", score: { floral: 2, woody: 1 } } ] },
  { text: "أي ريحة تعجبك أكثر؟", options: [
    { label: "الليمون والبحر", score: { fresh: 3 } },
    { label: "الورد والياسمين", score: { floral: 3 } },
    { label: "الخشب", score: { woody: 3 } },
    { label: "الفانيليا والعنبر", score: { oriental: 3 } } ] },
];

// answers: one option index per question. Returns family keys, best match first.
function rank(answers) {
  const totals = Object.fromEntries(Object.keys(FAMILIES).map((k) => [k, 0]));
  answers.forEach((choice, q) => {
    for (const [k, v] of Object.entries(QUESTIONS[q].options[choice].score)) totals[k] += v;
  });
  return Object.keys(totals).sort((a, b) => totals[b] - totals[a]);
}

if (typeof module !== "undefined") module.exports = { FAMILIES, QUESTIONS, rank };
