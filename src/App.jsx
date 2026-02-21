import { Provider } from "react-redux";
import { store } from "./redux/store";
import TaskManager from "./pages/TaskManager";

function App() {
  return (
    <Provider store={store}>
      <TaskManager />
    </Provider>
  );
}

export default App;