import Body from "./Body";
import Login from "./Login";
import Profile from "./Profile";
import ChangePassword from "./ChangePassword";
import Feed from "./Feed";
import Requests from "./Requests";
import Connections from "./Connections";
import { Toaster } from "react-hot-toast";

import { Provider } from "react-redux";
import appStore from "../utils/appStore";
import {BrowserRouter,Routes,Route} from "react-router";
import Chat from "./Chat";

function App() {
  return (
    <Provider store={appStore}>
        <div data-theme="night" className="min-h-screen">
           <Toaster
      position="top-right"
      toastOptions={{
        duration: 3000,
      }}
    />
      <BrowserRouter>
        <Routes>
        <Route path="/" element={<Body />}>
  <Route index element={<Feed />} />
  <Route path="login" element={<Login />} />
  <Route path="feed" element={<Feed />} />
  <Route path="profile" element={<Profile />} />
  <Route path="profile/password" element={<ChangePassword />} />
  <Route path="connections" element={<Connections/>}/>
  <Route path="requests" element={<Requests/>}/>
  <Route path="chat/:targetUserId" element={<Chat/>}/>
</Route>
        </Routes>
      </BrowserRouter>
    </div>
    </Provider>
  );
}

export default App
