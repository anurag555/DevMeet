import { useSelector } from "react-redux";
import EditProfile from"./EditProfile";
import Loading from "./Loading";
const Profile=()=>{  
  
  const user=useSelector((store)=>store.user);
console.log("PROFILE USER", user);
   if (!user) return <Loading />;

   
  return (
   
    <div>
      <EditProfile user={user}/>
    </div>
  )
}

export default Profile
