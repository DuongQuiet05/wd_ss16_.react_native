import axios from "axios";
const axiosIntance = axios.create({
  baseURL: "https://nest-api-public.ixe-agent.io.vn",
  headers: {
    "Content-Type": "application/json",
  },
});

// gửi request kèm theo lên api thông qua interceptor (axios cung cấp)
//   axiosIntance.interceptors.request.use(
//     async (config) => {
//       const accessToken = store.getState().user.accessToken;

//       if (accessToken && config.headers) {
//         config.headers['authorization'] = `Bearer ${accessToken}`;
//       }

//       // todo Check access token and refresh if it expired

//       if (!config.data) return config;

//       config.data = adaptFromClientToServer(config.data);

//       return config;
//     }
//   );

// lấy phản hồi từ server về tự động

export default axiosIntance;
