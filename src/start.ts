import { createStart } from "@tanstack/react-start"
import { customErrorAdapter } from "./custom-error"

export const startInstance = createStart(() => ({
  serializationAdapters: [customErrorAdapter],
}))
