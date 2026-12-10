
import { Avatar } from "antd";
import type { AvatarProps } from "antd";

import "./AppAvatar.css";

interface AppAvatarProps extends AvatarProps {
  name?: string;
}

function AppAvatar({
  name,
  size = 48,
  className = "",
  ...props
}: AppAvatarProps) {
  const initials = name
    ?.trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("");

  return (
    <Avatar
      {...props}
      size={size}
      className={`app-avatar ${className}`.trim()}
    >
      {!props.src && (props.children ?? initials)}
    </Avatar>
  );
}

export default AppAvatar;
