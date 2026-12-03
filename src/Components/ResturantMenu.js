import { useEffect } from "react";

const ResturantMenu = () => {
    useEffect(() => {
        fetchMenu();
    }, [])

    // const fetchMenu = async () => {
    //     const data = await fetch(
    //         `https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=30.6783321&lng=76.7884713&restaurantId=$DIL0&catalog_qa=undefined&query=North%20Indian&submitAction=ENTER&source=collection`
    //     );
    //     const menuData = await data.json();
    //     console.log(menuData);
    // }

    const fetchMenu = async () => {
        try {
            const response = await fetch(
                "https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=30.6783321&lng=76.7884713&restaurantId=613830&catalog_qa=undefined&query=North%20Indian&submitAction=ENTER&source=collection"
            );

            console.log("Status:", response.status);
            console.log("URL:", response.url);

            const menuData = await response.json();
            console.log(menuData);

        } catch (error) {
            console.log("Fetch error:", error);
        }
    };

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