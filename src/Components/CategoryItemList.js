const CategoryItemList = ({ items }) => {
    console.log(items);
    return (
        <div>
            {items.map((item) => {
                return <div className="bg-amber-50 border border-dashed border-gray-400 rounded-xl mb-2 flex flex-col p-4" key={item?.card?.info?.id}>
                    <span className="text-md text-black">{item?.card?.info?.name}</span>
                    <span className="text-md text-black font-semibold">Rs: {item?.card?.info?.price /100}</span>
                    <span className="text-md text-black">Description: {item?.card?.info?.description}</span>
                </div>
            })}
        </div>
    )
}
export default CategoryItemList;