
import React from "react";

interface FieldRowProps {
  children: React.ReactNode;
  className?: string;
}

const FieldRow = ({ children, className = "" }: FieldRowProps) => {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${className}`}>
      {children}
    </div>
  );
};

export default FieldRow;
