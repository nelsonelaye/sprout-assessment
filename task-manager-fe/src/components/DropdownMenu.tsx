import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import type { ReactNode } from "react";
import "./DropdownMenu.css";

export const DropdownMenu = ({ children }: { children: ReactNode }) => (
  <DropdownMenuPrimitive.Root modal={false}>{children}</DropdownMenuPrimitive.Root>
);

export const DropdownMenuTrigger = ({
  children,
  className,
  disabled,
}: {
  children: ReactNode;
  className?: string;
  disabled?: boolean;
}) => (
  <DropdownMenuPrimitive.Trigger className={className} disabled={disabled}>
    {children}
  </DropdownMenuPrimitive.Trigger>
);

export const DropdownMenuContent = ({ children }: { children: ReactNode }) => (
  <DropdownMenuPrimitive.Portal>
    <DropdownMenuPrimitive.Content
      className="dropdown-menu"
      sideOffset={4}
      align="start"
      collisionPadding={8}
    >
      {children}
    </DropdownMenuPrimitive.Content>
  </DropdownMenuPrimitive.Portal>
);

export const DropdownMenuItem = ({
  children,
  className,
  onSelect,
}: {
  children: ReactNode;
  className?: string;
  onSelect?: () => void;
}) => (
  <DropdownMenuPrimitive.Item className={className} onSelect={onSelect}>
    {children}
  </DropdownMenuPrimitive.Item>
);
