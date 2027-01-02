// MDX element map for posts, craft essays, and the design-system code sample.
import { proseComponents } from "@/design-system/components/prose";
import {
  ClampedNormalizePlayground,
  DistanceTrianglePlayground,
  InteractiveDotGridPlayground,
  PopoverPlayground,
  ProximityReveal,
  ToastPlayground,
  TransformPlayground,
} from "@/features/craft/playgrounds";

// Wrapper so ProximityReveal appears below the header (full-width row)
const ProximityRevealWrapper = () => (
  <div className="col-span-3 col-start-1 mb-8">
    <ProximityReveal />
  </div>
);

export const mdxComponents = {
  ...proseComponents,
  // Playground components
  ClampedNormalizePlayground,
  TransformPlayground,
  ToastPlayground,
  PopoverPlayground,
  ProximityReveal: ProximityRevealWrapper,
  InteractiveDotGridPlayground,
  DistanceTrianglePlayground,
};

export function useMDXComponents(): typeof mdxComponents {
  return mdxComponents;
}
