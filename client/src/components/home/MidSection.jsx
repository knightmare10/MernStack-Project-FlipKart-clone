
import  { imageURL } from '../../constants/data';
import { Grid ,styled } from '@mui/material';

const Wrapper = styled(Grid)`
    margin-top: 10px;
    justify-content: space-betweem;
`

const MidSection = ()=>{
    return (
        <>
            <Wrapper container spacing={2}>
                {
                    imageURL.map((image, index) =>(
                        <Grid size={{ lg: 4, md: 4, sm: 12, xs: 12 }} key={index}>
                            <img src={image} alt="banner" style={{width: '100%', display:'block' }}/>
                        </Grid>
                    ))
                }
            </Wrapper>
           
        </>
    )
}

export default MidSection;