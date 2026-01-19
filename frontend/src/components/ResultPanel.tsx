import React from "react";

interface Props {
  message: string;
}
export const ResultPanel: React.FC<Props> = ({ message }) => (
  <div className="mt-4 p-3 bg-gray-100 rounded">{message}</div>
);