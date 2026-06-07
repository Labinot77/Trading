"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "motion/react"
import { CheckIcon, PlusIcon, Trash2Icon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { div } from "motion/react-client"

type Rule = { id: string; text: string; checked: boolean }

const DEFAULT_RULES: Rule[] = [
  { id: "1", text: "Price is above/below key structure level", checked: false },
  { id: "2", text: "Trend direction confirmed on higher timeframe", checked: false },
  { id: "3", text: "Entry has clear invalidation point (stop loss set)", checked: false },
  { id: "4", text: "Minimum 1:2 RR available to target", checked: false },
  { id: "5", text: "No major news event in the next 30 minutes", checked: false },
  { id: "6", text: "Not revenge trading — last trade result is irrelevant", checked: false },
]

export default function Home() {
  const [rules, setRules] = useState<Rule[]>(DEFAULT_RULES)
  const [newRule, setNewRule] = useState("")

  useEffect(() => {
    try {
      const s = localStorage.getItem("trading-rules")
      if (s) setRules(JSON.parse(s))
    } catch {}
  }, [])

  useEffect(() => {
    localStorage.setItem("trading-rules", JSON.stringify(rules))
  }, [rules])

  const checked = rules.filter((r) => r.checked).length
  const allDone = rules.length > 0 && checked === rules.length

  function toggle(id: string) {
    setRules((p) => p.map((r) => (r.id === id ? { ...r, checked: !r.checked } : r)))
  }
  function addRule() {
    if (!newRule.trim()) return
    setRules((p) => [...p, { id: crypto.randomUUID(), text: newRule.trim(), checked: false }])
    setNewRule("")
  }
  function deleteRule(id: string) {
    setRules((p) => p.filter((r) => r.id !== id))
  }
  function reset() {
    setRules((p) => p.map((r) => ({ ...r, checked: false })))
  }

  return (
    <div className="flex justify-center items-center h-screen">

    <div className="overflow-hidden min-w-[30vw]">
      <div className="flex items-center justify-between px-5 py-4 border-b border-border">
        <div>
          <h2 className="text-sm font-bold text-foreground">Pre-Trade Checklist</h2>
          <p className="text-xs text-muted-foreground mt-0.5">{checked}/{rules.length} confirmed</p>
        </div>

        <div className="flex items-center gap-2">
          <AnimatePresence>
            {allDone && (
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/25 text-emerald-500 text-xs font-semibold"
              >
                <CheckIcon className="size-3" strokeWidth={3} />
                Ready to trade
              </motion.div>
            )}
          </AnimatePresence>
          <Button variant="ghost" size="sm" onClick={reset} className="text-xs h-7 text-muted-foreground">
            Reset
          </Button>
        </div>
      </div>

      <div className="h-1 bg-muted">
        <motion.div
          className={cn("h-full", allDone ? "bg-emerald-500" : "bg-foreground/40")}
          animate={{ width: rules.length > 0 ? `${(checked / rules.length) * 100}%` : "0%" }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        />
      </div>

      <div className="">
        <AnimatePresence initial={false}>
          {rules.map((rule) => (
            <motion.div
              key={rule.id}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.18 }}
              className="group flex items-center gap-3 px-5 py-3.5 hover:bg-muted/30 transition-colors"
            >
              <motion.button
                whileTap={{ scale: 0.85 }}
                onClick={() => toggle(rule.id)}
                className={cn(
                  "flex size-5 shrink-0 items-center justify-center rounded-md border-2 transition-all duration-200",
                  rule.checked
                    ? "border-foreground bg-foreground text-background"
                    : "border-muted-foreground/30 hover:border-foreground/50"
                )}
              >
                <AnimatePresence>
                  {rule.checked && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      transition={{ duration: 0.12 }}
                    >
                      <CheckIcon className="size-3" strokeWidth={3} />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>

              <span className={cn(
                "flex-1 text-sm transition-colors duration-200",
                rule.checked ? "line-through text-muted-foreground" : "text-foreground"
              )}>
                {rule.text}
              </span>

              <button
                onClick={() => deleteRule(rule.id)}
                className="opacity-0 group-hover:opacity-100 p-1 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all"
              >
                <Trash2Icon className="size-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="flex gap-2 p-4 border-t border-border bg-muted/20">
        <Input
          placeholder="Add a rule…"
          value={newRule}
          onChange={(e) => setNewRule(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addRule()}
          className="bg-background/60 h-8 text-sm"
        />
        <Button onClick={addRule} disabled={!newRule.trim()} size="sm" className="h-8 px-3 shrink-0 disabled:opacity-40">
          <PlusIcon className="size-3.5" />
        </Button>
      </div>
    </div>
    </div>

  )
}