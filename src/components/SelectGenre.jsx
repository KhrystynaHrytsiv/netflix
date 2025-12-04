import React from 'react';
import styled from "styled-components";
import {useDispatch} from "react-redux";
import {fetchDataByGenre} from "../store/store";

const SelectGenre = ({genres, type}) => {
    const dispatch = useDispatch();
    console.log(genres);
    return (
        <Select className='flex' onChange={e=>dispatch(fetchDataByGenre({genre: e.target.value, type})) }>
            {genres.map((genre)=>{
                return <option value={genre.id} key={genre.id}>{genre.name}</option>
            })}
        </Select>
    );
};

export {SelectGenre};
const Select = styled.select`
    margin-left: 5rem;
    cursor: pointer;
    font-size: 1.4rem;
    background-color: rgba(0,0,0,0.4);
    color: white;
    
`;