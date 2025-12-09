import React, {useEffect, useState} from 'react';
import {useDispatch, useSelector} from "react-redux";
import {fetchMovies, getGenres} from "../store/store";
import {onAuthStateChanged} from "firebase/auth";
import {firebaseAuth} from "../utils/firebase-config";
import styled from "styled-components";
import {Navbar, NotAvailable, SelectGenre, Slider} from "../components";

import {useNavigate} from "react-router";

const TVShows = () => {
    const [isScrolled, setIsScrolled] = useState(false)
    const [, setUser] = useState(undefined);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const movies = useSelector((state) => state.netflix.movies);
    const genresLoaded = useSelector((state) => state.netflix.genresLoaded);
    const genres = useSelector(state => state.netflix.genres);

    useEffect(() => {
        if (!genres.length) dispatch(getGenres());
    }, [dispatch]);

    useEffect(() => {
        if (genresLoaded) {
            dispatch(fetchMovies({ genres, type: "tv" }));
        }
    }, [dispatch, genresLoaded]);


    onAuthStateChanged(firebaseAuth, (currentUser) => {
        if (currentUser) setUser(currentUser.uid);
        else navigate("/login");
    });

    window.onscroll = () => {
        setIsScrolled(window.pageYOffset === 0 ? false : true);
        return () => (window.onscroll = null);
    };
    return (
        <Container>
            <div className="navbar">
                <Navbar isScrolled={isScrolled}/>
            </div>
            <div className="data">
            <SelectGenre genres={genres} type='tv'/>
                {movies.length ? <Slider movies={movies}/> : <NotAvailable/>}
            </div>
        </Container>
    );
};

export {TVShows};
const Container = styled.div`
    .data{
        margin-top: 8rem;
        .not-available{
            text-align: center;
            color: white;
            margin-top: 4rem;
        }
    }
`