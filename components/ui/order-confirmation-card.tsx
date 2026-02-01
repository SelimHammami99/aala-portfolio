"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ExpandableSkillTags } from "./expandable-skill-tags";

/**
 * @interface OrderConfirmationCardProps
 * @description Props for the OrderConfirmationCard component.
 * @property {string} orderId - The unique identifier for the order.
 * @property {string} paymentMethod - The method used for payment.
 * @property {string} dateTime - The date and time of the transaction.
 * @property {string} totalAmount - The total amount charged, formatted as a string (e.g., "$129").
 * @property {() => void} onGoToAccount - Callback function for the primary action button.
 * @property {string} [title] - Optional title text. Defaults to "Your order has been successfully submitted".
 * @property {string} [buttonText] - Optional text for the action button. Defaults to "Go to my account".
 * @property {React.ReactNode} [icon] - Optional custom icon. Defaults to a checkmark icon.
 * @property {string} [className] - Optional additional CSS classes for the card container.
 */
interface OrderConfirmationCardProps {
  title?: string;
  skills: string[];
  className?: string;
}

/**
 * A reusable UI component to display an order confirmation.
 * It's theme-adaptive, responsive, and includes subtle animations.
 */
export const OrderConfirmationCard: React.FC<OrderConfirmationCardProps> = ({
  title,
  skills,
  className,
}) => {
  const containerVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.4,
        ease: "easeInOut" as const,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 100 }
    },
  };

  return (
    <div
      className={cn(
        "w-full max-w-sm rounded-xl border bg-card text-card-foreground shadow-lg p-6 sm:p-8",
        className
      )}
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        aria-live="polite"
      >
        <div className="flex flex-col items-center space-y-6 text-center">
          {title && (
            <motion.h2
              variants={itemVariants}
              className="text-2xl font-semibold"
            >
              {title}
            </motion.h2>
          )}

          <ExpandableSkillTags
            skills={skills}
            initialCount={20}
          />
        </div>
      </motion.div>
    </div>
  );
};