import {
  isValidElement,
  type ComponentProps,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";

import { cn } from "@/design-system/cn";
import { PostImage } from "@/design-system/components/post-image";
import { TransformerCopyButton } from "@/design-system/components/transformer-copy-button";

type HeadingProps = ComponentPropsWithoutRef<"h1">;
type ParagraphProps = ComponentPropsWithoutRef<"p">;
type ListProps = ComponentPropsWithoutRef<"ul">;
type ListItemProps = ComponentPropsWithoutRef<"li">;
type AnchorProps = ComponentPropsWithoutRef<"a">;
type BlockquoteProps = ComponentPropsWithoutRef<"blockquote">;

export const proseComponents = {
  PostImage,
  // Figure element wraps code blocks with copy directive - needs grid column styling
  figure: (props: ComponentPropsWithoutRef<"figure">) => (
    <figure className="col-span-3 col-start-1 mb-4" {...props} />
  ),
  h1: (props: HeadingProps) => (
    <h1
      className="text-title text-foreground col-span-3 mb-8 font-bold md:col-span-1 md:col-start-2"
      {...props}
    />
  ),
  h2: (props: HeadingProps) => (
    <h2
      className="text-heading text-foreground col-span-3 mt-4 mb-2 font-bold md:col-span-1 md:col-start-2"
      {...props}
    />
  ),
  h3: (props: HeadingProps) => (
    <h3
      className="text-subheading text-foreground col-span-3 mt-2 mb-2 font-bold md:col-span-1 md:col-start-2"
      {...props}
    />
  ),
  p: (props: ParagraphProps) => (
    <p
      className="text-lead text-foreground col-span-3 mb-4 md:col-span-1 md:col-start-2"
      {...props}
    />
  ),
  a: ({ children, ...props }: AnchorProps) => (
    <a
      className="text-link wrap-anywhere underline underline-offset-4 hover:decoration-2"
      {...props}
    >
      {children}
    </a>
  ),
  blockquote: (props: BlockquoteProps) => (
    <blockquote
      className="border-border bg-muted [&>p]:text-muted-foreground col-span-3 mb-8 rounded-r-lg border-l-4 py-4 pl-8 md:col-span-1 md:col-start-2 [&>p:first-of-type]:mt-0 [&>p:last-of-type]:mb-0"
      {...props}
    />
  ),
  ul: (props: ListProps) => (
    <ul
      className="text-lead text-foreground col-span-3 mb-4 list-outside list-disc space-y-2 pl-8 md:col-span-1 md:col-start-2"
      {...props}
    />
  ),
  ol: (props: ListProps) => (
    <ol
      className="text-lead text-foreground col-span-3 mb-4 list-outside list-decimal space-y-2 pl-8 md:col-span-1 md:col-start-2"
      {...props}
    />
  ),
  li: (props: ListItemProps) => (
    <li className="text-lead marker:text-muted-foreground pl-2" {...props} />
  ),
  pre: ({ children, ...props }: ComponentPropsWithoutRef<"pre">) => {
    // Extract raw text from code element for reliable copying
    let rawCode: ReactNode = "";
    if (isValidElement<{ children?: ReactNode }>(children)) {
      // Try to get raw code from the code element's children
      rawCode = children.props.children || "";
    }

    return (
      <div className="relative w-full overflow-hidden rounded-lg">
        <pre
          className="scrollbar-thumb-muted-foreground text-ui scrollbar-thin scrollbar-track-transparent overflow-x-auto p-4"
          data-raw-code={typeof rawCode === "string" ? rawCode : ""}
          {...props}
        >
          {children}
        </pre>
        <TransformerCopyButton />
      </div>
    );
  },
  code: (props: ComponentPropsWithoutRef<"code">) => {
    // Check if code is inside a pre tag (code block) or standalone (inline code)
    const isInline = !props.className?.includes("language-");
    if (isInline) {
      return (
        <code
          className="bg-muted text-ui rounded px-2 py-1 font-mono"
          {...props}
        />
      );
    }
    // For code blocks, return as-is (handled by pre component)
    return <code {...props} />;
  },
};

export function Prose({
  children,
  className,
  ...props
}: ComponentProps<"div">) {
  return (
    <div className={cn("contents", className)} {...props}>
      {children}
    </div>
  );
}
