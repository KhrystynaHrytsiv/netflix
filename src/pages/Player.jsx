import React from 'react';
import styled from "styled-components";
import {BsArrowLeft} from "react-icons/bs";
import {useNavigate} from "react-router";
import ReactPlayer from "react-player";

const Player = () => {
    const navigate = useNavigate();
    return (
        <Container>
            <div className="player">
                <div className="back">
                    <BsArrowLeft onClick={()=> navigate(-1)}/>
                </div>
                <ReactPlayer src={'https://www.youtube.com/watch?v=hA6hldpSTF8'} className='video' autoPlay loop controls muted></ReactPlayer>
            </div>
            
        </Container>
    );
};

export {Player};
const Container = styled.div`
    .player{
        width: 100vw;
        height: 100vh;
        .back{
            position: absolute;
            padding: 2rem;
            z-index: 1;
            svg{
                font-size: 3rem;
                cursor: pointer;
            }
        }
        .video{
            height: 100%;
            width: 100%;
            object-fit: cover;
        }
    }
`