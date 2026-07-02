import { spawn } from "node:child_process";
import { NextResponse } from "next/server";
import { ADDON_BY_ID, type AddonId } from "@/lib/addons";

export const runtime = "nodejs";

const REQUEST_TYPE_LABELS: Record<string, string> = {
  new_policy: "Новый полис",
  renewal: "Продлить полис",
  compare: "Пока сравниваю варианты",
};

type LeadPayload = {
  name?: unknown;
  phone?: unknown;
  contact?: unknown;
  city?: unknown;
  bank?: unknown;
  requestType?: unknown;
  selectedAddonIds?: unknown;
  comment?: unknown;
  source?: unknown;
};

type TelegramPayload = {
  chat_id: string;
  text: string;
  disable_web_page_preview: boolean;
};

type TelegramResult = {
  ok: boolean;
  statusCode: number;
  description?: string;
};

export async function POST(request: Request) {
  console.error("[lead] route reached");

  let payload: LeadPayload;

  try {
    payload = (await request.json()) as LeadPayload;
  } catch {
    return errorResponse("Invalid JSON payload", 400);
  }

  const name = normalizeText(payload.name, 120);
  const phone = normalizeText(payload.phone, 80);
  const contact = normalizeText(payload.contact, 160);
  const city = normalizeText(payload.city, 120);
  const bank = normalizeText(payload.bank, 160);
  const requestTypeValue = normalizeText(payload.requestType, 80);
  const requestType = REQUEST_TYPE_LABELS[requestTypeValue] ?? "";
  const comment = normalizeText(payload.comment, 1200);

  if (!name) {
    return errorResponse("Name is required", 400);
  }

  if (phone.length < 10 || phone.replace(/\D/g, "").length < 10) {
    return errorResponse("Phone must contain at least 10 characters", 400);
  }

  if (!requestType) {
    return errorResponse("Request type is required", 400);
  }

  const telegramBotToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const telegramChatId = process.env.TELEGRAM_CHAT_ID?.trim();

  console.error("[lead] telegram credentials", {
    hasToken: Boolean(telegramBotToken),
    hasChatId: Boolean(telegramChatId),
  });

  if (!telegramBotToken || !telegramChatId) {
    return errorResponse("Telegram credentials are not configured", 500);
  }

  const selectedAddonIds = normalizeAddonIds(payload.selectedAddonIds);
  const selectedAddons = selectedAddonIds.map((id) => ADDON_BY_ID[id].title);
  const selectedAddonsCount = selectedAddons.length;
  const hasAddons = selectedAddonsCount > 0;
  const createdAt = new Intl.DateTimeFormat("ru-RU", {
    dateStyle: "medium",
    timeStyle: "medium",
    timeZone: "Europe/Moscow",
  }).format(new Date());

  const message = buildTelegramMessage({
    name,
    phone,
    contact,
    city,
    bank,
    requestType,
    selectedAddons,
    selectedAddonsCount,
    hasAddons,
    comment,
    createdAt,
  });

  try {
    const telegramResult = await sendTelegramMessage({
      token: telegramBotToken,
      chatId: telegramChatId,
      text: message,
    });

    console.error("[lead] telegram status code", telegramResult.statusCode);

    if (!telegramResult.ok) {
      console.error("[lead] telegram response error", {
        description: telegramResult.description ?? "Unknown Telegram API error",
      });

      return errorResponse("Telegram API error", 502);
    }

    return NextResponse.json({
      success: true,
      hasAddons,
      selectedAddons,
      selectedAddonsCount,
      requestType,
      createdAt,
    });
  } catch (error) {
    const cause =
      error instanceof Error && "cause" in error
        ? String((error as Error & { cause?: unknown }).cause)
        : "";

    console.error("[lead] telegram request failed", {
      message: error instanceof Error ? error.message : "Unknown request error",
      cause,
    });

    return errorResponse("Telegram request failed", 502);
  }
}

async function sendTelegramMessage({
  token,
  chatId,
  text,
}: {
  token: string;
  chatId: string;
  text: string;
}): Promise<TelegramResult> {
  const payload: TelegramPayload = {
    chat_id: chatId,
    text,
    disable_web_page_preview: true,
  };

  try {
    return await sendTelegramWithFetch(token, payload);
  } catch (error) {
    const cause =
      error instanceof Error && "cause" in error
        ? String((error as Error & { cause?: unknown }).cause)
        : "";

    console.error("[lead] node fetch failed, trying fallback", {
      message: error instanceof Error ? error.message : "Unknown fetch error",
      cause,
      fallback: process.platform === "win32" ? "powershell" : "none",
    });

    if (process.platform === "win32") {
      return sendTelegramWithPowerShell(token, payload);
    }

    throw error;
  }
}

async function sendTelegramWithFetch(token: string, payload: TelegramPayload) {
  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const result = (await response.json().catch(() => null)) as {
    ok?: boolean;
    description?: string;
  } | null;

  return {
    ok: response.ok && Boolean(result?.ok),
    statusCode: response.status,
    description: result?.description,
  };
}

function sendTelegramWithPowerShell(token: string, payload: TelegramPayload) {
  return new Promise<TelegramResult>((resolve, reject) => {
    const script = [
      "$ErrorActionPreference = 'Stop'",
      "[Console]::InputEncoding = [System.Text.Encoding]::UTF8",
      "[Console]::OutputEncoding = [System.Text.Encoding]::UTF8",
      "$body = [Console]::In.ReadToEnd()",
      "$uri = 'https://api.telegram.org/bot' + $env:TELEGRAM_BOT_TOKEN + '/sendMessage'",
      "try {",
      "  $response = Invoke-WebRequest -Uri $uri -Method Post -ContentType 'application/json; charset=utf-8' -Body $body -UseBasicParsing",
      "  [pscustomobject]@{ statusCode = $response.StatusCode; body = $response.Content } | ConvertTo-Json -Compress -Depth 8",
      "} catch {",
      "  $statusCode = 0",
      "  $content = $_.Exception.Message",
      "  if ($_.Exception.Response) {",
      "    $statusCode = [int]$_.Exception.Response.StatusCode",
      "    $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())",
      "    $content = $reader.ReadToEnd()",
      "  }",
      "  [pscustomobject]@{ statusCode = $statusCode; body = $content; error = $_.Exception.Message } | ConvertTo-Json -Compress -Depth 8",
      "}",
    ].join("; ");

    const child = spawn(
      "powershell.exe",
      ["-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", "-Command", script],
      {
        env: {
          ...process.env,
          TELEGRAM_BOT_TOKEN: token,
        },
        stdio: ["pipe", "pipe", "pipe"],
        windowsHide: true,
      },
    );

    let stdout = "";
    let stderr = "";

    child.stdout.setEncoding("utf8");
    child.stderr.setEncoding("utf8");
    child.stdout.on("data", (chunk) => {
      stdout += chunk;
    });
    child.stderr.on("data", (chunk) => {
      stderr += chunk;
    });

    child.on("error", reject);
    child.on("close", () => {
      if (!stdout.trim()) {
        reject(new Error(stderr || "PowerShell Telegram fallback returned no output"));
        return;
      }

      try {
        const response = JSON.parse(stdout) as {
          statusCode?: number;
          body?: string;
          error?: string;
        };
        const body = response.body ? JSON.parse(response.body) : null;

        resolve({
          ok: response.statusCode === 200 && Boolean(body?.ok),
          statusCode: response.statusCode ?? 0,
          description: body?.description ?? response.error,
        });
      } catch (error) {
        reject(error);
      }
    });

    child.stdin.write(JSON.stringify(payload));
    child.stdin.end();
  });
}

function errorResponse(error: string, status: number) {
  return NextResponse.json({ success: false, error }, { status });
}

function normalizeText(value: unknown, maxLength: number) {
  if (typeof value !== "string") {
    return "";
  }

  return value.trim().slice(0, maxLength);
}

function normalizeAddonIds(value: unknown): AddonId[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter((id): id is AddonId => {
    return typeof id === "string" && id in ADDON_BY_ID;
  });
}

function buildTelegramMessage({
  name,
  phone,
  contact,
  city,
  bank,
  requestType,
  selectedAddons,
  selectedAddonsCount,
  hasAddons,
  comment,
  createdAt,
}: {
  name: string;
  phone: string;
  contact: string;
  city: string;
  bank: string;
  requestType: string;
  selectedAddons: string[];
  selectedAddonsCount: number;
  hasAddons: boolean;
  comment: string;
  createdAt: string;
}) {
  const addonsBlock = hasAddons
    ? ["Дополнительные модули:", ...selectedAddons.map((addon) => `- ${addon}`)].join(
        "\n",
      )
    : "Дополнительные модули: не выбраны";

  return [
    "Новая заявка страховому агенту с лендинга «Кварта Страхование»",
    "",
    `Имя: ${name}`,
    `Телефон: ${phone}`,
    `Telegram/email: ${contact || "не указан"}`,
    `Город: ${city || "не указан"}`,
    `Банк: ${bank || "не указан"}`,
    `Тип заявки: ${requestType}`,
    "",
    addonsBlock,
    "",
    `Количество выбранных модулей: ${selectedAddonsCount}`,
    `Выбраны доп. модули: ${hasAddons ? "true" : "false"}`,
    "",
    "Комментарий:",
    comment || "не указан",
    "",
    `Дата и время заявки: ${createdAt}`,
    "Источник: landing",
  ].join("\n");
}
