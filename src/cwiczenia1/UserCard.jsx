import React from 'react';

const UserCard = (props) => {
    return (
        <div>
            <h3>JP {props.imie} - {props.wiek} lat - {props.miasto} </h3>
        </div>
    );
};

export default UserCard;