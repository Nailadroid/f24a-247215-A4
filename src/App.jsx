import { useState, useEffect } from "react";

function Desk() {
  const [fee, setFee] = useState("Loading");
  const [label, setLabel] = useState("Start");
  const [n, setN] = useState(0);

  useEffect(function () {
    setFee("Fee 500");
  }, []);

  useEffect(function () {
    setLabel("Seen " + n);
  }, [n]);

  function tap() {
    setN(n + 1);
    setN(n + 1);
  }

  return (
    <div>
      <p>{fee}</p>
      <p>{label}</p>
      <button onClick={tap}>Go {n}</button>
    </div>
  );
}

export default Desk;