import React, { useState } from "react";
import axios from "axios";

const App = () => {
  const [Alldata, setAlldata] = useState([]);

  const getData = async () => {
    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/users"
    );
    setAlldata(response.data);
  };

  return (
    <div>
      <button onClick={getData}>Get Data</button>

      {Alldata.map((elem, idx) => {
        return <h1 key={idx}>{elem.name}</h1>;
      })}
    </div>
  );
};

export default App;