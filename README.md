# namaste_react

# namaste Food Layout Design 
<!-- // AppLayout
//  -> HeaderComp
//    -logo
//    -menu links
//  -> BodyComp
//    -search
//    - restraunt-cards
//  -> Footer
//    - links
//    -copyrights
//    -address
//    -contact us -->

<!-- swiggy api used for fecthing ("https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.63270&lng=77.21980&collection=83639&tags=layout_CCS_Biryani&sortBy=&filters=&type=rcv2&offset=0&page_type=null") -->
    
<!-- we had lifted the state up in resturant Menu from Resturant category . we send true/false as a prop to the restruenat category to tell wether we have to show the categoryitemList or not. later we need index to specify, so we had set up a state variable and if that varibale === index in map  , then send tru else false,   and then we want to change the index to toggle , but how ?? coz the state variable is in Resturant Mneu which is parent and the onclcik the div which gets clicked is in Resturant Category . in child ..??? can a child modify parent state variable .. NO but with hack YES => we will pass a fuction to the child to set the state, kind of the parnet allows child you cna modify me only thorugh this function  -->

# Redux toolkit 
 - install npm i @reduxjs/toolkit and react-redux
 - build our redux store 
 - connect our app to the store 
 - create slice (cart slice) 
 - add => dispatch (action) [writing data]
 - reducer function
 - subscribing through selector [reading data]