import { useState } from "react";
import CategoryItemList from "./CategoryItemList";
const ResturantCategory = ({ data, showItems, setShowIndex}) => {

    // const [showItems, setShowItems] = useState(false);
    // console.log(data);

    // we did lisfting the state up => we give power to show or hide to the parent of this comp. that will tell us whether to show or hide 

    const handleClick = () => {
       setShowIndex();
    }

    return !data?.title ? null : (
        <div className="w-9/12 mb-4">
            {/* accordion title */}
            <div className="flex justify-between bg-[#c46404] shadow-lg  p-2 py-3 rounded-md mb-3 hover:cursor-pointer" onClick={handleClick}>
                <span className="text-lg font-medium">{data?.title} ({data?.itemCards.length})</span>
                <span>⬇</span>
            </div>
            {/* accordion body  each will be item of that particular category */}

          {showItems === true ? <CategoryItemList items={data.itemCards} /> :null}
        </div>
    )
}
export default ResturantCategory;