const express = require('express');
const custommerController = require('../Controller/custommerController');




const route = express.Router();
route.post("/addcustommer",custommerController.addCustomer );
route.get("/getcustommer/", custommerController.getCustomer );
route.put("/updatecustommer/:id", custommerController.updateCustomer );
route.delete("/deletecustommer/:id", custommerController.deleteCustomer );







 module.exports = route;


