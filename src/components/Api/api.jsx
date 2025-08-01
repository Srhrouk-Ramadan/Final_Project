
import React from 'react';
import axios from "axios";

// ----------- Fetch data for all products (Products) -------------

export const getProducts = async () => {
  try {
    const response = await axios.get(`https://fakestoreapi.com/products`);
    return response.data;
  } 
  catch (error) {
    console.error("Error fetching products:", error);
    throw error; //
  }
};


// ----------- Fetch data about single product by id (ProductDetails) -------------

export const getProduct = async (id) => {
  try {
    const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
    return response.data;
  } 
  catch (error) {
    console.error(`Error fetching product ${id}:`, error);
    throw error;
  }
};

// ----------- Fetch data about single product by category----------------

/*
export const getProductsByCategory = async (category) => {
  try {
    const response = await axios.get(`https://fakestoreapi.com/products//products/category/${category}`);
    return response.data;
  } 
  catch (error) {
    console.error(`Error fetching ${category} products:`, error);
    throw error;
  }
};

*/
export default {
  getProducts , getProduct
  
 // , getProductsByCategory
};