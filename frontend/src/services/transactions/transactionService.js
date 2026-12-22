import axios from "axios";
import { BASE_URL } from "../../utils/url";
import { getUserFromStorage } from "../../utils/getUserFromStorage";

const authHeaders = () => ({
  Authorization: `Bearer ${getUserFromStorage()}`,
});

//! Add
export const addTransactionAPI = async ({
  type,
  category,
  date,
  time,
  description,
  amount,
}) => {
  // Combine date and time into a single datetime string
  const dateTime = time ? `${date}T${time}:00` : date;
  
  const response = await axios.post(
    `${BASE_URL}/transactions/create`,
    {
      category,
      date: dateTime,
      description,
      amount,
      type,
    },
    {
      headers: authHeaders(),
    }
  );
  //Return a promise
  return response.data;
};
//! update
export const updateCategoryAPI = async ({ name, type, id }) => {
  const response = await axios.put(
    `${BASE_URL}/categories/update/${id}`,
    {
      name,
      type,
    },
    {
      headers: authHeaders(),
    }
  );
  //Return a promise
  return response.data;
};
//! delete
export const deleteCategoryAPI = async (id) => {
  const response = await axios.delete(`${BASE_URL}/categories/delete/${id}`, {
    headers: authHeaders(),
  });
  //Return a promise
  return response.data;
};
//! Update Transaction
export const updateTransactionAPI = async ({
  id,
  type,
  category,
  date,
  time,
  description,
  amount,
}) => {
  // Combine date and time into a single datetime string
  const dateTime = time ? `${date}T${time}:00` : date;
  
  const response = await axios.put(
    `${BASE_URL}/transactions/update/${id}`,
    {
      category,
      date: dateTime,
      description,
      amount,
      type,
    },
    {
      headers: authHeaders(),
    }
  );
  //Return a promise
  return response.data;
};

//! Delete Transaction
export const deleteTransactionAPI = async (id) => {
  const response = await axios.delete(
    `${BASE_URL}/transactions/delete/${id}`,
    {
      headers: authHeaders(),
    }
  );
  //Return a promise
  return response.data;
};

//! lists
export const listTransactionsAPI = async ({
  category,
  type,
  startDate,
  endDate,
}) => {
  const response = await axios.get(`${BASE_URL}/transactions/lists`, {
    params: { category, endDate, startDate, type },
    headers: authHeaders(),
  });
  //Return a promise
  return response.data;
};
