
import React from "react";
import { motion } from "framer-motion";

interface FormSectionProps {
  title?: string;
  description?: string;
  children: React.ReactNode;
  delay?: number;
}

const FormSection = ({ title, description, children, delay = 0 }: FormSectionProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="mb-8"
    >
      {title && (
        <h2 className="text-xl font-semibold text-peach-900 mb-2">{title}</h2>
      )}
      {description && (
        <p className="text-gray-600 mb-4">{description}</p>
      )}
      <div className="space-y-6">
        {children}
      </div>
    </motion.div>
  );
};

export default FormSection;
