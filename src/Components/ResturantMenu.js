import { useEffect } from "react";

const ResturantMenu = () => {
    useEffect(() => {
        fetchMenu();
    }, [])

    const fetchMenu = async () => {
        const data = await fetch("https://namastedev.com/api/v1/listRestaurants/${restaurantId}");
        const menuData = await data.json();
        console.log(menuData);
    }
    return (
        <div className="ResMenu">
            <h1>ResName</h1>
            <h1>Res image</h1>
            <ul>
                <li>Res menu list item</li>
                <li>Res menu list item</li>
                <li>Res menu list item</li>
                <li>Res menu list item</li>
            </ul>
        </div>
    )
}
export default ResturantMenu;