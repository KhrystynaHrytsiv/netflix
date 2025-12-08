import React, {useEffect, useState} from 'react';
import {useNavigate} from "react-router";
import {useDispatch, useSelector} from "react-redux";
import {getUsersLikedMovies} from "../store/store";
import {onAuthStateChanged} from "firebase/auth";
import {firebaseAuth} from "../utils/firebase-config";
import styled from "styled-components";
import {Navbar} from "../components/Navbar";
import Card from "../components/Card";

const UserLiked = () => {
    const [isScrolled, setIsScrolled] = useState(false)
    const [email, setEmail] = useState(undefined)
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const movies = useSelector((state) => state.netflix.movies);

    useEffect(() => {
       if (email){
           dispatch(getUsersLikedMovies(email))
       }
    }, [email, dispatch]);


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
const Container = styled.div`
    .content{
        margin: 2.3rem;
        margin-top: 8rem;
        gap: 3rem;
        h1{
            margin-left: 3rem;
            
        }
        .grid{
            flex-wrap: wrap;
            gap: 1rem;
            
        }
    }

`