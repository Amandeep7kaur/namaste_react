import { CDN_URL } from "../../utils/Constants";
const ResCard = ({ resData }) => {
  const { name, cuisines, avgRating, costForTwo, cloudinaryImageId } = resData?.info;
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
    </div>
  );
};
export default ResCard;