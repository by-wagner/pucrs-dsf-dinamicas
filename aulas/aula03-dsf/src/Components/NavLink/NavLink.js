import React from "react";

function NavLink(props) {
    return (
        <nav>
            <ul>
                {props.topics.map((topic, index) => <li key={index}><a href={`/${topic.toLowerCase()}`}>{topic}</a>
                </li>)}
            </ul>
        </nav>
    )
}

export default NavLink;