// import React from "react";
// import MainLayout from "./Layout/MainLayout";

// const App = () => {
//   return (

//     <MainLayout />

//   );
// };

// export default App;

import React from "react";
import MainLayout from "./Layout/MainLayout";
import { Parent } from "./Context/Parent";
import { CounterC } from "./CustomHooks/Counter/CounterC";
import { ToggleBtn } from "./CustomHooks/Toggle/Toggle";

const App = () => {
  return (
    <MainLayout />
    // <Parent />
    // <CounterC />
    // <ToggleBtn />
  );
};

export default App;



