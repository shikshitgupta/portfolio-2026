"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Bot,
  Camera,
  Check,
  Edit3,
  ExternalLink,
  ImagePlus,
  Menu,
  MessageSquare,
  Plus,
  Send,
  Trash2,
  X,
} from "lucide-react";
import { FormEvent, KeyboardEvent, ReactNode, useEffect, useMemo, useRef, useState } from "react";

import { profile } from "@/data/portfolio";

type Role = "user" | "assistant";

type Citation = {
  title?: string;
  uri: string;
};

type ImageAttachment = {
  id: string;
  name: string;
  mimeType: string;
  dataUrl: string;
};

type Message = {
  id: string;
  role: Role;
  content: string;
  createdAt: string;
  citations?: Citation[];
  images?: ImageAttachment[];
  hideContent?: boolean;
};

type Conversation = {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  messages: Message[];
};

type ChatResponse = {
  text?: string;
  citations?: Citation[];
  error?: string;
};

type ChatStreamEvent =
  | {
    type: "chunk";
    text: string;
  }
  | {
    type: "done";
    citations?: Citation[];
  }
  | {
    type: "error";
    error: string;
  };

const STORAGE_KEY = "portfolio.assistant.conversations.v1";
const ASSISTANT_LABEL = "Portfolio Assistant";
const ACCEPTED_IMAGE_TYPES = "image/heic,image/heif,image/jpg,image/jpeg,image/png,.heic,.heif,.jpg,.jpeg,.png";
const STARTER_QUESTIONS = [
  "Where is Shikshit working currently?",
  "What are Shikshit's strongest AI skills?",
  "Tell me about Shikshit's projects",
  "Why should a company hire Shikshit?",
];
const ACCEPTED_IMAGE_MIME_TYPES = new Set([
  "image/heic",
  "image/heif",
  "image/jpg",
  "image/jpeg",
  "image/png",
]);
const MAX_IMAGE_BYTES = 8 * 1024 * 1024;

function uid() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function nowIso() {
  return new Date().toISOString();
}

function createConversation(): Conversation {
  const timestamp = nowIso();

  return {
    id: uid(),
    title: "New conversation",
    createdAt: timestamp,
    updatedAt: timestamp,
    messages: [],
  };
}

function titleFromPrompt(prompt: string) {
  const compact = prompt.replace(/\s+/g, " ").trim();
  if (!compact) return "New conversation";
  return compact.length > 42 ? `${compact.slice(0, 39)}...` : compact;
}

function titleFromMessage(prompt: string, images: ImageAttachment[]) {
  if (prompt.trim()) return titleFromPrompt(prompt);
  if (images.length === 1) return `Image: ${images[0].name}`;
  return `${images.length} images`;
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}

function loadConversations() {
  if (typeof window === "undefined") return [createConversation()];

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [createConversation()];

    const parsed = JSON.parse(raw) as Conversation[];
    if (!Array.isArray(parsed) || parsed.length === 0) return [createConversation()];

    return parsed
      .filter((conversation) => conversation && Array.isArray(conversation.messages))
      .sort(
        (first, second) =>
          new Date(second.updatedAt).getTime() - new Date(first.updatedAt).getTime(),
      );
  } catch {
    return [createConversation()];
  }
}

function getImageMimeType(file: File) {
  const extension = file.name.split(".").pop()?.toLowerCase();
  if (file.type && ACCEPTED_IMAGE_MIME_TYPES.has(file.type)) return file.type;
  if (extension === "heic") return "image/heic";
  if (extension === "heif") return "image/heif";
  if (extension === "jpg") return "image/jpeg";
  if (extension === "jpeg") return "image/jpeg";
  if (extension === "png") return "image/png";
  return "";
}

function fileToDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Could not read that image."));
    reader.readAsDataURL(file);
  });
}

function renderBoldMarkdown(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);

  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }

    return part;
  });
}

function renderMessageContent(text: string) {
  const blocks: ReactNode[] = [];
  let listItems: ReactNode[][] = [];

  function flushList() {
    if (!listItems.length) return;

    const items = listItems;
    listItems = [];
    blocks.push(
      <ul className="my-2 list-disc space-y-1 pl-5 marker:text-[#334155]" key={`list-${blocks.length}`}>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>,
    );
  }

  for (const line of text.split("\n")) {
    const bullet = line.match(/^\s*[*-]\s+(.+)$/);

    if (bullet) {
      listItems.push(renderBoldMarkdown(bullet[1]));
      continue;
    }

    flushList();

    if (!line.trim()) {
      blocks.push(<div className="h-2" key={`space-${blocks.length}`} />);
      continue;
    }

    blocks.push(
      <p className="mb-2 last:mb-0" key={`paragraph-${blocks.length}`}>
        {renderBoldMarkdown(line)}
      </p>,
    );
  }

  flushList();

  return blocks;
}

export default function Home() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");
  const [isHydrated, setIsHydrated] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState("");
  const [pendingImages, setPendingImages] = useState<ImageAttachment[]>([]);
  const [attachmentMenuOpen, setAttachmentMenuOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const libraryInputRef = useRef<HTMLInputElement | null>(null);
  const cameraInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const loaded = loadConversations();
    // The first client pass syncs browser-only localStorage into React state.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setConversations(loaded);
    setActiveId(loaded[0]?.id ?? "");
    setIsHydrated(true);

    const query = new URLSearchParams(window.location.search).get("q")?.trim();
    if (query) {
      setInput(query);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
  }, [conversations, isHydrated]);

  const activeConversation = useMemo(
    () => conversations.find((conversation) => conversation.id === activeId) ?? conversations[0],
    [activeId, conversations],
  );

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [activeConversation?.messages.length, isSending]);

  const sortedConversations = useMemo(
    () =>
      [...conversations].sort(
        (first, second) =>
          new Date(second.updatedAt).getTime() - new Date(first.updatedAt).getTime(),
      ),
    [conversations],
  );

  function updateConversation(id: string, updater: (conversation: Conversation) => Conversation) {
    setConversations((current) =>
      current.map((conversation) => (conversation.id === id ? updater(conversation) : conversation)),
    );
  }

  function startConversation() {
    const conversation = createConversation();
    setConversations((current) => [conversation, ...current]);
    setActiveId(conversation.id);
    setInput("");
    setPendingImages([]);
    setError("");
    requestAnimationFrame(() => inputRef.current?.focus());
  }

  function deleteConversation(id: string) {
    setConversations((current) => {
      const next = current.filter((conversation) => conversation.id !== id);
      if (id === activeId) {
        const fallback = next[0] ?? createConversation();
        setActiveId(fallback.id);
        return next.length ? next : [fallback];
      }

      return next;
    });
  }

  function beginRename(conversation: Conversation) {
    setEditingId(conversation.id);
    setEditingTitle(conversation.title);
  }

  function saveRename() {
    if (!editingId) return;
    const title = editingTitle.trim() || "Untitled conversation";
    updateConversation(editingId, (conversation) => ({
      ...conversation,
      title,
      updatedAt: nowIso(),
    }));
    setEditingId(null);
    setEditingTitle("");
  }

  async function addImages(files: FileList | null) {
    if (!files?.length) return;

    setError("");
    setAttachmentMenuOpen(false);

    try {
      const images = await Promise.all(
        Array.from(files).map(async (file) => {
          const mimeType = getImageMimeType(file);
          if (!mimeType) {
            throw new Error("Please choose HEIC, HEIF, JPG, JPEG, or PNG images only.");
          }

          if (file.size > MAX_IMAGE_BYTES) {
            throw new Error(`${file.name} is too large. Please choose images under 8 MB.`);
          }

          return {
            id: uid(),
            name: file.name || "image",
            mimeType,
            dataUrl: await fileToDataUrl(file),
          };
        }),
      );

      setPendingImages((current) => [...current, ...images]);
      requestAnimationFrame(() => inputRef.current?.focus());
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not add that image.");
    }
  }

  function removePendingImage(id: string) {
    setPendingImages((current) => current.filter((image) => image.id !== id));
  }

  function appendToAssistantMessage(conversationId: string, messageId: string, text: string) {
    updateConversation(conversationId, (current) => ({
      ...current,
      updatedAt: nowIso(),
      messages: current.messages.map((message) =>
        message.id === messageId ? { ...message, content: `${message.content}${text}` } : message,
      ),
    }));
  }

  function finishAssistantMessage(
    conversationId: string,
    messageId: string,
    citations: Citation[] | undefined,
  ) {
    updateConversation(conversationId, (current) => ({
      ...current,
      updatedAt: nowIso(),
      messages: current.messages.map((message) =>
        message.id === messageId ? { ...message, citations } : message,
      ),
    }));
  }

  function removeAssistantMessage(conversationId: string, messageId: string) {
    updateConversation(conversationId, (current) => ({
      ...current,
      messages: current.messages.filter((message) => message.id !== messageId),
    }));
  }

  async function parseChatStream(
    response: Response,
    onEvent: (event: ChatStreamEvent) => void,
  ) {
    const reader = response.body?.getReader();
    if (!reader) throw new Error("Portfolio assistant could not stream that answer.");

    const decoder = new TextDecoder();
    let buffer = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() ?? "";

      for (const line of lines) {
        if (!line.trim()) continue;
        onEvent(JSON.parse(line) as ChatStreamEvent);
      }
    }

    buffer += decoder.decode();
    if (buffer.trim()) {
      onEvent(JSON.parse(buffer) as ChatStreamEvent);
    }
  }

  async function sendMessage(promptOverride?: string) {
    const content = (promptOverride ?? input).trim();
    const images = pendingImages;
    if ((!content && !images.length) || isSending) return;

    let conversation = activeConversation;
    if (!conversation) {
      conversation = createConversation();
      setConversations([conversation]);
      setActiveId(conversation.id);
    }

    const timestamp = nowIso();
    const userMessage: Message = {
      id: uid(),
      role: "user",
      content: content || "Please describe this image perfectly.",
      createdAt: timestamp,
      images,
      hideContent: !content && images.length > 0,
    };

    const nextMessages = [...conversation.messages, userMessage];
    const nextTitle =
      conversation.messages.length === 0 && conversation.title === "New conversation"
        ? titleFromMessage(content, images)
        : conversation.title;

    updateConversation(conversation.id, (current) => ({
      ...current,
      title: nextTitle,
      updatedAt: timestamp,
      messages: nextMessages,
    }));
    setInput("");
    setPendingImages([]);
    setError("");
    setIsSending(true);

    const assistantMessageId = uid();
    let streamedText = "";

    try {
      const assistantMessage: Message = {
        id: assistantMessageId,
        role: "assistant",
        content: "",
        citations: [],
        createdAt: nowIso(),
      };

      updateConversation(conversation.id, (current) => ({
        ...current,
        messages: [...current.messages, assistantMessage],
      }));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages.map((message) => ({
            role: message.role,
            content: message.content,
            createdAt: message.createdAt,
            hideContent: message.hideContent,
            images: message.images?.map((image) => ({
              mimeType: image.mimeType,
              dataUrl: image.dataUrl,
            })),
          })),
        }),
      });

      if (!response.ok) {
        let data: ChatResponse = {};
        try {
          data = (await response.json()) as ChatResponse;
        } catch {
          throw new Error("Chat API route is not connected yet.");
        }

        throw new Error(data.error || "Chat API route is not connected yet.");
      }

      await parseChatStream(response, (event) => {
        if (event.type === "chunk") {
          streamedText += event.text;
          appendToAssistantMessage(conversation.id, assistantMessageId, event.text);
          return;
        }

        if (event.type === "done") {
          finishAssistantMessage(conversation.id, assistantMessageId, event.citations);
          return;
        }

        throw new Error(event.error || "Portfolio assistant could not answer that.");
      });
    } catch (caught) {
      if (!streamedText) {
        removeAssistantMessage(conversation.id, assistantMessageId);
      }
      setError(caught instanceof Error ? caught.message : "Something went wrong.");
    } finally {
      setIsSending(false);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void sendMessage();
    }
  }

  const messages = activeConversation?.messages ?? [];
  const hasMessages = messages.length > 0;
  const canSend = !!input.trim() || pendingImages.length > 0;

  return (
    <main className="flex h-dvh overflow-hidden bg-[#fbfaf8] text-[#222321]">
      <aside
        className={`${sidebarOpen ? "translate-x-0" : "-translate-x-full"
          } fixed inset-y-0 left-0 z-30 flex w-[85vw] max-w-[20rem] flex-col border-r border-[#e8e3dd] bg-[#f4f0eb] transition-transform duration-300 lg:static lg:w-72 lg:translate-x-0`}
      >
        <div className="flex h-14 items-center justify-between border-b border-[#e4ded7] px-3">
          <div className="flex items-center gap-3">
            <Image
              alt={`${profile.name} logo`}
              className="size-8 rounded-full object-cover shadow-sm ring-1 ring-[#d8d2cb]"
              height={32}
              src={profile.logo}
              width={32}
            />
            <div>
              <p className="text-sm font-semibold leading-none">Shikshit</p>
              <p className="mt-1 text-xs text-[#79736d]">Assistant</p>
            </div>
          </div>
          <button
            aria-label="Close sidebar"
            className="grid size-9 place-items-center rounded-full text-[#6f6963] hover:bg-[#eae4dc] lg:hidden"
            onClick={() => setSidebarOpen(false)}
            type="button"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="p-3">
          <button
            className="flex h-10 w-full items-center justify-center gap-2 rounded-full bg-black px-4 text-sm font-medium text-white shadow-[0_10px_28px_rgba(0,0,0,0.24)] transition hover:bg-[#202020]"
            onClick={startConversation}
            type="button"
          >
            <Plus className="size-4" />
            New chat
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-3 pb-4">
          <p className="px-2 pb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9a9289]">
            History
          </p>
          <div className="space-y-1">
            {sortedConversations.map((conversation) => {
              const isActive = conversation.id === activeConversation?.id;
              const isEditing = editingId === conversation.id;

              return (
                <div
                  className={`group rounded-2xl border ${isActive
                    ? "border-[#e2d7cf] bg-white shadow-sm"
                    : "border-transparent hover:bg-[#ece6de]"
                    }`}
                  key={conversation.id}
                >
                  <button
                    className="flex w-full items-start gap-3 px-3 py-2.5 text-left"
                    onClick={() => {
                      setActiveId(conversation.id);
                      setSidebarOpen(false);
                    }}
                    type="button"
                  >
                    <MessageSquare className="mt-0.5 size-4 shrink-0 text-[#64748b]" />
                    <span className="min-w-0 flex-1">
                      {isEditing ? (
                        <span className="flex items-center gap-1" onClick={(event) => event.stopPropagation()}>
                          <input
                            className="h-8 min-w-0 flex-1 rounded-full border border-[#e4ded7] bg-white px-3 text-sm outline-none focus:border-[#334155]"
                            onChange={(event) => setEditingTitle(event.target.value)}
                            onKeyDown={(event) => {
                              if (event.key === "Enter") saveRename();
                              if (event.key === "Escape") setEditingId(null);
                            }}
                            value={editingTitle}
                            autoFocus
                          />
                          <button
                            aria-label="Save title"
                            className="grid size-8 place-items-center rounded-full hover:bg-[#f2ece5]"
                            onClick={saveRename}
                            type="button"
                          >
                            <Check className="size-4" />
                          </button>
                        </span>
                      ) : (
                        <>
                          <span className="block truncate text-sm font-medium">{conversation.title}</span>
                          <span className="mt-1 block text-xs text-[#8b847c]">
                            {formatDate(conversation.updatedAt)}
                          </span>
                        </>
                      )}
                    </span>
                  </button>
                  {!isEditing && (
                    <div className="flex justify-end gap-1 px-2 pb-2 opacity-100 lg:opacity-0 lg:transition group-hover:opacity-100">
                      <button
                        aria-label="Rename conversation"
                        className="grid size-8 place-items-center rounded-full text-[#7c766f] hover:bg-[#f2ece5]"
                        onClick={() => beginRename(conversation)}
                        type="button"
                      >
                        <Edit3 className="size-3.5" />
                      </button>
                      <button
                        aria-label="Delete conversation"
                        className="grid size-8 place-items-center rounded-full text-[#475569] hover:bg-[#e8edf2]"
                        onClick={() => deleteConversation(conversation.id)}
                        type="button"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        <div className="border-t border-[#e4ded7] p-3">
          <Link
            href="/"
            className="flex h-10 w-full items-center justify-center gap-2 rounded-full border border-[#ded6cf] bg-white px-4 text-sm font-medium text-[#242421] transition hover:bg-[#efe9e2]"
          >
            <ArrowLeft className="size-4" />
            Back to portfolio
          </Link>
        </div>
      </aside>

      {sidebarOpen && (
        <button
          aria-label="Close sidebar overlay"
          className="fixed inset-0 z-20 bg-black/25 backdrop-blur-[1px] lg:hidden"
          onClick={() => setSidebarOpen(false)}
          type="button"
        />
      )}

      <section className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center justify-between border-b border-[#eee9e3] bg-[#fbfaf8]/90 px-3 backdrop-blur sm:px-5">
          <div className="flex items-center gap-3">
            <button
              aria-label="Open sidebar"
              className="grid size-10 place-items-center rounded-full bg-white text-[#5f5a55] shadow-sm ring-1 ring-[#e9e3dc] hover:bg-[#f6f1ec] lg:hidden"
              onClick={() => setSidebarOpen(true)}
              type="button"
            >
              <Menu className="size-4" />
            </button>
            <div>
              <h1 className="max-w-[13rem] truncate text-sm font-semibold sm:max-w-none sm:text-base">
                {activeConversation?.title ?? ASSISTANT_LABEL}
              </h1>
              <p className="text-xs text-[#827b74]">Shikshit&apos;s assistant</p>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto">
          <div className="mx-auto flex min-h-full w-full max-w-3xl flex-col px-3 py-5 sm:px-6">
            {!hasMessages ? (
              <div className="flex flex-1 flex-col items-center justify-center py-7">
                <div className="mx-auto w-full max-w-xl text-center">
                  <Image
                    alt={`${profile.name} logo`}
                    className="mx-auto mb-5 size-16 rounded-full object-cover shadow-sm ring-1 ring-[#d8d2cb]"
                    height={64}
                    src={profile.logo}
                    priority
                    width={64}
                  />
                  <h2 className="mx-auto max-w-[18rem] text-2xl font-semibold leading-snug tracking-normal text-[#242421] sm:max-w-none sm:text-3xl">
                    Hi, I am Alfi, how can I help you today?
                  </h2>
                  <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-[#736c65]">
                    Ask anything. I&apos;ll keep it simple and helpful.
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-5 pb-6">
                {messages.map((message) => {
                  const visibleContent = message.hideContent ? "" : message.content;
                  const hasImages = !!message.images?.length;

                  return (
                    <article
                      className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                      key={message.id}
                    >
                      <div
                        className={`flex w-full max-w-[92%] flex-col gap-2 sm:max-w-[78%] ${message.role === "user" ? "items-end" : "items-start"
                          }`}
                      >
                        {hasImages && (
                          <div className="ml-auto grid max-w-xs grid-cols-2 gap-2 sm:max-w-sm">
                            {message.images?.map((image) => (
                              <div
                                className="overflow-hidden rounded-2xl border border-[#e8e1da] bg-white shadow-[0_10px_26px_rgba(15,23,42,0.10)]"
                                key={image.id}
                              >
                                {image.mimeType === "image/heic" || image.mimeType === "image/heif" ? (
                                  <div className="flex aspect-square items-center justify-center px-3 text-center text-xs text-[#766f68]">
                                    {image.name}
                                  </div>
                                ) : (
                                  <Image
                                    alt={image.name}
                                    className="aspect-square h-auto w-full object-cover"
                                    height={180}
                                    src={image.dataUrl}
                                    unoptimized
                                    width={180}
                                  />
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                        {!!visibleContent && (
                          <div
                            className={`rounded-[1.35rem] px-4 py-3 text-sm leading-6 sm:text-[15px] ${message.role === "user"
                              ? "rounded-br-md bg-[#242421] text-white shadow-sm"
                              : "rounded-bl-md bg-white text-[#252421] shadow-[0_12px_34px_rgba(15,23,42,0.10)] ring-1 ring-[#e8e1da]"
                              }`}
                          >
                            <div>{renderMessageContent(visibleContent)}</div>
                          </div>
                        )}
                        {!!message.citations?.length && (
                          <div className="mt-4 border-t border-[#eee8e1] pt-3">
                            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8b847c]">
                              Sources
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {message.citations.map((citation) => (
                                <a
                                  className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-[#eee1d8] bg-[#fbfaf8] px-3 py-1.5 text-xs font-medium text-[#5b5550] hover:border-[#94a3b8]"
                                  href={citation.uri}
                                  key={citation.uri}
                                  rel="noreferrer"
                                  target="_blank"
                                >
                                  <span className="truncate">
                                    {citation.title || new URL(citation.uri).hostname}
                                  </span>
                                  <ExternalLink className="size-3 shrink-0" />
                                </a>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}
                {isSending && (
                  <article className="flex justify-start">
                    <div className="rounded-[1.35rem] rounded-bl-md bg-white px-4 py-3 shadow-[0_12px_34px_rgba(15,23,42,0.10)] ring-1 ring-[#e8e1da]">
                      <div className="flex items-center gap-2 text-sm text-[#766f68]">
                        <Bot className="size-4 text-[#475569]" />
                        <span className="size-2 animate-pulse rounded-full bg-[#475569]" />
                      </div>
                    </div>
                  </article>
                )}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-[#eee9e3] bg-[#fbfaf8]/95 px-3 pb-[max(0.9rem,env(safe-area-inset-bottom))] pt-3 sm:px-5">
          <div className="mx-auto max-w-3xl">
            {error && (
              <div className="mb-2 rounded-2xl border border-[#dbe3eb] bg-[#f8fafc] px-4 py-3 text-sm text-[#334155]">
                {error}
              </div>
            )}
            <div className="mb-2 flex gap-2 overflow-x-auto pb-1">
              {STARTER_QUESTIONS.map((question) => (
                <button
                  className="shrink-0 rounded-full border border-[#e2e8f0] bg-white px-3.5 py-2 text-xs font-medium text-[#475569] shadow-sm transition hover:border-[#94a3b8] hover:text-[#0f172a] disabled:cursor-not-allowed disabled:opacity-60"
                  disabled={isSending}
                  key={question}
                  onClick={() => {
                    setInput(question);
                    requestAnimationFrame(() => inputRef.current?.focus());
                  }}
                  type="button"
                >
                  {question}
                </button>
              ))}
            </div>
            <form
              className="flex items-end gap-2 rounded-[1.6rem] border border-[#e8e1da] bg-white p-2 shadow-sm"
              onSubmit={handleSubmit}
            >
              <div className="relative">
                <button
                  aria-label="Add image"
                  className="grid size-11 shrink-0 place-items-center rounded-full text-[#6f6963] transition hover:bg-[#f4efe9] disabled:cursor-not-allowed disabled:text-[#bbb3aa]"
                  disabled={isSending}
                  onClick={() => setAttachmentMenuOpen((open) => !open)}
                  type="button"
                >
                  <Plus className="size-5" />
                </button>
                {attachmentMenuOpen && (
                  <div className="absolute bottom-13 left-0 z-10 w-48 overflow-hidden rounded-2xl border border-[#e8e1da] bg-white p-1 shadow-lg">
                    <button
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm text-[#242421] hover:bg-[#f6f1ec]"
                      onClick={() => libraryInputRef.current?.click()}
                      type="button"
                    >
                      <ImagePlus className="size-4 text-[#475569]" />
                      Choose image
                    </button>
                    <button
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm text-[#242421] hover:bg-[#f6f1ec]"
                      onClick={() => cameraInputRef.current?.click()}
                      type="button"
                    >
                      <Camera className="size-4 text-[#475569]" />
                      Take photo
                    </button>
                  </div>
                )}
                <input
                  accept={ACCEPTED_IMAGE_TYPES}
                  className="hidden"
                  multiple
                  onChange={(event) => {
                    void addImages(event.target.files);
                    event.target.value = "";
                  }}
                  ref={libraryInputRef}
                  type="file"
                />
                <input
                  accept={ACCEPTED_IMAGE_TYPES}
                  capture="environment"
                  className="hidden"
                  onChange={(event) => {
                    void addImages(event.target.files);
                    event.target.value = "";
                  }}
                  ref={cameraInputRef}
                  type="file"
                />
              </div>
              <textarea
                className="max-h-32 min-h-11 flex-1 resize-none bg-transparent px-3 py-2.5 text-[16px] leading-6 text-[#242421] outline-none placeholder:text-[#9a938c] sm:text-sm"
                disabled={isSending}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask anything..."
                ref={inputRef}
                rows={1}
                value={input}
              />
              <button
                aria-label="Send message"
                className="grid size-11 shrink-0 place-items-center rounded-full bg-[#242421] text-white transition hover:bg-[#3a3935] disabled:cursor-not-allowed disabled:bg-[#d1cbc3]"
                disabled={!canSend || isSending}
                type="submit"
              >
                <Send className="size-4" />
              </button>
            </form>
            {!!pendingImages.length && (
              <div className="mt-2 flex gap-2 overflow-x-auto pb-1">
                {pendingImages.map((image) => (
                  <div
                    className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-[#e8e1da] bg-white"
                    key={image.id}
                  >
                    {image.mimeType === "image/heic" || image.mimeType === "image/heif" ? (
                      <div className="flex h-full items-center justify-center px-2 text-center text-[10px] text-[#766f68]">
                        {image.name}
                      </div>
                    ) : (
                      <Image
                        alt={image.name}
                        className="h-full w-full object-cover"
                        height={80}
                        src={image.dataUrl}
                        unoptimized
                        width={80}
                      />
                    )}
                    <button
                      aria-label={`Remove ${image.name}`}
                      className="absolute right-1 top-1 grid size-6 place-items-center rounded-full bg-black/70 text-white"
                      onClick={() => removePendingImage(image.id)}
                      type="button"
                    >
                      <X className="size-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
            <p className="mt-2 text-center text-[11px] text-[#8d857d]">
              Saved on this device. Check important details.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
