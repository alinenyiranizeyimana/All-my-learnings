// CORBA_Project/javascript/SmartDevice.js
const SmartDevice_i = {
  sendData: function (data) {
    console.log("Sending data:", data);
  },
  receiveData: function () {
    return "Data received";
  },
};

module.exports = SmartDevice_i;
