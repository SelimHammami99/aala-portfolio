"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

// Interface for component props for type-safety and clarity
interface ExpandableSkillTagsProps {
  /** An array of strings representing the skills to be displayed. */
  skills: string[];
  /** The number of skills to show before expanding. Defaults to 10. */
  initialCount?: number;
  /** Optional additional class names for custom styling. */
  className?: string;
}

/**
 * A component to display a list of skills with an expandable section.
 * Uses shadcn/ui's Badge and Button, with framer-motion for animations.
 */
export const ExpandableSkillTags = ({
  skills,
  initialCount,
  className,
}: ExpandableSkillTagsProps) => {

  // Memoize the visible and hidden skills to prevent recalculation on every render
  const visibleSkills = React.useMemo(() => skills.slice(0, initialCount), [skills, initialCount]);
  const hiddenSkills = React.useMemo(() => skills.slice(initialCount), [skills, initialCount]);


  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className={cn("w-full", className)}>
      <motion.div
        className="flex flex-wrap gap-2"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Always visible skills */}
        {visibleSkills.map((skill, index) => (
          <motion.div key={`visible-${index}`} variants={itemVariants}>
            <Badge variant="outline">{skill}</Badge>
          </motion.div>
        ))}

        {/* Conditionally rendered extra skills with animation */}
        <AnimatePresence>
          {hiddenSkills.length > 0 &&
            hiddenSkills.map((skill, index) => (
              <motion.div
                key={`hidden-${index}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
              >
                <Badge variant="secondary">{skill}</Badge>
              </motion.div>
            ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};