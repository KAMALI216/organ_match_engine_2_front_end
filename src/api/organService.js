import axios from "./axiosInstance";

const getAllOrgans = () => {
  return axios.get("/organ/all");
};

export default {
  getAllOrgans
};