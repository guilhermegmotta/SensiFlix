import styled from "styled-components";

export const Container = styled.div`
   padding: 2 rem 3 rem;
   min-height: 100vh;
   background: linear-gradient(180deg, #585858, 0%, #1c1c1c 100%);
   color: #fff; 

   .details{
    display: flex;
    justify-content: center;
    align-items: flex-start;
    gap: 3rem;
    margin-top: 3rem;
    flex-wrap: wrap;
   }

   img{
    width: 420px;
    border-radius: 14px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0, 6);
       }

    .imfo{
        display: flex;
        flex-direction: column;
        gap: 1.2rem;
        max-width: 500px;
    }   

    .genres{
        display: flex;
        gap: 0.6rem;
        flex-wrap: wrap;
    }

    .genre{
        background: rgba(255, 255, 255, 0,1);
        padding: 0.3rem 0.8rem;
        font-size: 0.75rem;
        text-transform: uppercase;
        letter-spacing: 1px;
        color: #ffb3c1;
    }

    .sinopse{
        font-size: 1rem;
        line-height: 1.6;
        color: #e0e0e0; 
    }

    .sinopse strong{
        display: block;
    }

`