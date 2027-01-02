import React from "react";

import { SiGithub, SiX } from "@icons-pack/react-simple-icons";
import { LucideLinkedin, Mail } from "lucide-react";

export type SocialIconName = "LinkedIn" | "GitHub" | "X" | "Email";

export type SocialLink = {
  label: string;
  href: string;
  icon: SocialIconName;
};

interface RenderIconProps {
  iconName: SocialIconName;
  size?: number;
}

export function renderSocialIcon({
  iconName,
  size = 20,
}: RenderIconProps): React.ReactElement {
  switch (iconName) {
    case "LinkedIn":
      return <LucideLinkedin size={size} />;
    case "GitHub":
      return <SiGithub size={size} />;
    case "X":
      return <SiX size={size} />;
    case "Email":
      return <Mail size={size} />;
    default: {
      const _exhaustive: never = iconName;
      return _exhaustive;
    }
  }
}
