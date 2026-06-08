import { useEffect } from "react";


//components
import NavBar from "./NavBar";
import Banner  from "./Banner";
import Slide from './Slide';
import MidSlide from './MidSlide';
import MidSection from "./MidSection";

import { Box,  styled }  from '@mui/material'

import { getProducts } from "../../redux/actions/productActions";
import { useDispatch, useSelector } from "react-redux";

const Component = styled(Box)`
    padding:10px;
    backgound: #F3F3F3;
`

const Home =() =>{

    const {products} = useSelector(state => state.getProducts)

    const dispatch = useDispatch();

    useEffect(() =>{
        dispatch(getProducts())
    }, [dispatch])

    return (
        <>
            <NavBar />
            <Component>
                <Banner />
                <MidSlide products={ products} title= "Deal of the Day" timer={true}/>
                <MidSection />
                <Slide products={ products} title= "Discount for You" timer={false}/>
                <Slide products={ products} title= "Suggesting Items" timer={false}/>
                <Slide products={ products} title= "Top Selections" timer={false}/>
                <Slide products={ products} title= "Recomended Items" timer={false}/>
                <Slide products={ products} title= "Trending Offers" timer={false}/>
                <Slide products={ products} title= "Season's top Picks" timer={false}/>
                <Slide products={ products} title= "Top Deals on Accessories" timer={false}/>
            </Component>
            
        </>
         
    )
}

export default Home;