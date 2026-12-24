import { useDispatch } from "react-redux";
import { CDN_URL } from "../../utils/Constants";
import { additem } from "../../utils/cartSlice";
const CategoryItemList = ({ items }) => {
    console.log(items);

    const dispatch = useDispatch(); //getting access to dispatch
    const handleAddItem = (item) => {
        dispatch(additem(item));
    }

    return (
        <div>
            {items.map((item) => {
                return <div className="bg-amber-50 border border-dashed border-gray-400 rounded-xl mb-2 flex p-4 justify-between" key={item?.card?.info?.id}>
                    <div className="flex flex-col">
                        <span className="text-md text-black">{item?.card?.info?.name}</span>
                        <span className="text-md text-black font-semibold">Rs: {item?.card?.info?.price / 100}</span>
                        <span className="text-md text-black">Description: {item?.card?.info?.description}</span>
                    </div>
                    <div className="w-40 relative">
                        <img src={CDN_URL + item?.card?.info?.imageId} className="w-full rounded-xl"></img>
                        <button className="text-black font-semibold bg-white absolute px-3 py-1 rounded-md bottom-1 left-6" onClick={()=> handleAddItem(item)}> Add to Cart </button>
                    </div>
                </div>
            })}
        </div>
    )
}
export default CategoryItemList;