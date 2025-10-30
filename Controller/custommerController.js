const customerrs = require('../Model/custommerModel');


exports.addCustomer = async (req, res) => {
    try{
         const { name,email,service,bookingdate,status,amount } = req.body;
    const existingCustomer = await customerrs.findOne({ email });
    if (existingCustomer) {
        res.status(400).json('Customer with this email already exists');
    }
    else{
        const newCustomer = new customerrs({name,email,service,bookingdate,status,amount})
        await newCustomer.save();
        res.status(200).json('Customer added successfully');    
    }
    } catch(err){
        res.status(400).json('Server Error');
        console.log(err);
        
    }
}




exports.getCustomer = async (req, res) => {
    try{
        const response = await customerrs.find();
        res.status(200).json(response);
    } catch(err){
        console.log(err);
        res.status(400).json(err);
    }
}




exports.updateCustomer = async (req, res) => {
    try{
        const{id} = req.params;
        const { name,email,service,bookingdate,status,amount } = req.body;
        const response = await customerrs.findByIdAndUpdate(id, {name,email,service,bookingdate,status,amount});
        res.status(200).json(response);
    } catch(err){
        console.log(err);
        res.status(400).json(err);
    }
}


exports.deleteCustomer = async (req, res) => {
  try {
    const { id } = req.params;
    const response = await customerrs.findByIdAndDelete(id);
    res.status(200).json(response);
  } catch (err) {
    console.log(err);
    res.status(400).json(err);
  }
};
