import React, {useEffect, useState} from 'react';
import {useNavigate} from "react-router";
import {useDispatch, useSelector} from "react-redux";
import {fetchMovies, getGenres, getUserLikedMovies} from "../store/store";
import {onAuthStateChanged} from "firebase/auth";
import {firebaseAuth} from "../utils/firebase-config";
import styled from "styled-components";
import {Navbar} from "../components/Navbar";
import Card from "../components/Card";

const UserLiked = () => {
    const [isScrolled, setIsScrolled] = useState(false)
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const movies = useSelector((state) => state.netflix.movies);
    const genresLoaded = useSelector((state) => state.netflix.genresLoaded);
    const genres = useSelector(state => state.netflix.genres);
    const [email, setEmail] = useState(undefined)

    useEffect(() => {
       if (email){
           dispatch(getUserLikedMovies(email))
       }
    }, [dispatch]);

    useEffect(() => {
        if (genresLoaded) {
            dispatch(fetchMovies({type: 'movies'}))
        }
    }, [dispatch, genresLoaded]);

    onAuthStateChanged(firebaseAuth, (currentUser)=>{
        if(currentUser) setEmail(currentUser.email);
        else navigate('/login')
    })

    window.onscroll = () => {
        setIsScrolled(window.pageYOffset === 0 ? false : true);
        return () => (window.onscroll = null);
    };
    return (
        <Container>
           <Navbar isScrolled={isScrolled}/>
            <div className="content flex column">
                <h1>My list</h1>
                <div className="grid flex">
                    {movies.map((movie, index)=>{
                        return <Card movieData={movie} index={index} key={movie.id} isLiked={true}/>
                    })}
                </div>
            </div>
        </Container>
    );
};

export {UserLiked};
const Container = styled.div``