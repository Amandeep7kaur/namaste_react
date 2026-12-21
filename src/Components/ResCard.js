
import UserContext from "../../utils/UserContext";
import { CDN_URL } from "../../utils/Constants";
import { useContext } from "react";

const ResCard = ({ resData }) => {
  const { name, cuisines, avgRating, costForTwo, cloudinaryImageId } = resData?.info;

  const {loggedInUser} = useContext(UserContext);
  return (
    <div className="res-card flex flex-col gap-2 p-3 bg-amber-100 rounded-md">

      {cloudinaryImageId ? (
        <img
          className="h-[300px] object-cover rounded-sm"
          src={CDN_URL + cloudinaryImageId}
          alt={name}
        />
      ) : (
        <img
          className="h-[300px] object-cover"
          src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500"
          alt="Dummy restaurant"
        />
      )}
      <h2 className="text-black text-lg font-bold">{name}</h2>
      <p className="text-amber-700 font-medium" style={{ marginBottom: "none" }}>Cuisines: {cuisines.join(", ")}</p>
      <div className="card-price flex justify-between">
        <p className="font-semibold">{costForTwo}</p>
        <p className="text-green-950" ><span className="font-semibold">{avgRating} </span>stars</p>
      </div>
      <h5 className="text-black text-lg">{loggedInUser}</h5>
    </div>
  );
};
// Higher order component => which takes a component enhances it and return a component 
 export const withVegLabel = (ResCard) => {
  return (props) => {
    return (
      <div className="relative">
        <label className="absolute left-3 top-3 bg-black rounded-sm py-1 px-4 border border-solid border-white text-white font-medium text-md w-fit">Veg 🟢</label>
        <ResCard{...props} />
      </div>
    )
  }
}


export default ResCard;