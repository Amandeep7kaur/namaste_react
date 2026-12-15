import { useState } from "react";
import CategoryItemList from "./CategoryItemList";
const ResturantCategory = ({ data }) => {

    const [showItems, setShowItems] = useState(false);
    console.log(data);

    const handleClick = () => {
        showItems === false ? setShowItems(true) : setShowItems(false)
    }

    return !data?.title ? null : (
        <div className="w-full mb-4">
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