import { useState, useEffect } from "react";
import { ResMenuURL } from "./Constants";


const useResturantMenu = (resID) => {
    const [resInfo, setResInfo] = useState(null);

    useEffect(() => {
        fetchMenu();
    }, [])
    const fetchMenu = async () => {
        const data = await fetch(ResMenuURL + resID);
        const menuData = await data.json();
        setResInfo(menuData.data);
    }
    return resInfo;
}
export default useResturantMenu;