"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Loader2, Check } from "lucide-react";
import { ReactNode } from "react";
import { cn } from "@/utils/cn"; // Assuming this exists or I'll create it

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  isLoading?: boolean;
  isSuccess?: boolean;
  loadingText?: string;
  children: ReactNode;
}

export const Button = ({
  variant = "primary",
  isLoading = false,
  isSuccess = false,
  loadingText = "جاري المعالجة...",
  children,
  className,
  disabled,
  ...props
}: ButtonProps) => {
  const variants = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    outline: "border border-[#40485d]/40 text-[#dee5ff] hover:bg-[#141f38]",
    ghost: "text-[#a3aac4] hover:text-[#dee5ff] hover:bg-[#141f38]",
  };

  return (
    <button
      disabled={isLoading || isSuccess || disabled}
      className={cn(
        "relative flex items-center justify-center gap-2 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed overflow-hidden",
        variants[variant],
        className
      )}
      {...props}
    >
      <AnimatePresence mode="wait">
        {isSuccess ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex items-center gap-2"
          >
            <Check className="w-4 h-4 text-white" />
            <span>تم بنجاح</span>
          </motion.div>
        ) : isLoading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="flex items-center gap-2"
          >
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>{loadingText}</span>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-2"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle shine effect on hover */}
      {variant === "primary" && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full"
          whileHover={{ x: "200%" }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        />
      )}
    </button>
  );
};
