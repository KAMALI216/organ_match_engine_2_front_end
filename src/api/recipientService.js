import axiosInstance from "./axiosInstance";

const recipientService = {
  registerRecipient: (recipientData) =>
    axiosInstance.post("/recipient/register", recipientData),

  getRecipientById: (id) =>
    axiosInstance.get(`/recipient/${id}`)
};

export default recipientService;
