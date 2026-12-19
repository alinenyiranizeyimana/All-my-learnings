module SmartDevices {
  interface SmartDevice {
    void sendData(in string data);
    string receiveData();
  };
};