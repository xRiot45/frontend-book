import { describe, it, expect } from "vitest"
import { cn } from "@/lib/utils"

describe("cn()", () => {
  it("menggabungkan string class", () => {
    expect(cn("foo", "bar")).toBe("foo bar")
  })

  it("memfilter nilai falsy", () => {
    const falsyString = ""
    expect(cn("foo", falsyString, undefined, null)).toBe("foo")
  })

  it("menangani duplikat tailwind class (tailwind-merge)", () => {
    expect(cn("px-2 px-4")).toBe("px-4")
  })

  it("menangani kondisi class", () => {
    const isActive = true
    const isHidden = false
    expect(cn("base", isActive && "active", isHidden && "hidden")).toBe("base active")
  })

  it("mengembalikan string kosong jika tidak ada input", () => {
    expect(cn()).toBe("")
  })

  it("menangani array class", () => {
    expect(cn(["foo", "bar"])).toBe("foo bar")
  })
})
