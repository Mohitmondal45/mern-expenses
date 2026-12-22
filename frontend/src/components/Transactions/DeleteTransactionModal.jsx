import React from "react";
import { useMutation } from "@tanstack/react-query";
import { FaTimes, FaTrash } from "react-icons/fa";
import { deleteTransactionAPI } from "../../services/transactions/transactionService";

const DeleteTransactionModal = ({ isOpen, transaction, onClose, onSuccess }) => {
  const { mutateAsync, isPending, isError, error } = useMutation({
    mutationFn: deleteTransactionAPI,
    mutationKey: ["delete-transaction"],
    onSuccess: () => {
      onSuccess();
      onClose();
    },
  });

  const handleDelete = async () => {
    await mutateAsync(transaction._id);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-sm mx-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800">Delete Transaction</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <FaTimes size={24} />
          </button>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-center w-12 h-12 mx-auto bg-red-100 rounded-full">
            <FaTrash className="w-6 h-6 text-red-600" />
          </div>
          <p className="text-center text-gray-700 mt-4">
            Are you sure you want to delete this transaction?
          </p>
          <p className="text-center text-gray-600 text-sm mt-2">
            <span className="font-semibold">
              ₹{transaction?.amount?.toLocaleString()}
            </span>{" "}
            ({transaction?.type}) - {transaction?.category?.name}
          </p>
          <p className="text-center text-gray-600 text-sm mt-1">
            {new Date(transaction?.date).toLocaleDateString()} at{" "}
            {new Date(transaction?.date).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
          </p>
          <p className="text-center text-gray-500 text-xs mt-1">
            This action cannot be undone.
          </p>
        </div>

        {isError && (
          <div className="p-3 bg-red-100 text-red-700 rounded-lg text-sm mb-4">
            {error?.message || "Error deleting transaction"}
          </div>
        )}

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400 transition"
          >
            Cancel
          </button>
          <button
            onClick={handleDelete}
            disabled={isPending}
            className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 disabled:bg-red-300 transition"
          >
            {isPending ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteTransactionModal;
