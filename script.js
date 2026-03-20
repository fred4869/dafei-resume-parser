const API_KEY = "sk-g8cv4hxtd4n6";
const API_BASE = "https://demo.langcore.cn";
const CHATBOT_ID = "cmmoq7019009ztspg877p3c0g";
const MODES = ["summary", "table", "json"];

const state = {
  lang: "zh",
  files: [],
  selectedFileId: "",
};

const resumeInput = document.querySelector("#resumeInput");
const dropzone = document.querySelector("#dropzone");
const pickFileBtn = document.querySelector("#pickFileBtn");
const resetBtn = document.querySelector("#resetBtn");
const langToggleBtn = document.querySelector("#langToggleBtn");
const uploadStatus = document.querySelector("#uploadStatus");
const fileList = document.querySelector("#fileList");
const fileCount = document.querySelector("#fileCount");
const emptyState = document.querySelector("#emptyState");

const detailStatus = document.querySelector("#detailStatus");
const detailEmpty = document.querySelector("#detailEmpty");
const detailBody = document.querySelector("#detailBody");
const fileName = document.querySelector("#fileName");
const fileType = document.querySelector("#fileType");
const fileSize = document.querySelector("#fileSize");
const pdfPreview = document.querySelector("#pdfPreview");
const previewFallback = document.querySelector("#previewFallback");
const generateModeBtn = document.querySelector("#generateModeBtn");
const windowStatus = document.querySelector("#windowStatus");
const resultTitle = document.querySelector("#resultTitle");
const resultBody = document.querySelector("#resultBody");
const windowResult = document.querySelector(".window-result");
const copyResultBtn = document.querySelector("#copyResultBtn");
const fullscreenBtn = document.querySelector("#fullscreenBtn");
const modeButtons = document.querySelectorAll("[data-mode]");

const ui = {
  brandEyebrow: document.querySelector("#brandEyebrow"),
  brandTitle: document.querySelector("#brandTitle"),
  compactNote: document.querySelector("#compactNote"),
  workspaceEyebrow: document.querySelector("#workspaceEyebrow"),
  uploadEyebrow: document.querySelector("#uploadEyebrow"),
  uploadTitle: document.querySelector("#uploadTitle"),
  dropzoneTitle: document.querySelector("#dropzoneTitle"),
  dropzoneDesc: document.querySelector("#dropzoneDesc"),
  filesEyebrow: document.querySelector("#filesEyebrow"),
  filesTitle: document.querySelector("#filesTitle"),
  emptyStateTitle: document.querySelector("#emptyStateTitle"),
  emptyStateDesc: document.querySelector("#emptyStateDesc"),
  detailEyebrow: document.querySelector("#detailEyebrow"),
  detailTitle: document.querySelector("#detailTitle"),
  detailEmptyTitle: document.querySelector("#detailEmptyTitle"),
  detailEmptyDesc: document.querySelector("#detailEmptyDesc"),
  fileNameLabel: document.querySelector("#fileNameLabel"),
  fileTypeLabel: document.querySelector("#fileTypeLabel"),
  fileSizeLabel: document.querySelector("#fileSizeLabel"),
  previewFallbackTitle: document.querySelector("#previewFallbackTitle"),
  previewFallbackDesc: document.querySelector("#previewFallbackDesc"),
  modePanelTitle: document.querySelector("#modePanelTitle"),
  modeSummaryTitle: document.querySelector("#modeSummaryTitle"),
  modeSummaryDesc: document.querySelector("#modeSummaryDesc"),
  modeSummaryState: document.querySelector("#modeSummaryState"),
  modeTableTitle: document.querySelector("#modeTableTitle"),
  modeTableDesc: document.querySelector("#modeTableDesc"),
  modeTableState: document.querySelector("#modeTableState"),
  modeJsonTitle: document.querySelector("#modeJsonTitle"),
  modeJsonDesc: document.querySelector("#modeJsonDesc"),
  modeJsonState: document.querySelector("#modeJsonState"),
  resultEyebrow: document.querySelector("#resultEyebrow"),
};

const I18N = {
  zh: {
    pageTitle: "达飞简历解析工作台",
    brandEyebrow: "Resume Intelligence",
    reset: "清空全部",
    compactNote: "使用说明：上传多份简历后，左侧切换文件，右侧独立查看和生成该文件的结果。",
    workspaceEyebrow: "工作区",
    uploadEyebrow: "Step 1",
    uploadTitle: "上传简历",
    pickFile: "批量上传",
    dropzoneTitle: "拖拽多份简历到这里，或点击上传",
    dropzoneDesc: "支持 PDF、DOC、DOCX、TXT。",
    filesEyebrow: "Step 2",
    filesTitle: "文件列表",
    emptyStateTitle: "还没有文件",
    emptyStateDesc: "上传后可在这里切换不同简历。",
    detailEyebrow: "Step 3",
    detailTitle: "当前文件工作台",
    detailEmptyTitle: "请选择左侧文件",
    detailEmptyDesc: "选中一个文件后，右侧会显示预览、模式和结果。",
    fileMetaName: "文件名",
    fileMetaType: "文件类型",
    fileMetaSize: "文件大小",
    modePanelTitle: "输出模式",
    modeGenerate: "生成当前模式",
    modeSummaryTitle: "信息概览",
    modeSummaryDesc: "摘要、亮点、风险",
    modeTableTitle: "表格展示",
    modeTableDesc: "教育、经历、技能",
    modeJsonTitle: "全量 JSON",
    modeJsonDesc: "完整结构化输出",
    resultEyebrow: "输出结果",
    resultIdleTitle: "等待选择输出模式",
    resultEmpty: "当前区域用于显示该文件在所选输出模式下的解析结果。",
    windowStatusIdle: "当前文件已就绪，请选择模式。",
    detailStatusIdle: "暂无任务",
    uploadPending: "正在上传文件到解析服务...",
    uploadSuccess: "上传完成，左侧可切换文件。",
    uploadFailed: "部分文件上传失败。",
    alertInvalidFile: "请上传 PDF、DOC、DOCX 或 TXT 文件。",
    alertChooseMode: "请先选择输出模式。",
    generationFailed: "生成失败",
    waitingResult: "正在生成结果，请稍候...",
    emptyResponse: "已收到响应，但当前流式结果未返回可展示文本。",
    statusUploading: "上传中",
    statusReady: "待生成",
    statusRunning: "处理中",
    statusDone: "已完成",
    statusError: "失败",
    fullscreen: "全屏查看",
    fullscreenExit: "退出全屏",
    copyResult: "复制结果",
    copyDone: "已复制",
    previewFallbackTitle: "当前文件无法直接预览",
    previewFallbackDesc: "文件已上传完成，仍然可以在右侧生成解析结果。",
    modeCachedSuffix: "已从缓存加载。",
    modeLoadingPrefix: "正在生成",
    modeStateLabels: {
      idle: "未生成",
      running: "处理中",
      done: "已完成",
      error: "失败",
    },
    modeTitles: {
      summary: "信息概览",
      table: "表格展示",
      json: "全量结构化 JSON",
    },
    prompts: {
      summary:
        "请解析这份简历，并只输出中文信息概览。要求包含：1. 候选人基本信息概览；2. 教育与工作经历摘要；3. 核心技能标签；4. 三个亮点；5. 三个风险或待确认点。不要输出与要求无关的解释。",
      table:
        "请解析这份简历，并且所有输出都必须使用标准 Markdown 表格语法。每个表格都必须包含表头行和分隔行，使用 | 列分隔符与 --- 分隔行。至少输出以下表格：基本信息、教育经历、工作经历、项目经历、技能标签。不要输出普通段落、列表或额外说明；没有信息的字段请在表格内明确写未提及。",
      json:
        "请解析这份简历，并只输出合法 JSON。不要使用 Markdown 代码块，不要附加解释文字。JSON 需要尽可能完整，至少包含：meta_info、basic_info、career_intention、education_summary、education_records、employment_summary、employment_records、project_records、skills、certifications、languages、evaluation。",
    },
  },
  en: {
    pageTitle: "Dafei Resume Parsing Workspace",
    brandEyebrow: "Resume Intelligence",
    reset: "Clear All",
    compactNote: "Guide: after uploading multiple resumes, switch files on the left and independently view or generate results on the right.",
    workspaceEyebrow: "Workspace",
    uploadEyebrow: "Step 1",
    uploadTitle: "Upload Resumes",
    pickFile: "Batch Upload",
    dropzoneTitle: "Drop multiple resumes here or click to upload",
    dropzoneDesc: "Supports PDF, DOC, DOCX, and TXT.",
    filesEyebrow: "Step 2",
    filesTitle: "Files",
    emptyStateTitle: "No files yet",
    emptyStateDesc: "After upload, switch resumes from this list.",
    detailEyebrow: "Step 3",
    detailTitle: "Current File Workspace",
    detailEmptyTitle: "Choose a file on the left",
    detailEmptyDesc: "After selecting a file, the right side shows preview, modes, and results.",
    fileMetaName: "File Name",
    fileMetaType: "File Type",
    fileMetaSize: "File Size",
    modePanelTitle: "Output Modes",
    modeGenerate: "Generate Current Mode",
    modeSummaryTitle: "Overview",
    modeSummaryDesc: "summary, highlights, risks",
    modeTableTitle: "Table View",
    modeTableDesc: "education, experience, skills",
    modeJsonTitle: "Full JSON",
    modeJsonDesc: "complete structured output",
    resultEyebrow: "Result",
    resultIdleTitle: "Choose an output mode",
    resultEmpty: "This area displays the parsing result for the selected file and output mode.",
    windowStatusIdle: "The current file is ready. Choose a mode to continue.",
    detailStatusIdle: "No Task",
    uploadPending: "Uploading files to the parsing service...",
    uploadSuccess: "Upload finished. Switch files from the left panel.",
    uploadFailed: "Some files failed to upload.",
    alertInvalidFile: "Please upload PDF, DOC, DOCX, or TXT files.",
    alertChooseMode: "Please choose an output mode first.",
    generationFailed: "Generation failed",
    waitingResult: "Generating output, please wait...",
    emptyResponse: "A response was received, but no displayable text was returned.",
    statusUploading: "Uploading",
    statusReady: "Ready",
    statusRunning: "Running",
    statusDone: "Done",
    statusError: "Error",
    fullscreen: "Fullscreen",
    fullscreenExit: "Exit Fullscreen",
    copyResult: "Copy Result",
    copyDone: "Copied",
    previewFallbackTitle: "This file cannot be previewed directly",
    previewFallbackDesc: "The file is uploaded and you can still generate results on the right.",
    modeCachedSuffix: " loaded from cache.",
    modeLoadingPrefix: "Generating ",
    modeStateLabels: {
      idle: "Not run",
      running: "Running",
      done: "Ready",
      error: "Error",
    },
    modeTitles: {
      summary: "Overview",
      table: "Table View",
      json: "Full Structured JSON",
    },
    prompts: {
      summary:
        "Please parse this resume and output an English overview only. Include: 1. candidate basics; 2. education and work summary; 3. core skill tags; 4. three highlights; 5. three risks or points to verify. Do not add unrelated explanations.",
      table:
        "Please parse this resume and output everything only as standard Markdown pipe tables in English. Every section must use a header row, a separator row with --- markers, and | column delimiters. Include at least these tables: Basic Information, Education, Work Experience, Projects, and Skills. Do not output paragraphs, bullet lists, or commentary. If a field is missing, explicitly write Not mentioned inside the table cells.",
      json:
        "Please parse this resume and output valid JSON only, in English. Do not use Markdown code fences and do not add explanations. The JSON should be as complete as possible and include at least: meta_info, basic_info, career_intention, education_summary, education_records, employment_summary, employment_records, project_records, skills, certifications, languages, evaluation.",
    },
  },
};

function t(key) {
  return I18N[state.lang][key];
}

function modeTitle(mode) {
  return I18N[state.lang].modeTitles[mode];
}

function getCurrentDateContext(lang = state.lang) {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  const iso = `${yyyy}-${mm}-${dd}`;
  if (lang === "zh") {
    return [
      `当前日期固定为 ${iso}。`,
      "年龄必须基于出生年月日与当前日期精确计算，不能按毕业年份、工龄或推测年龄。",
      "如果缺少年月日，禁止编造年龄；只输出“未提及”或留空。",
      "如果只给出出生年份，不能输出精确年龄；最多输出“约X岁”且必须明确写“约”，更稳妥时输出“未提及”。",
      "如果生日尚未到，当年年龄需要减 1。",
      "输出前请再次自检年龄是否与当前日期一致。",
    ].join("\n");
  }
  return [
    `The current date is fixed as ${iso}.`,
    "Any age must be calculated precisely from the date of birth against the current date, not inferred from graduation year, years of work, or guesses.",
    'If the full birth date is missing, do not fabricate an age; output "Not mentioned" or leave it empty.',
    'If only the birth year is available, do not output an exact age; at most output an approximate age and clearly mark it as approximate, otherwise use "Not mentioned".',
    "If the birthday has not occurred yet this year, subtract 1 from the age.",
    "Before returning the result, self-check that every age is consistent with the current date.",
  ].join("\n");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function bytesToSize(bytes) {
  if (!bytes) {
    return "0 B";
  }
  const units = ["B", "KB", "MB", "GB"];
  let value = bytes;
  let unitIndex = 0;
  while (value >= 1024 && unitIndex < units.length - 1) {
    value /= 1024;
    unitIndex += 1;
  }
  return `${value.toFixed(value >= 10 || unitIndex === 0 ? 0 : 1)} ${units[unitIndex]}`;
}

function authHeaders(extra = {}) {
  return {
    Authorization: `Bearer ${API_KEY}`,
    ...extra,
  };
}

function parseMarkdownRow(line) {
  const normalized = line.trim().replace(/^\|/, "").replace(/\|$/, "");
  return normalized.split("|").map((cell) => cell.trim());
}

function stripInlineMarkdown(text) {
  return String(text || "")
    .replace(/\\([\\`*_{}\[\]()#+\-.!|])/g, "$1")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/__(.*?)__/g, "$1")
    .replace(/\*(.*?)\*/g, "$1")
    .replace(/_(.*?)_/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .trim();
}

function isMarkdownTableRow(line) {
  const trimmed = line.trim();
  if (!trimmed.includes("|")) {
    return false;
  }
  const cells = parseMarkdownRow(trimmed);
  return cells.length >= 2 && cells.some((cell) => cell.length > 0);
}

function isMarkdownDivider(line) {
  return isMarkdownTableRow(line) && parseMarkdownRow(line).every((cell) => /^:?-{3,}:?$/.test(cell));
}

function renderMarkdownTable(markdown) {
  const lines = markdown.split("\n").map((line) => line.trim());
  const blocks = [];
  let i = 0;
  let pendingTitle = "";

  while (i < lines.length) {
    if (!lines[i]) {
      i += 1;
      continue;
    }
    if (i + 1 < lines.length && isMarkdownTableRow(lines[i]) && isMarkdownDivider(lines[i + 1])) {
      const tableLines = [lines[i]];
      i += 2;
      while (i < lines.length && isMarkdownTableRow(lines[i])) {
        tableLines.push(lines[i]);
        i += 1;
      }
      const headerCells = parseMarkdownRow(tableLines[0]).map((cell) => `<th>${escapeHtml(stripInlineMarkdown(cell))}</th>`).join("");
      const bodyRows = tableLines
        .slice(1)
        .map((line) => {
          const cells = parseMarkdownRow(line)
            .map((cell, cellIndex) => `<td class="${cellIndex === 0 ? "table-key-cell" : ""}">${escapeHtml(stripInlineMarkdown(cell))}</td>`)
            .join("");
          return `<tr>${cells}</tr>`;
        })
        .join("");
      const titleMarkup = pendingTitle ? `<div class="markdown-table-title">${escapeHtml(stripInlineMarkdown(pendingTitle))}</div>` : "";
      blocks.push(
        `<section class="markdown-table-group">${titleMarkup}<div class="markdown-table"><table><thead><tr>${headerCells}</tr></thead><tbody>${bodyRows}</tbody></table></div></section>`,
      );
      pendingTitle = "";
      continue;
    }
    const currentLine = lines[i];
    const nextLine = lines[i + 1] || "";
    if (currentLine && i + 2 < lines.length && isMarkdownTableRow(nextLine) && isMarkdownDivider(lines[i + 2])) {
      pendingTitle = stripInlineMarkdown(currentLine.replace(/^#{1,6}\s*/, ""));
    } else {
      blocks.push(`<p>${escapeHtml(stripInlineMarkdown(currentLine))}</p>`);
    }
    i += 1;
  }

  return blocks.join("");
}

function renderSummary(text) {
  return text
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block) => `<p>${escapeHtml(block).replaceAll("\n", "<br />")}</p>`)
    .join("");
}

function extractContentText(value) {
  if (value == null) {
    return "";
  }
  if (typeof value === "string") {
    return value;
  }
  if (Array.isArray(value)) {
    return value
      .map((item) => {
        if (typeof item === "string") {
          return item;
        }
        if (item && typeof item === "object") {
          if (typeof item.text === "string") {
            return item.text;
          }
          if (typeof item.value === "string" && (item.type === "text" || item.type === "output_text")) {
            return item.value;
          }
        }
        return "";
      })
      .join("");
  }
  if (typeof value === "object") {
    if (typeof value.text === "string") {
      return value.text;
    }
    if (typeof value.value === "string" && (value.type === "text" || value.type === "output_text")) {
      return value.value;
    }
  }
  return "";
}

function extractSseDelta(payload) {
  if (!payload || typeof payload !== "object") {
    return typeof payload === "string" ? payload : "";
  }

  if (typeof payload.data === "string") {
    return payload.data;
  }
  if (typeof payload.delta === "string") {
    return payload.delta;
  }
  if (typeof payload.text === "string") {
    return payload.text;
  }
  if (payload.data) {
    const fragment = extractContentText(payload.data);
    if (fragment) {
      return fragment;
    }
  }
  if (payload.content) {
    const fragment = extractContentText(payload.content);
    if (fragment) {
      return fragment;
    }
  }
  if (payload.delta) {
    const fragment = extractContentText(payload.delta);
    if (fragment) {
      return fragment;
    }
  }
  return "";
}

function normalizeJsonOutput(text) {
  const trimmed = text.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenced?.[1]) {
    return fenced[1].trim();
  }
  const start = trimmed.indexOf("{");
  const end = trimmed.lastIndexOf("}");
  if (start !== -1 && end !== -1 && end > start) {
    return trimmed.slice(start, end + 1).trim();
  }
  return trimmed;
}

function parseBirthDate(text) {
  const raw = String(text || "").trim();
  if (!raw) return null;
  const match = raw.match(/(19|20)\d{2}\s*[\/\-\.年]\s*(0?[1-9]|1[0-2])\s*[\/\-\.月]\s*(0?[1-9]|[12]\d|3[01])\s*日?/);
  if (!match) return null;
  const year = Number(match[0].match(/(19|20)\d{2}/)?.[0]);
  const parts = match[0].match(/\d+/g) || [];
  if (parts.length < 3) return null;
  const month = Number(parts[1]);
  const day = Number(parts[2]);
  if (!year || !month || !day) return null;
  return { year, month, day };
}

function calculateAgeFromBirthDate(birth) {
  if (!birth) return null;
  const now = new Date();
  let age = now.getFullYear() - birth.year;
  const currentMonth = now.getMonth() + 1;
  const currentDay = now.getDate();
  if (currentMonth < birth.month || (currentMonth === birth.month && currentDay < birth.day)) {
    age -= 1;
  }
  return age >= 0 && age <= 120 ? age : null;
}

function replaceAgeValue(line, age) {
  if (age == null) return line;
  return line
    .replace(/(年龄\s*[:：]\s*)(\d{1,3})(\s*岁?)/i, `$1${age}$3`)
    .replace(/(age\s*[:：]?\s*)(\d{1,3})(\s*(years?\s*old|yrs?\.?)?)/i, `$1${age}$3`);
}

function autoCorrectSummaryAges(text) {
  const lines = text.split("\n");
  let latestBirth = null;
  const birthHints = /(出生|生日|出生日期|birth|birthday|date of birth)/i;

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    const parsed = parseBirthDate(line);
    if (parsed && birthHints.test(line)) {
      latestBirth = parsed;
      lines[i] = replaceAgeValue(lines[i], calculateAgeFromBirthDate(parsed));
      continue;
    }

    const lineHasAge = /(年龄|age)\s*[:：]?\s*\d{1,3}/i.test(line);
    if (!lineHasAge) continue;

    let birth = parseBirthDate(line);
    if (!birth && latestBirth) {
      birth = latestBirth;
    }
    if (!birth && i > 0 && birthHints.test(lines[i - 1])) {
      birth = parseBirthDate(lines[i - 1]);
    }
    if (!birth && i + 1 < lines.length && birthHints.test(lines[i + 1])) {
      birth = parseBirthDate(lines[i + 1]);
    }
    if (birth) {
      lines[i] = replaceAgeValue(lines[i], calculateAgeFromBirthDate(birth));
    }
  }

  return lines.join("\n");
}

function autoCorrectTableAges(text) {
  const blocks = text.split("\n\n");
  return blocks
    .map((block) => {
      const lines = block.split("\n");
      if (lines.length < 3) return block;
      const tableStart = lines.findIndex((line, index) => index + 1 < lines.length && isMarkdownTableRow(line) && isMarkdownDivider(lines[index + 1]));
      if (tableStart === -1) return block;

      const header = parseMarkdownRow(lines[tableStart]).map((cell) => cell.toLowerCase());
      const ageIndex = header.findIndex((cell) => /(年龄|^age$|age\s*\(|years? old)/i.test(cell));
      const birthIndex = header.findIndex((cell) => /(出生|生日|出生日期|birth|birthday|date of birth|dob)/i.test(cell));
      if (ageIndex === -1 || birthIndex === -1) return block;

      const rebuilt = [...lines];
      for (let i = tableStart + 2; i < lines.length; i += 1) {
        if (!isMarkdownTableRow(lines[i])) break;
        const cells = parseMarkdownRow(lines[i]);
        const birth = parseBirthDate(cells[birthIndex]);
        const age = calculateAgeFromBirthDate(birth);
        if (age == null) continue;
        cells[ageIndex] = String(age);
        rebuilt[i] = `| ${cells.join(" | ")} |`;
      }
      return rebuilt.join("\n");
    })
    .join("\n\n");
}

function walkAndCorrectJsonAges(node) {
  if (Array.isArray(node)) {
    node.forEach(walkAndCorrectJsonAges);
    return node;
  }
  if (!node || typeof node !== "object") {
    return node;
  }

  const keys = Object.keys(node);
  const birthKey = keys.find((key) => /(birth|birthday|date.?of.?birth|dob|出生|生日)/i.test(key));
  const ageKey = keys.find((key) => /(^age$|年龄)/i.test(key));
  if (birthKey && ageKey) {
    const age = calculateAgeFromBirthDate(parseBirthDate(node[birthKey]));
    if (age != null) {
      node[ageKey] = age;
    }
  }

  keys.forEach((key) => walkAndCorrectJsonAges(node[key]));
  return node;
}

function autoCorrectJsonAges(text) {
  try {
    const parsed = JSON.parse(text);
    walkAndCorrectJsonAges(parsed);
    return JSON.stringify(parsed, null, 2);
  } catch {
    return text;
  }
}

function normalizeTableOutput(text) {
  const lines = text.split("\n");
  const blocks = [];

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i].trim();
    const next = (lines[i + 1] || "").trim();
    if (!isMarkdownTableRow(line) || !isMarkdownDivider(next)) {
      continue;
    }

    let start = i;
    if (i > 0) {
      const prev = lines[i - 1].trim();
      if (/^#{1,6}\s+/.test(prev)) {
        start = i - 1;
      }
    }

    const block = [];
    for (let j = start; j < lines.length; j += 1) {
      const current = lines[j].trim();
      if (!current) {
        break;
      }
      if (j > i + 1 && !isMarkdownTableRow(current)) {
        break;
      }
      block.push(current);
    }

    if (block.length >= 2) {
      blocks.push(block.join("\n").trim());
    }

    i += Math.max(block.length - 1, 1);
  }

  return blocks.join("\n\n").trim();
}

function normalizeSummaryOutput(text) {
  return text
    .replace(/```[\s\S]*?```/g, "")
    .replace(/^\|.*\|$/gm, "")
    .replace(/^\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+$/gm, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function normalizeOutputByMode(mode, text) {
  if (!text) {
    return text;
  }
  if (mode === "json") {
    return autoCorrectJsonAges(normalizeJsonOutput(text));
  }
  if (mode === "table") {
    return autoCorrectTableAges(normalizeTableOutput(text));
  }
  return autoCorrectSummaryAges(normalizeSummaryOutput(text));
}

function setUploadStatus(text, variant = "") {
  uploadStatus.textContent = text;
  uploadStatus.className = "upload-status";
  if (variant) {
    uploadStatus.classList.add(variant);
  }
  uploadStatus.classList.remove("hidden");
}

function getOutputKey(mode, lang = state.lang) {
  return `${lang}:${mode}`;
}

function ensureOutputRecord(file, mode, lang = state.lang) {
  const key = getOutputKey(mode, lang);
  if (!file.outputs[key]) {
    file.outputs[key] = { status: "idle", result: "", error: "" };
  }
  return file.outputs[key];
}

function getOutputRecord(file, mode, lang = state.lang) {
  return file.outputs[getOutputKey(mode, lang)] || null;
}

function getSelectedFile() {
  return state.files.find((file) => file.id === state.selectedFileId) || null;
}

function renderFileList() {
  fileCount.textContent = String(state.files.length);
  emptyState.classList.toggle("hidden", state.files.length > 0);
  fileList.innerHTML = state.files
    .map((file) => {
      const active = file.id === state.selectedFileId;
      const statuses = MODES.map((mode) => getOutputRecord(file, mode)?.status || "idle");
      let badge = t("statusReady");
      let badgeClass = "status-ready";
      if (file.uploadStatus === "uploading") {
        badge = t("statusUploading");
        badgeClass = "status-running";
      } else if (file.uploadError) {
        badge = t("statusError");
        badgeClass = "status-error";
      } else if (statuses.includes("running")) {
        badge = t("statusRunning");
        badgeClass = "status-running";
      } else if (statuses.includes("error")) {
        badge = t("statusError");
        badgeClass = "status-error";
      } else if (statuses.some((status) => status === "done")) {
        badge = t("statusDone");
        badgeClass = "status-ready";
      }
      const summary = `${MODES.filter((mode) => (getOutputRecord(file, mode)?.status || "idle") === "done").length}/${MODES.length}`;

      return `
        <button class="file-item ${active ? "active" : ""}" type="button" data-file-id="${file.id}">
          <div class="file-item-main">
            <strong>${escapeHtml(file.uploadedFileName || file.name)}</strong>
            <span>${escapeHtml(summary)} · ${escapeHtml(bytesToSize(file.size))}</span>
          </div>
          <span class="file-item-badge ${badgeClass}">${escapeHtml(badge)}</span>
        </button>
      `;
    })
    .join("");
}

function setResultMarkup(type, content) {
  resultBody.className = "result-body";
  if (!content.trim()) {
    resultBody.classList.add("is-empty");
    resultBody.textContent = "";
    return;
  }
  if (type === "markdown") {
    resultBody.classList.add("is-markdown");
    resultBody.innerHTML = renderMarkdownTable(content);
    return;
  }
  if (type === "code") {
    resultBody.classList.add("is-code");
    resultBody.textContent = content;
    return;
  }
  resultBody.classList.add("is-summary");
  resultBody.innerHTML = renderSummary(content);
}

function renderDetail() {
  const file = getSelectedFile();
  if (!file) {
    detailEmpty.classList.remove("hidden");
    detailBody.classList.add("hidden");
    detailStatus.textContent = t("detailStatusIdle");
    return;
  }

  detailEmpty.classList.add("hidden");
  detailBody.classList.remove("hidden");
  fileName.textContent = file.name;
  fileType.textContent = file.type || "Unknown";
  fileSize.textContent = bytesToSize(file.size);

  if (file.previewUrl && (file.type === "application/pdf" || /\.pdf$/i.test(file.name))) {
    pdfPreview.classList.remove("hidden");
    previewFallback.classList.add("hidden");
    if (pdfPreview.getAttribute("src") !== file.previewUrl) {
      pdfPreview.src = file.previewUrl;
    }
  } else {
    pdfPreview.classList.add("hidden");
    previewFallback.classList.remove("hidden");
    if (pdfPreview.getAttribute("src")) {
      pdfPreview.src = "";
    }
  }

  modeButtons.forEach((button) => {
    const mode = button.dataset.mode || "";
    const status = getOutputRecord(file, mode)?.status || "idle";
    button.classList.toggle("active", file.activeMode === mode);
    button.dataset.status = status;
  });

  ui.modeSummaryState.textContent = I18N[state.lang].modeStateLabels[getOutputRecord(file, "summary")?.status || "idle"];
  ui.modeTableState.textContent = I18N[state.lang].modeStateLabels[getOutputRecord(file, "table")?.status || "idle"];
  ui.modeJsonState.textContent = I18N[state.lang].modeStateLabels[getOutputRecord(file, "json")?.status || "idle"];

  if (!file.activeMode) {
    detailStatus.textContent = t("detailStatusIdle");
    windowStatus.textContent = t("windowStatusIdle");
    resultTitle.textContent = t("resultIdleTitle");
    setResultMarkup("empty", t("resultEmpty"));
    return;
  }

  resultTitle.textContent = modeTitle(file.activeMode);
  const output = getOutputRecord(file, file.activeMode);

  if (!output) {
    detailStatus.textContent = t("detailStatusIdle");
    windowStatus.textContent = t("windowStatusIdle");
    setResultMarkup("empty", t("resultEmpty"));
    return;
  }

  if (output.status === "running") {
    detailStatus.textContent = t("statusRunning");
    windowStatus.textContent = `${t("modeLoadingPrefix")}${modeTitle(file.activeMode)}...`;
    setResultMarkup("summary", output.result || t("waitingResult"));
    return;
  }

  if (output.status === "error") {
    detailStatus.textContent = t("statusError");
    windowStatus.textContent = output.error || t("generationFailed");
    setResultMarkup("code", `${t("generationFailed")}：${output.error || ""}`);
    return;
  }

  if (output.result) {
    detailStatus.textContent = t("statusDone");
    windowStatus.textContent = `${modeTitle(file.activeMode)}${t("modeCachedSuffix")}`;
    if (file.activeMode === "table") {
      setResultMarkup("markdown", output.result);
    } else if (file.activeMode === "json") {
      setResultMarkup("code", output.result);
    } else {
      setResultMarkup("summary", output.result);
    }
    return;
  }

  detailStatus.textContent = t("statusReady");
  windowStatus.textContent = t("windowStatusIdle");
  setResultMarkup("empty", t("resultEmpty"));
}

function renderAll() {
  renderFileList();
  renderDetail();
}

function applyTranslations() {
  const text = I18N[state.lang];
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
  document.title = text.pageTitle;
  ui.brandEyebrow.textContent = text.brandEyebrow;
  ui.brandTitle.textContent = text.pageTitle;
  ui.compactNote.textContent = text.compactNote;
  ui.workspaceEyebrow.textContent = text.workspaceEyebrow;
  ui.uploadEyebrow.textContent = text.uploadEyebrow;
  ui.uploadTitle.textContent = text.uploadTitle;
  pickFileBtn.textContent = text.pickFile;
  resetBtn.textContent = text.reset;
  ui.dropzoneTitle.textContent = text.dropzoneTitle;
  ui.dropzoneDesc.textContent = text.dropzoneDesc;
  ui.filesEyebrow.textContent = text.filesEyebrow;
  ui.filesTitle.textContent = text.filesTitle;
  ui.emptyStateTitle.textContent = text.emptyStateTitle;
  ui.emptyStateDesc.textContent = text.emptyStateDesc;
  ui.detailEyebrow.textContent = text.detailEyebrow;
  ui.detailTitle.textContent = text.detailTitle;
  ui.detailEmptyTitle.textContent = text.detailEmptyTitle;
  ui.detailEmptyDesc.textContent = text.detailEmptyDesc;
  ui.fileNameLabel.textContent = text.fileMetaName;
  ui.fileTypeLabel.textContent = text.fileMetaType;
  ui.fileSizeLabel.textContent = text.fileMetaSize;
  ui.previewFallbackTitle.textContent = text.previewFallbackTitle;
  ui.previewFallbackDesc.textContent = text.previewFallbackDesc;
  ui.modePanelTitle.textContent = text.modePanelTitle;
  generateModeBtn.textContent = text.modeGenerate;
  ui.modeSummaryTitle.textContent = text.modeSummaryTitle;
  ui.modeSummaryDesc.textContent = text.modeSummaryDesc;
  ui.modeTableTitle.textContent = text.modeTableTitle;
  ui.modeTableDesc.textContent = text.modeTableDesc;
  ui.modeJsonTitle.textContent = text.modeJsonTitle;
  ui.modeJsonDesc.textContent = text.modeJsonDesc;
  ui.resultEyebrow.textContent = text.resultEyebrow;
  copyResultBtn.setAttribute("aria-label", text.copyResult);
  copyResultBtn.setAttribute("title", text.copyResult);
  updateFullscreenButtonText();
  langToggleBtn.textContent = state.lang === "zh" ? "EN" : "中";
  renderAll();
}

function updateFullscreenButtonText() {
  const label = document.fullscreenElement === windowResult ? t("fullscreenExit") : t("fullscreen");
  fullscreenBtn.setAttribute("aria-label", label);
  fullscreenBtn.setAttribute("title", label);
  fullscreenBtn.classList.toggle("is-active", document.fullscreenElement === windowResult);
}

async function uploadSingleFile(file) {
  const formData = new FormData();
  formData.append("file", file);
  const response = await fetch(`${API_BASE}/api/file`, {
    method: "POST",
    headers: authHeaders(),
    body: formData,
  });
  let data = null;
  let rawText = "";
  try {
    data = await response.json();
  } catch {
    rawText = await response.text();
  }
  if (!response.ok || data?.status !== "success" || !data?.data?.fileId) {
    throw new Error(data?.message || rawText || t("uploadFailed"));
  }
  return {
    id: `file-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: file.name,
    type: file.type || "",
    size: file.size,
    previewUrl: URL.createObjectURL(file),
    uploadedFileId: data.data.fileId,
    uploadedFileName: data.data.fileName || file.name,
    uploadedFileUrl: `${API_BASE}/api/v1/file/${data.data.fileId}`,
    outputs: {},
    activeMode: "",
    activeController: null,
    requestToken: 0,
    uploadError: "",
  };
}

async function createSession() {
  const response = await fetch(`${API_BASE}/api/session`, {
    method: "PUT",
    headers: authHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify({ chatbotId: CHATBOT_ID }),
  });
  const data = await response.json();
  if (!response.ok || !data?.sessionId) {
    throw new Error(data?.message || "Session error");
  }
  return data.sessionId;
}

function cancelFileRequest(file) {
  if (file.activeController) {
    file.activeController.abort();
    file.activeController = null;
  }
}

async function generateSelectedFileMode() {
  const file = getSelectedFile();
  if (!file) {
    return;
  }
  if (!file.activeMode) {
    window.alert(t("alertChooseMode"));
    return;
  }

  const output = ensureOutputRecord(file, file.activeMode);
  cancelFileRequest(file);
  file.requestToken += 1;
  const token = file.requestToken;
  output.status = "running";
  output.error = "";
  output.result = "";
  renderAll();

  try {
    const sessionId = await createSession();
    const controller = new AbortController();
    file.activeController = controller;
    const query = `${I18N[state.lang].prompts[file.activeMode]}\n\n${getCurrentDateContext()}\n\nResume file URL: ${file.uploadedFileUrl}`;

    const response = await fetch(`${API_BASE}/api/chatCompletion`, {
      method: "POST",
      headers: authHeaders({ "Content-Type": "application/json" }),
      signal: controller.signal,
      body: JSON.stringify({
        robotId: CHATBOT_ID,
        sessionId,
        query,
      }),
    });

    if (!response.ok || !response.body) {
      throw new Error((await response.text()) || t("generationFailed"));
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder("utf-8");
    let buffer = "";
    let result = "";

    while (true) {
      const { value, done } = await reader.read();
      if (done) {
        break;
      }
      if (token !== file.requestToken) {
        return;
      }
      buffer += decoder.decode(value, { stream: true });
      const events = buffer.split("\n\n");
      buffer = events.pop() || "";
      events.forEach((chunk) => {
        const lines = chunk.split("\n").map((line) => line.trim()).filter(Boolean);
        lines.forEach((line) => {
          if (!line.startsWith("data:")) {
            return;
          }
          const raw = line.slice(5).trim();
          if (!raw || raw === "[DONE]") {
            return;
          }
          try {
            result += extractSseDelta(JSON.parse(raw));
          } catch {
            // Ignore non-JSON chunks.
          }
        });
      });
      output.result = result;
      if (state.selectedFileId === file.id) {
        renderDetail();
      } else {
        renderFileList();
      }
    }

    const normalized = normalizeOutputByMode(file.activeMode, result.trim());
    output.result = normalized || t("emptyResponse");
    output.status = "done";
    renderAll();
  } catch (error) {
    if (error?.name === "AbortError") {
      return;
    }
    output.status = "error";
    output.error = error.message || t("generationFailed");
    renderAll();
  } finally {
    file.activeController = null;
  }
}

async function addFiles(fileListValue) {
  const files = Array.from(fileListValue || []).filter((file) => /\.(pdf|doc|docx|txt)$/i.test(file.name));
  if (files.length === 0) {
    window.alert(t("alertInvalidFile"));
    return;
  }

  setUploadStatus(t("uploadPending"));
  const results = await Promise.all(
    files.map(async (file) => {
      try {
        const record = await uploadSingleFile(file);
        state.files.push(record);
        if (!state.selectedFileId) {
          state.selectedFileId = record.id;
        }
        renderAll();
        return { ok: true, name: file.name };
      } catch (error) {
        return { ok: false, name: file.name, error: error?.message || t("uploadFailed") };
      }
    }),
  );

  const failedItems = results.filter((item) => !item.ok);
  const failed = failedItems.length;
  const success = results.length - failed;
  if (failed) {
    const firstError = failedItems[0];
    const progressText =
      state.lang === "zh"
        ? `${success}/${results.length} 成功。`
        : `${success}/${results.length} succeeded.`;
    const summary =
      success > 0
        ? `${t("uploadFailed")} ${progressText} ${firstError.name}: ${firstError.error}`
        : `${t("uploadFailed")} ${firstError.name}: ${firstError.error}`;
    setUploadStatus(summary, "error");
  } else {
    setUploadStatus(t("uploadSuccess"), "success");
  }
  resumeInput.value = "";
  renderAll();
}

function clearAll() {
  state.files.forEach((file) => {
    cancelFileRequest(file);
    if (file.previewUrl) {
      URL.revokeObjectURL(file.previewUrl);
    }
  });
  state.files = [];
  state.selectedFileId = "";
  resumeInput.value = "";
  uploadStatus.className = "upload-status hidden";
  uploadStatus.textContent = "";
  renderAll();
}

dropzone.addEventListener("click", () => {
  resumeInput.value = "";
  resumeInput.click();
});
pickFileBtn.addEventListener("click", () => {
  resumeInput.value = "";
  resumeInput.click();
});
resetBtn.addEventListener("click", clearAll);

langToggleBtn.addEventListener("click", () => {
  state.lang = state.lang === "zh" ? "en" : "zh";
  applyTranslations();
});

resumeInput.addEventListener("change", async (event) => {
  await addFiles(event.target.files);
});

dropzone.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    resumeInput.value = "";
    resumeInput.click();
  }
});

dropzone.addEventListener("dragover", (event) => {
  event.preventDefault();
  dropzone.classList.add("drag-over");
});

dropzone.addEventListener("dragleave", () => {
  dropzone.classList.remove("drag-over");
});

dropzone.addEventListener("drop", async (event) => {
  event.preventDefault();
  dropzone.classList.remove("drag-over");
  await addFiles(event.dataTransfer?.files);
});

fileList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-file-id]");
  if (!button) {
    return;
  }
  state.selectedFileId = button.dataset.fileId || "";
  renderAll();
});

modeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const file = getSelectedFile();
    if (!file) {
      return;
    }
    file.activeMode = button.dataset.mode || "";
    renderDetail();
  });
});

generateModeBtn.addEventListener("click", async () => {
  await generateSelectedFileMode();
});

fullscreenBtn.addEventListener("click", async () => {
  try {
    if (document.fullscreenElement === windowResult) {
      await document.exitFullscreen();
    } else {
      await windowResult.requestFullscreen();
    }
  } catch {
    // Ignore fullscreen failures.
  } finally {
    updateFullscreenButtonText();
  }
});

copyResultBtn.addEventListener("click", async () => {
  const file = getSelectedFile();
  if (!file || !file.activeMode) {
    return;
  }
  const output = getOutputRecord(file, file.activeMode);
  if (!output?.result) {
    return;
  }
  try {
    await navigator.clipboard.writeText(output.result);
    copyResultBtn.classList.add("is-copied");
    copyResultBtn.setAttribute("aria-label", t("copyDone"));
    copyResultBtn.setAttribute("title", t("copyDone"));
    window.setTimeout(() => {
      copyResultBtn.classList.remove("is-copied");
      copyResultBtn.setAttribute("aria-label", t("copyResult"));
      copyResultBtn.setAttribute("title", t("copyResult"));
    }, 1200);
  } catch {
    // Ignore clipboard failures.
  }
});

document.querySelectorAll("[data-scroll]").forEach((button) => {
  button.addEventListener("click", () => {
    const target = document.querySelector(button.dataset.scroll || "");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

document.addEventListener("fullscreenchange", updateFullscreenButtonText);

applyTranslations();
