import React from "react";

function ParentComponent(props) {
    return (
        <>
            <p>Number of children: {React.Children.count(props.children)} </p>
            {props.children}
        </>
    )
}

export default ParentComponent;