import React, {useEffect, useState} from 'react';
import backgroundImage from '../assets/avengers.jpg'
import movieLogo from '../assets/image-marvel-studios-logo-disney-wiki-18.png'
import {FaPlay} from "react-icons/fa";
import {AiOutlineInfoCircle} from "react-icons/ai";
import styled from "styled-components";
import {Navbar} from "../components/Navbar";
import {useNavigate} from "react-router";
import {useDispatch, useSelector} from "react-redux";
import {fetchMovies, getGenres} from "../store/store";
import Slider from "../components/Slider";



const Netflix = () => {
    const [isScrolled, setIsScrolled] = useState(false)
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const movies = useSelector((state) => state.netflix.movies);
    const genresLoaded = useSelector((state) => state.netflix.genresLoaded);


    useEffect(() => {
        dispatch(getGenres())
    }, [dispatch]);

    useEffect(() => {
        if (genresLoaded) {
            dispatch(fetchMovies({type: 'all'}))
        }
    }, [dispatch, genresLoaded]);


    window.onscroll = () => {
        setIsScrolled(window.pageYOffset === 0 ? false : true);
        return () => (window.onscroll = null);
    };

    return (
        <Container>
            <Navbar isScrolled={isScrolled}/>
            <div className="hero">
                <img src={backgroundImage} alt='background' className='background-image'/>
                <div className="container">
                    <div className="logo">
                        <img src={movieLogo} alt='Movie Logo'/>
                    </div>
                    <div className="buttons flex">
                        <button className='flex j-center a-center' onClick={()=> navigate('/player')}><FaPlay/>Play</button>
                        <button className='flex j-center a-center'><AiOutlineInfoCircle/>More Info</button>
                    </div>
                </div>
            </div>
            <Slider movies={movies}/>
        </Container>
    );
};


export {Netflix};
const Container = styled.div`
background-color: black;
    .hero{
        position: relative;
        .background-image{
            filter: brightness(70%);
        }
        img{
            height: 100vh;
            width: 100vw;
        }
        .container{
            position: absolute;
            bottom: 5rem;
            .logo{
                img{
                   height: 40%;
                    width: 40%;
                    background-color: rgba(0,0,0,0.2);
                    margin-left: 5rem;
                }
            }
            .buttons{
                margin: 2.5rem 5rem 5rem 5rem;
                gap: 2rem;
                button{
                    font-size: 1.4rem;
                    gap: 1rem;
                    border-radius: 0.2rem;
                    padding: 0.5rem 2.4rem 0.5rem 2rem;
                    border: none;
                    cursor: pointer;
                    transition: 0.3s ease-in-out;
                    &:hover{
                        opacity: 0.8;
                    }
                    &":nth-of-type(2)"{
                    background-color: rgba(109,109,110,0.7);
                    color: white;
                    svg{
                        font-size: 1.8rem;
                    }
                }
                }
            }
        }
    }   
`