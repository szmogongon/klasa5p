import React from 'react';

const Greeting = (props) => {
    return (
        <div>
            <h3>JP {props.imie} - {props.wiek} procent</h3>
        </div>
    );
};

export default Greeting;