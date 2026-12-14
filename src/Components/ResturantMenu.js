
import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";
import useResturantMenu from "../../utils/useResturantMenu";

const ResturantMenu = () => {
    const { resId } = useParams();
    console.log(resId);

    //custom hook => normal js fucntion helper functions which is used to abstract extra logic from comp so our comp becomes lighter 
    //  here how to fetch data , how resInfo is filling with data is concerned only to useResturantMenu hook . this comp only concerned baout how to show the data
    const resInfo = useResturantMenu(resId);

    // {this logic we moved to custom hook-------------------------------
    // useEffect(() => {
    //     fetchMenu();
    // }, [])

    // const fetchMenu = async () => {
    //     const data = await fetch(ResMenuURL + resId);

    //     const menuData = await data.json();
    //     console.log(menuData);
    //     setResInfo(menuData.data);
    // }

    // ---------------------------------------------------------------}

    // const fetchMenu = async () => {
    //   try {
    //     const url =
    //       "https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=30.6783321&lng=76.7884713&restaurantId=123456&catalog_qa=undefined&query=Pizza&submitAction=ENTER&source=collection";

    //     const response = await fetch(url);

    //     console.log("Status:", response.status);

    //     const menuData = await response.json();

    //     console.log("Menu Data:", menuData);

    //     setResInfo(menuData.data);
    //   } catch (error) {
    //     console.log("Fetch error:", error);
    //   }
    // };

    if (resInfo === null) return <Shimmer />
    const { avgRating, cloudinaryImageId, name, id, cuisines } = resInfo?.cards[2]?.card?.card?.info;

    const itemCards = resInfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR;
    console.log("itemcards =>  ", itemCards);
    return (
        <div className="ResMenu max-w-[1440px] ml-auto mr-auto mt-[50px] flex items-center flex-col ">
            <h1 className="text-center text-xl font-bold text-amber-800 mb-3">{name}</h1>
            <div className="flex gap-4 items-center mb-3">
                <img className="w-10 h-10 rounded-md self-center" src={cloudinaryImageId} />
                <h2 className="font-semibold text-lg text-center">{avgRating}⭐</h2>
            </div>
            <span className="font-semibold text-amber-800 text-center mb-3">Cuisines: {cuisines.join(", ")}</span>
            {/* <ul>
                {itemCards?.cards[1]?.card?.card?.itemCards?.map((item) => {
                    return <li key={item?.card?.info?.id}>{item?.card?.info?.name}</li>
                })}
            </ul> */}

            {itemCards?.cards?.map((itemCategory) => {
                return 
            })}

        </div>
    )
}
export default ResturantMenu;