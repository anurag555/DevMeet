import Body from "./Body";
import Login from "./Login";
import Profile from "./Profile";
import { Provider } from "react-redux";
import appStore from "./utils/appStore";
import {BrowserRouter,Routes,Route} from "react-router";
function App() {
  return (
    <Provider store={appStore}>
        <div data-theme="night" className="min-h-screen">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Body />}>
            <Route path="login" element={<Login />} />
            <Route path="profile" element={<Profile />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
    </Provider>
  );
}

export default App
