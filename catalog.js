const designGroups = [
  {
    category: "Muslim",
    package: "Basic",
    price: 699,
    detail: "Digital invitation",
    hosts: ["fidha-hatib.vercel.app"],
  },
  {
    category: "Muslim",
    package: "Basic",
    price: 999,
    detail: "RSVP available for +₹200",
    hosts: [
      "ashfak-afna.skenllp.com",
      "remshad-safa.vercel.app",
      "basim-ayisha.vercel.app",
      "haneena-asif.vercel.app",
      "fidha-shiyas.vercel.app",
      "rameez-jeena.vercel.app",
      "adil-cemal.vercel.app",
      "rameez-jeenaa.vercel.app",
      "sulaiman-hiba.vercel.app",
      "fitha-yasseen.vercel.app",
      "shanu-hanna.skenllp.com",
    ],
  },
  {
    category: "Muslim",
    package: "Basic",
    price: 1199,
    detail: "Digital invitation",
    hosts: [
      "faiz-shihana.vercel.app",
      "sarfaraz-fathima.vercel.app",
      "fathima-amal.vercel.app",
      "zameel-asmiya.vercel.app",
      "riswan-thafseera.vercel.app",
    ],
  },
  {
    category: "Muslim",
    package: "Premium",
    price: 1499,
    detail: "Opening animation + RSVP; wishes box +₹200",
    hosts: [
      "shafi-noohulhakh.vercel.app",
      "abidh-farzeena.vercel.app",
      "hatib-fidha.vercel.app",
      "shahabas-naseeba.vercel.app",
      "shamir-thahliya.vercel.app",
      "niyas-dhiyana-1.vercel.app",
      "finshila-rashid.vercel.app",
      "jullasana-ashiqu.vercel.app",
      "aysha-farhan-falakh-shazar.vercel.app",
      "jouhar-isha.vercel.app",
      "meersa-sharshad.vercel.app",
      "jaseem-nazneen-sangeeth.vercel.app",
      "shana-shaheem.vercel.app",
      "irshad-ansha-nikkah.vercel.app",
      "anjoom-rinsha-nikah-sangeeth.vercel.app",
      "amar-nena.vercel.app",
      "jaseem-diyana.vercel.app",
      "athulnazar-famifathima.vercel.app",
      "shejil-jessica.vercel.app",
      "sabrudeen-farira.vercel.app",
      "hanan-aslam.vercel.app",
      "najila-shanis.vercel.app",
      "shabeeb-sabitha.skenllp.com",
    ],
  },
  {
    category: "Muslim",
    package: "Signature",
    price: 1999,
    detail: "RSVP + wishes box",
    hosts: [
      "fidha-kabeer.vercel.app",
      "anawaz-shaista.vercel.app",
      "zabi-tasmiya.vercel.app",
      "sajjad-ayesha.vercel.app",
    ],
  },
  {
    category: "Muslim",
    package: "Signature",
    price: 2999,
    detail: "Everything included",
    hosts: ["shoaibwedslubna.vercel.app"],
  },
  {
    category: "Hindu",
    package: "Basic",
    price: 999,
    detail: "RSVP available for +₹200",
    hosts: [
      "darsana-miljo.vercel.app",
      "sachin-sukritha.vercel.app",
      "sarath-lekshmy.vercel.app",
    ],
  },
  {
    category: "Hindu",
    package: "Basic",
    price: 1199,
    detail: "Digital invitation",
    hosts: [
      "rooban-suji.vercel.app",
      "adarsh-avani.vercel.app",
      "sethu-meghana.vercel.app",
      "akhil-amritha.vercel.app",
      "kavya-rahul.vercel.app",
      "adith-harsha-reception.vercel.app",
      "bhagya-vishal-couple.vercel.app",
      "bhagya-vishal.vercel.app",
      "mira-divya.vercel.app",
      "sreehari-bhagya.vercel.app",
      "ananthu-meghana.vercel.app",
      "balu-souparnika.vercel.app",
      "mahesh-sreeja.vercel.app",
      "athira-vinay.vercel.app",
    ],
  },
  {
    category: "Hindu",
    package: "Premium",
    price: 1499,
    detail: "Opening animation + RSVP; wishes box +₹200",
    hosts: [
      "sarath-anjana.vercel.app",
      "skenvishnu.vercel.app",
      "athira-akshay.vercel.app",
      "ajith-anusha-reception.vercel.app",
      "akhil-athira.vercel.app",
      "ajish-sikha.vercel.app",
      "aadithya-amulya-001.vercel.app",
      "abijith-shilpa.vercel.app",
      "greeshma-yedu.vercel.app",
      "rohan-amrutha.vercel.app",
      "arjun-saranya.vercel.app",
      "abilash-anjitha-reception.vercel.app",
      "swathi-aswinlal.vercel.app",
      "sarath-amrutha.vercel.app",
      "gokul-greeshma-invitation.vercel.app",
      "gokul-greeshma-main.vercel.app",
    ],
  },
  {
    category: "Hindu",
    package: "Signature",
    price: 1999,
    detail: "RSVP + wishes box",
    hosts: [
      "nahal-devika.vercel.app",
      "akshara-akshay.vercel.app",
      "keerthy-ashwin.vercel.app",
      "rohan-vyoma.vercel.app",
      "aravind-harsha.vercel.app",
      "akash-sukanya.vercel.app",
    ],
  },
  {
    category: "Hindu",
    package: "Signature",
    price: 2999,
    detail: "Everything included",
    hosts: [
      "athul-kiran.vercel.app",
      "aravind-niveditha.vercel.app",
      "akshay-shreya.vercel.app",
      "drishya-hardeep.vercel.app",
      "naadham-rishi.vercel.app",
      "jishnu-vibha.vercel.app",
    ],
  },
  {
    category: "Christian",
    package: "Basic",
    price: 999,
    detail: "RSVP available for +₹200",
    hosts: ["gladson-nisha.skenllp.com", "justin-aiswarya.vercel.app"],
  },
  {
    category: "Christian",
    package: "Basic",
    price: 1199,
    detail: "Digital invitation",
    hosts: ["christy-vinaya.skenllp.com"],
  },
  {
    category: "Christian",
    package: "Premium",
    price: 1499,
    detail: "Opening animation + RSVP; wishes box +₹200",
    hosts: [
      "emil-jitha.vercel.app",
      "keziah-joel.vercel.app",
      "derick-christina.vercel.app",
      "christina-derick-engagement-recepti.vercel.app",
      "patrick-stefy.vercel.app",
      "kenz-aradhita.vercel.app",
      "reuben-prasthuthi.vercel.app",
    ],
  },
  {
    category: "Christian",
    package: "Signature",
    price: 1999,
    detail: "RSVP + wishes box",
    hosts: ["nikhil-anitha.vercel.app", "alex-juhi.vercel.app"],
  },
  {
    category: "House warming",
    package: "Ask for pricing",
    price: null,
    detail: "Ask us for package details",
    hosts: [
      "al-ameen-house-warming.vercel.app",
      "house-warming-ashik-ameena.vercel.app",
      "house-warming-muhammed-jasheera.vercel.app",
      "nuwaid-misriya-housewarming.vercel.app",
      "raihanath-haris-housewarming.vercel.app",
    ],
  },
  {
    category: "Birthday",
    package: "Ask for pricing",
    price: null,
    detail: "Ask us for package details",
    hosts: ["neerav-akshay-birthday.vercel.app"],
  },
];

const designs = designGroups.flatMap((group) =>
  group.hosts.map((host) => ({
    category: group.category,
    package: group.package,
    price: group.price,
    detail: group.detail,
    host,
    url: `https://${host}`,
    name: titleFromHost(host),
  })),
);

function titleFromHost(host) {
  const slug = host.split(".")[0].replace(/-\d+$/, "");
  return slug
    .split(/[-_]/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function formatPrice(price) {
  return price === null ? "Ask for price" : `₹${price.toLocaleString("en-IN")}`;
}

const list = document.querySelector("#sample-list");
const searchFilter = document.querySelector("#search-filter");
const packageFilter = document.querySelector("#package-filter");
const sortFilter = document.querySelector("#sort-filter");
const resultCount = document.querySelector("#result-count");
const emptyMessage = document.querySelector("#empty-message");
const resetBtn = document.querySelector("#reset-filters");
const emptyResetBtn = document.querySelector("#empty-reset-btn");
const totalBadge = document.querySelector("#total-badge");
const occasionTabs = Array.from(document.querySelectorAll("#occasion-tabs .tab-btn"));
const packageTierCards = Array.from(document.querySelectorAll(".package-tier"));

let selectedCategory = "all";

function createExternalIcon() {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("width", "13");
  svg.setAttribute("height", "13");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");

  const path1 = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path1.setAttribute("d", "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6");
  const poly = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
  poly.setAttribute("points", "15 3 21 3 21 9");
  const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
  line.setAttribute("x1", "10");
  line.setAttribute("y1", "14");
  line.setAttribute("x2", "21");
  line.setAttribute("y2", "3");

  svg.append(path1, poly, line);
  return svg;
}

function createSampleCard(design) {
  const card = document.createElement("article");
  card.className = "sample-card";
  card.dataset.category = design.category;
  card.dataset.package = design.package;

  const body = document.createElement("div");

  const meta = document.createElement("div");
  meta.className = "card-meta";

  const category = document.createElement("span");
  category.className = "category-tag";
  category.textContent = design.category;

  const pkg = document.createElement("span");
  pkg.className = "package-badge";
  pkg.dataset.package = design.package;
  pkg.textContent = design.package === "Ask for pricing" ? "Custom" : design.package;

  meta.append(category, pkg);

  const name = document.createElement("h2");
  name.className = "sample-name";
  name.textContent = design.name;

  const host = document.createElement("p");
  host.className = "sample-host";
  host.textContent = design.host;
  host.title = design.host;

  const detail = document.createElement("p");
  detail.className = "sample-detail";
  detail.textContent = design.detail;

  body.append(meta, name, host, detail);

  const footer = document.createElement("div");
  footer.className = "card-footer";

  const price = document.createElement("span");
  price.className = design.price === null ? "sample-price is-ask" : "sample-price";
  price.textContent = formatPrice(design.price);

  const link = document.createElement("a");
  link.className = "sample-link";
  link.href = design.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", `Open the ${design.name} live invitation sample`);
  link.append("Open sample", createExternalIcon());

  footer.append(price, link);
  card.append(body, footer);
  return card;
}

function initCounts() {
  if (totalBadge) {
    totalBadge.textContent = `${designs.length} live samples`;
  }

  for (const tab of occasionTabs) {
    const cat = tab.dataset.category;
    const count =
      cat === "all" ? designs.length : designs.filter((d) => d.category === cat).length;
    const badge = document.createElement("span");
    badge.className = "tab-count";
    badge.textContent = String(count);
    tab.append(badge);
  }
}

function syncPackageTierHighlight(packageName) {
  for (const tier of packageTierCards) {
    const isActive = tier.dataset.package === packageName;
    tier.classList.toggle("is-active", isActive);
    tier.setAttribute("aria-pressed", String(isActive));
  }
}

function sortDesigns(items, sortValue) {
  if (sortValue === "default") return items;
  const copy = [...items];
  if (sortValue === "price-asc") {
    copy.sort((a, b) => {
      if (a.price === null && b.price === null) return 0;
      if (a.price === null) return 1;
      if (b.price === null) return -1;
      return a.price - b.price;
    });
  } else if (sortValue === "price-desc") {
    copy.sort((a, b) => {
      if (a.price === null && b.price === null) return 0;
      if (a.price === null) return 1;
      if (b.price === null) return -1;
      return b.price - a.price;
    });
  } else if (sortValue === "name-asc") {
    copy.sort((a, b) => a.name.localeCompare(b.name));
  }
  return copy;
}

function renderSamples() {
  const query = searchFilter.value.trim().toLocaleLowerCase();
  const packageName = packageFilter.value;
  const sortValue = sortFilter.value;

  const filtered = designs.filter((design) => {
    const matchesCategory = selectedCategory === "all" || design.category === selectedCategory;
    const matchesPackage = packageName === "all" || design.package === packageName;
    const matchesSearch =
      !query ||
      `${design.name} ${design.category} ${design.package} ${design.detail} ${design.host}`
        .toLocaleLowerCase()
        .includes(query);
    return matchesCategory && matchesPackage && matchesSearch;
  });

  const sorted = sortDesigns(filtered, sortValue);

  list.replaceChildren(...sorted.map(createSampleCard));
  resultCount.textContent = `Showing ${sorted.length} of ${designs.length} ${
    designs.length === 1 ? "sample" : "samples"
  }`;
  emptyMessage.hidden = sorted.length !== 0;

  const hasActiveFilters =
    selectedCategory !== "all" || packageName !== "all" || query !== "" || sortValue !== "default";
  resetBtn.hidden = !hasActiveFilters;

  syncPackageTierHighlight(packageName);
}

function resetAllFilters() {
  selectedCategory = "all";
  searchFilter.value = "";
  packageFilter.value = "all";
  sortFilter.value = "default";

  for (const tab of occasionTabs) {
    const active = tab.dataset.category === "all";
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  }

  renderSamples();
}

for (const tab of occasionTabs) {
  tab.addEventListener("click", () => {
    selectedCategory = tab.dataset.category;
    for (const other of occasionTabs) {
      const active = other === tab;
      other.classList.toggle("is-active", active);
      other.setAttribute("aria-selected", String(active));
    }
    renderSamples();
  });
}

for (const tier of packageTierCards) {
  tier.addEventListener("click", () => {
    const targetPkg = tier.dataset.package;
    packageFilter.value = packageFilter.value === targetPkg ? "all" : targetPkg;
    renderSamples();
  });
}

searchFilter.addEventListener("input", renderSamples);
packageFilter.addEventListener("change", renderSamples);
sortFilter.addEventListener("change", renderSamples);
resetBtn.addEventListener("click", resetAllFilters);
emptyResetBtn.addEventListener("click", resetAllFilters);

initCounts();
renderSamples();
