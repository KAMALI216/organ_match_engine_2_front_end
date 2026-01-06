import axiosInstance from "./axiosInstance";

const donorService = {
  registerDonor: (donorData) =>
    axiosInstance.post("/donor/register", donorData),

  getDonorById: (id) =>
    axiosInstance.get(`/donor/${id}`)
};

export default donorService;
