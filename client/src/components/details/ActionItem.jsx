import { useState } from 'react';
import { Box, Button, styled } from '@mui/material';

import {ShoppingCart as Cart , FlashOn as Flash} from '@mui/icons-material';

import { useNavigate  } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../redux/actions/cartActions';

import { payUsingPaytm } from '../../service/api';
import { post } from '../utils/paytm';


const LeftContainer = styled(Box)(({theme}) =>({
    padding: '40px 0 0 80px',
    [theme.breakpoints.down('lg')]:{
        padding: '20px'
    },

    [theme.breakpoints.down('md')]:{
        padding: '10px'
    }

}));
    


const Image = styled('img')({   
    width: '300px',
    maxWidth: '300px',
    height: 'auto',
    display: 'block'
});

const StyledButton =styled(Button)(({theme }) =>({
    width: '48%',
    height:50,
    borderRadius:2,
    [theme.breakpoints.down('lg')]:{
        width: '46%'
    },
    [theme.breakpoints.down('sm')]:{
        width: '48%'
    }
}))
    




const ActionItem =({product}) =>{

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [ quantity, setQuantity ] = useState(1); 

    const { id } = product;

    const addItemTocart = () =>{
        dispatch(addToCart(id, quantity));
        navigate('/cart');
    }

    const buyNow =async () =>{
        let response = await payUsingPaytm({amount : 500, email: 'projectforinterview@gmail.com'});
        let information ={
            action: "https://securegw-stage.paytm.in/order/process",
            params: response
        }
        post(information);
    }

    return (
        <LeftContainer>
            <Box style={{ padding: '15px 20px',  border: '1px solid #f0f0f0'}}>
                <Image src={product.detailUrl} alt='product'/>
            </Box>
            <StyledButton variant='contained' onClick={() => addItemTocart()} style={{marginRight: 10, background:'#ff9f00'}}><Cart/>Add to Cart</StyledButton>
            <StyledButton variant='contained' onClick={() =>buyNow()} style={{background:'#fb541b'}}><Flash/>Buy Now</StyledButton>             
        </LeftContainer>
       
    )
}

export default ActionItem;