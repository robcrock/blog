"use client";

import { useRef, useState } from "react";

import { Button } from "@/design-system/components/button";
import { Check, Copy } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

/** Matches `--ease-out-quart` in `src/design-system/tokens.css`. */
const EASE_OUT_QUART = [0.165, 0.84, 0.44, 1] as const;

const TransformerCopyButton = () => {
  const [copied, setCopied] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();
  const iconTransition = reduceMotion
    ? { duration: 0 }
    : { duration: 0.2, ease: EASE_OUT_QUART };
  const iconHidden = reduceMotion
    ? { opacity: 1, scale: 1 }
    : { opacity: 0, scale: 0.95 };

  const copy = async () => {
    if (!buttonRef.current) return;

    // Find the parent div and then the pre element
    const parentDiv = buttonRef.current.parentElement;
    const preElement = parentDiv?.querySelector("pre");

    if (!preElement) return;

    let text = "";

    // Method 1: Try to get raw code from data attribute (most reliable)
    const rawCode = preElement.getAttribute("data-raw-code");
    if (rawCode) {
      text = rawCode;
    } else {
      // Method 2: Fall back to extracting text from DOM (works with any syntax highlighter)
      // This uses textContent which is browser-native and doesn't depend on React structure
      const codeElement = preElement.querySelector("code");
      if (codeElement) {
        text = codeElement.textContent || "";
      } else {
        text = preElement.textContent || "";
      }
    }

    if (!text) return;

    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      ref={buttonRef}
      onClick={copy}
      className="absolute top-3 right-4 group"
      aria-label={copied ? "Copied!" : "Copy code"}
    >
      <span className="relative inline-flex size-5">
        <AnimatePresence initial={false}>
          {copied ? (
            <motion.span
              key="check"
              className="absolute inset-0 inline-flex"
              initial={iconHidden}
              animate={{ opacity: 1, scale: 1 }}
              exit={iconHidden}
              transition={iconTransition}
            >
              <Check size={20} className="size-5 text-white" />
            </motion.span>
          ) : (
            <motion.span
              key="copy"
              className="absolute inset-0 inline-flex"
              initial={iconHidden}
              animate={{ opacity: 1, scale: 1 }}
              exit={iconHidden}
              transition={iconTransition}
            >
              <Copy
                size={20}
                className="text-primary size-5 transition-colors group-hover:text-white"
              />
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </Button>
  );
};

export default TransformerCopyButton;
