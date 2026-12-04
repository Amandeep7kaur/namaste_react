import { useEffect, useState } from "react";
import Shimmer from "./Shimmer";

const ResturantMenu = () => {

    const [resInfo, setResInfo] = useState(null);

    useEffect(() => {
        fetchMenu();
    }, [])

    const fetchMenu = async () => {
        const data = await fetch(
            `https://namastedev.com/api/v1/listRestaurantMenu/123456`
        );
        const menuData = await data.json();
        console.log(menuData);
        setResInfo(menuData.data);
    }


    if (resInfo === null) return <Shimmer />
    const { avgRating, cloudinaryImageId, name, id, cuisines } = resInfo?.cards[2]?.card?.card?.info;
    return (
        <div className="ResMenu">
            <h1>{name}</h1>
            <img src={cloudinaryImageId} />
            <p>{id}</p>
            <h2>{avgRating}</h2>
            <span>{cuisines.join(", ")}</span>
            <ul>
                <li>Res menu list item</li>
                <li>Res menu list item</li>
                <li>Res menu list item</li>
                <li>Res menu list</li>
            </ul>
        </div>
    )
}
export default ResturantMenu;