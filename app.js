const DEFAULT_ITEMS = [
  ["Body Slide - Lubricant - 3 fl oz / 80 ml", 1, 1373],
  ["Silky Lubricant - 5.1 fl oz / 150 ml", 1, 2217],
  ["Orgasm Gel - 1.7 fl oz / 50 ml", 1, 1584],
  ["Massage Candle - Rose Scented", 1, 1542],
  ["Anal Lubricant - 3 fl oz / 100 ml", 1, 1257],
  ["CBD Numbing Lubricant - 2 fl oz / 50 ml", 1, 3580],
  ["Slide - Hybrid - 3 fl oz / 100 ml", 1, 1542],
  ["Anal Relaxer - 0.8 fl oz / 25 ml", 1, 898],
  ["Hybrid Lubricant - 0.8 fl oz / 25 ml", 1, 1045],
  ["Waterbased Lubricant with Hyaluronic Acid - 5.1 fl oz / 150 ml", 1, 2101],
  ["Clit Lick - Lollypop Raspberry - 1.7 fl oz / 50 ml", 1, 1679],
  ["Blow Job Licks - Passionfruit - 1.7 fl oz / 50 ml", 1, 1679],
  ["Orgasm Cream - 1.7 fl oz / 50 ml", 1, 2101],
  ["Pleasure Gel - 1.7 fl oz / 50 ml", 1, 1679],
  ["Touch and Tingle Gel - 1.7 fl oz / 50 ml", 1, 2101],
  ["Silicon Lubricant - Monoi - 3 fl oz / 100 ml", 1, 3369],
  ["Waterbased Lubricant - 1.7 fl oz / 50 ml", 1, 1373],
  ["Waterbased Anal Lube - 3 fl oz / 100 ml", 1, 1584],
  ["Lubricant - Strawberry - 3 fl oz / 100 ml", 1, 1531],
  ["Lubricant - Forest Fruits - 3 fl oz / 100 ml", 1, 1531],
  ["Lubricant - Banana - 3 fl oz / 100 ml", 1, 1531],
  ["Clitoral Gel - 2 fl oz / 50 ml", 1, 2640],
  ["Anal Ese - Anal Lubricant - 2 fl oz / 50 ml", 1, 1584],
];

const DEFAULT_HEADER = {
  buyerName: "Kovács Áron",
  buyerZip: "1111",
  buyerCity: "Budapest",
  buyerAddress: "Budafoki út 11",
  paymentMethod: "utánvét",
  issueDate: "2026-06-22",
  fulfillmentDate: "2026-06-22",
  dueDate: "2026-06-22",
  vatRate: 27,
  orderNumber: "7000028065 / SI1053334",
};

const CP1250 = new Map([
  ["€", 0x80], ["‚", 0x82], ["„", 0x84], ["…", 0x85], ["†", 0x86], ["‡", 0x87],
  ["‰", 0x89], ["Š", 0x8a], ["‹", 0x8b], ["Ś", 0x8c], ["Ť", 0x8d], ["Ž", 0x8e],
  ["Ź", 0x8f], ["‘", 0x91], ["’", 0x92], ["“", 0x93], ["”", 0x94], ["•", 0x95],
  ["–", 0x96], ["—", 0x97], ["™", 0x99], ["š", 0x9a], ["›", 0x9b], ["ś", 0x9c],
  ["ť", 0x9d], ["ž", 0x9e], ["ź", 0x9f], ["ˇ", 0xa1], ["˘", 0xa2], ["Ł", 0xa3],
  ["¤", 0xa4], ["Ą", 0xa5], ["¦", 0xa6], ["§", 0xa7], ["¨", 0xa8], ["©", 0xa9],
  ["Ş", 0xaa], ["«", 0xab], ["¬", 0xac], ["®", 0xae], ["Ż", 0xaf], ["°", 0xb0],
  ["±", 0xb1], ["˛", 0xb2], ["ł", 0xb3], ["´", 0xb4], ["µ", 0xb5], ["¶", 0xb6],
  ["·", 0xb7], ["¸", 0xb8], ["ą", 0xb9], ["ş", 0xba], ["»", 0xbb], ["Ľ", 0xbc],
  ["˝", 0xbd], ["ľ", 0xbe], ["ż", 0xbf], ["Ŕ", 0xc0], ["Á", 0xc1], ["Â", 0xc2],
  ["Ă", 0xc3], ["Ä", 0xc4], ["Ĺ", 0xc5], ["Ć", 0xc6], ["Ç", 0xc7], ["Č", 0xc8],
  ["É", 0xc9], ["Ę", 0xca], ["Ë", 0xcb], ["Ě", 0xcc], ["Í", 0xcd], ["Î", 0xce],
  ["Ď", 0xcf], ["Đ", 0xd0], ["Ń", 0xd1], ["Ň", 0xd2], ["Ó", 0xd3], ["Ô", 0xd4],
  ["Ő", 0xd5], ["Ö", 0xd6], ["×", 0xd7], ["Ř", 0xd8], ["Ů", 0xd9], ["Ú", 0xda],
  ["Ű", 0xdb], ["Ü", 0xdc], ["Ý", 0xdd], ["Ţ", 0xde], ["ß", 0xdf], ["ŕ", 0xe0],
  ["á", 0xe1], ["â", 0xe2], ["ă", 0xe3], ["ä", 0xe4], ["ĺ", 0xe5], ["ć", 0xe6],
  ["ç", 0xe7], ["č", 0xe8], ["é", 0xe9], ["ę", 0xea], ["ë", 0xeb], ["ě", 0xec],
  ["í", 0xed], ["î", 0xee], ["ď", 0xef], ["đ", 0xf0], ["ń", 0xf1], ["ň", 0xf2],
  ["ó", 0xf3], ["ô", 0xf4], ["ő", 0xf5], ["ö", 0xf6], ["÷", 0xf7], ["ř", 0xf8],
  ["ů", 0xf9], ["ú", 0xfa], ["ű", 0xfb], ["ü", 0xfc], ["ý", 0xfd], ["ţ", 0xfe],
  ["˙", 0xff],
]);

let items = [];
let extractedItems = [];
let extractedHeader = {};
let extractedText = "";
let pdfjsLibPromise = null;

const $ = (id) => document.getElementById(id);
const headerFields = Object.keys(DEFAULT_HEADER);

function formatHuf(value) {
  return `${Math.round(value).toLocaleString("hu-HU")} Ft`;
}

function status(message, kind = "") {
  const el = $("scanStatus");
  el.textContent = message;
  el.className = `scan-status ${kind}`.trim();
}

function cp1250Bytes(text) {
  const bytes = [];
  for (const char of text) {
    const code = char.codePointAt(0);
    if (code <= 0x7f) bytes.push(code);
    else if (code >= 0xa0 && code <= 0xff && !["Ő", "ő", "Ű", "ű"].includes(char)) bytes.push(code);
    else if (CP1250.has(char)) bytes.push(CP1250.get(char));
    else bytes.push(0x3f);
  }
  return new Uint8Array(bytes);
}

function csvCell(value) {
  const text = value == null ? "" : String(value).replace(/\r?\n/g, " ");
  const escaped = text.replace(/"/g, '""');
  return /[;"\n\r]/.test(escaped) ? `"${escaped}"` : escaped;
}

function row(values) {
  return values.map(csvCell).join(";");
}

function getHeader() {
  return Object.fromEntries(headerFields.map((field) => [field, $(field).value.trim()]));
}

function roundVat(net, vatRate) {
  return Math.round(net * (Number(vatRate) / 100));
}

function totals() {
  const vatRate = Number($("vatRate").value || 0);
  return items.reduce((acc, item) => {
    const net = Math.round(Number(item.qty || 0) * Number(item.netUnit || 0));
    const vat = roundVat(net, vatRate);
    acc.net += net;
    acc.vat += vat;
    acc.gross += net + vat;
    return acc;
  }, { net: 0, vat: 0, gross: 0 });
}

function invoiceNote() {
  const t = totals();
  return `Nettó összesen: ${t.net} Ft; áfa összesen: ${t.vat} Ft; bruttó összesen: ${t.gross} Ft. Magánvevő.`;
}

function renderItems() {
  const tbody = $("itemsBody");
  tbody.innerHTML = "";
  const vatRate = Number($("vatRate").value || 0);
  items.forEach((item, index) => {
    const net = Math.round(Number(item.qty || 0) * Number(item.netUnit || 0));
    const vat = roundVat(net, vatRate);
    const tr = document.createElement("tr");

    const nameTd = document.createElement("td");
    const nameInput = document.createElement("input");
    nameInput.dataset.field = "name";
    nameInput.dataset.index = String(index);
    nameInput.value = item.name;
    nameTd.appendChild(nameInput);

    const qtyTd = document.createElement("td");
    qtyTd.className = "qty-cell";
    const qtyInput = document.createElement("input");
    qtyInput.dataset.field = "qty";
    qtyInput.dataset.index = String(index);
    qtyInput.type = "number";
    qtyInput.min = "0";
    qtyInput.step = "1";
    qtyInput.value = item.qty;
    qtyTd.appendChild(qtyInput);

    const unitTd = document.createElement("td");
    unitTd.className = "price-cell";
    const unitInput = document.createElement("input");
    unitInput.dataset.field = "netUnit";
    unitInput.dataset.index = String(index);
    unitInput.type = "number";
    unitInput.min = "0";
    unitInput.step = "1";
    unitInput.value = item.netUnit;
    unitTd.appendChild(unitInput);

    const vatTd = document.createElement("td");
    vatTd.className = "total-cell";
    vatTd.textContent = formatHuf(vat);

    const grossTd = document.createElement("td");
    grossTd.className = "total-cell";
    grossTd.textContent = formatHuf(net + vat);

    const deleteTd = document.createElement("td");
    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.type = "button";
    deleteButton.dataset.delete = String(index);
    deleteButton.title = "Tétel törlése";
    deleteButton.setAttribute("aria-label", "Tétel törlése");
    deleteButton.textContent = "×";
    deleteTd.appendChild(deleteButton);

    tr.append(nameTd, qtyTd, unitTd, vatTd, grossTd, deleteTd);
    tbody.appendChild(tr);
  });
}

function renderTotals() {
  const t = totals();
  $("netTotal").textContent = formatHuf(t.net);
  $("vatTotal").textContent = formatHuf(t.vat);
  $("grossTotal").textContent = formatHuf(t.gross);
  $("invoiceNote").value = invoiceNote();
}

function render() {
  renderItems();
  renderTotals();
}

function normalizeText(text) {
  return text
    .replace(/\u00a0/g, " ")
    .replace(/[|]+/g, " ")
    .replace(/[ ]{2,}/g, " ")
    .replace(/\r/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function numberFromText(value) {
  const cleaned = String(value)
    .replace(/[^\d,.\- ]/g, "")
    .replace(/\s/g, "");
  if (!cleaned) return NaN;
  const hasComma = cleaned.includes(",");
  const hasDot = cleaned.includes(".");
  if (hasComma && hasDot) return Number(cleaned.replace(/\./g, "").replace(",", "."));
  if (hasComma) return Number(cleaned.replace(",", "."));
  return Number(cleaned);
}

function toIsoDate(value) {
  if (!value) return "";
  const match = String(value).match(/(20\d{2})[.\-/ ](\d{1,2})[.\-/ ](\d{1,2})/);
  if (!match) return "";
  const [, y, m, d] = match;
  return `${y}-${m.padStart(2, "0")}-${d.padStart(2, "0")}`;
}

function firstMatch(text, patterns) {
  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match) return match[1]?.trim() || "";
  }
  return "";
}

function parseHeader(text) {
  const normalized = normalizeText(text);
  const header = {};
  const payment = firstMatch(normalized, [
    /Fizetési mód[:\s]+([^\n]+)/i,
    /Payment terms?[:\s]+([^\n]+)/i,
    /Payment method[:\s]+([^\n]+)/i,
  ]);
  if (payment) header.paymentMethod = payment.split(/\s{2,}/)[0].trim();

  const order = firstMatch(normalized, [
    /Rendelésszám[:\s]+([^\n]+)/i,
    /Order No\.?[:\s]+([^\n]+)/i,
    /Documentnr\.?[:\s]+([^\n]+)/i,
    /Sorszám[:\s]+([^\n]+)/i,
  ]);
  if (order) header.orderNumber = order;

  const dates = normalized.match(/20\d{2}[.\-/ ]\d{1,2}[.\-/ ]\d{1,2}/g) || [];
  if (dates[0]) header.issueDate = toIsoDate(dates[0]);
  if (dates[1]) header.fulfillmentDate = toIsoDate(dates[1]);
  if (dates[2]) header.dueDate = toIsoDate(dates[2]);
  if (dates[0] && !header.fulfillmentDate) header.fulfillmentDate = header.issueDate;
  if (dates[0] && !header.dueDate) header.dueDate = header.issueDate;

  const buyerBlock = normalized.match(/VEV[ŐÕO][: ]+\n?([\s\S]{0,180}?)(?:Fizetési|Teljesítés|Megnevezés|Invoice|$)/i);
  if (buyerBlock) {
    const lines = buyerBlock[1].split("\n").map((line) => line.trim()).filter(Boolean);
    if (lines[0]) header.buyerName = lines[0];
    const addressLine = lines.find((line) => /\d{4}/.test(line));
    if (addressLine) {
      const address = addressLine.replace(/^Magyarország,\s*/i, "");
      const match = address.match(/(\d{4})\s+([^,]+?)(?:,\s*|\s+)(.+)?$/);
      if (match) {
        header.buyerZip = match[1];
        header.buyerCity = match[2].trim();
        if (match[3]) header.buyerAddress = match[3].trim();
      }
    }
    const streetLine = lines.find((line) => !/\d{4}/.test(line) && /\d/.test(line) && line !== header.buyerName);
    if (streetLine) header.buyerAddress = streetLine;
  }

  return header;
}

function parseItemLine(line) {
  const cleaned = line.replace(/\s+/g, " ").trim();
  if (!cleaned || cleaned.length < 8) return null;
  if (/összesen|subtotal|total|áfa|vat|fizetési|teljesítés|kiállítás|bankszámla|adószám|vevő/i.test(cleaned)) return null;
  if (!/\d/.test(cleaned)) return null;

  const rowMatch = cleaned.match(/^(.+?)\s+(\d+(?:[,.]\d+)?)\s*(db|pcs|piece|darab|kg|csomag|óra)?\s+(.+)$/i);
  if (!rowMatch) return null;

  const name = rowMatch[1].trim();
  if (name.length < 3 || /^[#A-Z0-9-]+;?$/.test(name)) return null;

  const qty = numberFromText(rowMatch[2]);
  const rest = rowMatch[4];
  const amountMatches = [...rest.matchAll(/-?\d{1,3}(?:[ .]\d{3})*(?:[,.]\d+)?|-?\d+(?:[,.]\d+)?/g)].map((m) => m[0]);
  const percentLike = /%/.test(rest);
  const amounts = amountMatches
    .filter((token) => !new RegExp(`${token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*%`).test(rest))
    .map(numberFromText)
    .filter((value) => Number.isFinite(value));

  if (!Number.isFinite(qty) || qty <= 0 || amounts.length < 2) return null;
  let netUnit = amounts.length >= 3 ? amounts[0] : amounts[amounts.length - 1];
  if (netUnit < 100 && /€|eur/i.test(rest)) netUnit = netUnit * 351.99;
  if (netUnit < 100 && !percentLike && amounts.some((amount) => amount < 100)) netUnit = netUnit * 351.99;
  netUnit = Math.round(netUnit);
  if (!netUnit) return null;

  return { name, qty: Math.round(qty), netUnit };
}

function parseItems(text) {
  const lines = normalizeText(text).split("\n").map((line) => line.trim()).filter(Boolean);
  const parsed = [];
  let pendingName = "";

  for (const line of lines) {
    const item = parseItemLine(`${pendingName} ${line}`.trim()) || parseItemLine(line);
    if (item) {
      parsed.push(item);
      pendingName = "";
      continue;
    }
    if (/^[A-Za-zÁÉÍÓÖŐÚÜŰáéíóöőúüű].{5,80}$/.test(line) && !/összesen|számla|invoice|fizetési|teljesítés|bank/i.test(line)) {
      pendingName = pendingName ? `${pendingName} ${line}` : line;
    }
  }

  const seen = new Set();
  return parsed.filter((item) => {
    const key = `${item.name}|${item.qty}|${item.netUnit}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }).slice(0, 80);
}

function applyExtracted() {
  if (Object.keys(extractedHeader).length) {
    for (const [key, value] of Object.entries(extractedHeader)) {
      if ($(key) && value) $(key).value = value;
    }
  }
  if (extractedItems.length) items = extractedItems.map((item) => ({ ...item }));
  render();
}

async function loadPdfJs() {
  if (!pdfjsLibPromise) {
    pdfjsLibPromise = import("https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.mjs").then((pdfjs) => {
      pdfjs.GlobalWorkerOptions.workerSrc = "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.mjs";
      return pdfjs;
    });
  }
  return pdfjsLibPromise;
}

async function ocrCanvas(canvas, label) {
  if (!window.Tesseract) throw new Error("Az OCR könyvtár nem töltődött be.");
  const result = await window.Tesseract.recognize(canvas, "hun+eng", {
    logger: (m) => {
      if (m.status && typeof m.progress === "number") {
        status(`${label}: ${m.status} ${Math.round(m.progress * 100)}%`);
      }
    },
  });
  return result.data.text || "";
}

async function extractPdfText(file) {
  const pdfjs = await loadPdfJs();
  const bytes = new Uint8Array(await file.arrayBuffer());
  const pdf = await pdfjs.getDocument({ data: bytes }).promise;
  const textParts = [];
  const ocrCanvases = [];

  for (let pageNo = 1; pageNo <= pdf.numPages; pageNo += 1) {
    status(`PDF olvasása: ${pageNo}/${pdf.numPages}. oldal`);
    const page = await pdf.getPage(pageNo);
    const textContent = await page.getTextContent();
    const pageText = textContent.items.map((item) => item.str).join(" ");
    if (pageText.trim().length > 60) {
      textParts.push(pageText);
    } else {
      const viewport = page.getViewport({ scale: 2 });
      const canvas = document.createElement("canvas");
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      await page.render({ canvasContext: canvas.getContext("2d"), viewport }).promise;
      ocrCanvases.push({ canvas, pageNo });
    }
  }

  for (const { canvas, pageNo } of ocrCanvases) {
    textParts.push(await ocrCanvas(canvas, `OCR PDF ${pageNo}. oldal`));
  }

  return normalizeText(textParts.join("\n"));
}

async function extractImageText(file) {
  const image = await createImageBitmap(file);
  const canvas = document.createElement("canvas");
  const maxSide = 2200;
  const scale = Math.min(1, maxSide / Math.max(image.width, image.height));
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
  return normalizeText(await ocrCanvas(canvas, "Fotó OCR"));
}

async function scanInvoice() {
  const file = $("invoiceFile").files?.[0];
  if (!file) {
    status("Válassz ki egy PDF-et vagy képet.", "warn");
    return;
  }

  $("scanButton").disabled = true;
  $("useExtractedButton").disabled = true;
  status("Fájl feldolgozása...");

  try {
    extractedText = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")
      ? await extractPdfText(file)
      : await extractImageText(file);
    $("rawText").value = extractedText;
    extractedHeader = parseHeader(extractedText);
    extractedItems = parseItems(extractedText);

    if (!extractedText) {
      status("Nem sikerült szöveget kinyerni. Próbálj élesebb képet vagy szöveges PDF-et.", "error");
      return;
    }
    if (!extractedItems.length) {
      status("Szöveg kinyerve, de tételsor nem azonosítható biztosan. Nézd meg a nyers szöveget, vagy add meg kézzel.", "warn");
      return;
    }
    $("useExtractedButton").disabled = false;
    status(`${extractedItems.length} tétel felismerve. Ellenőrizd, majd használd a kinyert tételeket.`);
  } catch (error) {
    status(`Nem sikerült beolvasni: ${error.message}`, "error");
  } finally {
    $("scanButton").disabled = false;
  }
}

function buildCsvRows() {
  const h = getHeader();
  const vatRate = Number(h.vatRate || 0);
  const note = $("invoiceNote").value.trim();
  const empty18 = Array(18).fill("");
  const rows = [];

  const r1 = Array(32).fill("");
  r1[2] = "Számlázási cím";
  r1[9] = "Levelezési cím";
  r1[25] = "Számlázási cím";
  r1[26] = "Levelezési cím";
  rows.push(r1);

  rows.push([
    "", "Partner megnevezése:", "Irányítószám", "Település", "Utca, házszám", "Fizetési mód",
    "Kelt", "Teljesítés", "Fizetési határidő", "Név", "Irányítószám", "Település",
    "Utca, házszám", "Megjegyzés", "Szállító bankszámlaszáma", "Email", "Nyelv",
    "Logófájl neve", "Rendelésszám", "Partner adószáma", "Vevő főkönyvi szám",
    "Vevő főkönyvi azonosító", "Partner EU-s adószáma", "Folyamatos teljesítésű",
    "Könyvelés dátuma", "Ország", "Ország", "Szállító bank neve", "Deviza",
    "Devizaárfolyam bankja", "Devizaárfolyam", "Partner csoportos adószáma",
  ]);

  rows.push([
    "", "Tétel megnevezés", "Mennyiség", "Mennyiségi egység", "Nettó egységár", "Áfakulcs",
    "Tétel nettó", "Tétel áfa", "Tétel bruttó", "Tétel megjegyzés",
    "Árbevétel főkönyvi szám", "Áfa főkönyvi szám", "Gazdasági esemény azonosító",
    "Áfa gazdasági esemény azonosító", ...empty18,
  ]);

  rows.push([
    1, h.buyerName, h.buyerZip, h.buyerCity, h.buyerAddress, h.paymentMethod, h.issueDate,
    h.fulfillmentDate, h.dueDate, h.buyerName, h.buyerZip, h.buyerCity, h.buyerAddress,
    note, "", "", "hu", "", h.orderNumber, "", "", "", "", "", h.issueDate,
    "Magyarország", "Magyarország", "", "", "", "", "",
  ]);

  items.forEach((item) => {
    const qty = Number(item.qty || 0);
    const netUnit = Math.round(Number(item.netUnit || 0));
    const net = Math.round(qty * netUnit);
    const vat = roundVat(net, vatRate);
    rows.push([
      "", item.name, qty, "db", netUnit, vatRate, net, vat, net + vat, "",
      "", "", "", "", ...empty18,
    ]);
  });

  return rows;
}

function downloadCsv() {
  const csv = buildCsvRows().map(row).join("\r\n");
  const blob = new Blob([cp1250Bytes(csv)], { type: "text/csv;charset=windows-1250" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "szamlazz_hu_tomeges_szamla_HUF_cp1250.csv";
  link.click();
  URL.revokeObjectURL(url);
}

function reset() {
  headerFields.forEach((field) => {
    $(field).value = DEFAULT_HEADER[field];
  });
  items = DEFAULT_ITEMS.map(([name, qty, netUnit]) => ({ name, qty, netUnit }));
  extractedItems = [];
  extractedHeader = {};
  extractedText = "";
  $("rawText").value = "";
  $("useExtractedButton").disabled = true;
  status("Nincs feltöltött fájl.");
  render();
}

document.addEventListener("input", (event) => {
  const target = event.target;
  if (target.dataset.field) {
    const index = Number(target.dataset.index);
    const field = target.dataset.field;
    items[index][field] = field === "name" ? target.value : Number(target.value);
    if (field !== "name") renderItems();
  }
  renderTotals();
});

document.addEventListener("click", (event) => {
  const deleteIndex = event.target.dataset.delete;
  if (deleteIndex != null) {
    items.splice(Number(deleteIndex), 1);
    render();
  }
});

$("addItemButton").addEventListener("click", () => {
  items.push({ name: "Új tétel", qty: 1, netUnit: 0 });
  render();
});

$("downloadButton").addEventListener("click", downloadCsv);
$("resetButton").addEventListener("click", reset);
$("scanButton").addEventListener("click", scanInvoice);
$("useExtractedButton").addEventListener("click", applyExtracted);
headerFields.forEach((field) => $(field).addEventListener("change", renderTotals));

reset();
