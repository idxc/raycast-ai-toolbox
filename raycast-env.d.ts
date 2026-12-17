/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {
  /** DeepSeek API Key - Your provider API key. Stored securely by Raycast preferences; never written to source, local files, or chat history. */
  "apiKey": string,
  /** Base URL - OpenAI-compatible base URL. Default is DeepSeek. Use the /v1 form (e.g. https://api.deepseek.com/v1). */
  "baseUrl": string,
  /** Model ID - The exact model id to send, e.g. deepseek-chat or deepseek-reasoner. Do not assume deprecated ids still work. */
  "model": string,
  /** Temperature (optional) - Sampling temperature between 0 and 2. Leave empty to use the provider default. */
  "temperature"?: string,
  /** System Prompt (optional) - Instructions prepended to every conversation. */
  "systemPrompt"?: string,
  /** Max Context Turns - How many previous Q/A turns to send for context. Default 10. */
  "maxContext": string,
  /** Request Timeout (seconds) - Abort a request after this many seconds. Default 120. */
  "timeout": string
}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `chat` command */
  export type Chat = ExtensionPreferences & {}
  /** Preferences accessible in the `configure` command */
  export type Configure = ExtensionPreferences & {}
}

declare namespace Arguments {
  /** Arguments passed to the `chat` command */
  export type Chat = {}
  /** Arguments passed to the `configure` command */
  export type Configure = {}
}

