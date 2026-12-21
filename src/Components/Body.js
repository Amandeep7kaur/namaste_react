import ResCard, { withVegLabel } from "./ResCard";
import resList from "../../utils/mockData";
import { useState, useEffect, useContext } from "react";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
import useOnlineStatus from "../../utils/useOnlineStatus";
import UserContext from "../../utils/UserContext";

// import useEffect if want to use that code
const Body = () => {
  // if we make state varivale (super powerful react variable) => by using useState Hook

  // => this is normal js let variable ,
  // let listOfRes=[
  //    {
  //       "card": {
  //            "card": {
  //                  "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
  //                    "info": {
  //                    "id": "798675",
  //                     "name": "Wow! China",
  //                     "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/10/22/1c9f2532-e845-4537-8c18-2d5fbe887100_798675.JPG",
  //                     "costForTwo": "₹400 for two",
  //                     "cuisines": [
  //                     "Chinese",
  //                     "Asian",
  //                     "fastfood",
  //                     "Beverages",
  //                      "Snacks"
  //                    ],
  //                 "avgRating": 4.4,
  //                }
  //               }
  //           }
  //         },
  //         {
  //       "card": {
  //            "card": {
  //                  "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
  //                    "info": {
  //                    "id": "1035387",
  //                     "name": "Boba Bhai - Bubble Tea & Korean Street Food",
  //                     "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/10/22/1c9f2532-e845-4537-8c18-2d5fbe887100_798675.JPG",
  //                     "costForTwo": "₹400 for two",
  //                     "cuisines": [
  //                               "Bubble Tea",
  //                               "Burger",
  //                               "Korean",
  //                               "Beverages",
  //                               "Fast Food",
  //                               "Juice and shake"
  //                           ],
  //                 "avgRating": 3.6,
  //                }
  //               }
  //           }
  //         },
  //         {
  //       "card": {
  //            "card": {
  //                  "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
  //                    "info": {
  //                    "id": "798267",
  //                     "name": "KFC",
  //                     "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/10/22/1c9f2532-e845-4537-8c18-2d5fbe887100_798675.JPG",
  //                     "costForTwo": "₹400 for two",
  //                     "cuisines": [
  //                     "Chinese",
  //                     "Asian",
  //                     "fastfood",
  //                     "Beverages",
  //                      "Snacks"
  //                    ],
  //                 "avgRating": 4.2,
  //                }
  //               }
  //           }}
  //  ];

  // local state variable
  // let [listOfRes,setlistofRes] = useState([{ // declaration of local state variable
  //       "card": {
  //            "card": {
  //                  "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
  //                    "info": {
  //                    "id": "798675",
  //                     "name": "Wow! China",
  //                     "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/10/22/1c9f2532-e845-4537-8c18-2d5fbe887100_798675.JPG",
  //                     "costForTwo": "₹400 for two",
  //                     "cuisines": [
  //                     "Chinese",
  //                     "Asian",
  //                     "fastfood",
  //                     "Beverages",
  //                      "Snacks"
  //                    ],
  //                 "avgRating": 4.4,
  //                }
  //               }
  //           }
  //         },
  //        {
  //       "card": {
  //            "card": {
  //                  "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
  //                    "info": {
  //                    "id": "1035387",
  //                     "name": "Boba Bhai - Bubble Tea & Korean Street Food",
  //                     "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/10/22/1c9f2532-e845-4537-8c18-2d5fbe887100_798675.JPG",
  //                     "costForTwo": "₹400 for two",
  //                     "cuisines": [
  //                               "Bubble Tea",
  //                               "Burger",
  //                               "Korean",
  //                               "Beverages",
  //                               "Fast Food",
  //                               "Juice and shake"
  //                           ],
  //                 "avgRating": 3.6,
  //                }
  //               }
  //           }
  //         },
  //         {
  //       "card": {
  //            "card": {
  //                  "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
  //                    "info": {
  //                    "id": "798267",
  //                     "name": "KFC",
  //                     "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/10/22/1c9f2532-e845-4537-8c18-2d5fbe887100_798675.JPG",
  //                     "costForTwo": "₹400 for two",
  //                     "cuisines": [
  //                     "Chinese",
  //                     "Asian",
  //                     "fastfood",
  //                     "Beverages",
  //                      "Snacks"
  //                    ],
  //                 "avgRating": 4.2,
  //                }
  //               }
  //           }}
  //         ]);

  const [listOfRestraunts, setlistOfRestraunts] = useState([]);
  const [filteredList, setFilteredList] = useState([]);
  const [searchText, setSearchText] = useState("");

  // basically this comp has veg label inside it. 
  const VegLabelResCard = withVegLabel(ResCard);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await fetch(
        "https://namastedev.com/api/v1/listRestaurants",
      );

      const json = await response.json();
      console.log(json);

      const restaurantsAll = json?.data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants;

      restaurantsAll.filter((res) => {
        return res?.info;
      }) || [];

      setlistOfRestraunts(
        restaurantsAll
      );
      setFilteredList(
        restaurantsAll
      );
    } catch (error) {
      console.log("Error fetching data:", error);
    }

  };

  // conditional rendering .

  const onlineStatus = useOnlineStatus();
  if (onlineStatus === false) {
    return (
      <h1> looks like you are offline .....</h1>
    )
  }

  const { setUserName , loggedInUser } = useContext(UserContext);



  return listOfRestraunts.length === 0 ? (
    <Shimmer />
  ) : (

    <div className="mt-[50px]">
      <div className="max-w-[1440px] ml-auto mr-auto">
        {/* filter card according to avgRating */}
        <div className="filter my-6 flex gap-4">
          <button
            className="py-1 px-3 text-md text-black bg-amber-600 rounded-sm "
            onClick={() => {
              const filteredList = listOfRestraunts.filter((res) => {
                return res?.info?.avgRating > 4.4;
              });

              setFilteredList(filteredList);
              console.log(listOfRestraunts);
            }}
          >
            Top Rated Restraunts{" "}
          </button>

          <div className="search-container flex gap-1">
            <input
              className="border border-solid border-black p-1 px-3 rounded-md"
              type="text"
              placeholder="Type keywords to search"
              value={searchText}
              onChange={(e) => {
                setSearchText(e.target.value);
              }}
            ></input>
            <button
              onClick={() => {
                //  card filter acc
                // text written in search and update UI

                const filteredRes = listOfRestraunts.filter((res) => {
                  return res?.info?.name
                    .toLowerCase()
                    .includes(searchText.toLowerCase());
                });
                console.log(searchText);
                setFilteredList(filteredRes);
              }}
              className="search-btn py-1 px-3 text-md bg-black text-amber-500 rounded-sm"
            >
              Search
            </button>

            <div className="ml-1.5">  <label>UserName: </label>
              <input type="text" className="border border-black p-1" value={loggedInUser} onChange={(e) => setUserName(e.target.value)}></input></div>
          </div>
        </div>
        <div className="res-container grid grid-cols-4 gap-6 ">
          {filteredList.map((restraunt) => {
            return <Link key={restraunt?.info?.id} to={"/restaurants/" + restraunt?.info?.id} >

              {/* we write logic to check if data has veg then show vegLabelResCard comp else show normal resCard */}
              {restraunt.info.veg === true ? (<VegLabelResCard resData={restraunt} />) : (<ResCard resData={restraunt} />)}

            </Link>;

          })}
        </div>
      </div>
    </div>
  );
};
export default Body;
