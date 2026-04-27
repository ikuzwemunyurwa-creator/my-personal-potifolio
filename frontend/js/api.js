const API_URL ='http://localhost:5000/api';

const api = {
  getAllusers: async function () {
    return fetch(`${API_URL}/getAllusers`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }).then(function (res) {
      return res.json();
    });
  },
};

