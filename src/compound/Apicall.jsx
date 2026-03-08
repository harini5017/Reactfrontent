import React, { useState } from "react";

function Apicall() {
  const [apires, setapires] = useState([]);
  let apicall = async () => {
    let apidata = await fetch('https://jsonplaceholder.typicode.com/todos/');
    let data = await apidata.json();
    setapires(data);
  }
  console.log(apires,"apires");
  return (
    <div>
      <button onClick={apicall}>api call</button>
    
      {apires.map((da)=>(
        <div>
        <h1>{da.title}</h1>
        </div>
  
      ))}
    </div>
  );
}

export default Apicall
